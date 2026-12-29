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
            <span>{isVi ? '04 / Dịch vụ dự kiến' : '04 / Proposed services'}</span>
          </div>
          <h2 className="wx-sec-title">
            {isVi ? (
              <>Ứng dụng của <span className="text-gradient">WingX</span></>
            ) : (
              <>How <span className="text-gradient">WingX can help</span></>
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

        <div className="wx-fares">
          <h3>{isVi ? 'Gói dịch vụ & Bảng giá' : 'Services & Pricing'}</h3>
          <p>{isVi ? 'Đa dạng gói cước theo đơn và theo giờ để tối ưu khai thác đội bay. Mức phí dùng cho mô phỏng, chưa nhận đơn thương mại.' : 'Flexible per-order and hourly service plans to diversify fleet utilization. Illustrative fares for simulation only.'}</p>
        </div>
        <div ref={tg.ref} className={`wx-tiers-grid reveal d2 ${tg.visible ? 'in' : ''}`}>
          {SERVICE_TIERS.map((tier) => (
            <SpotlightCard
              key={tier.id}
              className={`wx-tier-card ${tier.featured ? 'featured' : ''}`}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: 20 }}>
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

              <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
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
                      ? isVi ? 'Trao đổi hợp tác' : 'Contact our team'
                      : tier.id === 'dedicated'
                      ? isVi ? 'Thử đặt dịch vụ' : 'Simulate service'
                      : isVi ? 'Thử đặt đơn' : 'Simulate order'}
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
