import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { scrollBus } from './lib/scrollBus';
import { soundEngine } from './lib/sound';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { HudHeader } from './components/HudHeader';
import { CommandPalette } from './components/CommandPalette';
import { SectionRail } from './components/SectionRail';
import { KineticRibbon } from './components/KineticRibbon';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationAndCertsSection } from './components/EducationAndCertsSection';
import { ContactSection } from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = sessionStorage.getItem('pkv_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  const [cmdOpen, setCmdOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Global Cmd+K / Ctrl+K shortcut for interactive command console
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEngine.playNav();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      sessionStorage.setItem('pkv_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Unlock AudioContext on first user gesture ONLY if user had previously enabled sound
  useEffect(() => {
    const unlock = () => {
      soundEngine.unlockIfRemembered();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  // Synchronized Lenis + GSAP ScrollTrigger + ScrollBus loop
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const onScroll = () => {
        const limit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollBus.update({
          scrollY: window.scrollY,
          limit,
          progress: Math.min(1, Math.max(0, window.scrollY / limit)),
          velocity: 0,
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { scroll: number; limit: number; progress: number; velocity: number }) => {
      scrollBus.update({
        scrollY: e.scroll,
        limit: Math.max(1, e.limit),
        progress: e.progress,
        velocity: e.velocity,
      });
      ScrollTrigger.update();
    });

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after fonts settle
    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'hero' ? 0 : -40, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    soundEngine.playNav();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-[#1e22c0] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:text-white"
      >
        Skip to content
      </a>

      <Preloader />
      <CustomCursor />
      <SectionRail onNavigate={handleNavigate} />
      <HudHeader
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onOpenCommand={() => setCmdOpen(true)}
      />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <HeroSection onNavigate={handleNavigate} />
        <KineticRibbon
          variant="cobalt"
          items={[
            'JAVA FULL STACK',
            'EDGE AI & OPENCV',
            'SPRING BOOT',
            'AWS CLOUD',
            'MYSQL & REST APIS',
            'CREATIVE ENGINEERING',
          ]}
        />
        <AboutSection />
        <ProjectsSection />
        <KineticRibbon
          variant="surface"
          direction={-1}
          items={[
            'ALZHEIMER ASSISTANCE AI',
            'WEATHER FORECASTING',
            'BANK MANAGEMENT SYSTEM',
            'KOLAR · KARNATAKA · IN',
          ]}
        />
        <ExperienceSection />
        <SkillsSection />
        <EducationAndCertsSection />
      </main>

      <ContactSection onBackToTop={handleBackToTop} />
    </div>
  );
}

export default App;
