import { useEffect, useRef } from 'react';
import { scrollBus } from '../lib/scrollBus';

interface DotParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  seed: number;
  size: number;
  driftX: number;
  driftY: number;
}

/**
 * Interactive Dot-Matrix Wordmark ("hello") inspired by haoqi.design.
 * Solid crisp typography at rest that gently reacts to cursor proximity
 * and disintegrates into a structured dot-matrix particle grid on scroll.
 */
export function DotMatrixHeroWord({ word = 'hello' }: { word?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: DotParticle[] = [];
    let pointerX = -999;
    let pointerY = -999;
    let rafId = 0;
    let currentScrollRatio = 0;

    const sampleWord = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(120, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen rasterization to extract crisp dot-matrix positions
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      if (!octx) return;

      const fontSize = Math.min(width * 0.34, height * 0.92, 230);
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#ffffff';
      octx.font = `700 ${fontSize}px "Space Grotesk", "Instrument Sans", sans-serif`;
      octx.textAlign = 'left';
      octx.textBaseline = 'middle';
      octx.fillText(word, 2, height * 0.52);

      const img = octx.getImageData(0, 0, width, height).data;
      const step = width < 520 ? 5 : 6;
      const next: DotParticle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = img[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
            const rand = seed - Math.floor(seed);
            const rand2 = Math.abs(Math.cos(x * 0.07 + y * 0.09));
            next.push({
              homeX: x,
              homeY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              seed: rand,
              size: width < 520 ? 2.15 : 2.55,
              driftX: (rand - 0.5) * 260,
              driftY: (rand2 - 0.65) * 220 - 40,
            });
          }
        }
      }
      particles = next;
    };

    const unsubScroll = scrollBus.subscribe(({ scrollY }) => {
      const heroH = Math.max(1, window.innerHeight * 0.85);
      currentScrollRatio = Math.min(1, Math.max(0, scrollY / heroH));
    });

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointerX = -999;
      pointerY = -999;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const disintegrate = prefersReduced ? 0 : Math.pow(currentScrollRatio, 1.25);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const targetX = p.homeX + p.driftX * disintegrate;
        const targetY = p.homeY + p.driftY * disintegrate;

        // Cursor magnetic repulsion when near rest
        if (!prefersReduced && pointerX > -500) {
          const dx = p.x - pointerX;
          const dy = p.y - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < 72 && dist > 0.1) {
            const force = ((72 - dist) / 72) * 3.8;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Spring back to scroll-interpolated target
        p.vx += (targetX - p.x) * 0.14;
        p.vy += (targetY - p.y) * 0.14;
        p.vx *= 0.78;
        p.vy *= 0.78;
        p.x += p.vx;
        p.y += p.vy;

        const alpha = Math.max(0.08, 1 - disintegrate * 0.82);
        const radius = p.size * (0.85 + (1 - disintegrate) * 0.25);

        ctx.fillStyle =
          p.seed > 0.82 && disintegrate > 0.08
            ? `rgba(170, 195, 255, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;
        ctx.fillRect(p.x - radius * 0.5, p.y - radius * 0.5, radius, radius);
      }

      rafId = requestAnimationFrame(render);
    };

    let cancelled = false;
    let started = false;
    const waitAndInit = () => {
      if (cancelled || started) return;
      started = true;
      sampleWord();
      rafId = requestAnimationFrame(render);
    };

    const fallbackTimer = window.setTimeout(waitAndInit, 350);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(waitAndInit).catch(waitAndInit);
    } else {
      waitAndInit();
    }

    const onResize = () => sampleWord();
    window.addEventListener('resize', onResize);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      cancelAnimationFrame(rafId);
      unsubScroll();
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [word]);

  return (
    <div className="relative w-full select-none" aria-label={word}>
      <canvas
        ref={canvasRef}
        className="block h-[110px] w-full max-w-[720px] sm:h-[155px] md:h-[195px] lg:h-[225px]"
      />
    </div>
  );
}
