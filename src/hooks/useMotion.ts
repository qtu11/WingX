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

// The timeline runs independently of the illustrative aircraft speed.
export function useFlightProgress(running: boolean) {
  const [flight, setFlight] = useState({ progress: .42, outbound: true });
  const [play, setPlay] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const paused = !(play ?? !reduced);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function syncMotion() {
      setReduced(motion.matches);
      setPlay(null);
    }
    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => motion.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (!running || paused) return;
    let frame = 0;
    let last = performance.now();
    function advance(now: number) {
      if (now - last >= 32) {
        const delta = Math.min(now - last, 100) / 21500;
        last = now;
        setFlight(({ progress, outbound }) => progress >= 1
          ? { progress: 0, outbound: !outbound }
          : { progress: Math.min(1, progress + delta), outbound });
      }
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [running, paused]);

  function seek(progress: number) {
    setPlay(false);
    setFlight(state => ({ ...state, progress }));
  }
  return { ...flight, paused, toggle: () => setPlay(paused), seek };
}
