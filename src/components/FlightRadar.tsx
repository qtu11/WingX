'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowRight, Flame, Gauge, Maximize2, Minimize2, Mountain, Navigation,
  Pause, Play, Route, Wind,
} from 'lucide-react';
import type { Lang } from '../data/wingxData';
import { useFlightProgress } from '../hooks/useMotion';
import './FlightRadar.css';

type Mode = 'cruise' | 'wind' | 'thermal' | 'hold';

interface RadarProps {
  lang: Lang;
  mode: Mode;
  wind: number;
  onModeChange?: (mode: Exclude<Mode, 'hold'>) => void;
}

const scenarios = [
  { id: 'cruise', icon: Navigation, vi: 'Bay thường', en: 'Cruise' },
  { id: 'wind', icon: Wind, vi: 'Gió lớn', en: 'High wind' },
  { id: 'thermal', icon: Flame, vi: 'Điểm nhiệt', en: 'Thermal' },
] as const;

// Coordinates are relative to the two piers in the concept illustration.
const start = 166;
const end = 798;
const level = 199;
const lift = 130;
const middle = (start + end) / 2;

function Aircraft() {
  return (
    <svg viewBox="-26 -26 52 52" fill="currentColor" aria-hidden="true">
      <path d="M-6-23h5l8 19H14Q23-4 24 0Q23 4 14 4H7l-8 19h-5l4-19-13-2-4 9h-4l2-11-2-11h4l4 9 13-2z"/>
      {[-10,10].map(y => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M-12-1.2h24v2.4h-24z"/>
          <circle cx="-12" r="2.2"/><circle cx="12" r="2.2"/>
        </g>
      ))}
      <path d="M13-2q5 2 0 4l-3-1v-2z" fill="#11324a"/>
    </svg>
  );
}

