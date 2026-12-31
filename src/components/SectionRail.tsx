import { useEffect, useState } from 'react';
import { soundEngine } from '../lib/sound';

const RAIL_SECTIONS = [
  { id: 'hero', num: '00', label: 'INTRO' },
  { id: 'about', num: '01', label: 'ABOUT' },
  { id: 'projects', num: '02', label: 'WORK' },
  { id: 'experience', num: '03', label: 'EXP' },
  { id: 'skills', num: '04', label: 'SKILLS' },
  { id: 'education', num: '05', label: 'EDU' },
  { id: 'contact', num: '06', label: 'CONTACT' },
];

export function SectionRail({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.65], rootMargin: '-10% 0px -15% 0px' }
    );

    RAIL_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const onDarkStage = activeId === 'hero' || activeId === 'contact';

  return (
    <aside
      aria-label="Section index"
      className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2.5 2xl:flex"
    >
      {RAIL_SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => {
              soundEngine.playNav();
              onNavigate(sec.id);
            }}
            onMouseEnter={() => soundEngine.playHover()}
            data-cursor={sec.label}
            className="group flex items-center gap-2 text-left"
          >
            <span
              className={`block h-[2px] transition-all duration-300 ${
                active
                  ? onDarkStage
                    ? 'w-7 bg-[#73f2ff]'
                    : 'w-7 bg-[var(--accent)]'
                  : onDarkStage
                  ? 'w-3 bg-white/35 group-hover:w-5 group-hover:bg-white/75'
                  : 'w-3 bg-[var(--ink-muted)]/40 group-hover:w-5 group-hover:bg-[var(--accent)]'
              }`}
            />
            <span
              className={`font-mono-tech text-[9px] tracking-[0.14em] transition-opacity duration-200 ${
                active
                  ? onDarkStage
                    ? 'text-white opacity-100'
                    : 'text-[var(--accent)] opacity-100 font-semibold'
                  : onDarkStage
                  ? 'text-white/70 opacity-0 group-hover:opacity-100'
                  : 'text-[var(--ink-muted)] opacity-0 group-hover:opacity-100'
              }`}
            >
              {sec.num}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
