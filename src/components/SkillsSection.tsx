import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { soundEngine } from '../lib/sound';
import { CrosshairMark } from './StarGlint';
import { ScrambleText } from './ScrambleText';

type Filter = 'all' | 'technical' | 'soft';

const SKILL_CONTEXT: Record<string, string> = {
  Java: 'Used in Bank Management System and backend internship training.',
  'Core Java': 'Covered during Java Full Stack Internship at Glowlogics Solutions.',
  'Spring Boot': 'Backend API framework trained during Glowlogics Solutions internship.',
  MySQL: 'Relational database used in Bank Management System & Glowlogics training.',
  HTML5: 'Core web markup foundation from full stack internship training.',
  CSS3: 'Styling and layout foundation from full stack internship training.',
  JavaScript: 'Frontend scripting trained during Glowlogics Solutions internship.',
  'AWS EC2': 'Compute instance training at Cloud Institution, Bengaluru.',
  S3: 'Object storage training at Cloud Institution, Bengaluru.',
  IAM: 'Identity & access management training at Cloud Institution.',
  VPC: 'Cloud networking & VPC training at Cloud Institution.',
  RDS: 'Managed relational database training at Cloud Institution.',
  Git: 'Version control workflow for software development.',
  GitHub: 'Source hosting — view profile at github.com/PavanKrishnaV.',
  OOPS: 'Core object-oriented design foundation for Java development.',
  'Data Structures and Algorithms': 'Problem-solving and algorithmic thinking foundation.',
};

export function SkillsSection() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedSkill, setSelectedSkill] = useState<string>('Java');

  const visibleGroups = SKILL_GROUPS.filter((g) =>
    filter === 'all' ? true : g.kind === filter
  );

  return (
    <section
      id="skills"
      className="drafting-grid relative border-b border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <CrosshairMark className="absolute left-5 top-6 text-[var(--ink)]" />
      <CrosshairMark className="absolute right-5 top-6 text-[var(--ink)]" />

      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="text-[var(--accent)]">04</span>
            <span className="opacity-40">/</span>
            <span className="text-[var(--ink)]">
              <ScrambleText text="TECHNICAL SKILLS MATRIX" />
            </span>
          </div>
          <span>CALIBRATED CAPABILITIES</span>
        </div>

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
            Tools &amp; Foundations
          </h2>

          {/* Minimal HUD filter switch */}
          <div
            role="tablist"
            aria-label="Filter skills"
            className="inline-flex border border-[var(--line-strong)] bg-[var(--bg-elevated)] p-1"
          >
            {(['all', 'technical', 'soft'] as Filter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    soundEngine.playClick();
                    setFilter(tab);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  data-cursor="FILTER"
                  className={`relative px-4 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                    active ? 'text-white' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillsFilterPill"
                      className="absolute inset-0 bg-[#1e22c0]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Matrix Grid — zero rounded SaaS boxes */}
        <div className="grid grid-cols-1 border-l border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {visibleGroups.map((group) => (
            <motion.div
              layout
              key={group.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              onMouseEnter={() => soundEngine.playHover()}
              className={`group relative flex flex-col justify-between border-b border-r border-[var(--line)] bg-[var(--bg-elevated)]/40 p-6 transition-colors duration-300 hover:bg-[var(--bg-elevated)] sm:p-8 ${
                group.id === 'cloud-devops' || group.id === 'soft-skills'
                  ? 'sm:col-span-2'
                  : ''
              }`}
            >
              <div>
                <div className="mb-6 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                  <span className="text-[var(--accent)]">{group.index}</span>
                  <span>{group.kind === 'technical' ? 'TECH' : 'HUMAN'}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {group.category}
                </h3>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isSelected = selectedSkill === item;
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedSkill(item);
                      }}
                      data-cursor="INSPECT"
                      className={`border px-3 py-1.5 font-mono-tech text-[11px] font-medium transition-all duration-200 ${
                        isSelected
                          ? 'border-[#1e22c0] bg-[#1e22c0] text-white shadow-[0_0_18px_rgba(30,34,192,0.35)]'
                          : 'border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)] group-hover:border-[var(--accent)]/50 hover:border-[#1e22c0] hover:bg-[#1e22c0] hover:text-white'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live Selected Skill Telemetry Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSkill}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-6 flex flex-col justify-between gap-2 border border-[var(--line-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 font-mono-tech text-[11px] sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="font-semibold uppercase text-[var(--ink)]">{selectedSkill}</span>
            </div>
            <span className="text-[var(--ink-secondary)]">
              {SKILL_CONTEXT[selectedSkill] ?? `Selected capability in Pavan Krishna V's profile.`}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
