import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { CobaltTrailCanvas } from './CobaltTrailCanvas';
import { DotMatrixHeroWord } from './DotMatrixHeroWord';
import { EngineeringPrism } from './EngineeringPrism';
import { MagneticButton } from './MagneticButton';
import { CrosshairMark, StarGlint } from './StarGlint';
import { ScrambleText } from './ScrambleText';

const HERO_STICKERS = [
  { label: 'JAVA', className: 'right-[6%] top-[18%] hidden xl:flex', rotate: 8, tone: 'holo' as const, delay: 0 },
  { label: 'EDGE AI ✦', className: 'right-[25%] top-[13%] hidden lg:flex', rotate: -6, tone: 'glass' as const, delay: 0.6 },
  { label: 'AWS CLOUD', className: 'right-[4%] bottom-[22%] hidden xl:flex', rotate: -5, tone: 'cyan' as const, delay: 1.2 },
  { label: '<PKV />', className: 'left-[48%] bottom-[14%] hidden xl:flex', rotate: 4, tone: 'glass' as const, delay: 0.3 },
];

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.hero-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-parallax', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="cobalt-stage relative flex min-h-screen flex-col justify-between overflow-hidden pt-20 text-white"
    >
      {/* Crosshair drafting grid & fine grain */}
      <div aria-hidden="true" className="cobalt-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="noise-overlay pointer-events-none absolute inset-0 opacity-35" />

      {/* Interactive holographic chromatic light-trail canvas */}
      <CobaltTrailCanvas />

      {/* Floating Draggable Holographic Tokens (haoqi.design energy) */}
      {HERO_STICKERS.map((s) => (
        <motion.div
          key={s.label}
          drag
          dragSnapToOrigin
          dragElastic={0.32}
          initial={{ opacity: 0, scale: 0.85, rotate: s.rotate }}
          animate={{ opacity: 1, scale: 1, rotate: s.rotate }}
          transition={{ duration: 0.7, delay: 0.4 + s.delay * 0.25, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.12, rotate: 0 }}
          onMouseEnter={() => soundEngine.playHover()}
          data-cursor="DRAG"
          className={`absolute z-20 cursor-grab select-none items-center gap-1.5 px-3.5 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.16em] uppercase shadow-2xl active:cursor-grabbing ${s.className} ${
            s.tone === 'holo'
              ? 'holo-badge text-[#0b0e30]'
              : s.tone === 'cyan'
              ? 'border border-[#73f2ff]/60 bg-[#0d1d4a]/75 text-[#73f2ff] backdrop-blur-md'
              : 'border border-white/35 bg-white/10 text-white backdrop-blur-md'
          }`}
        >
          <span>{s.label}</span>
        </motion.div>
      ))}

      {/* Corner registration marks */}
      <CrosshairMark className="absolute left-5 top-20 z-10 text-white" />
      <CrosshairMark className="absolute right-5 top-20 z-10 text-white" />
      <CrosshairMark className="absolute bottom-6 left-5 z-10 text-white" />
      <CrosshairMark className="absolute bottom-6 right-5 z-10 text-white" />

      {/* Star-6 lens flare accents positioned cleanly in open space */}
      <StarGlint size={22} className="pointer-events-none absolute right-[13%] top-[27%] text-[#9af6ff]" />
      <StarGlint size={14} className="pointer-events-none absolute right-[31%] bottom-[17%] text-white/70" />

      {/* Top HUD Metadata strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 pt-6 sm:px-6 lg:px-10">
        <div className="hero-reveal flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/85 sm:text-[11px]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#73f2ff] shadow-[0_0_12px_rgba(115,242,255,0.95)]" />
            <span>
              <ScrambleText text="PORTFOLIO / 2026 — INTERACTIVE EDITION" triggerOnMount duration={620} />
            </span>
          </div>
          <div className="hidden md:block">
            <ScrambleText text={IDENTITY.coordinates} triggerOnMount duration={720} />
          </div>
          <div>
            <span>{IDENTITY.location}</span>
          </div>
        </div>
      </div>

      {/* Main Hero Editorial Composition */}
      <div className="hero-parallax relative z-10 mx-auto grid w-full max-w-[1680px] flex-1 grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-12">
        {/* Left: Expressive Typography */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="hero-reveal mb-2 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#a8f5ff]">
            00 / INTRODUCTION — MOVE TO PAINT · CLICK FOR RIPPLES · ⌘K CONSOLE
          </div>

          {/* Signature Dot-Matrix Disintegrating Wordmark */}
          <div className="hero-reveal -ml-0.5 mb-1">
            <DotMatrixHeroWord word="hello" />
          </div>

          <h1 className="hero-reveal font-display text-[clamp(2.35rem,5.5vw,5rem)] font-medium leading-[1.02] tracking-[-0.034em] text-white">
            I&apos;m{' '}
            <span className="iridescent-text relative inline-block font-semibold">
              Pavan Krishna V.
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-[38ch] font-sans text-[clamp(1.1rem,1.9vw,1.48rem)] font-normal leading-[1.44] text-white/90">
            {IDENTITY.heroStatement}
          </p>

          {/* Role strip */}
          <div className="hero-reveal mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/80 sm:text-[11px]">
            {IDENTITY.roles.map((role, idx) => (
              <span key={role} className="inline-flex items-center gap-3">
                <span>{role}</span>
                {idx < IDENTITY.roles.length - 1 && (
                  <span aria-hidden="true" className="text-[#73f2ff]/60">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          {/* Magnetic CTAs — Prominent GitHub right in the hero */}
          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              onClick={() => onNavigate('projects')}
              cursorLabel="EXPLORE"
              className="group inline-flex h-12 items-center gap-3 bg-white px-6 font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase text-[#14178f] transition-all hover:bg-[#dcffff] hover:shadow-[0_0_28px_rgba(115,242,255,0.45)]"
            >
              <span>Selected Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="GITHUB"
              className="group inline-flex h-12 items-center gap-2.5 border border-[#73f2ff]/55 bg-[#0c1a4b]/45 px-5 font-mono-tech text-[11px] font-medium tracking-[0.14em] uppercase text-[#dffcff] backdrop-blur-md transition-all hover:border-[#73f2ff] hover:bg-[#73f2ff]/15"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('contact')}
              cursorLabel="CONTACT"
              className="group inline-flex h-12 items-center gap-2.5 border border-white/35 bg-white/5 px-5 font-mono-tech text-[11px] font-medium tracking-[0.14em] uppercase text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Right: Custom Animated Holographic Engineering Artifact */}
        <div className="hero-reveal flex flex-col items-center justify-center lg:col-span-5 lg:items-end xl:col-span-4">
          <div className="relative flex flex-col items-center">
            <EngineeringPrism />
            <div className="mt-2 flex w-full max-w-[310px] items-center justify-between border-t border-white/20 pt-2.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/75">
              <span>SYS.PRISM / 02</span>
              <span className="text-[#9af6ff]">CLICK TO SPIN ↻</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Telemetry Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 pb-6 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between border-t border-white/15 pt-4 font-mono-tech text-[10px] tracking-[0.15em] uppercase text-white/75">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <span>JAVA · SPRING BOOT · AWS</span>
            <span className="hidden opacity-40 sm:inline">/</span>
            <span>B.E. CSE 2022–2026</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            data-cursor="SCROLL"
            className="link-underline inline-flex items-center gap-2 whitespace-nowrap text-white/90"
          >
            <span>Scroll to explore</span>
            <span aria-hidden="true" className="ml-0.5 inline-block">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
