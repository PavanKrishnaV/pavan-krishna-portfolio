import { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  life: number;
  hue: number;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  hue: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  r: number;
  hue: number;
}

interface DustParticle {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

interface CobaltTrailCanvasProps {
  className?: string;
  interactive?: boolean;
  intensity?: number;
}

/**
 * High-craft holographic light-trail & starfield canvas:
 * Pointer sweeps paint iridescent chromatic-dispersion ribbons (cyan -> cobalt -> violet)
 * with white-hot core filaments over drifting diagonal sun/cobalt beams and twinkling dust.
 */
export function CobaltTrailCanvas({
  className = '',
  interactive = true,
  intensity = 1,
}: CobaltTrailCanvasProps) {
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
    let rafId = 0;
    let time = 0;
    const trail: TrailPoint[] = [];
    const waves: Shockwave[] = [];
    const sparks: Spark[] = [];
    let dust: DustParticle[] = [];
    let lastX = -100;
    let lastY = -100;

    const seedDust = () => {
      const count = Math.min(72, Math.max(28, Math.floor((width * height) / 26000)));
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.5,
        alpha: Math.random() * 0.5 + 0.15,
        speed: Math.random() * 0.25 + 0.08,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedDust();
    };

    const pushPoint = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < -40 || y < -40 || x > width + 40 || y > height + 40) return;

      const vx = lastX < 0 ? 0 : x - lastX;
      const vy = lastY < 0 ? 0 : y - lastY;
      lastX = x;
      lastY = y;

      const dist = Math.hypot(vx, vy);
      const steps = Math.min(7, Math.max(1, Math.floor(dist / 10)));
      const hue = 192 + Math.sin(time * 2.2) * 38; // Cyan <-> electric blue <-> violet shift
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        trail.push({
          x: x - vx * (1 - t),
          y: y - vy * (1 - t),
          life: 1,
          hue: hue + t * 14,
        });
      }
      if (trail.length > 170) {
        trail.splice(0, trail.length - 170);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || prefersReduced) return;
      pushPoint(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      lastX = -100;
      lastY = -100;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive || prefersReduced) return;
      // Ignore clicks on buttons/links/inputs so UI stays crisp
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, canvas')) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;

      const baseHue = 192 + Math.sin(time * 2.4) * 38;
      waves.push({ x, y, r: 8, maxR: 230, life: 1, hue: baseHue });
      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
        const speed = 2.2 + Math.random() * 4.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          r: 1.4 + Math.random() * 2,
          hue: baseHue + (Math.random() - 0.5) * 65,
        });
      }
    };

    const draw = () => {
      time += 0.009;
      ctx.clearRect(0, 0, width, height);

      // Floating twinkling starfield dust
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.y -= d.speed;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
        const twinkle = 0.45 + 0.55 * Math.sin(time * 3.1 + d.phase);
        ctx.fillStyle = `rgba(220, 238, 255, ${(d.alpha * twinkle * intensity).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Drifting holographic diagonal beams (cyan-cobalt-violet)
      const drift = Math.sin(time * 0.68) * 58;
      const beams = [
        { x: width * 0.12 + drift, w: 260, c: `rgba(110, 224, 255, ${0.19 * intensity})` },
        { x: width * 0.48 - drift * 0.7, w: 340, c: `rgba(98, 122, 255, ${0.22 * intensity})` },
        { x: width * 0.84 + drift * 0.45, w: 220, c: `rgba(182, 134, 255, ${0.16 * intensity})` },
      ];
      beams.forEach((b) => {
        const grad = ctx.createLinearGradient(b.x - b.w, 0, b.x + b.w, height * 0.92);
        grad.addColorStop(0, 'rgba(58, 70, 230, 0)');
        grad.addColorStop(0.5, b.c);
        grad.addColorStop(1, 'rgba(58, 70, 230, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(b.x - b.w * 0.45, 0);
        ctx.lineTo(b.x + b.w * 0.5, 0);
        ctx.lineTo(b.x - b.w * 0.2, height);
        ctx.lineTo(b.x - b.w * 1.2, height);
        ctx.closePath();
        ctx.fill();
      });

      // Iridescent chromatic-dispersion light ribbon
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life -= 0.019;
        if (p.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const radius = (22 + (1 - p.life) * 68) * intensity;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        grad.addColorStop(0, `rgba(240, 250, 255, ${0.46 * p.life * intensity})`);
        grad.addColorStop(0.26, `hsla(${p.hue}, 100%, 72%, ${0.38 * p.life * intensity})`);
        grad.addColorStop(0.58, `hsla(${p.hue + 48}, 95%, 64%, ${0.18 * p.life * intensity})`);
        grad.addColorStop(1, 'rgba(30, 34, 192, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dual chromatic offset filament lines
      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
          if (dist > 95) continue;

          // Cyan split
          ctx.strokeStyle = `rgba(110, 245, 255, ${curr.life * 0.42 * intensity})`;
          ctx.lineWidth = 2.6 * curr.life;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(prev.x - 2, prev.y - 1);
          ctx.lineTo(curr.x - 2, curr.y - 1);
          ctx.stroke();

          // Violet split
          ctx.strokeStyle = `rgba(205, 138, 255, ${curr.life * 0.32 * intensity})`;
          ctx.beginPath();
          ctx.moveTo(prev.x + 2, prev.y + 1);
          ctx.lineTo(curr.x + 2, curr.y + 1);
          ctx.stroke();

          // White hot core
          ctx.strokeStyle = `rgba(255, 255, 255, ${curr.life * 0.72 * intensity})`;
          ctx.lineWidth = 1.6 * curr.life;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }

      // Click shockwave ripples
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.r += (w.maxR - w.r) * 0.085;
        w.life -= 0.022;
        if (w.life <= 0) {
          waves.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `hsla(${w.hue}, 100%, 76%, ${(w.life * 0.65 * intensity).toFixed(3)})`;
        ctx.lineWidth = 1.8 * w.life;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `hsla(${w.hue + 46}, 95%, 72%, ${(w.life * 0.42 * intensity).toFixed(3)})`;
        ctx.lineWidth = 1.1 * w.life;
        ctx.beginPath();
        ctx.arc(w.x, w.y, Math.max(2, w.r - 12), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Radial burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.026;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `hsla(${s.hue}, 100%, 82%, ${(s.life * intensity).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', onPointerMove, { passive: true });
    parent?.addEventListener('pointerdown', onPointerDown, { passive: true });
    parent?.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', onPointerMove);
      parent?.removeEventListener('pointerdown', onPointerDown);
      parent?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [interactive, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
