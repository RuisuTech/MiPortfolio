import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProfileSection } from './components/ProfileSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [themeReady, setThemeReady] = useState<boolean>(false);

  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Load saved theme after hydration so SSR markup stays deterministic
  useEffect(() => {
    try {
      const savedTheme = window.localStorage?.getItem('portfolio-theme');
      if (savedTheme === 'light') {
        setIsDark(false);
      }
    } catch {
      // Storage unavailable: keep default dark theme
    }
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    const root = document.documentElement;
    try {
      if (isDark) {
        root.classList.add('dark');
        root.classList.remove('light');
        root.setAttribute('data-theme', 'dark');
        window.localStorage?.setItem('portfolio-theme', 'dark');
      } else {
        root.classList.remove('dark');
        root.classList.add('light');
        root.setAttribute('data-theme', 'light');
        window.localStorage?.setItem('portfolio-theme', 'light');
      }
    } catch {
      // Storage unavailable: still apply theme classes
      root.classList.toggle('dark', isDark);
      root.classList.toggle('light', !isDark);
      root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    }
  }, [isDark, themeReady]);

  useEffect(() => {
    const sectionIds = ['inicio', 'proyectos', 'tecnologias', 'perfil', 'contacto'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }

      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--rk-bg)] font-sans text-[var(--rk-text)] transition-colors duration-300 selection:bg-[var(--rk-blue)]/30 selection:text-white">
      {/* Luz ambiental, viñeta y grano */}
      <div className="room" aria-hidden="true">
        <div className="room__glow-top" />
        <div className="room__glow-low" />
        <div className="room__glow-side" />
        <div className="room__vignette" />
        <div className="room__grain" />
      </div>

      {/* Progreso de lectura */}
      <div className="rk-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <div className="relative z-10">
        <Navbar
          isDark={isDark}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
        />

        <main id="main-content">
          <Hero />
          <ProjectsSection />
          <SkillsSection />
          <ProfileSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
