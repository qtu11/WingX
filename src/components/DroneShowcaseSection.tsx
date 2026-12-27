'use client';

import React, { useState } from 'react';
import { DRONE_HOTSPOTS, Lang } from '../data/wingxData';
import { useScrollReveal } from '../hooks/useMotion';
import './Sections.css';

interface DroneShowcaseSectionProps {
  lang: Lang;
}

export const DroneShowcaseSection: React.FC<DroneShowcaseSectionProps> = ({ lang }) => {
  const isVi = lang === 'vi';
  const [activeId, setActiveId] = useState('pod');
  const head = useScrollReveal<HTMLDivElement>();
  const stage = useScrollReveal<HTMLDivElement>();

  const active = DRONE_HOTSPOTS.find((h) => h.id === activeId) ?? DRONE_HOTSPOTS[3];

  const specs = [
    { lbl: isVi ? 'CẤU HÌNH' : 'AIRFRAME', val: 'Hybrid VTOL' },
    { lbl: isVi ? 'TẢI HỮU ÍCH' : 'PAYLOAD', val: '3–5 KG' },
    { lbl: isVi ? 'CỰ LY / LƯỢT' : 'LEG RANGE', val: '~10 KM' },
    { lbl: isVi ? 'CHU KỲ VÒNG' : 'TURNAROUND', val: '60 MIN' },
    { lbl: isVi ? 'TRẦN KHAI THÁC' : 'ALTITUDE', val: '<120m AGL' },
  ];

  return (
    <section id="fleet" className="wx-section wx-drone-section">
      <div className="container">
        <div ref={head.ref} className={`wx-sec-head center reveal ${head.visible ? 'in' : ''}`}>
          <div className="eyebrow">
            <span>{isVi ? '03 / Đội bay dự kiến' : '03 / Proposed aircraft'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>Khám phá <span className="text-gradient">UAV chở hàng</span></>
            ) : (
              <>Explore the <span className="text-gradient">cargo aircraft</span></>
            )}
          </h2>
          <p className="wx-sec-sub">
            {isVi
              ? 'Chọn một điểm trên mẫu minh họa để xem chức năng của từng bộ phận.'
              : 'Select any pulsing hotspot on the aircraft to inspect the core systems designed for the coastal corridor.'}
          </p>
        </div>

        <div ref={stage.ref} className={`wx-drone-stage reveal d1 ${stage.visible ? 'in' : ''}`}>
          <div className="wx-drone-canvas">
            <div className="wx-aircraft">
              <img loading="lazy" src="/images/drone-cargo.jpg" alt="WingX VTOL autonomous delivery aircraft" />
              <div className="wx-drone-glow" aria-hidden="true" />

              {DRONE_HOTSPOTS.map((hs) => (
                <button
                  key={hs.id}
                  type="button"
                  className={`wx-hotspot ${activeId === hs.id ? 'active' : ''}`}
                  style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                  onClick={() => setActiveId(hs.id)}
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") setActiveId(hs.id); }}
                  aria-pressed={activeId === hs.id}
                  aria-label={isVi ? hs.titleVi : hs.titleEn}
                >
                  <span className="wx-hs-ring" />
                  <span className="wx-hs-core mono">{hs.code}</span>
                </button>
              ))}
            </div>
            <div className="wx-hs-card" key={active.id}>
              <div className="wx-hsc-top mono">
                <span className="tag">{active.spec}</span>
                <span>{active.code} / 04</span>
              </div>
              <h4>{isVi ? active.titleVi : active.titleEn}</h4>
              <p>{isVi ? active.descVi : active.descEn}</p>
            </div>
          </div>

          <div className="wx-spec-ribbon">
            {specs.map((s) => (
              <div key={s.lbl} className="wx-sr-item">
                <span className="mono lbl">{s.lbl}</span>
                <strong className="mono">{s.val}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
