import { useEffect, useRef } from 'react';
import { scrollBus } from '../lib/scrollBus';

interface KineticRibbonProps {
  items: string[];
  variant?: 'cobalt' | 'surface';
  direction?: 1 | -1;
}

/**
 * Full-bleed kinetic typography ribbon whose speed and subtle skew react
 * continuously to Lenis scroll velocity for an electric editorial transition.
 */
export function KineticRibbon({
  items,
  variant = 'cobalt',
  direction = 1,
}: KineticRibbonProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const inner = innerRef.current;
    if (!track || !inner) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let offset = 0;
    let velocitySmooth = 0;
    let rafId = 0;

    const unsub = scrollBus.subscribe(({ velocity }) => {
      velocitySmooth += (velocity - velocitySmooth) * 0.14;
    });

    const step = () => {
      const halfWidth = inner.scrollWidth / 2 || 1;
      const boost = Math.min(26, Math.abs(velocitySmooth) * 0.85);
      offset += (0.7 + boost) * direction;

      if (offset >= halfWidth) offset -= halfWidth;
      if (offset < 0) offset += halfWidth;

      const skew = Math.max(-9, Math.min(9, -velocitySmooth * 0.25 * direction));
      inner.style.transform = `translate3d(${-offset}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      unsub();
    };
  }, [direction]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className={`relative overflow-hidden border-y select-none ${
        variant === 'cobalt'
          ? 'border-white/20 bg-[#14178f] py-3.5 text-white'
          : 'border-[var(--line)] bg-[var(--bg-elevated)] py-3 text-[var(--ink)]'
      }`}
    >
      <div
        ref={innerRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 font-mono-tech text-[11px] font-semibold tracking-[0.22em] uppercase"
          >
            <span>{item}</span>
            <span
              className={
                variant === 'cobalt'
                  ? 'text-[#73f2ff] opacity-90'
                  : 'text-[var(--accent)] opacity-85'
              }
            >
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
