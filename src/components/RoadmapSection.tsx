'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Lang, ROADMAP_STEPS } from '../data/wingxData';
import { useScrollReveal } from '../hooks/useMotion';
import './Sections.css';

export function RoadmapSection({ lang }: { lang: Lang }) {
  const vi = lang === 'vi';
  const [selected, setSelected] = useState(0);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const stage = ROADMAP_STEPS[selected];
  return (
    <section id="roadmap" className="wx-section wx-roadmap-band">
      <Image src="/images/mission-coastal.jpg" alt="" fill sizes="100vw" />
      <div className="wx-rb-fade" />
      <div ref={ref} className={'container reveal ' + (visible ? 'in' : '')}>
        <div className="eyebrow">{vi ? '05 / Lộ trình' : '05 / Roadmap'}</div>
        <h2 className="wx-sec-title">{vi ? 'Từ khảo sát đến vận hành' : 'From field study to service'}</h2>
        <div className="wx-timeline">
          {ROADMAP_STEPS.map((st, idx) => (
            <button key={st.step} type="button" aria-pressed={idx === selected}
              onClick={() => setSelected(idx)}>
              <span className="mono">{st.step}</span>
              {vi ? st.periodVi : st.periodEn}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <div key={stage.step} className="wx-progress-detail">
            <h3>{vi ? stage.titleVi : stage.titleEn}</h3>
            <p>{vi ? stage.descVi : stage.descEn}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
