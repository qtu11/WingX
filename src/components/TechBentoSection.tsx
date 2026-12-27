'use client';

import React, { useState } from 'react';
import { Flame, ShieldCheck, ArrowLeftRight, Share2 } from 'lucide-react';
import { Lang } from '../data/wingxData';
import { FlightRadar } from './FlightRadar';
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

  const [mode, setMode] = useState<'cruise' | 'wind' | 'thermal'>('cruise');
  const [wipe, setWipe] = useState(52);

  return (
    <section id="technology" className="wx-section">
      <div className="container">
        <div ref={head.ref} className={`wx-sec-head reveal ${head.visible ? 'in' : ''}`}>
          <div className="eyebrow">
            <span>{isVi ? '02 / Công nghệ' : '02 / Technology'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>WingX điều phối <span className="text-gradient">chuyến bay ra sao?</span></>
            ) : (
              <>How does <span className="text-gradient">dispatch work?</span></>
            )}
          </h2>
          <p className="wx-sec-sub">
            {isVi
              ? 'Thử chuyển sang gió lớn để xem hệ thống tạm dừng chuyến, hoặc bật điểm nhiệt để xem cảnh báo cần người vận hành xác minh.'
              : 'Switch to high winds to see a flight hold, or try a heat alert that needs operator review.'}
          </p>
        </div>

        <div ref={grid.ref} className={`wx-bento reveal d1 ${grid.visible ? 'in' : ''}`}>
          <div id="radar" className="wx-radar-card">
            <FlightRadar lang={lang} mode={mode} wind={mode === 'wind' ? 42 : 18} onModeChange={setMode} />
          </div>

          {/* Bento 2: Optical / Thermal Interactive Wipe Slider */}
          <SpotlightCard className="wx-bento-card">
            <span className="tag amber"><Flame size={11} /> VISION ALERT • R&D</span>
            <h3>{isVi ? 'Quét quang học & ảnh nhiệt' : 'Optical / Thermal Fusion'}</h3>
            <div className="wx-wipe-box">
              <img loading="lazy" src="/images/thermal-scan.jpg" alt="Thermal infrared view" className="wx-wipe-img" />
              <div className="wx-wipe-top" style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)` }}>
                <img loading="lazy" src="/images/hero-uav.jpg" alt="Optical view" className="wx-wipe-img" />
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
            <h3>{isVi ? 'Phê duyệt chuyến bay' : 'Human-in-the-Loop'}</h3>
            <div className="wx-shield-anim">
              <div className="ring r1" />
              <div className="ring r2" />
              <div className="core"><ShieldCheck size={24} /></div>
            </div>
            <p className="wx-bc-p">
              {isVi
                ? 'AI cảnh báo bất thường. Người vận hành quyết định khi nào dừng hoặc tiếp tục chuyến.'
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
