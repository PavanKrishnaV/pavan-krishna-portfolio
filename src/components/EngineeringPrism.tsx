import { useEffect, useRef } from 'react';
import { scrollBus } from '../lib/scrollBus';
import { soundEngine } from '../lib/sound';

/**
 * Upgraded interactive holographic Engineering Prism:
 * Double-shell octahedron + inner glowing cube + chromatic RGB-offset wireframe echo
 * + orbital telemetry nodes + click-to-spin burst impulse!
 */
export function EngineeringPrism() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 360;
    let height = 360;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let time = 0;
    let spinBoost = 0;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let scrollAngle = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(220, rect.width);
      height = Math.max(220, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const cubeVerts: [number, number, number][] = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const cubeEdges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    const octVerts: [number, number, number][] = [
      [0, 1.5, 0], [0, -1.5, 0],
      [1.5, 0, 0], [-1.5, 0, 0],
      [0, 0, 1.5], [0, 0, -1.5],
    ];
    const octEdges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    const project = (
      v: [number, number, number],
      rx: number,
      ry: number,
      scale: number
    ): [number, number, number] => {
      const [x0, y0, z0] = v;
      const x1 = x0 * Math.cos(ry) - z0 * Math.sin(ry);
      const z1 = x0 * Math.sin(ry) + z0 * Math.cos(ry);
      const y2 = y0 * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = y0 * Math.sin(rx) + z1 * Math.cos(rx);
      const depth = 4.2 / (4.2 - z2);
      return [width / 2 + x1 * scale * depth, height / 2 + y2 * scale * depth, z2];
    };

    const unsubScroll = scrollBus.subscribe(({ scrollY }) => {
      scrollAngle = scrollY * 0.0025;
    });

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetTiltY = nx * 1.1;
      targetTiltX = ny * 0.85;
    };

    const onClick = () => {
      soundEngine.playChime(true);
      spinBoost = Math.min(0.18, spinBoost + 0.09);
    };

    const draw = () => {
      if (!prefersReduced) {
        time += 0.008 + spinBoost;
        spinBoost *= 0.94;
      }
      tiltX += (targetTiltX - tiltX) * 0.07;
      tiltY += (targetTiltY - tiltY) * 0.07;

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const baseScale = Math.min(width, height) * 0.255;

      // Iridescent holographic halo
      const halo = ctx.createRadialGradient(cx, cy, baseScale * 0.1, cx, cy, baseScale * 1.95);
      halo.addColorStop(0, 'rgba(130, 240, 255, 0.34)');
      halo.addColorStop(0.35, 'rgba(122, 134, 255, 0.24)');
      halo.addColorStop(0.68, 'rgba(195, 118, 255, 0.12)');
      halo.addColorStop(1, 'rgba(30, 34, 192, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseScale * 1.95, 0, Math.PI * 2);
      ctx.fill();

      // Tilted equatorial orbit ellipse
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.18);
      ctx.strokeStyle = 'rgba(120, 242, 255, 0.38)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, baseScale * 1.66, baseScale * 0.52, 0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(210, 145, 255, 0.3)';
      ctx.beginPath();
      ctx.ellipse(0, 0, baseScale * 1.66, baseScale * 0.52, -0.55, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Concentric HUD calibration ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, baseScale * 1.56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cardinal ticks
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + time * 0.22;
        const r1 = baseScale * (i % 2 === 0 ? 1.64 : 1.7);
        const r2 = baseScale * 1.8;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.78)' : 'rgba(140, 245, 255, 0.5)';
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }

      const rx = 0.55 + time * 0.72 + tiltX + scrollAngle * 0.5;
      const ry = time * 0.96 + tiltY + scrollAngle;

      // Chromatic RGB echo behind octahedron
      const echoCyan = octVerts.map((v) => project(v, -rx * 0.7, ry * 0.85 - 0.08, baseScale * 0.97));
      ctx.strokeStyle = 'rgba(105, 244, 255, 0.42)';
      ctx.lineWidth = 1;
      octEdges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(echoCyan[a][0], echoCyan[a][1]);
        ctx.lineTo(echoCyan[b][0], echoCyan[b][1]);
        ctx.stroke();
      });

      const echoViolet = octVerts.map((v) => project(v, -rx * 0.7, ry * 0.85 + 0.08, baseScale * 0.97));
      ctx.strokeStyle = 'rgba(210, 132, 255, 0.36)';
      octEdges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(echoViolet[a][0], echoViolet[a][1]);
        ctx.lineTo(echoViolet[b][0], echoViolet[b][1]);
        ctx.stroke();
      });

      // Inner cube
      const pCube = cubeVerts.map((v) => project(v, rx, ry, baseScale * 0.72));
      ctx.strokeStyle = 'rgba(205, 224, 255, 0.55)';
      ctx.lineWidth = 1.1;
      cubeEdges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(pCube[a][0], pCube[a][1]);
        ctx.lineTo(pCube[b][0], pCube[b][1]);
        ctx.stroke();
      });

      // Primary octahedron glass faces
      const pOct = octVerts.map((v) => project(v, -rx * 0.7, ry * 0.85, baseScale * 0.95));
      ctx.fillStyle = 'rgba(130, 232, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(pOct[0][0], pOct[0][1]);
      ctx.lineTo(pOct[2][0], pOct[2][1]);
      ctx.lineTo(pOct[4][0], pOct[4][1]);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(208, 150, 255, 0.12)';
      ctx.beginPath();
      ctx.moveTo(pOct[1][0], pOct[1][1]);
      ctx.lineTo(pOct[3][0], pOct[3][1]);
      ctx.lineTo(pOct[4][0], pOct[4][1]);
      ctx.closePath();
      ctx.fill();

      // Primary octahedron sharp wireframe
      octEdges.forEach(([a, b]) => {
        const depthAlpha = Math.max(0.32, (pOct[a][2] + pOct[b][2] + 3) / 6);
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, depthAlpha)})`;
        ctx.lineWidth = 1.45;
        ctx.beginPath();
        ctx.moveTo(pOct[a][0], pOct[a][1]);
        ctx.lineTo(pOct[b][0], pOct[b][1]);
        ctx.stroke();
      });

      // Glowing core singularity
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 24);
      core.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      core.addColorStop(0.45, 'rgba(115, 240, 255, 0.55)');
      core.addColorStop(1, 'rgba(115, 240, 255, 0)');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fill();

      // Vertex nodes
      pOct.forEach(([x, y]) => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x, y, 2.9, 0, Math.PI * 2);
        ctx.fill();
      });

      // Dual orbiting telemetry satellites
      const a1 = time * 1.55;
      const a2 = -time * 1.15 + 1.8;
      ctx.fillStyle = '#73f2ff';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a1) * baseScale * 1.56, cy + Math.sin(a1) * baseScale * 1.56, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d39bff';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a2) * baseScale * 1.56, cy + Math.sin(a2) * baseScale * 1.56, 3.2, 0, Math.PI * 2);
      ctx.fill();

      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('click', onClick);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      unsubScroll();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-cursor="SPIN"
      aria-label="Interactive rotating 3D holographic prism — click to accelerate spin"
      className="h-[270px] w-[270px] cursor-pointer sm:h-[325px] sm:w-[325px] lg:h-[380px] lg:w-[380px]"
    />
  );
}
