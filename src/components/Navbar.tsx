'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, Radio } from 'lucide-react';
import { Lang } from '../data/wingxData';
import { WingXLogo } from './WingXLogo';
import { useScrollProgress } from '../hooks/useMotion';
import './Navbar.css';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenHub: () => void;
}

const NAV_ITEMS = [
  { href: '#vision', vi: 'TẦM NHÌN', en: 'VISION' },
  { href: '#technology', vi: 'CÔNG NGHỆ', en: 'TECHNOLOGY' },
  { href: '#fleet', vi: 'ĐỘI BAY', en: 'FLEET' },
  { href: '#missions', vi: 'ỨNG DỤNG', en: 'MISSIONS' },
  { href: '#roadmap', vi: 'LỘ TRÌNH', en: 'ROADMAP' },
  { href: '#team', vi: 'ĐỘI NGŨ', en: 'TEAM' },
];

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenHub }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scroll-rail" aria-hidden="true">
        <div
          className="scroll-rail-fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className={`wx-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container wx-nav-inner">
          <a href="#top" className="wx-nav-brand" onClick={() => setMobileOpen(false)}>
            <WingXLogo />
          </a>

          <nav className="wx-nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="wx-nav-link">
                {lang === 'vi' ? item.vi : item.en}
              </a>
            ))}
          </nav>

          <div className="wx-nav-actions">
            <button type="button" className="btn btn-primary btn-sm wx-hub-btn" onClick={onOpenHub}>
              <Radio size={12} />
              <span>{lang === 'vi' ? 'MISSION HUB' : 'MISSION HUB'}</span>
            </button>

            <button
              type="button"
              className="wx-lang-btn mono"
              onClick={onToggleLang}
              aria-label="Toggle language"
            >
              <span className={lang === 'vi' ? 'on' : ''}>VN</span>
              <span className="sep">/</span>
              <span className={lang === 'en' ? 'on' : ''}>EN</span>
            </button>

            <button
              type="button"
              className="wx-burger"
              aria-label="Open menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="wx-mobile-drawer">
            <div className="container wx-mobile-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="wx-mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {lang === 'vi' ? item.vi : item.en}
                </a>
              ))}
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 10 }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenHub();
                }}
              >
                <Radio size={14} />
                <span>{lang === 'vi' ? 'MỞ MISSION HUB DEMO' : 'LAUNCH MISSION HUB'}</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
