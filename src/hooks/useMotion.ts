'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Fires once when element crosses into viewport for buttery scroll reveals.
 * Respects prefers-reduced-motion gracefully.
 */
export function useScrollReveal<T extends HTMLElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/**
 * Smooth 0..1 page scroll progress for top progress rail & subtle parallax.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0);
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return progress;
}

/**
 * GPU-accelerated mouse-tracking 3D tilt transform for hero spatial viewport.
 */
export function useTilt3D(maxDeg = 6) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<{
    transform: string;
    glowX: number;
    glowY: number;
  }>({
    transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)',
    glowX: 50,
    glowY: 35,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxDeg * 2;
    const rotX = -(py - 0.5) * maxDeg * 2;
    setStyle({
      transform: `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`,
      glowX: +(px * 100).toFixed(1),
      glowY: +(py * 100).toFixed(1),
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      glowX: 50,
      glowY: 35,
    });
  };

  return { ref, style, handleMove, handleLeave };
}

/**
 * Animates a numeric value smoothly when visible.
 */
export function useCountUp(target: number, active: boolean, duration = 900) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);

  return val;
}
