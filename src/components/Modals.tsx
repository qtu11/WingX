'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Radio,
  Package,
  Wind,
  PauseCircle,
  PlayCircle,
  Flame,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Send,
  RotateCcw,
} from 'lucide-react';
import { DispatchOrder, INITIAL_ORDERS, Lang, formatVnd } from '../data/wingxData';
import { FlightRadar } from './FlightRadar';
import './Modals.css';

function Dialog({ label, onClose, children }: {
  label: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el.showModal();
    return () => {
      el.close();
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <dialog ref={ref} className="wx-modal-overlay" aria-label={label}
      onCancel={e => { if (e.target === ref.current) onClose(); }}
      onClick={e => { if (e.target === ref.current) onClose(); }}>
      {children}
    </dialog>
  );
}

interface MissionHubModalProps {
  open: boolean;
  initialTab?: 'radar' | 'booking';
  initialTier?: 'pooled' | 'dedicated';
  lang: Lang;
  onClose: () => void;
}

const SLOTS = [
  { id: '13:00', cutoff: '12:30', arrival: '13:35' },
  { id: '14:00', cutoff: '13:30', arrival: '14:35' },
  { id: '15:00', cutoff: '14:30', arrival: '15:35' },
];

const toMin = (s: string) => {
  const [h, m] = s.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
};

export const MissionHubModal: React.FC<MissionHubModalProps> = ({
  open,
  initialTab = 'radar',
  initialTier = 'pooled',
  lang,
  onClose,
}) => {
  const isVi = lang === 'vi';
  const [tab, setTab] = useState<'radar' | 'booking'>(initialTab);
  const [orders, setOrders] = useState<DispatchOrder[]>(INITIAL_ORDERS);

  // Live Radar Controls
  const [wind, setWind] = useState(18);
  const [hold, setHold] = useState(false);
  const [quoting, setQuoting] = useState(false);
  const [alertState, setAlertState] = useState<'pending' | 'cleared' | 'escalated'>('pending');

  // Booking State
  const [dir, setDir] = useState<'A_TO_B' | 'B_TO_A'>('A_TO_B');
  const [tier, setTier] = useState<'pooled' | 'dedicated'>(initialTier);
  const [weight, setWeight] = useState(0.5);
  const [hours, setHours] = useState(1);
  const [refCode, setRefCode] = useState('WX-DEMO-209');
  const [deadline, setDeadline] = useState('15:00');
  const [travel, setTravel] = useState(15);
  const [slotId, setSlotId] = useState('14:00');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'warn' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    if (open) {
      setFeedback(null);
      setTab(initialTab);
      setTier(initialTier);
    }
  }, [open, initialTab, initialTier]);

  const effectiveHold = hold || wind > 36;
  const maxReadyMin = toMin(deadline) - travel;

  const slotEval = useMemo(() => {
    return SLOTS.map((sl) => {
      const existing = orders.filter((o) => o.slotTime === sl.id && o.direction === dir);
      const hasDed = existing.some((o) => o.service === 'dedicated');
      const usedKg = existing.reduce((s, o) => s + o.weightKg, 0);
      const totalKg = +(usedKg + weight + 0.3).toFixed(2);
      const onTime = toMin(sl.arrival) <= maxReadyMin;
      const fits = totalKg <= 3.0 && !hasDed && (tier === 'dedicated' ? existing.length === 0 : existing.length < 3);
      return {
        ...sl,
        used: hasDed ? 3 : existing.length,
        totalKg,
        onTime,
        valid:
          onTime &&
          fits &&
          (tier === 'dedicated' ? hours >= 1 && hours <= 6 : weight <= 0.8) &&
          !effectiveHold,
      };
    });
  }, [orders, dir, weight, hours, maxReadyMin, tier, effectiveHold]);

  if (!open) return null;

  const chosen = slotEval.find((s) => s.id === slotId) ?? slotEval[0];

  const submitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = refCode.trim().toUpperCase();
    const dup = orders.find((o) => o.refCode.toUpperCase() === clean);
    if (dup) {
      setFeedback({
        type: 'warn',
        msg: isVi
          ? `Chống trùng mã [${clean}]: trả về chuyến ${dup.id} đã có — không tạo đơn thứ hai.`
          : `Idempotency check [${clean}]: returning existing order ${dup.id}.`,
      });
      return;
    }
    if (!chosen.valid || !clean) {
      setFeedback({
        type: 'err',
        msg: isVi
          ? tier === 'dedicated'
            ? 'Kiểm tra mã đơn, giờ thực hiện, số giờ thuê (1–6 giờ) và trạng thái tạm dừng.'
            : 'Kiểm tra mã đơn, giờ nhận, chỗ trống, giới hạn 0,8 kg và trạng thái tạm dừng.'
          : 'Slot unavailable due to deadline, payload cap, or safety hold.',
      });
      return;
    }

    setQuoting(true);
    try {
      const res = await fetch('/api/missions/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tier,
          weightKg: weight,
          hours: tier === 'dedicated' ? hours : undefined,
          refCode: clean,
          direction: dir,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        orderId?: string;
        existingOrderId?: string;
        idempotentHit?: boolean;
        fareVnd?: number;
      };

      if (!res.ok || !data.ok) {
        setFeedback({
          type: 'err',
          msg: data.error || (isVi ? 'Không thể xử lý đơn.' : 'Unable to process quote.'),
        });
        return;
      }
      if (data.idempotentHit && data.existingOrderId) {
        setFeedback({
          type: 'warn',
          msg: isVi
            ? `Chống trùng mã [${clean}]: trả về chuyến ${data.existingOrderId} đã có.`
            : `Idempotency hit [${clean}]: existing order ${data.existingOrderId}.`,
        });
        return;
      }

      const price = data.fareVnd ?? (tier === 'pooled' ? 40000 : 199000 * hours);
      const newOrder: DispatchOrder = {
        id: data.orderId || `${dir === 'A_TO_B' ? 'WX-CG-' : 'WX-TA-'}${1041 + orders.length}`,
        refCode: clean,
        direction: dir,
        service: tier,
        sender: 'Khách Demo',
        item: tier === 'pooled' ? 'Kiện hỏa tốc' : `Thuê UAV sự kiện / dịch vụ (${hours} giờ)`,
        weightKg: weight,
        deadline,
        slotTime: chosen.id,
        arrivalEst: chosen.arrival,
        price,
        status: 'RECEIVED',
      };
      setOrders((prev) => [newOrder, ...prev]);
      setRefCode(`WX-DEMO-${210 + orders.length}`);
      setFeedback({
        type: 'ok',
        msg: isVi
          ? `Đã tạo chuyến mô phỏng ${newOrder.id} (${formatVnd(price)}).`
          : `Simulated booking ${newOrder.id} (${formatVnd(price)}).`,
      });
    } catch {
      setFeedback({ type: 'err', msg: isVi ? 'Chưa thể tính cước. Hãy thử lại.' : 'Cannot calculate fare. Please try again.' });
    } finally {
      setQuoting(false);
    }
  };

  return (
    <Dialog label={isVi ? 'Mô phỏng điều phối' : 'Flight simulation'} onClose={onClose}>
      <div className="wx-hub-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wx-hm-head">
          <div className="wx-hm-tabs">
            <button type="button" className={tab === 'radar' ? 'active' : ''} onClick={() => setTab('radar')}>
              <Radio size={14} /> {isVi ? 'Radar mô phỏng' : 'Radar simulation'}
            </button>
            <button type="button" className={tab === 'booking' ? 'active' : ''} onClick={() => setTab('booking')}>
              <Package size={14} /> {isVi ? 'Thử đặt chuyến' : 'Try booking'}
            </button>
          </div>
          <button type="button" className="wx-modal-close" onClick={onClose} aria-label={isVi ? 'Đóng mô phỏng' : 'Close simulation'}>
            <X size={18} />
          </button>
        </div>

        {tab === 'radar' ? (
          <div className="wx-hm-body">
            <div className="wx-hm-radar">
              <FlightRadar lang={lang} wind={wind}
                mode={wind > 36 ? 'wind' : hold ? 'hold' : alertState === 'pending' ? 'thermal' : 'cruise'} />
              <div className="wx-hm-ctrls">
                <div className="wx-hm-wind mono">
                  <Wind size={13} />
                  <span>{isVi ? `Gió: ${wind} km/h` : `Wind: ${wind} km/h`}</span>
                  <input type="range" aria-label={isVi ? "Gió" : "Wind"} min="6" max="48" value={wind} onChange={(e) => setWind(Number(e.target.value))} />
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${hold ? 'btn-success' : 'btn-danger'}`}
                  disabled={wind > 36}
                  onClick={() => setHold((v) => !v)}
                >
                  {hold ? <PlayCircle size={13} /> : <PauseCircle size={13} />}
                  <span>{wind > 36 ? (isVi ? 'Chờ gió giảm ≤ 36 km/h' : 'Wait for wind ≤ 36 km/h')
                    : hold ? (isVi ? 'Mở lại bay' : 'Resume') : (isVi ? 'Dừng khẩn cấp' : 'Hold')}</span>
                </button>
              </div>
            </div>

            <div className="wx-hm-side">
              <div className="wx-hm-panel">
                <div className="mono lbl">{isVi ? `ĐƠN MÔ PHỎNG (${orders.length})` : `SIMULATED PARCELS (${orders.length})`}</div>
                <div className="wx-hm-orders">
                  {orders.slice(0, 4).map((o) => (
                    <div key={o.id} className="wx-hm-ord">
                      <div>
                        <strong className="mono">{o.id}</strong>
                        <span>{o.direction === 'A_TO_B' ? 'A→B' : 'B→A'} • {o.slotTime} • {o.weightKg}kg</span>
                      </div>
                      <span className="tag emerald">{o.status === 'IN_FLIGHT' ? (isVi ? 'Đang bay' : 'Flying')
                          : o.status === 'READY_PICKUP' ? (isVi ? 'Đã đến' : 'Ready') : (isVi ? 'Đang chờ' : 'Queued')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="wx-hm-panel alert">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono lbl"><Flame size={12} /> VISION ALERT (R&D)</span>
                  <span className={`tag ${alertState === 'pending' ? 'amber' : alertState === 'escalated' ? 'red' : 'emerald'}`}>
                    {isVi ? {pending: 'Chờ xử lý', cleared: 'Đã bỏ qua', escalated: 'Xác minh'}[alertState] : alertState.toUpperCase()}
                  </span>
                </div>
                <p>
                  {alertState === 'pending'
                    ? isVi ? 'Phát hiện điểm nhiệt giả lập. UAV không tự đổi hướng khi chưa xác minh.' : 'Simulated heat spot. Human verification required before action.'
                    : alertState === 'escalated'
                    ? isVi ? 'Đã chuyển tọa độ cho bộ phận phụ trách xác minh.' : 'Coordinates escalated to authorized desk.'
                    : isVi ? 'Đã xác nhận nhiễu sương mù.' : 'Confirmed fog false positive.'}
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {alertState === 'pending' ? (
                    <>
                      <button type="button" className="btn btn-glass btn-sm" onClick={() => setAlertState('cleared')}>
                        {isVi ? 'Bỏ qua (sương)' : 'Dismiss'}
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => setAlertState('escalated')}>
                        {isVi ? 'Chuyển xác minh' : 'Escalate'}
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn btn-glass btn-sm" onClick={() => setAlertState('pending')}>
                      <RotateCcw size={12} /> {isVi ? 'Đặt lại' : 'Reset'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form className="wx-hm-body booking" onSubmit={submitBooking}>
            <div className="wx-hm-form">
              <div className="wx-f-seg">
                <button type="button" className={dir === 'A_TO_B' ? 'active' : ''} onClick={() => setDir('A_TO_B')}>
                  {isVi ? 'Cần Giờ → Thạnh An' : 'Can Gio → Thanh An'}
                </button>
                <button type="button" className={dir === 'B_TO_A' ? 'active' : ''} onClick={() => setDir('B_TO_A')}>
                  {isVi ? 'Thạnh An → Cần Giờ' : 'Thanh An → Can Gio'}
                </button>
              </div>
              <div className="wx-f-grid">
                <label>
                  <span>{isVi ? 'Gói dịch vụ' : 'Tier'}</span>
                  <select value={tier} onChange={(e) => setTier(e.target.value as 'pooled' | 'dedicated')}>
                    <option value="pooled">{isVi ? 'Giao hàng ghép đơn (40.000đ/đơn)' : 'Pooled delivery (40,000 VND/order)'}</option>
                    <option value="dedicated">{isVi ? 'Thuê dịch vụ UAV (199.000đ/giờ)' : 'Hourly UAV service (199,000 VND/hr)'}</option>
                  </select>
                </label>
                <label>
                  <span>{isVi ? 'Mã đơn' : 'Reference'}</span>
                  <input className="mono" value={refCode} onChange={(e) => setRefCode(e.target.value)} required />
                </label>
                {tier === 'dedicated' ? (
                  <label>
                    <span>{isVi ? 'Số giờ thuê (1–6 giờ)' : 'Service hours (1–6 hr)'}</span>
                    <input
                      type="number"
                      className="mono"
                      min="1"
                      max="6"
                      step="1"
                      value={hours}
                      onChange={(e) => setHours(Math.max(1, Math.min(6, Math.round(Number(e.target.value) || 1))))}
                    />
                  </label>
                ) : (
                  <label>
                    <span>{isVi ? `Khối lượng: ${weight.toFixed(2)} kg` : `Weight: ${weight.toFixed(2)} kg`}</span>
                    <input type="range" min="0.1" max="1.1" step="0.05" value={weight} onChange={(e) => setWeight(parseFloat(e.target.value))} />
                  </label>
                )}
                <label>
                  <span>{isVi ? 'Hạn cần (HH:MM)' : 'Deadline'}</span>
                  <input type="time" className="mono" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
                </label>
                <label>
                  <span>{isVi ? 'Đi lấy từ trạm (phút)' : 'Pickup walk (min)'}</span>
                  <input type="number" className="mono" min="0" max="60" value={travel} onChange={(e) => setTravel(Number(e.target.value))} />
                </label>
              </div>

              {feedback && (
                <div role="status" className={`wx-hm-fb ${feedback.type}`}>
                  {feedback.type === 'ok' ? <CheckCircle2 size={15} /> : feedback.type === 'warn' ? <AlertTriangle size={15} /> : <XCircle size={15} />}
                  <span>{feedback.msg}</span>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="submit" disabled={quoting} className="btn btn-primary btn-sm">
                  {quoting ? '…' : isVi ? 'Tạo chuyến mô phỏng' : 'Simulate booking'}
                </button>
                <button type="button" className="btn btn-glass btn-sm" onClick={() => setRefCode('SHOP-MAI-01')}>
                  {isVi ? 'Thử chống trùng mã' : 'Test Duplicate'}
                </button>
              </div>
            </div>

            <div className="wx-hm-side">
              <div className="wx-hm-panel">
                <div className="mono lbl">{isVi ? 'CHỌN KHUNG ĐỦ ĐIỀU KIỆN' : 'ELIGIBLE WINDOWS'}</div>
                {slotEval.map((sl) => (
                  <button
                    type="button"
                    key={sl.id}
                    className={`wx-hm-slot ${slotId === sl.id ? 'sel' : ''}`}
                    onClick={() => setSlotId(sl.id)}
                  >
                    <div className="mono">
                      <strong>{sl.id}</strong> → {sl.arrival}
                    </div>
                    <span className={`tag ${sl.valid ? 'emerald' : 'red'}`}>
                      {sl.valid ? (isVi ? 'Có thể đặt' : 'Available') : (isVi ? 'Đã chặn' : 'Blocked')}
                    </span>
                  </button>
                ))}
                <div className="wx-hm-total mono">
                  <span>{isVi ? 'CƯỚC TẠM TÍNH' : 'EST. FARE'}</span>
                  <strong>{formatVnd(tier === 'pooled' ? 40000 : 199000 * hours)}</strong>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </Dialog>
  );
};

interface ContactModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, lang, onClose }) => {
  const isVi = lang === 'vi';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('partner');
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(false);

  const [reqId, setReqId] = useState<string | null>(null);
  const [formErr, setFormErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr(null);
    setSending(true);
    try {
      const res = await fetch('/api/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role, message: msg }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string; requestId?: string };
      if (!res.ok || !data.ok) {
        setFormErr(isVi ? data.error || 'Không thể gửi yêu cầu.' : 'Please check your information and try again.');
        return;
      }
      setReqId(data.requestId ?? null);
      setDone(true);
      setEmail('');
      setMsg('');
      setRole('partner');
    } catch {
      setFormErr(isVi ? 'Chưa gửi được yêu cầu. Hãy kiểm tra kết nối và thử lại.' : 'Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (!open) {
      if (done) setName('');
      setDone(false);
      setFormErr(null);
    }
  }, [open]);
  if (!open) return null;

  return (
    <Dialog label={isVi ? 'Liên hệ WingX' : 'Contact WingX'} onClose={onClose}>
      <div className="wx-contact-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wx-hm-head">
          <div>
            <span className="tag">{isVi ? 'Liên hệ hợp tác' : 'Partnerships'}</span>
            <h3 style={{ marginTop: 8, color: '#fff', fontSize: 22 }}>
              {isVi ? 'Trao đổi cùng WingX' : 'Connect with WingX Leadership'}
            </h3>
          </div>
          <button type="button" className="wx-modal-close" onClick={onClose} aria-label={isVi ? 'Đóng biểu mẫu' : 'Close contact form'}>
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div role="status" className="wx-hm-fb ok" style={{ padding: 20 }}>
            <CheckCircle2 size={20} />
            <div>
              <strong>{isVi ? 'Đã lưu yêu cầu liên hệ.' : 'Briefing request logged!'}</strong>
              <p style={{ fontSize: 13, marginTop: 4 }}>
                {isVi
                  ? `Cảm ơn ${name}. Mã yêu cầu của bạn là ${reqId}.`
                  : `Thank you ${name}. Your reference is ${reqId}.`}
              </p>
            </div>
          </div>
        ) : (
          <form className="wx-c-form" onSubmit={handleSend}>
            <label>{isVi ? 'Họ và tên' : 'Full name'}<input name="name" autoComplete="name" minLength={2} maxLength={100} value={name} onChange={(e) => setName(e.target.value)} required /></label>
            <label>Email<input type="email" name="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
            <label>{isVi ? 'Bạn là' : 'Your role'}<select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="partner">{isVi ? 'Đối tác doanh nghiệp / B2B' : 'Enterprise / Logistics Partner'}</option>
              <option value="investor">{isVi ? 'Nhà đầu tư / Chương trình ươm tạo' : 'Investor / Accelerator'}</option>
              <option value="advisor">{isVi ? 'Cố vấn hàng không & pháp lý' : 'Aviation / Legal Advisor'}</option>
              <option value="media">{isVi ? 'Báo chí & truyền thông' : 'Press / Media'}</option>
            </select></label>
            <label>{isVi ? 'Nội dung trao đổi (tùy chọn)' : 'Message (optional)'}<textarea maxLength={1000} rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
            <small>{isVi ? 'WingX lưu thông tin này để liên hệ về đề xuất của bạn.' : 'WingX stores these details to respond to your proposal.'}</small>
            {formErr && (
              <div role="alert" className="wx-hm-fb err">
                <XCircle size={15} />
                <span>{formErr}</span>
              </div>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={sending}>
              <Send size={13} />
              <span>{sending ? (isVi ? 'Đang gửi…' : 'SENDING...') : (isVi ? 'Gửi yêu cầu' : 'Send request')}</span>
            </button>
          </form>
        )}
      </div>
    </Dialog>
  );
};
