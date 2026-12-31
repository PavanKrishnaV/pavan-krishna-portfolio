interface StarGlintProps {
  className?: string;
  size?: number;
  pulse?: boolean;
}

/** Signature 6-point optical lens flare glint */
export function StarGlint({ className = '', size = 18, pulse = true }: StarGlintProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`${pulse ? 'star-pulse' : ''} ${className}`}
    >
      <path
        d="M12 1L13.1 10.1L21.5 6.5L14.2 12L21.5 17.5L13.1 13.9L12 23L10.9 13.9L2.5 17.5L9.8 12L2.5 6.5L10.9 10.1L12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Fine architectural crosshair registration mark */
export function CrosshairMark({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono-tech text-[11px] leading-none opacity-45 ${className}`}
    >
      +
    </span>
  );
}

/** Minimal rotating wireframe globe glyph */
export function WireGlobe({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`globe-spin ${className}`}
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="currentColor" strokeWidth="1" />
      <line x1="2.5" y1="12" x2="21.5" y2="12" stroke="currentColor" strokeWidth="1" />
      <path d="M4.6 7.5H19.4M4.6 16.5H19.4" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
    </svg>
  );
}
