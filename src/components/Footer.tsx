import React, { useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Globe, Check } from 'lucide-react';
import { profileInfo } from '../data/portfolioData';

const SparkMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10Z"
    />
  </svg>
);

export const Footer: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer
      id="main-footer"
      className="relative mt-16 border-t border-[var(--rk-border)] bg-[var(--rk-bg)]/55 py-12 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Row */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-[var(--rk-border)] pb-9 md:flex-row">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 text-[var(--rk-text)]"
          >
            <SparkMark className="h-4 w-4 text-[var(--rk-cyan)]" />
            <span className="font-serif text-2xl leading-none italic">
              Ruisu<span className="text-[var(--rk-blue)] not-italic">.</span>
            </span>
            <span className="rk-eyebrow hidden pl-2 text-[var(--rk-text-faint)] sm:inline">
              RuisuTech
            </span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              { label: 'Inicio', href: '#inicio' },
              { label: 'Proyectos', href: '#proyectos' },
              { label: 'Tecnologías', href: '#tecnologias' },
              { label: 'Perfil', href: '#perfil' },
              { label: 'Contacto', href: '#contacto' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--rk-text-muted)] transition-colors hover:text-[var(--rk-sky)]"
              >
                {item.label}
              </a>
            ))}
            <a
              id="footer-root-link"
              href="https://ruisu.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--rk-text-muted)] transition-colors hover:text-[var(--rk-sky)]"
            >
              ← ruisu.tech
            </a>
          </nav>

          <button
            id="footer-back-to-top"
            type="button"
            onClick={scrollToTop}
            className="rk-btn py-2.5 cursor-pointer"
            aria-label="Volver al inicio de la página"
          >
            <span>Volver arriba</span>
            <ArrowUp className="h-3.5 w-3.5 text-[var(--rk-cyan)]" />
          </button>
        </div>

        {/* Closing Ornament */}
        <div className="py-11 text-center">
          <div className="mb-4 flex items-center justify-center gap-4 text-[var(--rk-cyan)]" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--rk-border-strong)]" />
            <span className="text-xs">✦</span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--rk-border-strong)]" />
          </div>
          <p className="font-serif text-[clamp(1.7rem,3.6vw,2.2rem)] font-medium italic leading-tight text-[var(--rk-text)]">
            La luz queda encendida.
          </p>
          <div className="mt-6">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-y border-dashed border-[var(--rk-border-strong)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--rk-text-muted)]">
              <span aria-hidden="true" className="text-[var(--rk-cyan)]">✦</span>
              Disponible · Pasa, siéntate
              <span aria-hidden="true" className="text-[var(--rk-cyan)]">✦</span>
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--rk-border)] pt-7 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--rk-text-faint)]">
            © {new Date().getFullYear()} {profileInfo.name} · RuisuTech
          </p>

          <div className="flex items-center gap-2">
            <a
              href={profileInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-[var(--rk-text-muted)] transition-colors hover:border-[var(--rk-border)] hover:text-[var(--rk-cyan)]"
              title="GitHub Repositories"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={profileInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-[var(--rk-text-muted)] transition-colors hover:border-[var(--rk-border)] hover:text-[var(--rk-cyan)]"
              title="LinkedIn (www.linkedin.com/in/ruisutech)"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            {profileInfo.websiteUrl && (
              <a
                href={profileInfo.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-[var(--rk-text-muted)] transition-colors hover:border-[var(--rk-border)] hover:text-[var(--rk-cyan)]"
                title="Portafolio Web (portfolio.ruisu.tech)"
              >
                <Globe className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--rk-text-muted)] transition-colors hover:border-[var(--rk-border)] hover:text-[var(--rk-cyan)]"
              title={copiedEmail ? "¡Correo copiado!" : `Copiar correo: ${profileInfo.email}`}
            >
              {copiedEmail ? <Check className="h-3.5 w-3.5 text-[var(--rk-cyan)]" /> : <Mail className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
