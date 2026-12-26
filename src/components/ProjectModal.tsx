import React, { useEffect } from 'react';
import { X, Github, Star, Cpu, Layers, CheckCircle, Calendar, ArrowUpRight, Target } from 'lucide-react';
import { Project } from '../types';
import { DEFAULT_PROJECT_IMAGE, DEFAULT_PROJECT_BANNER } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md animate-fade-in sm:p-6"
      onClick={onClose}
    >
      <div
        id="project-modal-container"
        className="rk-modal relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-y-auto rounded-3xl text-[var(--rk-text)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--rk-border)] bg-[var(--rk-modal-bg)] px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="rk-chip">{project.category}</span>
            <span className="rk-eyebrow flex items-center gap-1.5 text-[var(--rk-text-faint)]">
              <Calendar className="h-3 w-3 text-[var(--rk-cyan)]" />
              {project.year}
            </span>
          </div>

          <button
            id="modal-close-button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-[var(--rk-text-muted)] transition-colors hover:border-[var(--rk-border)] hover:text-[var(--rk-text)] cursor-pointer"
            aria-label="Cerrar ventana modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Project Image Banner */}
        {(() => {
          const projectImage = project.image || DEFAULT_PROJECT_IMAGE;
          const isLogoImage =
            projectImage === DEFAULT_PROJECT_IMAGE ||
            projectImage.includes('avatars.githubusercontent.com') ||
            projectImage.includes('project-default');

          return (
            <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-[var(--rk-bg-elevated)] sm:h-72">
              {isLogoImage ? (
                <>
                  <img
                    src={projectImage}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-125 select-none object-cover opacity-25 blur-2xl"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--rk-cyan)_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
                  <div className="relative z-10 h-24 w-24 rounded-3xl border border-[var(--rk-border-strong)] bg-[var(--rk-bg-card)]/70 p-1.5 shadow-[0_0_40px_-14px_var(--rk-glow)] backdrop-blur-xl sm:h-28 sm:w-28">
                    <img
                      src={projectImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = DEFAULT_PROJECT_BANNER;
                      }}
                      className="h-full w-full rounded-2xl bg-[var(--rk-bg)] object-cover"
                      loading="lazy"
                    />
                  </div>
                </>
              ) : (
                <img
                  src={projectImage}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_PROJECT_IMAGE;
                  }}
                  className="h-full w-full object-cover opacity-90"
                  loading="lazy"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--rk-modal-bg)] via-[var(--rk-modal-bg)]/35 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 z-10 text-[var(--rk-text)]">
                <h2 className="rk-display text-3xl sm:text-4xl">{project.title}</h2>
                <p className="mt-1 font-serif text-base font-medium italic text-[var(--rk-cyan)]">
                  {project.tagline}
                </p>
              </div>
            </div>
          );
        })()}

        {/* Body */}
        <div className="space-y-7 p-6 sm:p-7">
          {/* Links & Stars */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rk-border)] pb-5">
            <div className="flex flex-wrap items-center gap-2">
              {project.demoUrl && (
                <a
                  id="modal-project-demo"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rk-btn rk-btn-primary py-2.5"
                >
                  <span>Ver demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              <a
                id="modal-project-github"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rk-btn py-2.5"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Repo GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {project.stars && (
              <span className="rk-chip rk-chip-gold">
                <Star className="h-3 w-3 fill-current" />
                {project.stars} Stars
              </span>
            )}
          </div>

          {/* Problem */}
          {project.problem && (
            <div>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="rk-eyebrow flex items-center gap-2 text-[var(--rk-text-faint)]">
                  <Target className="h-3.5 w-3.5 text-[var(--rk-cyan)]" />
                  Problema
                </h3>
                <span className="rk-rule" aria-hidden="true" />
              </div>
              <p className="text-sm leading-[1.85] text-[var(--rk-text-muted)] sm:text-[15px]">
                {project.problem}
              </p>
            </div>
          )}

          {/* Technical Decisions */}
          {project.approach && (
            <div>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="rk-eyebrow flex items-center gap-2 text-[var(--rk-text-faint)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--rk-blue)]" />
                  Decisiones técnicas
                </h3>
                <span className="rk-rule" aria-hidden="true" />
              </div>
              <p className="text-sm leading-[1.85] text-[var(--rk-text-muted)] sm:text-[15px]">
                {project.approach}
              </p>
            </div>
          )}

          {/* Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="rk-eyebrow text-[var(--rk-text-faint)]">Métricas clave</h3>
                <span className="rk-rule" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/5 p-4"
                  >
                    <span className="rk-eyebrow block text-[9px] text-[var(--rk-text-faint)]">
                      {metric.label}
                    </span>
                    <span className="mt-1 block font-serif text-xl font-semibold leading-tight text-[var(--rk-sky)]">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <h3 className="rk-eyebrow text-[var(--rk-text-faint)]">Descripción general</h3>
              <span className="rk-rule" aria-hidden="true" />
            </div>
            <p className="text-sm leading-[1.85] text-[var(--rk-text-muted)] sm:text-[15px]">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* Key Features */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="rk-eyebrow flex items-center gap-2 text-[var(--rk-text-faint)]">
                  <CheckCircle className="h-3.5 w-3.5 text-[var(--rk-cyan)]" />
                  Características clave
                </h3>
                <span className="rk-rule" aria-hidden="true" />
              </div>
              <ul className="space-y-2.5">
                {project.keyFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[13px] leading-relaxed text-[var(--rk-text-muted)] sm:text-sm"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--rk-cyan)] shadow-[0_0_8px_var(--rk-glow)]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Architecture */}
          {project.architecture && project.architecture.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="rk-eyebrow flex items-center gap-2 text-[var(--rk-text-faint)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--rk-blue)]" />
                  Arquitectura técnica
                </h3>
                <span className="rk-rule" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                {project.architecture.map((arch, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/5 px-4 py-3 font-mono text-[11px] leading-relaxed text-[var(--rk-text-muted)]"
                  >
                    {arch}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stack */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <h3 className="rk-eyebrow flex items-center gap-2 text-[var(--rk-text-faint)]">
                <Cpu className="h-3.5 w-3.5 text-[var(--rk-indigo)]" />
                Stack tecnológico
              </h3>
              <span className="rk-rule" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rk-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-[var(--rk-border)] p-4">
          <button onClick={onClose} className="rk-btn py-2.5 cursor-pointer">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
