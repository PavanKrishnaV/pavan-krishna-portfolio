import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { IDENTITY } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { CrosshairMark, StarGlint } from './StarGlint';
import { ScrambleText } from './ScrambleText';

const STICKERS = [
  { label: 'KOLAR · IN', rotate: -4, tone: 'cobalt' as const },
  { label: 'JAVA FULL STACK', rotate: 3, tone: 'glass' as const },
  { label: 'B.E. CSE 22–26', rotate: -2, tone: 'outline' as const },
  { label: 'AWS CLOUD', rotate: 5, tone: 'cobalt' as const },
  { label: 'PROBLEM SOLVER', rotate: -3, tone: 'glass' as const },
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.about-line', {
        y: 38,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="drafting-grid relative border-b border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32 lg:py-40"
    >
      <CrosshairMark className="absolute left-5 top-6 text-[var(--ink)]" />
      <CrosshairMark className="absolute right-5 top-6 text-[var(--ink)]" />

      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        {/* Section Index Row */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">01</span>
            <span className="opacity-40">/</span>
            <span className="text-[var(--ink)]">
              <ScrambleText text="ABOUT & ENGINEERING ETHOS" />
            </span>
          </div>
          <span>PROFILE.MD</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left rail metadata + interactive sticker badges */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <StarGlint size={16} />
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.16em] uppercase">
                  Design &amp; Code Craft
                </span>
              </div>
              <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)] font-mono-tech text-[11px]">
                <div className="flex items-center justify-between py-3">
                  <dt className="tracking-[0.12em] uppercase text-[var(--ink-muted)]">Base</dt>
                  <dd className="text-[var(--ink)]">{IDENTITY.location}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="tracking-[0.12em] uppercase text-[var(--ink-muted)]">Degree</dt>
                  <dd className="text-[var(--ink)]">B.E. Computer Science</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="tracking-[0.12em] uppercase text-[var(--ink-muted)]">Focus</dt>
                  <dd className="text-[var(--ink)]">Java · Backend · Cloud</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="tracking-[0.12em] uppercase text-[var(--ink-muted)]">Cohort</dt>
                  <dd className="text-[var(--ink)]">2022–2026</dd>
                </div>
              </dl>
            </div>

            {/* Playful tactile draggable/hoverable sticker tags inspired by haoqi.design */}
            <div>
              <p className="mb-3 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                Interactive Spec Tags — Hover / Drag
              </p>
              <div className="flex flex-wrap gap-2.5">
                {STICKERS.map((s) => (
                  <motion.span
                    key={s.label}
                    drag
                    dragSnapToOrigin
                    dragElastic={0.28}
                    initial={{ rotate: s.rotate }}
                    whileHover={{ scale: 1.07, rotate: 0 }}
                    whileTap={{ scale: 0.96 }}
                    onMouseEnter={() => soundEngine.playHover()}
                    data-cursor="DRAG"
                    className={`cursor-grab select-none px-3.5 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.12em] uppercase active:cursor-grabbing ${
                      s.tone === 'cobalt'
                        ? 'bg-[#1e22c0] text-white shadow-[0_10px_24px_-12px_rgba(30,34,192,0.65)]'
                        : s.tone === 'glass'
                        ? 'glass-prism text-[var(--ink)]'
                        : 'border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--ink)]'
                    }`}
                  >
                    {s.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Expressive Editorial Manifesto */}
          <div className="lg:col-span-8">
            <p className="about-line font-display text-[clamp(1.75rem,3.6vw,3.15rem)] font-medium leading-[1.16] tracking-[-0.025em] text-[var(--ink)]">
              {IDENTITY.aboutParagraphs[0]}
            </p>
            <p className="about-line mt-8 max-w-[46ch] font-sans text-[clamp(1.1rem,1.65vw,1.38rem)] leading-[1.6] text-[var(--ink-secondary)]">
              {IDENTITY.aboutParagraphs[1]}
            </p>
            <p className="about-line mt-5 max-w-[46ch] font-sans text-[clamp(1.1rem,1.65vw,1.38rem)] leading-[1.6] text-[var(--ink-secondary)]">
              {IDENTITY.aboutParagraphs[2]}
            </p>

            {/* Editorial hairline signature */}
            <div className="about-line mt-12 grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Core Discipline
                </div>
                <div className="mt-1.5 font-display text-lg font-medium text-[var(--ink)]">
                  Backend &amp; Databases
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Infrastructure
                </div>
                <div className="mt-1.5 font-display text-lg font-medium text-[var(--ink)]">
                  AWS Cloud Foundations
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Applied Builds
                </div>
                <div className="mt-1.5 font-display text-lg font-medium text-[var(--ink)]">
                  Edge AI, APIs &amp; Java
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
