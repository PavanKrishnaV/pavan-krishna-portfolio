import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Command,
  Copy,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { IDENTITY, PROJECTS } from '../data/portfolio';
import { soundEngine } from '../lib/sound';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

interface CmdAction {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: typeof Search;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(soundEngine.isEnabled());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => soundEngine.subscribe(setSoundOn), []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setFeedback(null);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 1600);
  };

  const actions = useMemo<CmdAction[]>(
    () => [
      {
        id: 'nav-hero',
        label: 'Jump to Intro / Hero',
        hint: '00',
        group: 'Navigate',
        icon: ArrowUpRight,
        keywords: 'home top hero intro hello',
        run: () => {
          onNavigate('hero');
          onClose();
        },
      },
      {
        id: 'nav-about',
        label: 'Jump to About',
        hint: '01',
        group: 'Navigate',
        icon: ArrowUpRight,
        keywords: 'about bio ethos whoami',
        run: () => {
          onNavigate('about');
          onClose();
        },
      },
      {
        id: 'nav-projects',
        label: 'Jump to Selected Work',
        hint: '02',
        group: 'Navigate',
        icon: ArrowUpRight,
        keywords: 'projects work portfolio alzheimer weather bank',
        run: () => {
          onNavigate('projects');
          onClose();
        },
      },
      {
        id: 'nav-experience',
        label: 'Jump to Experience',
        hint: '03',
        group: 'Navigate',
        icon: ArrowUpRight,
        keywords: 'experience internship glowlogics cloud institution',
        run: () => {
          onNavigate('experience');
          onClose();
        },
      },
      {
        id: 'nav-skills',
        label: 'Jump to Skills Matrix',
        hint: '04',
        group: 'Navigate',
        icon: ArrowUpRight,
        keywords: 'skills java spring aws mysql oops dsa',
        run: () => {
          onNavigate('skills');
          onClose();
        },
      },
      {
        id: 'nav-education',
        label: 'Jump to Education & Certifications',
        hint: '05',
        group: 'Navigate',
        icon: ArrowUpRight,
        keywords: 'education college cbit cgpa certifications',
        run: () => {
          onNavigate('education');
          onClose();
        },
      },
      {
        id: 'nav-contact',
        label: 'Jump to Contact',
        hint: '06',
        group: 'Navigate',
        icon: ArrowUpRight,
        keywords: 'contact email hire reach',
        run: () => {
          onNavigate('contact');
          onClose();
        },
      },
      {
        id: 'ext-github',
        label: 'Open GitHub Profile',
        hint: 'EXT',
        group: 'Links',
        icon: Github,
        keywords: 'github code repo pavankrishnav',
        run: () => {
          window.open(IDENTITY.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        label: 'Open LinkedIn Profile',
        hint: 'EXT',
        group: 'Links',
        icon: Linkedin,
        keywords: 'linkedin profile network',
        run: () => {
          window.open(IDENTITY.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'copy-github',
        label: 'Copy GitHub URL',
        hint: 'COPY',
        group: 'Quick Actions',
        icon: Copy,
        keywords: 'copy github url link',
        run: () => {
          navigator.clipboard?.writeText(IDENTITY.github).catch(() => {});
          soundEngine.playChime(true);
          showToast('Copied github.com/PavanKrishnaV');
        },
      },
      {
        id: 'copy-email',
        label: `Copy Email (${IDENTITY.email})`,
        hint: 'COPY',
        group: 'Quick Actions',
        icon: Mail,
        keywords: 'copy email mail contact',
        run: () => {
          navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
          soundEngine.playChime(true);
          showToast(`Copied ${IDENTITY.email}`);
        },
      },
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`,
        hint: 'UI',
        group: 'System',
        icon: theme === 'light' ? Moon : Sun,
        keywords: 'theme dark light mode color',
        run: () => {
          soundEngine.playChime(theme === 'light');
          onToggleTheme();
          showToast(`Switched to ${theme === 'light' ? 'Dark' : 'Light'} Mode`);
        },
      },
      {
        id: 'toggle-sound',
        label: soundOn ? 'Mute Sound & Ambient Audio' : 'Enable Sound & Ambient Audio',
        hint: 'AUDIO',
        group: 'System',
        icon: soundOn ? VolumeX : Volume2,
        keywords: 'sound audio mute ambient music',
        run: () => {
          const next = soundEngine.toggle();
          showToast(next ? 'Sound ON' : 'Sound OFF');
        },
      },
    ],
    [onClose, onNavigate, onToggleTheme, soundOn, theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.includes(q)
    );
  }, [actions, query]);

  // Quick live terminal readout for fun easter-egg queries
  const terminalOutput = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === 'whoami') {
      return `> ${IDENTITY.name} — ${IDENTITY.roleLine} (${IDENTITY.location})`;
    }
    if (q === 'projects') {
      return `> ${PROJECTS.map((p) => `${p.index}:${p.shortTitle}`).join('  |  ')}`;
    }
    if (q === 'help') {
      return '> Try typing: whoami, projects, github, dark, sound, skills, contact';
    }
    return null;
  }, [query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        soundEngine.playClick();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, onClose, open, selectedIdx]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-[#060814]/70 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Command Console"
            className="w-full max-w-[600px] overflow-hidden border border-[#73f2ff]/35 bg-[#0b0e24]/95 text-white shadow-[0_30px_90px_-20px_rgba(30,34,192,0.8)]"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3.5">
              <Terminal className="h-4 w-4 text-[#73f2ff]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or 'whoami'..."
                className="flex-1 bg-transparent font-mono-tech text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command console"
                className="flex h-7 w-7 items-center justify-center border border-white/20 text-white/70 transition-colors hover:border-white hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Easter-egg terminal output line */}
            {terminalOutput && (
              <div className="border-b border-[#73f2ff]/25 bg-[#121a4d]/70 px-4 py-2.5 font-mono-tech text-[11px] text-[#9af6ff]">
                {terminalOutput}
              </div>
            )}

            {/* Toast feedback */}
            {feedback && (
              <div className="border-b border-emerald-400/30 bg-emerald-500/15 px-4 py-2 font-mono-tech text-[11px] text-emerald-200">
                ✓ {feedback}
              </div>
            )}

            {/* Action List */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-8 text-center font-mono-tech text-xs text-white/45">
                  No matching commands. Try &quot;help&quot; or &quot;github&quot;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => {
                        setSelectedIdx(idx);
                        soundEngine.playHover();
                      }}
                      onClick={() => {
                        soundEngine.playClick();
                        item.run();
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#1e22c0] text-white'
                          : 'text-white/80 hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-3.5 w-3.5 opacity-80" />
                        <span className="font-sans text-sm">{item.label}</span>
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase opacity-60">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/15 px-4 py-2.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-white/50">
              <span className="flex items-center gap-1.5">
                <Command className="h-3 w-3" /> K TO TOGGLE
              </span>
              <span>↑↓ SELECT · ↵ RUN · ESC CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
