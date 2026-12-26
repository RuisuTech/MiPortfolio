import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Sparkles, Send } from 'lucide-react';
import { DarkModeToggle } from './DarkModeToggle';
import { profileInfo } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
}

const SparkMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10Z"
    />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Tecnologías', href: '#tecnologias' },
    { label: 'Perfil', href: '#perfil' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? 'border-b border-[var(--rk-border)] bg-[var(--rk-bg)]/75 py-3 backdrop-blur-2xl'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            id="brand-logo-link"
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="group flex items-center gap-2.5 text-[var(--rk-text)]"
          >
            <SparkMark className="h-4 w-4 text-[var(--rk-cyan)] drop-shadow-[0_0_8px_var(--rk-glow)] transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-serif text-2xl leading-none italic">
              Ruisu<span className="text-[var(--rk-blue)] not-italic">.</span>
            </span>
            <span className="rk-eyebrow hidden pl-2 text-[var(--rk-text-faint)] sm:inline">
              RuisuTech
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            id="desktop-nav"
            className="hidden items-center gap-0.5 rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/70 p-1 backdrop-blur-xl md:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.href}
                  id={`nav-link-${item.href.replace('#', '')}`}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? 'border-[var(--rk-border-strong)] bg-[var(--rk-blue)]/15 text-[var(--rk-sky)] shadow-[0_0_24px_-12px_var(--rk-glow)]'
                      : 'border-transparent text-[var(--rk-text-muted)] hover:bg-[var(--rk-blue)]/10 hover:text-[var(--rk-text)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              id="nav-root-link"
              href="https://ruisu.tech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Volver a ruisu.tech"
              className="mr-1 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--rk-text-muted)] transition-colors hover:text-[var(--rk-sky)] lg:inline-flex"
            >
              ← ruisu.tech
            </a>

            <a
              id="nav-github-link"
              href={profileInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Repositorios en GitHub"
              aria-label="GitHub Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/70 text-[var(--rk-text-muted)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--rk-border-strong)] hover:text-[var(--rk-cyan)]"
            >
              <Github className="h-4 w-4" />
            </a>

            <DarkModeToggle isDark={isDark} onToggle={onToggleTheme} />

            <a
              id="nav-contact-cta"
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contacto');
              }}
              className="rk-btn rk-btn-primary px-4 py-2.5 text-[10px]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Contacto</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <DarkModeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button
              id="mobile-menu-button"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/70 text-[var(--rk-text)] backdrop-blur-xl transition-colors hover:border-[var(--rk-border-strong)] hover:text-[var(--rk-cyan)]"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-overlay"
          className="fixed inset-0 top-[65px] z-40 bg-[var(--rk-bg)]/85 backdrop-blur-xl animate-fade-in md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-drawer-content"
            className="mx-4 mt-2 rounded-2xl border border-[var(--rk-border)] bg-[var(--rk-bg-elevated)]/95 p-5 shadow-2xl backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.href}
                    id={`mobile-nav-link-${item.href.replace('#', '')}`}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`flex items-center justify-between border-b border-[var(--rk-border)] px-1 py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors last:border-b-0 ${
                      isActive ? 'text-[var(--rk-sky)]' : 'text-[var(--rk-text-muted)] hover:text-[var(--rk-text)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <Sparkles className="h-3.5 w-3.5 text-[var(--rk-cyan)]" />}
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                id="mobile-github-repo-link"
                href={profileInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rk-btn w-full"
              >
                <Github className="h-4 w-4" />
                <span>Explorar GitHub</span>
              </a>

              <a
                id="mobile-root-link"
                href="https://ruisu.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="rk-btn w-full"
              >
                <span>← ruisu.tech</span>
              </a>

              <a
                id="mobile-contact-cta-btn"
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contacto');
                }}
                className="rk-btn rk-btn-primary w-full"
              >
                <Send className="h-4 w-4" />
                <span>Escríbeme un mensaje</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
