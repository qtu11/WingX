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
            <span>{isVi ? '06 • ĐỘI NGŨ SÁNG LẬP' : '06 • LEADERSHIP'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>Đội ngũ <span className="text-gradient">WingX — UEF.</span></>
            ) : (
              <>Built by <span className="text-gradient">WingX — UEF.</span></>
            )}
          </h2>
          <p className="wx-sec-sub">
            {isVi
              ? 'Kết hợp tư duy Tài chính, Quản trị dữ liệu và Vận hành chuỗi cung ứng — đồng hành cùng chuyên gia hàng không và pháp lý.'
              : 'Combining Finance, Data Systems, and Supply Chain expertise alongside aviation and regulatory advisors.'}
          </p>
        </div>

        <div ref={tg.ref} className={`wx-team-grid reveal d1 ${tg.visible ? 'in' : ''}`}>
          {FOUNDING_TEAM.map((m) => (
            <SpotlightCard key={m.name} className="wx-tm-card">
              <div className="wx-tm-avatar mono">{m.initials}</div>
              <h4>{m.name}</h4>
              <span className="wx-tm-role">{isVi ? m.roleVi : m.roleEn}</span>
              <span className="wx-tm-dept">{isVi ? m.deptVi : m.deptEn}</span>
              <span className="wx-tm-badge mono">{m.badge}</span>
            </SpotlightCard>
          ))}
        </div>

        {/* Dramatic Executive Closing Banner */}
        <div ref={cta.ref} className={`wx-cta-banner reveal d1 ${cta.visible ? 'in' : ''}`}>
          <img src="/images/team-control.jpg" alt="" className="wx-cta-bg" aria-hidden="true" />
          <div className="wx-cta-shade" aria-hidden="true" />
          <div className="wx-cta-inner">
            <div className="eyebrow">
              <span className="pulse-dot" />
              <span>{isVi ? 'PIONER 2026 • EXECUTIVE BRIEFING' : 'PIONER 2026 • EXECUTIVE BRIEFING'}</span>
            </div>
            <h2>
              {isVi
                ? 'Sẵn sàng kết nối không gian tầm thấp Việt Nam.'
                : 'Shaping Vietnam’s low-altitude logistics network.'}
            </h2>
            <p>
              {isVi
                ? 'Trải nghiệm trực tiếp hệ thống điều phối Mission Hub hoặc đặt lịch trao đổi riêng cùng đội ngũ sáng lập để nhận bộ hồ sơ đầy đủ.'
                : 'Experience the interactive Mission Hub demo or request a private briefing and full dossier from the founding team.'}
            </p>
            <div className="wx-cta-btns">
              <button type="button" className="btn btn-primary" onClick={onOpenHub}>
                <Play size={12} fill="currentColor" />
                <span>{isVi ? 'MỞ MISSION HUB DEMO' : 'LAUNCH MISSION HUB'}</span>
              </button>
              <button type="button" className="btn btn-glass" onClick={onOpenContact}>
                <span>{isVi ? 'ĐẶT LỊCH TRAO ĐỔI' : 'REQUEST BRIEFING'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
