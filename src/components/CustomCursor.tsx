import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pressedRef = useRef(false);
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const active = mq.matches && !reduceMq.matches;
      setEnabled(active);
      document.body.classList.toggle('custom-cursor-active', active);
    };
    update();
    mq.addEventListener('change', update);
    reduceMq.addEventListener('change', update);

    return () => {
      mq.removeEventListener('change', update);
      reduceMq.removeEventListener('change', update);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const updateTargetLabel = () => {
      if (mouseX < 0 || mouseY < 0) {
        setLabel('');
        return;
      }
      const el = document.elementFromPoint(mouseX, mouseY) as HTMLElement | null;
      const interactive = el?.closest('[data-cursor], a, button');
      if (interactive) {
        const customLabel = interactive.getAttribute('data-cursor');
        setLabel(customLabel || '');
      } else {
        setLabel('');
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      updateTargetLabel();
    };

    const onScroll = () => {
      // Clear stale label immediately if layout shifts or page scrolls beneath cursor
      updateTargetLabel();
    };

    const onDown = () => {
      pressedRef.current = true;
    };
    const onUp = () => {
      pressedRef.current = false;
      window.setTimeout(updateTargetLabel, 60);
    };
    const onLeave = () => {
      setVisible(false);
      setLabel('');
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          pressedRef.current ? 0.86 : 1
        })`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isActive = Boolean(label);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] h-2 w-2 rounded-full bg-white mix-blend-difference transition-opacity duration-150 ${
          visible && !isActive ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] flex select-none items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          isActive
            ? 'h-16 w-16 border-[#7c8cff] bg-[#1e22c0] text-white shadow-[0_10px_28px_-6px_rgba(30,34,192,0.75)]'
            : 'h-9 w-9 border-white/75 mix-blend-difference'
        }`}
      >
        {isActive && (
          <span className="font-mono-tech text-[9px] font-semibold leading-none tracking-[0.14em] uppercase">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
