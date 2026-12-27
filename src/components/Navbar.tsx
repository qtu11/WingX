'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Globe2, Menu, X } from 'lucide-react';
import { Lang } from '../data/wingxData';
import { WingXLogo } from './WingXLogo';
import './Navbar.css';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onContact: () => void;
}

const sections = [
  { id: 'top', vi: 'Tổng quan', en: 'Overview' },
  { id: 'technology', vi: 'Công nghệ', en: 'Technology' },
  { id: 'fleet', vi: 'Đội bay', en: 'Aircraft' },
  { id: 'missions', vi: 'Dịch vụ', en: 'Services' },
  { id: 'roadmap', vi: 'Lộ trình', en: 'Roadmap' },
  { id: 'team', vi: 'Đội ngũ', en: 'Team' },
];

export function Navbar({ lang, onToggleLang, onContact }: NavbarProps) {
  const vi = lang === 'vi';
  const [active, setActive] = useState('top');
  const [menu, setMenu] = useState<'language' | 'mobile' | null>(null);
  const header = useRef<HTMLElement>(null);
  const globe = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => { document.documentElement.lang = lang }, [lang]);

  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id)!);
    const update = () => {
      header.current?.classList.toggle('scrolled', window.scrollY > 32);
      const current = nodes.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .35);
      setActive(current.at(-1)?.id ?? 'top');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const close = (ev: Event) => {
      if (!header.current?.contains(ev.target as Node)) setMenu(null);
    };
    const escape = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        (menu === 'language' ? globe : burger).current?.focus();
        setMenu(null);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
      document.removeEventListener('keydown', escape);
    };
  }, [menu]);

  const nav = (
    <nav aria-label={vi ? 'Điều hướng chính' : 'Main navigation'}>
      {sections.map(s => (
        <a key={s.id} href={'#' + s.id} onClick={() => setMenu(null)}
          aria-current={s.id === active ? 'location' : undefined}>{s[lang]}</a>
      ))}
    </nav>
  );

  return (
    <header className={'wx-nav' + (menu ? ' expanded' : '')} ref={header}>
      <div className="container wx-nav-inner">
        <a href="#top" onClick={() => setMenu(null)}><WingXLogo /></a>
        {nav}
        <div className="wx-nav-actions">
          <div className="wx-lang">
            <button ref={globe} aria-label={vi ? 'Ngôn ngữ' : 'Language'}
              aria-expanded={menu === 'language'} onClick={() => setMenu(menu === 'language' ? null : 'language')}>
              <Globe2 size={18} strokeWidth={1.7} /> {vi ? 'VI' : 'EN'} <ChevronDown size={14} />
            </button>
            {menu === 'language' && <div className="wx-lang-list">
              {(['vi','en'] as const).map(l => (
                <button key={l} lang={l} aria-pressed={lang === l} onClick={() => {
                  if (l !== lang) onToggleLang();
                  setMenu(null);
                  globe.current?.focus();
                }}>
                  {l === 'vi' ? 'Tiếng Việt' : 'English'} {l === lang && <Check size={16} />}
                </button>
              ))}
            </div>}
          </div>
          <button className="wx-contact" onClick={() => { setMenu(null); onContact(); }}>
            {vi ? 'Liên hệ' : 'Contact'} <ArrowUpRight size={18} />
          </button>
          <button className="wx-burger" ref={burger} aria-label="Menu" aria-expanded={menu === 'mobile'}
            onClick={() => setMenu(menu === 'mobile' ? null : 'mobile')}>
            {menu === 'mobile' ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu === 'mobile' && <div className="container wx-mobile">{nav}</div>}
    </header>
  );
}
