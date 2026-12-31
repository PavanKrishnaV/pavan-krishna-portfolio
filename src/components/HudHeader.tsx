import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Sun, Moon, Menu, X, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { IDENTITY } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { scrollBus } from '../lib/scrollBus';
import { ScrambleText } from './ScrambleText';
import { WireGlobe } from './StarGlint';

interface HudHeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT', num: '01' },
  { id: 'projects', label: 'WORK', num: '02' },
  { id: 'experience', label: 'EXPERIENCE', num: '03' },
  { id: 'skills', label: 'SKILLS', num: '04' },
  { id: 'contact', label: 'CONTACT', num: '05' },
];

export function HudHeader({ theme, onToggleTheme, onNavigate, onOpenCommand }: HudHeaderProps) {
  const [soundOn, setSoundOn] = useState(soundEngine.isEnabled());
  const [timeStr, setTimeStr] = useState('00:00:00');
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [progress, setProgress] = useState(0);
  const [inCobaltHero, setInCobaltHero] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => soundEngine.subscribe(setSoundOn), []);

  // Live IST clock (Asia/Kolkata)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr(new Date().toTimeString().slice(0, 8));
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Live mouse coordinate telemetry
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // ScrollBus progress + hero cobalt detection
  useEffect(() => {
    return scrollBus.subscribe(({ scrollY, progress: p }) => {
      setProgress(p);
      setInCobaltHero(scrollY < window.innerHeight * 0.78);
    });
  }, []);

  const pad = (n: number) => String(Math.max(0, Math.min(9999, n))).padStart(4, '0');

  const handleNavClick = (id: string) => {
    soundEngine.playNav();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleSoundToggle = () => {
    soundEngine.toggle();
  };

  const handleThemeToggle = () => {
    soundEngine.playChime(theme === 'light');
    onToggleTheme();
  };

  const headerTone = inCobaltHero
    ? 'bg-[#1e22c0]/28 text-white border-white/15 backdrop-blur-md'
    : 'text-[var(--ink)] border-[var(--line)] backdrop-blur-xl';

  const headerBg = inCobaltHero ? undefined : { backgroundColor: 'var(--hud-bg)' };

  return (
    <>
      <header
        style={headerBg}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${headerTone}`}
      >
        <div className="mx-auto flex h-14 max-w-[1680px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Wordmark + Spinning Globe */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavClick('hero')}
              onMouseEnter={() => soundEngine.playHover()}
              data-cursor="TOP"
              className="group flex items-center gap-2.5 text-left"
              aria-label="Scroll to top"
            >
              <WireGlobe className="opacity-90" />
              <span className="font-mono-tech text-[11px] font-semibold tracking-[0.16em] uppercase">
                <ScrambleText text={IDENTITY.shortMark} />
              </span>
            </button>

            <span className="hidden h-3.5 w-px bg-current opacity-20 lg:block" />

            {/* Live IST clock — keeps header calm & editorial like haoqi.design */}
            <div className="hidden items-center font-mono-tech text-[10px] tracking-[0.14em] uppercase opacity-75 lg:flex">
              <span>IST {timeStr}</span>
            </div>
          </div>

          {/* Center: Minimal Desktop Nav */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => soundEngine.playHover()}
                data-cursor="GO"
                className="group link-underline font-mono-tech text-[10px] font-medium tracking-[0.16em] uppercase opacity-80 transition-opacity hover:opacity-100"
              >
                <ScrambleText text={item.label} />
              </button>
            ))}
          </nav>

          {/* Right: Command, Sound, Theme, Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCommand();
              }}
              onMouseEnter={() => soundEngine.playHover()}
              data-cursor="CMD"
              aria-label="Open interactive command console (Ctrl+K)"
              className={`hidden h-8 items-center gap-1.5 border px-2.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors sm:flex ${
                inCobaltHero
                  ? 'border-white/25 hover:border-[#73f2ff] hover:bg-white/10'
                  : 'border-[var(--line-strong)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]'
              }`}
            >
              <Terminal className="h-3 w-3" />
              <span>⌘K</span>
            </button>

            <button
              type="button"
              onClick={handleSoundToggle}
              onMouseEnter={() => soundEngine.playHover()}
              data-cursor={soundOn ? 'MUTE' : 'AUDIO'}
              aria-label={soundOn ? 'Mute sound effects and ambient audio' : 'Enable sound effects and ambient audio'}
              aria-pressed={soundOn}
              className={`flex h-8 items-center gap-2 border px-2.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors ${
                inCobaltHero
                  ? 'border-white/25 hover:border-white/60 hover:bg-white/10'
                  : 'border-[var(--line-strong)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]'
              }`}
            >
              {soundOn ? (
                <>
                  <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                    <span className="wave-bar-1 h-full w-[2px] origin-bottom bg-current" />
                    <span className="wave-bar-2 h-full w-[2px] origin-bottom bg-current" />
                    <span className="wave-bar-3 h-full w-[2px] origin-bottom bg-current" />
                  </span>
                  <span className="hidden sm:inline">SND ON</span>
                  <Volume2 className="h-3.5 w-3.5 sm:hidden" />
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 opacity-75" />
                  <span className="hidden sm:inline">SND OFF</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleThemeToggle}
              onMouseEnter={() => soundEngine.playHover()}
              data-cursor="MODE"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className={`flex h-8 w-8 items-center justify-center border transition-colors ${
                inCobaltHero
                  ? 'border-white/25 hover:border-white/60 hover:bg-white/10'
                  : 'border-[var(--line-strong)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]'
              }`}
            >
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen((v) => !v);
              }}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className={`flex h-8 w-8 items-center justify-center border lg:hidden ${
                inCobaltHero ? 'border-white/25' : 'border-[var(--line-strong)]'
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progress indicator */}
        <div
          aria-hidden="true"
          className={`h-[2px] w-full ${inCobaltHero ? 'bg-white/10' : 'bg-transparent'}`}
        >
          <div
            className="h-full origin-left transition-transform duration-75"
            style={{
              transform: `scaleX(${progress})`,
              backgroundColor: inCobaltHero ? '#ffffff' : 'var(--accent)',
            }}
          />
        </div>
      </header>

      {/* Subtle floating bottom-right coordinate readout on desktop (haoqi.design signature) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-4 right-5 z-30 hidden font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors duration-300 lg:block ${
          inCobaltHero ? 'text-white/65' : 'text-[var(--ink-muted)]'
        }`}
      >
        {pad(coords.x)} X · {pad(coords.y)} Y
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#1e22c0] px-6 pb-10 pt-24 text-white lg:hidden cobalt-grid"
          >
            <nav aria-label="Mobile" className="flex flex-col border-t border-white/20">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-center justify-between border-b border-white/20 py-5 text-left"
                >
                  <span className="font-display text-3xl font-semibold tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs tracking-[0.16em] opacity-65">
                    {item.num}
                  </span>
                </button>
              ))}
            </nav>

            <div className="flex flex-col gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase opacity-80">
              <span>{IDENTITY.location}</span>
              <span>IST {timeStr}</span>
              <a href={`mailto:${IDENTITY.email}`} className="underline underline-offset-4">
                {IDENTITY.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
