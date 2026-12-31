import { useRef, type ReactNode, type MouseEvent } from 'react';
import { soundEngine } from '../lib/sound';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  strength?: number;
  cursorLabel?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  strength = 0.24,
  cursorLabel,
  ariaLabel,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const handleEnter = () => {
    soundEngine.playHover();
  };

  const handleClick = () => {
    soundEngine.playClick();
    onClick?.();
  };

  const innerStyle = {
    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  if (href) {
    return (
      <div
        ref={ref}
        style={innerStyle}
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="inline-flex"
      >
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor={cursorLabel ?? 'OPEN'}
          onClick={handleClick}
          className={className}
        >
          {children}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={innerStyle}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="inline-flex"
    >
      <button
        type={type}
        aria-label={ariaLabel}
        data-cursor={cursorLabel ?? 'CLICK'}
        onClick={handleClick}
        className={className}
      >
        {children}
      </button>
    </div>
  );
}
