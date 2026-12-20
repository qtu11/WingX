'use client';

import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Lang, MISSIONS, SERVICE_TIERS } from '../data/wingxData';
import { useScrollReveal } from '../hooks/useMotion';
import { SpotlightCard } from './SpotlightCard';
import './Sections.css';

interface MissionsSectionProps {
  lang: Lang;
  onOpenHubBooking: (tier: 'pooled' | 'dedicated' | 'partner') => void;
  onOpenContact: () => void;
}

export const MissionsSection: React.FC<MissionsSectionProps> = ({
  lang,
  onOpenHubBooking,
  onOpenContact,
}) => {
  const isVi = lang === 'vi';
  const head = useScrollReveal<HTMLDivElement>();
  const mg = useScrollReveal<HTMLDivElement>();
  const tg = useScrollReveal<HTMLDivElement>();

  return (
    <section id="missions" className="wx-section">
      <div className="container">
        <div ref={head.ref} className={`wx-sec-head reveal ${head.visible ? 'in' : ''}`}>
          <div className="eyebrow">
            <span>{isVi ? '04 • ỨNG DỤNG & GÓI DỊCH VỤ' : '04 • MISSIONS & SERVICES'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>Sẵn sàng cho mọi <span className="text-gradient">chặng bay đặc thù.</span></>
            ) : (
              <>Built for <span className="text-gradient">mission-critical corridors.</span></>
            )}
          </h2>
        </div>

        <div ref={mg.ref} className={`wx-missions-grid reveal d1 ${mg.visible ? 'in' : ''}`}>
          {MISSIONS.map((m) => (
            <SpotlightCard key={m.code} className="wx-ms-card">
              <div className="wx-ms-top">
                <span className="wx-ms-code mono">{m.code}</span>
                <span className={`tag ${m.tag === 'R&D MODULE' ? 'amber' : ''}`}>{m.tag}</span>
              </div>
              <h3>{isVi ? m.titleVi : m.titleEn}</h3>
              <p>{isVi ? m.descVi : m.descEn}</p>
            </SpotlightCard>
          ))}
        </div>

        {/* 3 Clean Public Service Tiers */}
        <div ref={tg.ref} className={`wx-tiers-grid reveal d2 ${tg.visible ? 'in' : ''}`}>
          {SERVICE_TIERS.map((tier) => (
            <SpotlightCard
              key={tier.id}
              className={`wx-tier-card ${tier.featured ? 'featured' : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: 20, color: '#fff' }}>
                  {isVi ? tier.nameVi : tier.nameEn}
                </h3>
                <span className={`tag ${tier.featured ? '' : tier.id === 'dedicated' ? 'amber' : 'emerald'}`}>
                  {isVi ? tier.badgeVi : tier.badgeEn}
                </span>
              </div>

              <div className="wx-tier-price">
                <strong className="mono">{isVi ? tier.priceVi : tier.priceEn}</strong>
                <span>{isVi ? tier.unitVi : tier.unitEn}</span>
              </div>

              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {isVi ? tier.descVi : tier.descEn}
              </p>

              <ul className="wx-tier-list">
                {(isVi ? tier.featuresVi : tier.featuresEn).map((feat) => (
                  <li key={feat}>
                    <Check size={15} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                <button
                  type="button"
                  className={`btn ${tier.featured ? 'btn-primary' : 'btn-glass'}`}
                  style={{ width: '100%' }}
                  onClick={() =>
                    tier.id === 'partner'
                      ? onOpenContact()
                      : onOpenHubBooking(tier.id as 'pooled' | 'dedicated')
                  }
                >
                  <span>
                    {tier.id === 'partner'
                      ? isVi ? 'LIÊN HỆ ĐỐI TÁC B2B' : 'CONTACT B2B TEAM'
                      : isVi ? 'ĐẶT THỬ TRÊN DEMO HUB' : 'TRY IN MISSION HUB'}
                  </span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
