'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Licznik premium: dobija do liczby gdy wejdzie w widok.
 * Rozumie formaty "1989", "35+", "~100", "3" (prefiks/sufiks zostają).
 */
export default function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return;
    const [, pre, numStr, suf] = m;
    const target = parseInt(numStr, 10);
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setText(value);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done.current) return;
        done.current = true;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          setText(`${pre}${Math.round(target * eased)}${suf}`);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{text}</span>;
}
