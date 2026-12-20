'use client';

import React from 'react';
import { Lang } from '../data/wingxData';
import { WingXLogo } from './WingXLogo';
import './Sections.css';

interface FooterProps {
  lang: Lang;
  onOpenHub: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenHub, onOpenContact }) => {
  const isVi = lang === 'vi';
  return (
    <footer className="wx-footer">
      <div className="container">
        <div className="wx-footer-grid">
          <div className="wx-footer-brand">
            <WingXLogo />
            <p>
              {isVi
                ? 'Nền tảng điều phối logistics tầm thấp ứng dụng UAV và AI. Dự án khởi nghiệp PIONER 2026 — Đại học Kinh tế – Tài chính TP.HCM (UEF).'
                : 'Intelligent low-altitude UAV logistics orchestration platform. PIONER 2026 venture by UEF Ho Chi Minh City.'}
            </p>
          </div>

          <div className="wx-footer-col">
            <h5>{isVi ? 'NỀN TẢNG' : 'PLATFORM'}</h5>
            <a href="#vision">{isVi ? 'Tầm nhìn' : 'Vision'}</a>
            <a href="#technology">{isVi ? 'Công nghệ AI' : 'Intelligence'}</a>
            <a href="#fleet">{isVi ? 'Đội bay WingX' : 'Aircraft'}</a>
            <button type="button" onClick={onOpenHub}>Mission Hub Demo</button>
          </div>

          <div className="wx-footer-col">
            <h5>{isVi ? 'VẬN HÀNH' : 'OPERATIONS'}</h5>
            <a href="#missions">{isVi ? 'Ứng dụng' : 'Missions'}</a>
            <a href="#roadmap">{isVi ? 'Lộ trình 5 giai đoạn' : 'Roadmap'}</a>
            <a href="#roadmap">{isVi ? 'Tuân thủ NĐ 288/2025' : 'Compliance'}</a>
          </div>

          <div className="wx-footer-col">
            <h5>{isVi ? 'KẾT NỐI' : 'CONNECT'}</h5>
            <a href="#team">{isVi ? 'Đội ngũ sáng lập' : 'Team'}</a>
            <button type="button" onClick={onOpenContact}>
              {isVi ? 'Đặt lịch trao đổi' : 'Request Briefing'}
            </button>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              {isVi ? 'Cần Giờ – TP.HCM' : 'Can Gio – HCMC, VN'}
            </span>
          </div>
        </div>

        <div className="wx-footer-bottom">
          <span>© 2026 WingX — AI Unmanned Systems.</span>
          <span className="mono" style={{ fontSize: 11 }}>
            {isVi
              ? 'Hình ảnh & telemetry trên website mang tính minh họa khái niệm.'
              : 'Concept visuals & simulated telemetry for executive demonstration.'}
          </span>
        </div>
      </div>
    </footer>
  );
};
