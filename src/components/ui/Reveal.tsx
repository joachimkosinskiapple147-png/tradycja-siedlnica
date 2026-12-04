'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const VARIANT_CLS: Record<string, string> = {
  up: '',
  clip: 'reveal-var-clip',
  scale: 'reveal-var-scale',
  blur: 'reveal-var-blur',
  left: 'reveal-var-left',
  right: 'reveal-var-right',
};

export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
  variant = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
  variant?: 'up' | 'scale' | 'blur' | 'left' | 'right' | 'clip';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Na telefonie niższy próg = animacje odpalają się płynniej przy szybkim scrollu.
    const isCoarse = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // requestAnimationFrame wygładza start na 120Hz (iPhone ProMotion).
          requestAnimationFrame(() => setVisible(true));
          io.disconnect();
        }
      },
      { threshold: isCoarse ? 0.05 : 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Component = Tag as unknown as React.ElementType;
  return (
    <Component
      ref={ref}
      className={cn('reveal', VARIANT_CLS[variant] ?? '', visible && 'is-visible', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Component>
  );
}
