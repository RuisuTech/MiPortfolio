import React, { useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download, Globe, Check } from 'lucide-react';
import { profileInfo } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadCV = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/CV_Jose_Luis_Guzman.pdf');
      if (!response.ok) throw new Error('Network error');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'CV_Jose_Luis_Guzman.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      window.location.href = '/CV_Jose_Luis_Guzman.pdf';
    }
  };

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="reveal relative mb-7" style={{ '--d': '40ms' } as React.CSSProperties}>
            <div className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,var(--rk-glow),transparent_70%)] blur-xl" aria-hidden="true" />
            <div className="relative rounded-full border border-[var(--rk-border-strong)] bg-[var(--rk-bg-card)]/70 p-1.5 backdrop-blur-xl">
              <img
                src={profileInfo.avatarUrl || "https://avatars.githubusercontent.com/u/138331809?v=4"}
                alt={profileInfo.name}
                className="h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
              />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--rk-border-strong)] bg-[var(--rk-bg)]/90 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[var(--rk-cyan)] backdrop-blur-xl">
                @{profileInfo.username || 'RuisuTech'}
              </span>
            </div>
          </div>

          {/* Eyebrow */}
          <p className="rk-eyebrow reveal flex items-center gap-2.5 text-[var(--rk-cyan)]" style={{ '--d': '120ms' } as React.CSSProperties}>
            <span className="pulse-dot" aria-hidden="true" />
            {profileInfo.role}
          </p>

          {/* Display Name */}
          <h1 className="rk-display reveal mt-5 text-[clamp(3rem,10vw,5.8rem)] text-[var(--rk-text)]" style={{ '--d': '200ms' } as React.CSSProperties}>
            Jose Luis <em>Guzman</em><span className="not-italic text-[var(--rk-blue)]">.</span>
          </h1>

          <p className="reveal mt-5 max-w-xl font-serif text-[clamp(1.25rem,2.4vw,1.55rem)] font-medium italic leading-snug text-[var(--rk-text-muted)]" style={{ '--d': '280ms' } as React.CSSProperties}>
            Código con lógica, interfaces con calma.
          </p>

          <p className="reveal mt-5 max-w-xl text-sm leading-relaxed text-[var(--rk-text-muted)] sm:text-[15px]" style={{ '--d': '340ms' } as React.CSSProperties}>
            {profileInfo.headline}
          </p>

          {/* Actions */}
          <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-3" style={{ '--d': '420ms' } as React.CSSProperties}>
            <button
              id="hero-cta-projects"
              onClick={() => handleScrollTo('#proyectos')}
              className="rk-btn rk-btn-primary cursor-pointer"
            >
              <span>Ver proyectos</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>

            <button
              id="hero-cta-contact"
              onClick={() => handleScrollTo('#contacto')}
              className="rk-btn cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--rk-cyan)]" />
              <span>Contactar</span>
            </button>

            <a
              id="hero-cta-cv"
              href="/CV_Jose_Luis_Guzman.pdf"
              download="CV_Jose_Luis_Guzman.pdf"
              onClick={handleDownloadCV}
              title="Descargar Currículum Vitae (PDF)"
              className="rk-btn"
            >
              <Download className="h-3.5 w-3.5 text-[var(--rk-cyan)]" />
              <span>Descargar CV</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="reveal mt-8 flex items-center gap-2.5" style={{ '--d': '500ms' } as React.CSSProperties}>
            <a
              id="hero-social-github"
              href={profileInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/60 text-[var(--rk-text-muted)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--rk-border-strong)] hover:text-[var(--rk-cyan)]"
              title="Perfil y Repositorios en GitHub"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              id="hero-social-linkedin"
              href={profileInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/60 text-[var(--rk-text-muted)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--rk-border-strong)] hover:text-[var(--rk-cyan)]"
              title="Perfil Profesional en LinkedIn (www.linkedin.com/in/ruisutech)"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            {profileInfo.websiteUrl && (
              <a
                id="hero-social-website"
                href={profileInfo.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/60 text-[var(--rk-text-muted)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--rk-border-strong)] hover:text-[var(--rk-cyan)]"
                title="Sitio Web Oficial (www.ruisu.tech)"
              >
                <Globe className="h-[18px] w-[18px]" />
              </a>
            )}
            <button
              id="hero-social-email"
              type="button"
              onClick={handleCopyEmail}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/60 text-[var(--rk-text-muted)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--rk-border-strong)] hover:text-[var(--rk-cyan)]"
              title={copiedEmail ? "¡Correo copiado al portapapeles!" : `Copiar correo: ${profileInfo.email}`}
            >
              {copiedEmail ? <Check className="h-[18px] w-[18px] text-[var(--rk-cyan)]" /> : <Mail className="h-[18px] w-[18px]" />}
            </button>
          </div>

          <a
            href="#proyectos"
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo('#proyectos');
            }}
            className="cue reveal mt-14"
            style={{ '--d': '620ms' } as React.CSSProperties}
          >
            <span>Explorar</span>
            <i aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
