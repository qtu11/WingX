import React from 'react';

interface WingXLogoProps {
  compact?: boolean;
}

export const WingXLogo: React.FC<WingXLogoProps> = ({ compact = false }) => (
  <div className="wingx-logo" aria-label="WingX AI Unmanned Systems">
    <svg
      width={compact ? 34 : 40}
      height={compact ? 26 : 30}
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="wingx-logo-svg"
    >
      <defs>
        <linearGradient id="wxCyanL" x1="0" y1="0" x2="24" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38e8ff" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="wxCyanR" x1="48" y1="0" x2="24" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38e8ff" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      {/* Outer swept wings matching mockup emblem */}
      <path d="M2 5L19 14L22.5 23L9 19L2 5Z" fill="url(#wxCyanL)" />
      <path d="M46 5L29 14L25.5 23L39 19L46 5Z" fill="url(#wxCyanR)" />
      {/* Secondary lower wing feathers */}
      <path d="M8 21L21 24.5L17 32L8 21Z" fill="#0ea5e9" fillOpacity="0.88" />
      <path d="M40 21L27 24.5L31 32L40 21Z" fill="#0ea5e9" fillOpacity="0.88" />
      {/* Center diamond core */}
      <path d="M24 10L28 19L24 31L20 19L24 10Z" fill="#e0f9ff" />
    </svg>
    {!compact && (
      <div className="wingx-logo-text">
        <span className="wingx-wordmark">
          WING<span className="wingx-x">X</span>
        </span>
        <span className="wingx-sub">AI UNMANNED SYSTEMS</span>
      </div>
    )}
  </div>
);
