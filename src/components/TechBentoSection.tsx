'use client';

import React, { useEffect, useState } from 'react';
import { Wind, Flame, ShieldCheck, ArrowLeftRight, Share2, Radio } from 'lucide-react';
import { Lang } from '../data/wingxData';
import { useScrollReveal } from '../hooks/useMotion';
import { SpotlightCard } from './SpotlightCard';
import './Sections.css';

interface TechBentoSectionProps {
  lang: Lang;
}

export const TechBentoSection: React.FC<TechBentoSectionProps> = ({ lang }) => {
  const isVi = lang === 'vi';
  const head = useScrollReveal<HTMLDivElement>();
  const grid = useScrollReveal<HTMLDivElement>();

  // Mini live radar mode switcher
  const [mode, setMode] = useState<'cruise' | 'wind' | 'thermal'>('cruise');
  const [progress, setProgress] = useState(25);
  const [fwd, setFwd] = useState(true);
  // Optical vs Thermal interactive wipe slider
  const [wipe, setWipe] = useState(52);

  useEffect(() => {
    if (mode === 'wind') return;
    const t = window.setInterval(() => {
      setProgress((p) => {
        if (fwd) {
          if (p >= 94) { setFwd(false); return 94; }
          return p + 1.8;
        }
        if (p <= 6) { setFwd(true); return 6; }
        return p - 1.8;
      });
    }, 120);
    return () => window.clearInterval(t);
  }, [mode, fwd]);

  const tt = progress / 100;
  const ux = (1 - tt) * (1 - tt) * 80 + 2 * (1 - tt) * tt * 320 + tt * tt * 560;
  const uy = (1 - tt) * (1 - tt) * 145 + 2 * (1 - tt) * tt * 65 + tt * tt * 125;

  return (
    <section id="technology" className="wx-section">
      <div className="container">
        <div ref={head.ref} className={`wx-sec-head reveal ${head.visible ? 'in' : ''}`}>
          <div className="eyebrow">
            <span>{isVi ? '02 • CÔNG NGHỆ LÕI' : '02 • INTELLIGENCE CORE'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>Trí tuệ điều phối, <span className="text-gradient">an toàn từng giây bay.</span></>
            ) : (
              <>Orchestration intelligence, <span className="text-gradient">safety every second.</span></>
            )}
          </h2>
          <p className="wx-sec-sub">
            {isVi
              ? 'Kiến trúc phần mềm mô-đun tập trung vào lớp điều phối, thị giác nhiệt (R&D) và kết nối giao nhận — linh hoạt với nhiều cấu hình phương tiện UAV.'
              : 'Modular software stack owning dispatch intelligence, thermal R&D vision, and ground APIs — hardware-flexible by design.'}
          </p>
        </div>

        <div ref={grid.ref} className={`wx-bento reveal d1 ${grid.visible ? 'in' : ''}`}>
          {/* Bento 1 (Wide): Live Corridor Radar Preview */}
          <SpotlightCard className="wx-bento-card span-2">
            <div className="wx-bc-top">
              <div>
                <span className="tag"><Radio size={11} /> {isVi ? 'LIVE CORRIDOR SIM' : 'LIVE CORRIDOR SIM'}</span>
                <h3>{isVi ? 'Điều phối hành lang trực tuyến' : 'Real-Time Corridor Orchestration'}</h3>
              </div>
              <div className="wx-mode-pills">
                <button
                  type="button"
                  className={mode === 'cruise' ? 'active' : ''}
                  onClick={() => setMode('cruise')}
                >
                  {isVi ? 'Bay thường' : 'Cruise'}
                </button>
                <button
                  type="button"
                  className={mode === 'wind' ? 'active warn' : ''}
                  onClick={() => setMode('wind')}
                >
                  <Wind size={11} /> {isVi ? 'Gió lớn' : 'Wind Hold'}
                </button>
                <button
                  type="button"
                  className={mode === 'thermal' ? 'active amber' : ''}
                  onClick={() => setMode('thermal')}
                >
                  <Flame size={11} /> {isVi ? 'Điểm nhiệt' : 'Thermal'}
                </button>
              </div>
            </div>

            <div className="wx-mini-radar">
              <svg viewBox="0 0 640 210" aria-hidden="true">
                <defs>
                  <radialGradient id="bSea" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#0f4164" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#040b16" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="640" height="210" fill="url(#bSea)" />
                {[60, 120, 180].map((r) => (
                  <circle key={r} cx="320" cy="115" r={r} fill="none" stroke="rgba(56,189,248,0.09)" strokeDasharray="3 4" />
                ))}
                {mode === 'thermal' && (
                  <g>
                    <circle cx="370" cy="146" r="24" fill="rgba(251,146,60,0.22)" />
                    <circle cx="370" cy="146" r="9" fill="#fb923c" />
                    <circle cx="370" cy="146" r="26" fill="none" stroke="#fbbf24" strokeDasharray="3 3" />
                  </g>
                )}
                <path
                  d="M 80 145 Q 320 65 560 125"
                  fill="none"
                  stroke={mode === 'wind' ? 'rgba(248,113,113,0.2)' : 'rgba(34,224,255,0.16)'}
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <path
                  d="M 80 145 Q 320 65 560 125"
                  fill="none"
                  stroke={mode === 'wind' ? '#f87171' : '#22e0ff'}
                  strokeWidth="2.2"
                  strokeDasharray="7 6"
                  className={mode === 'wind' ? '' : 'wx-flow-path'}
                />
                <circle cx="80" cy="145" r="7" fill="#22e0ff" />
                <circle cx="560" cy="125" r="7" fill="#34d399" />
                <text x="80" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">
                  {isVi ? 'CẦN GIỜ' : 'CAN GIO'}
                </text>
                <text x="560" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">
                  {isVi ? 'THẠNH AN' : 'THANH AN'}
                </text>
                <g transform={`translate(${ux}, ${uy})`}>
                  <circle r="13" fill={mode === 'wind' ? 'rgba(248,113,113,0.22)' : 'rgba(34,224,255,0.24)'} />
                  <polygon points={fwd ? '-6,-4 9,0 -6,4 -2,0' : '6,-4 -9,0 6,4 2,0'} fill="#fff" />
                </g>
              </svg>
              <div className="wx-mr-caption mono">
                {mode === 'cruise'
                  ? isVi ? 'ALT 108m • 68 km/h • HÀNH LANG AN TOÀN' : 'ALT 108m • 68 km/h • CORRIDOR NOMINAL'
                  : mode === 'wind'
                  ? isVi ? 'GIÓ > 36 km/h • TỰ ĐỘNG GIỮ CHUYẾN CHỜ PHÊ DUYỆT' : 'WIND LIMIT • AUTO HOLD ACTIVE'
                  : isVi ? 'NGHI ĐIỂM NHIỆT • GẮN CỜ CHỜ CON NGƯỜI XÁC MINH' : 'HEAT ANOMALY • PENDING HUMAN REVIEW'}
              </div>
            </div>
          </SpotlightCard>

          {/* Bento 2: Optical / Thermal Interactive Wipe Slider */}
          <SpotlightCard className="wx-bento-card">
            <span className="tag amber"><Flame size={11} /> VISION ALERT • R&D</span>
            <h3>{isVi ? 'Quét quang học & ảnh nhiệt' : 'Optical / Thermal Fusion'}</h3>
            <div className="wx-wipe-box">
              <img src="/images/thermal-scan.jpg" alt="Thermal infrared view" className="wx-wipe-img" />
              <div className="wx-wipe-top" style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)` }}>
                <img src="/images/hero-uav.jpg" alt="Optical view" className="wx-wipe-img" />
              </div>
              <div className="wx-wipe-line" style={{ left: `${wipe}%` }}>
                <div className="wx-wipe-handle" />
              </div>
              <input
                type="range"
                min="8"
                max="92"
                value={wipe}
                onChange={(e) => setWipe(Number(e.target.value))}
                aria-label="Optical vs thermal comparison"
                className="wx-wipe-range"
              />
              <span className="wx-wl mono l">EO</span>
              <span className="wx-wl mono r">FLIR</span>
            </div>
            <p className="wx-bc-p">
              {isVi
                ? 'Kéo thanh trượt để so sánh lớp cảm biến — hỗ trợ cảnh báo sớm, không tự điều hướng.'
                : 'Drag to compare sensor layers — advisory alerts pending human check.'}
            </p>
          </SpotlightCard>

          {/* Bento 3: Two-Way Smart Pooling */}
          <SpotlightCard className="wx-bento-card">
            <span className="tag"><ArrowLeftRight size={11} /> AI SCHEDULER</span>
            <h3>{isVi ? 'Ghép đơn hai chiều' : '2-Way Smart Pooling'}</h3>
            <div className="wx-slots-demo mono">
              <div className="wx-sd-row">
                <span>A → B</span>
                <div className="pips"><i className="on" /><i className="on" /><i className="on" /></div>
                <span className="ok">3/3</span>
              </div>
              <div className="wx-sd-row">
                <span>B → A</span>
                <div className="pips"><i className="on g" /><i className="on g" /><i /></div>
                <span className="ok">2/3</span>
              </div>
            </div>
            <p className="wx-bc-p">
              {isVi
                ? 'Lọc bỏ chuyến trễ hạn khách cần và ghép chiều về để tối ưu từng lượt cất cánh.'
                : 'Rejects infeasible deadlines upfront and pairs return cargo automatically.'}
            </p>
          </SpotlightCard>

          {/* Bento 4: HITL Safety Shield */}
          <SpotlightCard className="wx-bento-card">
            <span className="tag emerald"><ShieldCheck size={11} /> HITL SAFETY</span>
            <h3>{isVi ? 'An toàn dưới 120m' : 'Human-in-the-Loop'}</h3>
            <div className="wx-shield-anim">
              <div className="ring r1" />
              <div className="ring r2" />
              <div className="core"><ShieldCheck size={24} /></div>
            </div>
            <p className="wx-bc-p">
              {isVi
                ? 'AI hỗ trợ phát hiện bất thường; quyền dừng và mở bay luôn thuộc nhân sự có thẩm quyền.'
                : 'AI flags anomalies early; certified humans hold final go/no-go authority.'}
            </p>
          </SpotlightCard>

          {/* Bento 5: One-Code Logistics API */}
          <SpotlightCard className="wx-bento-card">
            <span className="tag"><Share2 size={11} /> UNIFIED API</span>
            <h3>{isVi ? 'Một mã — Toàn hành trình' : 'One-Code Fulfillment'}</h3>
            <div className="wx-flow-nodes mono">
              <div className="nd">APP</div>
              <div className="ln"><i /></div>
              <div className="nd mid">HUB</div>
              <div className="ln"><i /></div>
              <div className="nd">B2B</div>
            </div>
            <p className="wx-bc-p">
              {isVi
                ? 'Liên thông đặt đơn, cân niêm phong, giao nhận và chống trùng mã tự động.'
                : 'Idempotent code tracking from booking and weighing through carrier sync.'}
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
