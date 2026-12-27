'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowLeft, ArrowRight, ChevronsDown, Play } from 'lucide-react';
import { Lang } from '../data/wingxData';
import './HeroSection.css';

const scenes = [
  {
    image: 'wingx-flight.webp', href: '#vision',
    vi: {
      label: 'Nền tảng logistics tầm thấp',
      title: ['Giao hàng', 'bằng UAV'],
      body: 'WingX dùng AI để ghép đơn, lập lịch và điều phối máy bay không người lái giao hàng giữa đất liền và hải đảo.',
      action: 'Khám phá dự án',
    },
    en: {
      label: 'Low-altitude logistics platform',
      title: ['Delivery', 'by drone'],
      body: 'WingX uses AI to group parcels and coordinate drone flights between the mainland and island communities in both directions.',
      action: 'Explore WingX',
    },
  },
  {
    image: 'station-hub.jpg', href: '#missions',
    vi: {
      label: 'Trạm giao nhận ven biển',
      title: ['Hai bờ,', 'một mã đơn'],
      body: 'Từ khi cân và niêm phong kiện hàng tại trạm gửi đến lúc bàn giao ở trạm nhận, cả hai đầu tuyến cùng theo dõi một mã vận đơn.',
      action: 'Xem dịch vụ',
    },
    en: {
      label: 'Coastal stations',
      title: ['Two shores,', 'one code'],
      body: 'Both stations follow the same parcel ID from weighing and sealing at departure to pickup across the water.',
      action: 'View services',
    },
  },
  {
    image: 'team-control.jpg', href: '#technology',
    vi: {
      label: 'Trung tâm điều phối',
      title: ['AI đề xuất,', 'người duyệt'],
      body: 'WingX đối chiếu tải trọng, thời tiết và giờ nhận hàng để gợi ý lịch bay. Người điều phối quyết định khi nào cho phép cất cánh.',
      action: 'Xem công nghệ',
    },
    en: {
      label: 'Mission control',
      title: ['AI planning,', 'human call'],
      body: 'WingX checks payload, weather and delivery deadlines to suggest a schedule. A human operator decides whether to clear the flight.',
      action: 'See the platform',
    },
  },
];

function FlightPath({ vi, open }: { vi: boolean; open: () => void }) {
  return (
    <button className="flight-path" onClick={open}
      onPointerMove={e => {
        if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const bounds = e.currentTarget.getBoundingClientRect();
        const fraction = (e.clientX - bounds.left) / bounds.width;
        e.currentTarget.style.setProperty('--position', Math.min(92, Math.max(8, fraction * 100)) + '%');
      }}
      onPointerLeave={e => e.currentTarget.style.removeProperty('--position')}
      aria-label={vi ? 'Mô phỏng tuyến Cần Giờ – Thạnh An' : 'Simulate the Can Gio – Thanh An route'}>
      <svg viewBox="0 0 440 94" fill="none" aria-hidden="true">
        <path d="M10 81 Q198 -32 430 42" stroke="white" strokeWidth="1.6" strokeDasharray="6 6" className="flight-trail" />
        <path className="flight-marker" d="M-14 -8 14 0 -14 8 -9 0Z" fill="white" stroke="white" strokeLinejoin="round" strokeWidth="2" />
      </svg>
      <span className="shore shore-a"><i />{vi ? 'Cần Giờ' : 'Can Gio'}</span>
      <span className="shore shore-b"><i />{vi ? 'Thạnh An' : 'Thanh An'}</span>
    </button>
  );
}

export function HeroSection({ lang, onOpenHub }: {lang: Lang; onOpenHub: () => void}) {
  const vi = lang === 'vi';
  const [current, setCurrent] = useState(0);
  const touch = useRef<{x: number; y: number} | null>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const scene = scenes[current];
  const copy = scene[lang];
  const step = (direction: number) => setCurrent(i => (i + direction + scenes.length) % scenes.length);

  return (
    <section id="top" className="wx-hero" aria-label={vi ? 'Giới thiệu WingX' : 'About WingX'}
      onPointerMove={e => {
        if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const x = (e.clientX / window.innerWidth - .5) * -20;
        const y = (e.clientY / window.innerHeight - .5) * -14;
        if (backdrop.current) backdrop.current.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      }}
      onPointerLeave={() => { if (backdrop.current) backdrop.current.style.transform = ''; }}
      onTouchStart={e => {
        touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
      }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.6)) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}>
      <div className="hero-pan" ref={backdrop} aria-hidden="true">
        {scenes.map((s, index) => (
          <div key={s.image} className={'hero-view scene-' + index + (index === current ? ' visible' : '')}>
            <Image src={'/images/' + s.image} alt="" fill sizes="100vw" priority={index === 0}
              unoptimized={index === 0} />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="container hero-layout">
        <div className="hero-main">
          <div aria-live="polite" aria-atomic="true">
            <div key={current} className="hero-story">
              <div className="eyebrow">{copy.label}</div>
              <h1>{copy.title[0]}<br />{copy.title[1]}<span>.</span></h1>
              <p>{copy.body}</p>
            </div>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href={scene.href}>{copy.action}<ArrowDown size={19} /></a>
            <button onClick={onOpenHub} className="hero-play">
              <span><Play fill="currentColor" size={16} /></span>{vi ? 'Xem mô phỏng' : 'Try simulation'}
            </button>
          </div>
        </div>
        {!current && <FlightPath vi={vi} open={onOpenHub} />}
        <div className="hero-base">
          <div className="scene-control">
            <button aria-label={vi ? 'Cảnh trước' : 'Previous scene'} onClick={() => step(-1)}><ArrowLeft /></button>
            <button aria-label={vi ? 'Cảnh tiếp theo' : 'Next scene'} onClick={() => step(1)}><ArrowRight /></button>
            <span className="scene-count mono">0{current+1}
              <span><i style={{transform: 'scaleX(' + ((current + 1) / scenes.length) + ')'}} /></span>
              <b>0{scenes.length}</b>
            </span>
          </div>
          <a className="hero-scroll" href="#vision" aria-label={vi ? 'Cuộn để khám phá' : 'Scroll to explore'}>
            <span>{vi ? 'Cuộn để khám phá' : 'Scroll to explore'}</span><ChevronsDown size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
