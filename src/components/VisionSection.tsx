'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Lang } from '../data/wingxData';
import { useCountUp, useScrollReveal } from '../hooks/useMotion';
import { SpotlightCard } from './SpotlightCard';
import './Sections.css';

interface VisionSectionProps {
  lang: Lang;
  onOpenHub: () => void;
}

export const VisionSection: React.FC<VisionSectionProps> = ({ lang, onOpenHub }) => {
  const isVi = lang === 'vi';
  const r1 = useScrollReveal<HTMLDivElement>();
  const r2 = useScrollReveal<HTMLDivElement>();

  const postalCount = Math.round(useCountUp(87, r2.visible));
  const ecomCount = Math.round(useCountUp(31, r2.visible));
  const flightMin = Math.round(useCountUp(15, r2.visible));

  return (
    <section id="vision" className="wx-section">
      <div className="container">
        <div
          ref={r1.ref}
          className={`wx-vision-grid reveal ${r1.visible ? 'in' : ''}`}
        >
          <div className="wx-vision-copy">
            <div className="eyebrow">
              <span>{isVi ? '01 • TẦM NHÌN' : '01 • VISION'}</span>
            </div>
            <h2 className="wx-sec-title">
              {isVi ? (
                <>Đưa logistics qua biển lên <span className="text-gradient">tầm thấp thông minh.</span></>
              ) : (
                <>Elevating coastal logistics into <span className="text-gradient">intelligent airspace.</span></>
              )}
            </h2>
            <p className="wx-vision-lead">
              {isVi
                ? 'Không thay thế tàu thuyền hay bưu chính. WingX kết nối những chặng gấp bị chia cắt bởi thời gian chờ — biến một chuyến bay đơn lẻ thành dịch vụ lặp lại, an toàn và đáng tin cậy.'
                : 'Built to complement ferries and postal networks — turning isolated drone flights into repeatable, safe, scheduled express corridors.'}
            </p>
            <div className="wx-vision-cta">
              <button type="button" className="btn btn-glass" onClick={onOpenHub}>
                <span>{isVi ? 'XEM MÔ PHỎNG TUYẾN CẦN GIỜ – THẠNH AN' : 'PREVIEW CAN GIO – THANH AN CORRIDOR'}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          <div className="wx-vision-media">
            <div className="wx-vm-frame">
              <img src="/images/station-hub.jpg" alt="WingX coastal vertiport station at dusk" />
              <div className="wx-vm-overlay" />
              <div className="wx-vm-glass mono">
                <div className="top">
                  <span className="pulse-dot" />
                  <span>{isVi ? 'HÀNH LANG ĐẦU TIÊN' : 'FIRST CORRIDOR'}</span>
                </div>
                <strong>{isVi ? 'Cần Giờ ↔ Thạnh An' : 'Can Gio ↔ Thanh An'}</strong>
                <span className="sub">{isVi ? '~10 km eo biển • 2 trạm đồng bộ' : '~10 km strait • 2 synced hubs'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal High-Impact Metric Trio */}
        <div
          ref={r2.ref}
          className={`wx-vstats-grid reveal d1 ${r2.visible ? 'in' : ''}`}
        >
          <SpotlightCard className="wx-vs-card">
            <span className="mono lbl">{isVi ? 'MỤC TIÊU THỜI GIAN QUA BIỂN' : 'TARGET CROSSING TIME'}</span>
            <strong className="mono text-gradient">~{flightMin}p</strong>
            <span className="note">{isVi ? 'So với 30–50p đò + chờ khung giờ' : 'vs 30–50 min ferry + schedule wait'}</span>
          </SpotlightCard>
          <SpotlightCard className="wx-vs-card">
            <span className="mono lbl">{isVi ? 'QUY MÔ BƯU CHÍNH VN 2025' : 'VIETNAM POSTAL SECTOR 2025'}</span>
            <strong className="mono">{postalCount}.000 tỷ</strong>
            <span className="note">{isVi ? '4,2 tỷ bưu gửi • Nguồn: Bộ KH&CN' : '4.2B parcels • Source: MOST'}</span>
          </SpotlightCard>
          <SpotlightCard className="wx-vs-card">
            <span className="mono lbl">{isVi ? 'THƯƠNG MẠI ĐIỆN TỬ VN 2025' : 'VIETNAM E-COMMERCE 2025'}</span>
            <strong className="mono">${ecomCount}B</strong>
            <span className="note">{isVi ? '+25,5% YoY • Nguồn: Bộ Công Thương' : '+25.5% YoY • Source: MOIT'}</span>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
