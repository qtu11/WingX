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
import './Modals.css';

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
  const [progress, setProgress] = useState(32);
  const [fwd, setFwd] = useState(true);
  const [alertState, setAlertState] = useState<'pending' | 'cleared' | 'escalated'>('pending');

  // Booking State
  const [dir, setDir] = useState<'A_TO_B' | 'B_TO_A'>('A_TO_B');
  const [tier, setTier] = useState<'pooled' | 'dedicated'>(initialTier);
  const [weight, setWeight] = useState(0.5);
  const [refCode, setRefCode] = useState('WX-DEMO-209');
  const [deadline, setDeadline] = useState('14:00');
  const [travel, setTravel] = useState(15);
  const [slotId, setSlotId] = useState('13:00');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'warn' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setTier(initialTier);
    }
  }, [open, initialTab, initialTier]);

  useEffect(() => {
    if (!open || hold || wind > 36) return;
    const t = window.setInterval(() => {
      setProgress((p) => {
        if (fwd) {
          if (p >= 95) { setFwd(false); return 95; }
          return p + 1.8;
        }
        if (p <= 5) { setFwd(true); return 5; }
        return p - 1.8;
      });
    }, 180);
    return () => window.clearInterval(t);
  }, [open, hold, wind, fwd]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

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
        valid: onTime && fits && weight <= 0.8 && !effectiveHold,
      };
    });
  }, [orders, dir, weight, maxReadyMin, tier, effectiveHold]);

  if (!open) return null;

  const chosen = slotEval.find((s) => s.id === slotId) ?? slotEval[0];
  const tt = progress / 100;
  const ux = (1 - tt) * (1 - tt) * 100 + 2 * (1 - tt) * tt * 360 + tt * tt * 620;
  const uy = (1 - tt) * (1 - tt) * 165 + 2 * (1 - tt) * tt * 72 + tt * tt * 138;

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
    if (!chosen.valid && weight <= 0.8) {
      setFeedback({
        type: 'err',
        msg: isVi
          ? 'Chuyến không đạt điều kiện hạn giờ, tải trọng hoặc đang tạm dừng an toàn.'
          : 'Slot unavailable due to deadline, payload cap, or safety hold.',
      });
      return;
    }

    const res = await fetch('/api/missions/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tier, weightKg: weight, refCode: clean, direction: dir }),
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

    const price = data.fareVnd ?? (tier === 'pooled' ? 55000 : 280000);
    const newOrder: DispatchOrder = {
      id: data.orderId || `${dir === 'A_TO_B' ? 'WX-CG-' : 'WX-TA-'}${1041 + orders.length}`,
      refCode: clean,
      direction: dir,
      service: tier,
      sender: 'Khách Demo',
      item: 'Kiện hỏa tốc',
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
        ? `Đặt chuyến thành công ${newOrder.id} (${formatVnd(price)}) — xác thực qua Next.js API.`
        : `Booked ${newOrder.id} (${formatVnd(price)}) — verified via Next.js API.`,
    });
  };

  return (
    <div className="wx-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="wx-hub-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wx-hm-head">
          <div className="wx-hm-tabs">
            <button type="button" className={tab === 'radar' ? 'active' : ''} onClick={() => setTab('radar')}>
              <Radio size={14} /> {isVi ? 'Live Radar & An toàn' : 'Live Radar & Safety'}
            </button>
            <button type="button" className={tab === 'booking' ? 'active' : ''} onClick={() => setTab('booking')}>
              <Package size={14} /> {isVi ? 'Đặt chuyến thông minh' : 'Smart Slot Booking'}
            </button>
          </div>
          <button type="button" className="wx-modal-close" onClick={onClose} aria-label="Close Mission Hub">
            <X size={18} />
          </button>
        </div>

        {tab === 'radar' ? (
          <div className="wx-hm-body">
            <div className="wx-hm-radar">
              <div className="wx-hm-rtop mono">
                <span>CG-TA-01 • ~10 KM • &lt;120m AGL</span>
                <span style={{ color: effectiveHold ? 'var(--red-400)' : 'var(--emerald-400)' }}>
                  {effectiveHold ? 'HOLD // GROUNDED' : fwd ? 'A → B NOMINAL' : 'B → A RETURN'}
                </span>
              </div>
              <svg viewBox="0 0 720 250">
                <path d="M 0 0 L 160 0 Q 185 110 140 190 L 175 250 L 0 250 Z" fill="#0b1f2c" stroke="rgba(56,189,248,0.28)" />
                <path d="M 575 85 Q 640 50 700 85 Q 725 145 705 205 Q 635 235 585 190 Z" fill="#0b1f2c" stroke="rgba(56,189,248,0.28)" />
                <path
                  d="M 100 165 Q 360 72 620 138"
                  fill="none"
                  stroke={effectiveHold ? 'rgba(248,113,113,0.2)' : 'rgba(34,224,255,0.16)'}
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 100 165 Q 360 72 620 138"
                  fill="none"
                  stroke={effectiveHold ? '#f87171' : '#22e0ff'}
                  strokeWidth="2.4"
                  strokeDasharray="8 6"
                  className={effectiveHold ? '' : 'wx-flow-path'}
                />
                <circle cx="100" cy="165" r="8" fill="#22e0ff" />
                <circle cx="620" cy="138" r="8" fill="#34d399" />
                <text x="100" y="198" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">
                  {isVi ? 'CẦN GIỜ (A)' : 'CAN GIO (A)'}
                </text>
                <text x="620" y="172" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">
                  {isVi ? 'THẠNH AN (B)' : 'THANH AN (B)'}
                </text>
                <g transform={`translate(${ux}, ${uy})`}>
                  <circle r="15" fill={effectiveHold ? 'rgba(248,113,113,0.2)' : 'rgba(34,224,255,0.22)'} />
                  <polygon points={fwd ? '-7,-5 10,0 -7,5 -3,0' : '7,-5 -10,0 7,5 3,0'} fill="#fff" />
                </g>
              </svg>
              <div className="wx-hm-ctrls">
                <div className="wx-hm-wind mono">
                  <Wind size={13} />
                  <span>{isVi ? `Gió: ${wind} km/h` : `Wind: ${wind} km/h`}</span>
                  <input type="range" min="6" max="48" value={wind} onChange={(e) => setWind(Number(e.target.value))} />
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${hold ? 'btn-success' : 'btn-danger'}`}
                  onClick={() => setHold((v) => !v)}
                >
                  {hold ? <PlayCircle size={13} /> : <PauseCircle size={13} />}
                  <span>{hold ? (isVi ? 'MỞ LẠI BAY' : 'RESUME') : (isVi ? 'DỪNG KHẨN CẤP' : 'HOLD')}</span>
                </button>
              </div>
            </div>

            <div className="wx-hm-side">
              <div className="wx-hm-panel">
                <div className="mono lbl">{isVi ? `CHUYẾN ĐANG THEO DÕI (${orders.length})` : `ACTIVE MISSIONS (${orders.length})`}</div>
                <div className="wx-hm-orders">
                  {orders.slice(0, 4).map((o) => (
                    <div key={o.id} className="wx-hm-ord">
                      <div>
                        <strong className="mono">{o.id}</strong>
                        <span>{o.direction === 'A_TO_B' ? 'A→B' : 'B→A'} • {o.slotTime} • {o.weightKg}kg</span>
                      </div>
                      <span className="tag emerald">{o.status === 'IN_FLIGHT' ? 'FLYING' : o.status === 'READY_PICKUP' ? 'READY' : 'QUEUED'}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="wx-hm-panel alert">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono lbl"><Flame size={12} /> VISION ALERT (R&D)</span>
                  <span className={`tag ${alertState === 'pending' ? 'amber' : alertState === 'escalated' ? 'red' : 'emerald'}`}>
                    {alertState.toUpperCase()}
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
                    <option value="pooled">{isVi ? 'Ghép hỏa tốc (55.000đ)' : 'Pooled (55,000 VND)'}</option>
                    <option value="dedicated">{isVi ? 'Chuyến riêng (280.000đ)' : 'Dedicated (280,000 VND)'}</option>
                  </select>
                </label>
                <label>
                  <span>{isVi ? 'Mã đơn (test trùng: SHOP-MAI-01)' : 'Ref (dup: SHOP-MAI-01)'}</span>
                  <input className="mono" value={refCode} onChange={(e) => setRefCode(e.target.value)} required />
                </label>
                <label>
                  <span>{isVi ? `Khối lượng: ${weight.toFixed(2)} kg` : `Weight: ${weight.toFixed(2)} kg`}</span>
                  <input type="range" min="0.1" max="1.1" step="0.05" value={weight} onChange={(e) => setWeight(parseFloat(e.target.value))} />
                </label>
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
                <div className={`wx-hm-fb ${feedback.type}`}>
                  {feedback.type === 'ok' ? <CheckCircle2 size={15} /> : feedback.type === 'warn' ? <AlertTriangle size={15} /> : <XCircle size={15} />}
                  <span>{feedback.msg}</span>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  {isVi ? 'ĐẶT CHUYẾN DEMO' : 'CONFIRM BOOKING'}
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
                      {sl.valid ? 'OK' : 'BLOCK'}
                    </span>
                  </button>
                ))}
                <div className="wx-hm-total mono">
                  <span>{isVi ? 'CƯỚC TẠM TÍNH' : 'EST. FARE'}</span>
                  <strong>{formatVnd(tier === 'pooled' ? 55000 : 280000)}</strong>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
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
  const [role, setRole] = useState('Đối tác doanh nghiệp / B2B');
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
        setFormErr(data.error || (isVi ? 'Không thể gửi yêu cầu.' : 'Request failed.'));
        return;
      }
      setReqId(data.requestId ?? null);
      setDone(true);
    } catch {
      setFormErr(isVi ? 'Lỗi kết nối API cục bộ.' : 'Local API error.');
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="wx-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="wx-contact-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wx-hm-head">
          <div>
            <span className="tag">{isVi ? 'EXECUTIVE BRIEFING' : 'EXECUTIVE BRIEFING'}</span>
            <h3 style={{ marginTop: 8, color: '#fff', fontSize: 22 }}>
              {isVi ? 'Kết nối đội ngũ sáng lập WingX' : 'Connect with WingX Leadership'}
            </h3>
          </div>
          <button type="button" className="wx-modal-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div className="wx-hm-fb ok" style={{ padding: 20 }}>
            <CheckCircle2 size={20} />
            <div>
              <strong>{isVi ? 'Đã ghi nhận lời mời trao đổi!' : 'Briefing request logged!'}</strong>
              <p style={{ fontSize: 13, marginTop: 4 }}>
                {isVi
                  ? `Cảm ơn ${name}. Mã tham chiếu: ${reqId ?? 'OK'}. Đội ngũ WingX sẽ phản hồi qua ${email}.`
                  : `Thank you ${name}. Ref: ${reqId ?? 'OK'}. We will follow up via ${email}.`}
              </p>
            </div>
          </div>
        ) : (
          <form className="wx-c-form" onSubmit={handleSend}>
            <input placeholder={isVi ? 'Họ và tên *' : 'Full name *'} value={name} onChange={(e) => setName(e.target.value)} required />
            <input type="email" placeholder={isVi ? 'Email công việc *' : 'Work email *'} value={email} onChange={(e) => setEmail(e.target.value)} required />
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option>{isVi ? 'Đối tác doanh nghiệp / B2B' : 'Enterprise / Logistics Partner'}</option>
              <option>{isVi ? 'Nhà đầu tư / Chương trình ươm tạo' : 'Investor / Accelerator'}</option>
              <option>{isVi ? 'Cố vấn hàng không & pháp lý' : 'Aviation / Legal Advisor'}</option>
              <option>{isVi ? 'Báo chí & truyền thông' : 'Press / Media'}</option>
            </select>
            <textarea rows={3} placeholder={isVi ? 'Nội dung trao đổi...' : 'How can we collaborate?'} value={msg} onChange={(e) => setMsg(e.target.value)} />
            {formErr && (
              <div className="wx-hm-fb err">
                <XCircle size={15} />
                <span>{formErr}</span>
              </div>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={sending}>
              <Send size={13} />
              <span>{sending ? (isVi ? 'ĐANG GỬI...' : 'SENDING...') : (isVi ? 'GỬI YÊU CẦU (API DEMO)' : 'SEND REQUEST (API DEMO)')}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
