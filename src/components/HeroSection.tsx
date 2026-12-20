'use client';

import React, { useEffect, useState } from 'react';
import { Cpu, Compass, Network, Play, ArrowRight, Flame, ShieldCheck } from 'lucide-react';
import { Lang } from '../data/wingxData';
import { useTilt3D } from '../hooks/useMotion';
import { AmbientCanvas } from './AmbientCanvas';
import { SpotlightCard } from './SpotlightCard';
import './HeroSection.css';

interface HeroSectionProps {
  lang: Lang;
  onOpenHub: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenHub }) => {
  const isVi = lang === 'vi';
  const tilt = useTilt3D(5.5);
  const [tele, setTele] = useState({ alt: 108, spd: 68, hdg: 142 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setTele({
        alt: 105 + Math.floor(Math.random() * 7),
        spd: 65 + Math.floor(Math.random() * 8),
        hdg: 141 + Math.floor(Math.random() * 3),
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const metrics = [
    { lbl: isVi ? 'CỰ LY / LƯỢT' : 'LEG RANGE', val: '~10 KM' },
    { lbl: isVi ? 'TẢI MỤC TIÊU' : 'PAYLOAD', val: '3–5 KG' },
    { lbl: isVi ? 'TRẦN BAY AN TOÀN' : 'CEILING', val: '<120m' },
    { lbl: isVi ? 'MỤC TIÊU ĐÚNG HẸN' : 'TARGET SLA', val: '≥95%' },
  ];

  const caps = [
    {
      icon: Cpu,
      title: isVi ? 'AI ĐIỀU PHỐI THÔNG MINH' : 'EDGE AI ORCHESTRATION',
      desc: isVi
        ? 'Tối ưu lịch bay hai chiều theo giờ khách cần, tải thực, thời tiết và vùng trời được phép.'
        : 'Real-time 2-way dispatch balancing deadlines, payload, weather, and cleared airspace.',
      tag: isVi ? 'ĐA RÀNG BUỘC // TỰ ĐỘNG' : 'MULTI-CONSTRAINT // 2-WAY',
    },
    {
      icon: Compass,
      title: isVi ? 'GIÁM SÁT & AN TOÀN HITL' : 'SAFETY & HITL MONITOR',
      desc: isVi
        ? 'Telemetry trực tiếp dưới mốc 120m, cảnh báo vượt ngưỡng gió/pin và con người giữ quyền quyết định.'
        : 'Live <120m telemetry, automated anomaly holds, and certified human command authority.',
      tag: isVi ? 'CHUẨN NĐ 288/2025' : 'HUMAN-IN-THE-LOOP',
    },
    {
      icon: Network,
      title: isVi ? 'KẾT NỐI MỘT MÃ ĐƠN' : 'UNIFIED LOGISTICS API',
      desc: isVi
        ? 'Liên thông liền mạch từ đặt lịch, quầy niêm phong đến bàn giao và đối tác vận tải.'
        : 'Seamless end-to-end tracking linking mobile booking, stations, and partner carriers.',
      tag: isVi ? 'MỘT MÃ // TOÀN TRÌNH' : 'ONE CODE // END-TO-END',
    },
  ];

  return (
    <section id="top" className="wx-hero">
      <AmbientCanvas />
      <div className="wx-hero-aura" aria-hidden="true" />

      <div className="container wx-hero-inner">
        <div className="wx-hero-grid">
          {/* Left Copy */}
          <div className="wx-hero-copy">
            <div className="eyebrow">
              <span className="pulse-dot" />
              <span>
                {isVi
                  ? 'PROJECT WINGX • CẦN GIỜ ↔ THẠNH AN'
                  : 'PROJECT WINGX • AUTONOMOUS CORRIDOR'}
              </span>
            </div>

            <h1 className="wx-hero-title">
              <span className="text-gradient">
                {isVi ? 'HẠ TẦNG BAY' : 'AUTONOMOUS'}
              </span>
              <br />
              <span className="text-gradient">
                {isVi ? 'TỰ HÀNH TÍCH HỢP' : 'AIR LOGISTICS'}
              </span>
              <br />
              <span className="wx-hero-accent">
                {isVi ? 'TRÍ TUỆ NHÂN TẠO.' : 'INTELLIGENCE.'}
              </span>
            </h1>

            <p className="wx-hero-desc">
              {isVi
                ? 'Nền tảng điều phối logistics tầm thấp ứng dụng UAV & AI — kết nối liền mạch đất liền, xã đảo và mạng lưới giao nhận Việt Nam.'
                : 'Low-altitude logistics intelligence linking autonomous VTOL aircraft with ground fulfillment across Vietnam’s coastal corridors.'}
            </p>

            <div className="wx-hero-ctas">
              <button type="button" className="btn btn-primary" onClick={onOpenHub}>
                <Play size={12} fill="currentColor" />
                <span>{isVi ? 'TRẢI NGHIỆM MISSION HUB' : 'LAUNCH MISSION HUB'}</span>
              </button>
              <a href="#technology" className="btn btn-glass">
                <span>{isVi ? 'KHÁM PHÁ CÔNG NGHỆ' : 'EXPLORE PLATFORM'}</span>
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="wx-hero-stats">
              {metrics.map((m) => (
                <div key={m.lbl} className="wx-hs-item">
                  <span className="mono lbl">{m.lbl}</span>
                  <span className="mono val">{m.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Spatial 3D-Tilt Viewport */}
          <div
            className="wx-hero-stage"
            ref={tilt.ref}
            onMouseMove={tilt.handleMove}
            onMouseLeave={tilt.handleLeave}
          >
            <div className="wx-hud-card" style={{ transform: tilt.style.transform }}>
              <img
                src="/images/hero-uav.jpg"
                alt="WingX VTOL autonomous UAV over coastal strait"
                className="wx-hud-img"
              />
              <div
                className="wx-hud-specular"
                style={{
                  background: `radial-gradient(460px circle at ${tilt.style.glowX}% ${tilt.style.glowY}%, rgba(160,245,255,0.22), transparent 55%)`,
                }}
              />
              <div className="wx-hud-vignette" />
              <div className="wx-hud-scanline" />

              {/* Animated SVG trajectory arcs */}
              <svg className="wx-hud-svg" viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="heroArcGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.08" />
                    <stop offset="50%" stopColor="#22e0ff" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <path
                  d="M 40 385 Q 290 278 440 200 T 755 88"
                  fill="none"
                  stroke="url(#heroArcGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="8 6"
                  className="wx-flow-path"
                />
                <circle cx="440" cy="200" r="4.5" fill="#22e0ff" />
                <circle cx="440" cy="200" r="14" fill="none" stroke="#22e0ff" strokeOpacity="0.45" />
                <rect x="195" y="310" width="84" height="58" rx="4" fill="rgba(0,212,255,0.06)" stroke="#22e0ff" strokeOpacity="0.7" strokeWidth="1.4" />
                <line x1="410" y1="226" x2="279" y2="310" stroke="#22e0ff" strokeOpacity="0.42" strokeWidth="1.1" />
              </svg>

              {/* Minimal floating telemetry readout */}
              <div className="wx-hud-tele mono">
                <div><span>ALT</span><strong>{tele.alt}m</strong></div>
                <div><span>SPD</span><strong>{tele.spd} km/h</strong></div>
                <div><span>HDG</span><strong>{tele.hdg}° SE</strong></div>
                <div><span>AI</span><strong className="ok">ACTIVE</strong></div>
              </div>

              <div className="wx-hud-pill mono">
                <span className="pulse-dot" />
                <span>SIM // CG-TA-01</span>
              </div>

              <div className="wx-hud-lock mono">
                <ShieldCheck size={12} />
                <span>{isVi ? 'TRẠM B: THẠNH AN' : 'HUB B: THANH AN'}</span>
              </div>

              {/* Thermal Scan Inset locked onto actual hotspots */}
              <div className="wx-thermal-card">
                <img src="/images/thermal-scan.jpg" alt="Thermal infrared sensor preview" />
                <div className="wx-th-box b1" />
                <div className="wx-th-box b2" />
                <div className="wx-th-label mono">
                  <Flame size={10} />
                  <span>THERMAL // R&D</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Floating Spotlight Capability Cards */}
        <div className="wx-cap-grid">
          {caps.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <SpotlightCard key={cap.title} className={`wx-cap-card reveal in d${idx + 1}`}>
                <div className="wx-cap-inner">
                  <div className="wx-cap-ic">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>
                  <div className="wx-cap-txt">
                    <h3>{cap.title}</h3>
                    <p>{cap.desc}</p>
                    <span className="tag">{cap.tag}</span>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
