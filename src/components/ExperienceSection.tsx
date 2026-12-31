import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { CrosshairMark } from './StarGlint';
import { ScrambleText } from './ScrambleText';

export function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.exp-row', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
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
      id="experience"
      ref={ref}
      className="drafting-grid relative border-b border-[var(--line)] bg-[var(--bg-subtle)]/55 py-24 sm:py-32"
    >
      <CrosshairMark className="absolute left-5 top-6 text-[var(--ink)]" />
      <CrosshairMark className="absolute right-5 top-6 text-[var(--ink)]" />

      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">03</span>
            <span className="opacity-40">/</span>
            <span className="text-[var(--ink)]">
              <ScrambleText text="EXPERIENCE & TRAINING" />
            </span>
          </div>
          <span>INTERNSHIP LOG</span>
        </div>

        <h2 className="mb-14 font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
          Practical Training
        </h2>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              onMouseEnter={() => soundEngine.playHover()}
              className="exp-row group grid grid-cols-1 gap-8 py-12 transition-colors duration-300 hover:bg-[var(--bg-elevated)]/70 lg:grid-cols-12 lg:px-4 lg:py-14"
            >
              {/* Index & Type */}
              <div className="flex flex-col justify-between gap-3 lg:col-span-3">
                <div className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">
                  {exp.index} / {exp.type.toUpperCase()}
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Role & Organization */}
              <div className="lg:col-span-5">
                <h3 className="font-display text-[clamp(1.6rem,2.5vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {exp.role}
                </h3>
                <div className="mt-2 font-mono-tech text-xs font-medium tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                  {exp.organization}
                </div>
                <p className="mt-4 max-w-[52ch] font-sans text-[1rem] leading-[1.64] text-[var(--ink-secondary)]">
                  {exp.summary}
                </p>
              </div>

              {/* Technologies & Training Stack */}
              <div className="lg:col-span-4">
                <div className="mb-3 font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)]">
                  Technologies &amp; Training
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--line-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.08em] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)]/45"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