export function FlightRadar({ lang, mode, wind, onModeChange }: RadarProps) {
  const vi = lang === 'vi';
  const host = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);
  const blocked = mode === 'wind' || mode === 'hold';
  const { progress, outbound, paused, toggle, seek } = useFlightProgress((visible || expanded) && !blocked);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (expanded) overlay.current?.showModal();
  }, [expanded]);

  const t = outbound ? progress : 1 - progress;
  const x = start + (end - start) * t;
  const y = level - 2 * lift * t * (1 - t);
  const angle = Math.atan2(2 * lift * (2 * t - 1), end - start) * 180 / Math.PI;
  const from = outbound ? start : end;
  const to = outbound ? end : start;
  // Split the curve at the aircraft so both legs meet exactly, even when scrubbing.
  const completed = `M${from} ${level} Q${(from + (middle - from) * progress).toFixed(2)} ${(level - lift * progress).toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  const remaining = `M${x.toFixed(2)} ${y.toFixed(2)} Q${(to + (middle - to) * (1 - progress)).toFixed(2)} ${(level - lift * (1 - progress)).toFixed(2)} ${to} ${level}`;
  const stations = [vi ? 'Cần Giờ' : 'Can Gio', vi ? 'Thạnh An' : 'Thanh An'];
  const distance = ((1 - progress) * 10).toFixed(1).replace('.', vi ? ',' : '.');
  const title = vi ? 'Theo dõi tuyến bay' : 'Flight tracker';
  const status = {
    wind: vi ? 'Dừng do gió lớn' : 'Wind hold',
    hold: vi ? 'Dừng khẩn cấp' : 'On hold',
    thermal: vi ? 'Cần xác minh điểm nhiệt' : 'Review heat alert',
    cruise: vi ? 'Đang bay' : 'In flight',
  }[mode];
  const pauseLabel = paused ? (vi ? 'Tiếp tục mô phỏng' : 'Resume playback') : (vi ? 'Tạm dừng mô phỏng' : 'Pause playback');
  const metrics = [
    { icon: Mountain, label: vi ? 'Độ cao' : 'Altitude', value: blocked ? '—' : '108', unit: 'm' },
    { icon: Gauge, label: vi ? 'Tốc độ' : 'Speed', value: blocked ? '0' : '68', unit: 'km/h' },
    { icon: Wind, label: vi ? 'Gió' : 'Wind', value: wind, unit: 'km/h' },
    { icon: Route, label: vi ? 'Còn lại' : 'To go', value: distance, unit: 'km' },
  ];

  function panel(full: boolean) {
    const expandLabel = full ? (vi ? 'Thu nhỏ' : 'Collapse') : (vi ? 'Phóng to bản đồ' : 'Expand map');
    return (
      <div className="flight-console" data-mode={mode} data-still={paused || blocked || (!visible && !full)}>
        {onModeChange && (
          <div className="flight-header">
            <div>
              <span className="flight-kicker mono">{vi ? 'Mô phỏng' : 'Simulation'} / 10 km</span>
              <h3>{title}</h3>
            </div>
            <div className="flight-modes" role="group" aria-label={vi ? 'Tình huống bay' : 'Scenario'}>
              {scenarios.map(({ id, icon: Icon, ...label }) => (
                <button key={id} aria-pressed={mode === id} onClick={() => onModeChange(id)}>
                  <Icon size={15} />{label[lang]}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flight-chart">
          <div className="flight-map">
            <div className="flight-scope" aria-hidden="true" />
            <svg className="flight-line" viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d={remaining} className="flight-next" />
              <path d={completed} className="flight-done" />
            </svg>
            {stations.map((name, i) => (
              <div key={name} className="flight-dock" style={{ left: (i ? end : start) / 10 + '%', top: level / 4 + '%' }}>
                <i /><span>{name}</span>
              </div>
            ))}
            <div className="flight-aircraft" style={{
              left: (x / 10).toFixed(3) + '%', top: (y / 4).toFixed(3) + '%',
              '--heading': (angle + (outbound ? 0 : 180)).toFixed(2) + 'deg',
            } as CSSProperties}>
              <Aircraft />
            </div>
            {mode === 'thermal' && <div className="flight-hot"><Flame size={18} /></div>}
            {mode === 'wind' && <div className="flight-gust"><Wind size={28} /></div>}
            <div className="flight-tools">
              <span role="status" className="flight-state"><i />{paused && mode === 'cruise' ? (vi ? 'Tạm dừng' : 'Paused') : status}</span>
              {!blocked && <button title={pauseLabel} aria-label={pauseLabel} onClick={toggle}>
                {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
              </button>}
              <button title={expandLabel} aria-label={expandLabel} onClick={() => {
                if (full) overlay.current?.close();
                else {
                  setExpanded(true);
                }
              }}>
                {full ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
            </div>
            <div className="flight-legend">
              <span className="mono">WX-01</span>
              <span>{outbound ? stations[0] : stations[1]} <ArrowRight size={14} /> {outbound ? stations[1] : stations[0]}</span>
              <span className="mono">{Math.round(progress * 100)}%</span>
            </div>
          </div>
          <div className="flight-scrubber" style={{ '--portion': (progress * 100).toFixed(2) + '%' } as CSSProperties}>
            <input type="range" min={0} max={100} value={Math.round(progress * 100)}
              aria-label={vi ? 'Vị trí trên chặng bay' : 'Flight progress'}
              aria-valuetext={Math.round(progress * 100) + '%'} disabled={blocked}
              onChange={e => seek(Number(e.target.value) / 100)} />
          </div>
          <div className="flight-readings">
            {metrics.map(({ icon: Icon, label, value, unit }) => (
              <div key={label}>
                <Icon size={19} strokeWidth={1.7} />
                <span>{label}</span>
                <strong>{value} <small>{unit}</small></strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flight-host" ref={host}>
      {panel(false)}
      <dialog ref={overlay} className="flight-large" aria-label={title} onCancel={e => e.stopPropagation()} onClose={() => setExpanded(false)}
        onClick={e => { if (e.target === overlay.current) overlay.current.close(); }}>
        {expanded && panel(true)}
      </dialog>
    </div>
  );
}
