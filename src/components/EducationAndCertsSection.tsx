import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { CrosshairMark, StarGlint } from './StarGlint';
import { ScrambleText } from './ScrambleText';

export function EducationAndCertsSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.edu-item', {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={ref}
      className="drafting-grid relative border-b border-[var(--line)] bg-[var(--bg-subtle)]/45 py-24 sm:py-32"
    >
      <CrosshairMark className="absolute left-5 top-6 text-[var(--ink)]" />
      <CrosshairMark className="absolute right-5 top-6 text-[var(--ink)]" />

      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        {/* Education Index */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">05</span>
            <span className="opacity-40">/</span>
            <span className="text-[var(--ink)]">
              <ScrambleText text="EDUCATION" />
            </span>
          </div>
          <span>ACADEMIC RECORD</span>
        </div>

        <h2 className="mb-12 font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
          Academic Background
        </h2>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {EDUCATION.map((item) => (
            <div
              key={item.index}
              onMouseEnter={() => soundEngine.playHover()}
              className="edu-item group grid grid-cols-1 items-baseline gap-4 py-9 transition-colors duration-300 hover:bg-[var(--bg-elevated)]/75 md:grid-cols-12 md:px-4"
            >
              <div className="font-mono-tech text-xs tracking-[0.14em] text-[var(--accent)] md:col-span-2">
                {item.period}
              </div>
              <div className="md:col-span-7">
                <h3 className="font-display text-[clamp(1.3rem,2.1vw,1.85rem)] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {item.institution}
                </h3>
                <p className="mt-1.5 font-sans text-[1rem] text-[var(--ink-secondary)]">
                  {item.degree}
                </p>
              </div>
              <div className="flex items-baseline gap-2 md:col-span-3 md:justify-end">
                <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  {item.scoreLabel}
                </span>
                <span className="font-display text-2xl font-semibold tracking-tight text-[var(--accent)]">
                  {item.score}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements & Certifications */}
        <div id="certifications" className="mt-24 sm:mt-32">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
            <div className="flex items-center gap-3">
              <span className="text-[var(--accent)]">05.B</span>
              <span className="opacity-40">/</span>
              <span className="text-[var(--ink)]">
                <ScrambleText text="ACHIEVEMENTS & CERTIFICATIONS" />
              </span>
            </div>
            <span>2025 RECORD</span>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[var(--line)] md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.index}
                onMouseEnter={() => soundEngine.playHover()}
                className="edu-item group relative flex flex-col justify-between gap-6 border-b border-r border-[var(--line)] bg-[var(--bg-elevated)]/45 p-7 transition-colors duration-300 hover:bg-[var(--bg-elevated)] sm:p-9"
              >
                <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                    <StarGlint size={12} pulse={false} />
                    <span>{cert.tag}</span>
                  </span>
                  <span>{cert.date}</span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold leading-[1.25] tracking-[-0.015em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                    {cert.title}
                  </h3>
                  <div className="mt-3 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                    {cert.issuer}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
