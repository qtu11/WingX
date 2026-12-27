'use client';

import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { FOUNDING_TEAM, Lang } from '../data/wingxData';
import { useScrollReveal } from '../hooks/useMotion';
import { SpotlightCard } from './SpotlightCard';
import './Sections.css';

interface TeamSectionProps {
  lang: Lang;
  onOpenHub: () => void;
  onOpenContact: () => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({
  lang,
  onOpenHub,
  onOpenContact,
}) => {
  const isVi = lang === 'vi';
  const head = useScrollReveal<HTMLDivElement>();
  const tg = useScrollReveal<HTMLDivElement>();
  const cta = useScrollReveal<HTMLDivElement>();

  return (
    <section id="team" className="wx-section">
      <div className="container">
        <div ref={head.ref} className={`wx-sec-head center reveal ${head.visible ? 'in' : ''}`}>
          <div className="eyebrow">
            <span>{isVi ? '06 / Đội ngũ sáng lập' : '06 / Founding team'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>Những người xây dựng <span className="text-gradient">WingX</span></>
            ) : (
              <>Built by <span className="text-gradient">WingX — UEF.</span></>
            )}
          </h2>
          <p className="wx-sec-sub">
            {isVi
              ? 'WingX là dự án PIONER 2026 của nhóm sinh viên Trường Đại học Kinh tế – Tài chính TP.HCM (UEF).'
              : 'WingX is a PIONER 2026 project by students at the University of Economics and Finance in Ho Chi Minh City.'}
          </p>
        </div>

        <div ref={tg.ref} className={`wx-team-grid reveal d1 ${tg.visible ? 'in' : ''}`}>
          {FOUNDING_TEAM.map((m) => (
            <SpotlightCard key={m.name} className="wx-tm-card">
              <div className="wx-tm-portrait">
                {m.avatar ? (
                  <img
                    src={m.avatar}
                    alt={m.name}
                    width={480}
                    height={600}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="wx-tm-fallback mono">{m.initials}</span>
                )}
              </div>
              <div className="wx-tm-body">
                <span className="wx-tm-role">{isVi ? m.roleVi : m.roleEn}</span>
                <h4>{m.name}</h4>
                <span className="wx-tm-dept">{isVi ? m.deptVi : m.deptEn}</span>
                <span className="wx-tm-badge mono">{m.badge}</span>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Dramatic Executive Closing Banner */}
        <div ref={cta.ref} className={`wx-cta-banner reveal d1 ${cta.visible ? 'in' : ''}`}>
          <img loading="lazy" src="/images/team-control.jpg" alt="" className="wx-cta-bg" aria-hidden="true" />
          <div className="wx-cta-shade" aria-hidden="true" />
          <div className="wx-cta-inner">
            <div className="eyebrow">
              <span className="pulse-dot" />
              <span>{isVi ? 'PIONER 2026 • EXECUTIVE BRIEFING' : 'PIONER 2026 • EXECUTIVE BRIEFING'}</span>
            </div>
            <h2>
              {isVi
                ? 'Cùng WingX thử nghiệm tuyến đầu tiên'
                : 'Shaping Vietnam’s low-altitude logistics network.'}
            </h2>
            <p>
              {isVi
                ? 'Chúng tôi muốn lắng nghe các cửa hàng, đơn vị vận chuyển và đối tác UAV có nhu cầu giao nhận giữa Cần Giờ và Thạnh An.'
                : 'We would like to hear from local shops, carriers and UAV operators interested in the Can Gio – Thanh An route.'}
            </p>
            <div className="wx-cta-btns">
              <button type="button" className="btn btn-primary" onClick={onOpenHub}>
                <Play size={12} fill="currentColor" />
                <span>{isVi ? 'Xem mô phỏng' : 'Try simulation'}</span>
              </button>
              <button type="button" className="btn btn-glass" onClick={onOpenContact}>
                <span>{isVi ? 'Liên hệ hợp tác' : 'Get in touch'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
