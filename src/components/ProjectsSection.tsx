import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, ArrowUpRight, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { CrosshairMark, StarGlint } from './StarGlint';
import { ScrambleText } from './ScrambleText';

interface ProjectExperienceProps {
  project: ProjectItem;
  isExpanded: boolean;
  onToggle: () => void;
  reversed?: boolean;
}

function ProjectExperience({
  project,
  isExpanded,
  onToggle,
  reversed = false,
}: ProjectExperienceProps) {
  const visualRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });
  const [activeStage, setActiveStage] = useState(0);

  const flowNodes = [
    ...project.technologies.map((tech) => ({
      label: tech,
      kind: 'TECH MODULE',
      detail: `Core stack layer powering ${project.shortTitle}.`,
    })),
    {
      label: 'Output',
      kind: 'CAPABILITY',
      detail: project.features[0] ?? project.summary,
    },
  ];

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = visualRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((x - 50) / 50) * 5.5;
    const rx = -((y - 50) / 50) * 4.5;
    setTilt({ rx, ry });
    setGlare({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setGlare((g) => ({ ...g, active: false }));
  };

  return (
    <article
      className="project-entry group relative border-b border-[var(--line)] py-14 sm:py-20 lg:py-24"
    >
      <div
        className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 ${
          reversed ? 'lg:[&>.proj-visual]:order-2 lg:[&>.proj-info]:order-1' : ''
        }`}
      >
        {/* Visual Stage — 3D spring tilt + holographic dispersion sheen */}
        <div className="proj-visual relative lg:col-span-7" style={{ perspective: '1200px' }}>
          {/* Outer corner registration marks cleanly separated from image captions */}
          <span aria-hidden="true" className="pointer-events-none absolute -left-3 -top-3 hidden font-mono-tech text-[10px] leading-none text-[var(--ink-muted)] opacity-55 sm:block">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-3 hidden font-mono-tech text-[10px] leading-none text-[var(--ink-muted)] opacity-55 sm:block">+</span>
          <div
            ref={visualRef}
            onMouseMove={handlePointerMove}
            onMouseEnter={() => soundEngine.playHover()}
            onMouseLeave={handlePointerLeave}
            onClick={() => {
              soundEngine.playChime(!isExpanded);
              onToggle();
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                soundEngine.playChime(!isExpanded);
                onToggle();
              }
            }}
            aria-expanded={isExpanded}
            data-cursor={isExpanded ? 'CLOSE' : 'INSPECT'}
            style={{
              transform: glare.active
                ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`
                : 'rotateX(0deg) rotateY(0deg)',
              transition: glare.active
                ? 'transform 0.12s ease-out, box-shadow 0.35s ease'
                : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease',
              boxShadow: glare.active
                ? '0 28px 70px -22px rgba(30, 34, 192, 0.55), 0 0 0 1px rgba(115, 242, 255, 0.45)'
                : 'none',
            }}
            className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--line-strong)] bg-[#080b1d] outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
            />

            {/* Iridescent chromatic prism sheen tracking cursor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: glare.active ? 1 : 0,
                background: `radial-gradient(460px circle at ${glare.x}% ${glare.y}%, rgba(115, 242, 255, 0.32), rgba(196, 128, 255, 0.18) 34%, transparent 65%)`,
                mixBlendMode: 'screen',
              }}
            />

            {/* Subtle technical HUD overlay inside visual frame */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/80">
              <span className="bg-[#080b1d]/65 px-2.5 py-1 backdrop-blur-md">
                {project.code}
              </span>
              <span className="bg-[#080b1d]/65 px-2.5 py-1 backdrop-blur-md">
                {project.year}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#060814]/88 via-[#060814]/30 to-transparent p-5 text-white">
              <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase opacity-90">
                {project.category}
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center border border-white/35 bg-white/10 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Editorial Typography & Interactive Controls */}
        <div className="proj-info relative flex flex-col justify-between lg:col-span-5">
          {/* Oversized ghost editorial index behind typography */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 right-0 select-none font-display text-[7.5rem] font-bold leading-none tracking-[-0.05em] text-[var(--accent)] opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.12] sm:text-[9.5rem]"
          >
            {project.index}
          </span>
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              <span className="text-[var(--accent)] font-semibold">{project.index} / 03</span>
              <span className="h-px w-10 bg-[var(--line-strong)]" />
              <span>{project.category}</span>
            </div>

            <h3 className="font-display text-[clamp(1.9rem,3.1vw,3rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
              {project.title}
            </h3>

            <p className="mt-5 font-sans text-[1.05rem] leading-[1.6] text-[var(--ink-secondary)]">
              {project.summary}
            </p>

            {/* Technology Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--line-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tech text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Expandable Specification Trigger */}
          <div className="mt-8 border-t border-[var(--line)] pt-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playChime(!isExpanded);
                onToggle();
              }}
              onMouseEnter={() => soundEngine.playHover()}
              aria-expanded={isExpanded}
              data-cursor={isExpanded ? 'LESS' : 'MORE'}
              className="group/btn flex w-full items-center justify-between text-left font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              <span className="flex items-center gap-2.5">
                <StarGlint size={12} pulse={isExpanded} className="text-[var(--accent)]" />
                <ScrambleText
                  text={isExpanded ? 'HIDE SPECIFICATIONS' : 'EXPAND PROJECT DETAILS'}
                />
              </span>
              <span className="flex h-8 w-8 items-center justify-center border border-[var(--line-strong)] transition-colors group-hover/btn:border-[var(--accent)] group-hover/btn:bg-[var(--accent)] group-hover/btn:text-white">
                {isExpanded ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Architectural Detail Drawer */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => ScrollTrigger.refresh()}
            className="overflow-hidden"
          >
            <div className="mt-10 grid grid-cols-1 gap-8 border border-[var(--line-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--accent)]">
                  Overview &amp; Intent
                </div>
                <p className="mt-3 font-sans text-[0.98rem] leading-[1.68] text-[var(--ink-secondary)]">
                  {project.description}
                </p>
                <div className="mt-6 border-t border-[var(--line)] pt-4 font-mono-tech text-[10px] leading-[1.6] tracking-[0.08em] text-[var(--ink-muted)]">
                  NOTE: {project.architectureNote}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--accent)]">
                  Core Features &amp; Capabilities
                </div>
                <ul className="mt-3 grid grid-cols-1 divide-y divide-[var(--line)] border-y border-[var(--line)] sm:grid-cols-2 sm:divide-y-0">
                  {project.features.map((feat, idx) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3 border-[var(--line)] py-3 font-sans text-[0.96rem] text-[var(--ink)] sm:border-b sm:pr-4"
                    >
                      <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive Clickable Signal Flow Strip */}
                <div className="mt-6 border-t border-[var(--line)] pt-5">
                  <div className="mb-3 font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)]">
                    Interactive Architecture Flow — Click Nodes
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {flowNodes.map((node, i) => {
                      const active = activeStage === i;
                      return (
                        <div key={node.label} className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setActiveStage(i);
                            }}
                            onMouseEnter={() => soundEngine.playHover()}
                            data-cursor="NODE"
                            className={`border px-3 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.1em] uppercase transition-all ${
                              active
                                ? 'border-[#1e22c0] bg-[#1e22c0] text-white shadow-[0_0_18px_rgba(30,34,192,0.4)]'
                                : 'border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)]'
                            }`}
                          >
                            {node.label}
                          </button>
                          {i < flowNodes.length - 1 && (
                            <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)] opacity-60" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 border-l-2 border-[var(--accent)] pl-3 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                    <span className="mr-2 uppercase text-[var(--accent)]">
                      {flowNodes[activeStage]?.kind}:
                    </span>
                    {flowNodes[activeStage]?.detail}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.utils.toArray<HTMLElement>('.project-entry').forEach((el) => {
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="drafting-grid relative border-b border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <CrosshairMark className="absolute left-5 top-6 text-[var(--ink)]" />
      <CrosshairMark className="absolute right-5 top-6 text-[var(--ink)]" />

      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        {/* Section Index Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">02</span>
            <span className="opacity-40">/</span>
            <span className="text-[var(--ink)]">
              <ScrambleText text="SELECTED PROJECTS" />
            </span>
          </div>
          <span>ARCHIVE — 03 SYSTEMS</span>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-10 lg:flex-row lg:items-end">
          <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[var(--ink)]">
            Selected Work
          </h2>
          <p className="max-w-[40ch] font-sans text-[1.02rem] leading-[1.6] text-[var(--ink-secondary)]">
            Practical systems spanning embedded AI, meteorological data analysis, and relational Java banking architecture. Click any visual stage to inspect full specifications.
          </p>
        </div>

        {/* Project Experiences */}
        <div>
          {PROJECTS.map((project, index) => (
            <ProjectExperience
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
              isExpanded={expandedId === project.id}
              onToggle={() =>
                setExpandedId((prev) => (prev === project.id ? null : project.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
