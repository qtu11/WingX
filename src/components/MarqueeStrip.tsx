'use client';

import React from 'react';
import { MARQUEE_ITEMS } from '../data/wingxData';

export const MarqueeStrip: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="wx-marquee" aria-hidden="true">
      <div className="wx-marquee-track">
        {repeated.map((label, idx) => (
          <div key={idx} className="wx-marquee-item">
            <span className="wx-marquee-diamond" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
