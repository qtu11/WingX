'use client';

import React, { useState } from 'react';
import { COMPLIANCE_BADGES, Lang, ROADMAP_STEPS } from '../data/wingxData';
import { useScrollReveal } from '../hooks/useMotion';
import './Sections.css';

interface RoadmapSectionProps {
  lang: Lang;
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ lang }) => {
  const isVi = lang === 'vi';
  const [selected, setSelected] = useState(0);
  const head = useScrollReveal<HTMLDivElement>();
  const body = useScrollReveal<HTMLDivElement>();

  return (
    <section id="roadmap" className="wx-section wx-roadmap-band">
      <img src="/images/mission-coastal.jpg" alt="" className="wx-rb-bg" aria-hidden="true" />
      <div className="wx-rb-fade" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div ref={head.ref} className={`wx-sec-head reveal ${head.visible ? 'in' : ''}`}>
          <div className="eyebrow">
            <span>{isVi ? '05 • LỘ TRÌNH & PHÁP LÝ' : '05 • ROADMAP & COMPLIANCE'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>Đi từng bước <span className="text-gradient">an toàn, đúng chuẩn.</span></>
            ) : (
              <>Scaling with <span className="text-gradient">discipline & compliance.</span></>
            )}
          </h2>
          <p className="wx-sec-sub">
            {isVi
              ? 'Mỗi chặng mở rộng chỉ được kích hoạt khi đáp ứng đầy đủ tiêu chuẩn an toàn bay, pháp lý và nhu cầu thực tế.'
              : 'Every stage advances only after passing verified safety, regulatory, and real-world demand gates.'}
          </p>
        </div>

        <div ref={body.ref} className={`reveal d1 ${body.visible ? 'in' : ''}`}>
          <div className="wx-timeline">
            {ROADMAP_STEPS.map((st, idx) => (
              <button
                key={st.step}
                type="button"
                className={`wx-tl-node ${selected === idx ? 'selected' : ''}`}
                onClick={() => setSelected(idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="wx-tl-step mono">{st.step}</span>
                  {st.active && <span className="tag emerald">{isVi ? 'ACTIVE' : 'ACTIVE'}</span>}
                </div>
                <span className="wx-tl-period mono">{isVi ? st.periodVi : st.periodEn}</span>
                <h4>{isVi ? st.titleVi : st.titleEn}</h4>
                <p>{isVi ? st.descVi : st.descEn}</p>
              </button>
            ))}
          </div>

          <div className="wx-comp-grid">
            {COMPLIANCE_BADGES.map((b) => (
              <div key={b.code} className="wx-comp-card">
                <span className="code mono">{b.code}</span>
                <strong>{isVi ? b.titleVi : b.titleEn}</strong>
                <p>{isVi ? b.descVi : b.descEn}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
