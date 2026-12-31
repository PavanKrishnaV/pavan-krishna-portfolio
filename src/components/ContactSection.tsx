import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { CobaltTrailCanvas } from './CobaltTrailCanvas';
import { MagneticButton } from './MagneticButton';
import { CrosshairMark, StarGlint, WireGlobe } from './StarGlint';
import { ScrambleText } from './ScrambleText';

const FOOTER_STICKERS = [
  { label: 'OPEN TO BUILD ✦', className: 'right-[18%] top-[16%] hidden lg:flex', rotate: -6, tone: 'holo' as const },
  { label: '@PAVANKRISHNAV', className: 'right-[6%] bottom-[30%] hidden xl:flex', rotate: 5, tone: 'cyan' as const },
];

interface ContactSectionProps {
  onBackToTop: () => void;
}

export function ContactSection({ onBackToTop }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'github' | null>(null);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        setTimeStr(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTimeStr('');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const copyValue = async (value: string, field: 'email' | 'github') => {
    soundEngine.playChime(true);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <footer
      id="contact"
      className="cobalt-stage relative overflow-hidden text-white"
    >
      <div aria-hidden="true" className="cobalt-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="noise-overlay pointer-events-none absolute inset-0 opacity-30" />
      <CobaltTrailCanvas intensity={0.95} />

      {/* Drifting holographic closing stickers */}
      {FOOTER_STICKERS.map((s) => (
        <motion.div
          key={s.label}
          drag
          dragSnapToOrigin
          dragElastic={0.3}
          initial={{ rotate: s.rotate }}
          whileHover={{ scale: 1.1, rotate: 0 }}
          onMouseEnter={() => soundEngine.playHover()}
          data-cursor="DRAG"
          className={`absolute z-20 cursor-grab select-none items-center px-3.5 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.16em] uppercase shadow-2xl active:cursor-grabbing ${s.className} ${
            s.tone === 'holo'
              ? 'holo-badge text-[#0b0e30]'
              : 'border border-[#73f2ff]/60 bg-[#0d1d4a]/75 text-[#73f2ff] backdrop-blur-md'
          }`}
        >
          {s.label}
        </motion.div>
      ))}

      <CrosshairMark className="absolute left-5 top-6 z-10 text-white" />
      <CrosshairMark className="absolute right-5 top-6 z-10 text-white" />
      <StarGlint size={24} className="pointer-events-none absolute right-[10%] top-[24%] text-[#9af6ff]" />

      <div className="relative z-10 mx-auto max-w-[1680px] px-4 pt-24 pb-10 sm:px-6 lg:px-10 lg:pt-32">
        {/* Section Index */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-white/80">
          <div className="flex items-center gap-3">
            <span>06</span>
            <span className="opacity-40">/</span>
            <span>
              <ScrambleText text="CONTACT & COLLABORATION" />
            </span>
          </div>
          <span>OPEN FOR OPPORTUNITIES</span>
        </div>

        {/* Monumental Closing Headline */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.9rem,7.2vw,6.6rem)] font-semibold leading-[0.94] tracking-[-0.038em] text-white">
              Let&apos;s build something{' '}
              <span className="iridescent-text">meaningful.</span>
            </h2>
            <p className="mt-6 max-w-[44ch] font-sans text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.55] text-white/82">
              Reach out for software engineering roles, full stack Java collaborations, or explore my code directly on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <MagneticButton
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="GITHUB"
              className="group inline-flex h-12 items-center gap-2.5 bg-white px-6 font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase text-[#14178f] transition-all hover:bg-[#dcffff] hover:shadow-[0_0_28px_rgba(115,242,255,0.45)]"
            >
              <Github className="h-4 w-4" />
              <span>View GitHub</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              href={`mailto:${IDENTITY.email}`}
              cursorLabel="EMAIL"
              className="group inline-flex h-12 items-center gap-2.5 border border-white/40 bg-white/10 px-6 font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white/20"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Contact Directory Rows — GitHub & Email primary, NO phone number */}
        <div className="mt-16 divide-y divide-white/20 border-y border-white/20">
          {/* GitHub */}
          <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.15em] uppercase text-[#9af6ff]">
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundEngine.playHover()}
                data-cursor="GITHUB"
                className="link-underline inline-flex items-center gap-2 font-display text-[clamp(1.25rem,2.4vw,2rem)] font-medium text-white"
              >
                <span>{IDENTITY.githubHandle}</span>
                <ArrowUpRight className="h-5 w-5 text-[#73f2ff]" />
              </a>
              <button
                type="button"
                onClick={() => copyValue(IDENTITY.github, 'github')}
                aria-label="Copy GitHub URL"
                data-cursor="COPY"
                className="inline-flex h-9 items-center gap-1.5 border border-white/30 px-3 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-white transition-colors hover:border-[#73f2ff] hover:bg-[#73f2ff]/15"
              >
                {copiedField === 'github' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.15em] uppercase text-white/70">
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${IDENTITY.email}`}
                onMouseEnter={() => soundEngine.playHover()}
                data-cursor="MAIL"
                className="link-underline font-display text-[clamp(1.25rem,2.4vw,2rem)] font-medium text-white"
              >
                {IDENTITY.email}
              </a>
              <button
                type="button"
                onClick={() => copyValue(IDENTITY.email, 'email')}
                aria-label="Copy email address"
                data-cursor="COPY"
                className="inline-flex h-9 items-center gap-1.5 border border-white/30 px-3 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-white transition-colors hover:border-white hover:bg-white/15"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.15em] uppercase text-white/70">
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundEngine.playHover()}
                data-cursor="LINKEDIN"
                className="link-underline inline-flex items-center gap-2 font-display text-[clamp(1.25rem,2.1vw,1.75rem)] font-medium text-white"
              >
                <span>linkedin.com/in/pavan-krishna-v</span>
                <ArrowUpRight className="h-4 w-4 opacity-80" />
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Telemetry Footer Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.15em] uppercase text-white/75">
          <div className="flex items-center gap-3">
            <WireGlobe />
            <span>{IDENTITY.shortMark} — PAVAN KRISHNA V</span>
          </div>
          <div>
            {IDENTITY.location} {timeStr ? `· IST ${timeStr}` : ''}
          </div>
          <MagneticButton
            onClick={onBackToTop}
            cursorLabel="TOP"
            className="inline-flex items-center gap-2 border border-white/30 px-3.5 py-2 text-white transition-colors hover:border-white hover:bg-white/15"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
