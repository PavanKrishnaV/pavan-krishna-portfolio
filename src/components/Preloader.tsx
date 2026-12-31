import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IDENTITY } from '../data/portfolio';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 680;
    let rafId = 0;
    let hideTimer: number | undefined;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setPercent(Math.round(p * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        hideTimer = window.setTimeout(() => setVisible(false), 120);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
          className="cobalt-stage cobalt-grid fixed inset-0 z-[100] flex flex-col justify-between p-6 text-white sm:p-10"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.18em] uppercase text-white/80">
            <span>{IDENTITY.shortMark}</span>
            <span>INITIALIZING STAGE</span>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-display text-[clamp(3rem,10vw,7.5rem)] font-semibold leading-none tracking-[-0.04em]">
              {String(percent).padStart(3, '0')}
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-white/75">
              % LOADED
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
