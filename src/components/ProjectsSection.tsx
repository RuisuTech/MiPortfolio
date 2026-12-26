import React, { useState, useMemo } from 'react';
import { Github, Search, Sparkles, Star, ArrowUpRight, Info } from 'lucide-react';
import { Project } from '../types';
import { projectsData, DEFAULT_PROJECT_IMAGE, DEFAULT_PROJECT_BANNER } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['Todos', 'Fullstack', 'Mobile', 'AI', 'Backend', 'Frontend'];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === 'Todos' || project.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="proyectos" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 max-w-2xl">
          <div className="mb-4 flex items-center gap-3.5">
            <span className="rk-eyebrow text-[var(--rk-cyan)]">01</span>
            <span className="rk-eyebrow">Proyectos</span>
            <span className="rk-rule" aria-hidden="true" />
            <span className="rk-eyebrow hidden text-[var(--rk-text-faint)] sm:inline">
              {filteredProjects.length} / {projectsData.length}
            </span>
          </div>
          <h2 className="rk-display text-[clamp(2.1rem,5vw,3.1rem)] text-[var(--rk-text)]">
            Proyectos <em>realizados</em>.
          </h2>
          <p className="mt-3 font-serif text-lg font-medium italic leading-relaxed text-[var(--rk-text-muted)] sm:text-xl">
            Selección de proyectos desarrollados en entornos web, mobile y backend.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mb-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            id="project-category-tabs"
            className="flex max-w-full items-center gap-0.5 self-start overflow-x-auto rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/70 p-1 backdrop-blur-xl lg:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rk-tab ${selectedCategory === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--rk-text-muted)]" />
            <input
              id="search-projects-input"
              type="text"
              placeholder="Buscar por tecnología o nombre..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rk-field py-2.5 pl-10 text-xs"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="glass-panel rounded-2xl border-dashed py-16 text-center">
            <p className="font-serif text-lg italic text-[var(--rk-text-muted)]">
              No se encontraron proyectos con los criterios de búsqueda.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--rk-cyan)] hover:text-[var(--rk-sky)] cursor-pointer"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const projectImage = project.image || DEFAULT_PROJECT_IMAGE;
              const isLogoImage =
                projectImage === DEFAULT_PROJECT_IMAGE ||
                projectImage.includes('avatars.githubusercontent.com') ||
                projectImage.includes('project-default');

              return (
                <article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  className="rk-project-card glass-panel group flex flex-col overflow-hidden"
                >
                  {/* Image Banner */}
                  <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-[var(--rk-bg-elevated)]">
                    {isLogoImage ? (
                      <>
                        <img
                          src={projectImage}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-125 select-none object-cover opacity-25 blur-xl"
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--rk-cyan)_1px,transparent_1px)] [background-size:18px_18px] opacity-10" />
                        <div className="relative z-10 h-18 w-18 rounded-2xl border border-[var(--rk-border-strong)] bg-[var(--rk-bg-card)]/70 p-1.5 shadow-[0_0_32px_-12px_var(--rk-glow)] backdrop-blur-xl transition-transform duration-500 group-hover:scale-105">
                          <img
                            src={projectImage}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src = DEFAULT_PROJECT_BANNER;
                            }}
                            className="h-full w-full rounded-xl bg-[var(--rk-bg)] object-cover"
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
                        className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                        loading="lazy"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--rk-bg-elevated)] via-transparent to-black/10" />

                    {/* Badges */}
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg)]/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--rk-cyan)] backdrop-blur-md">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--rk-indigo)]/30 bg-[var(--rk-bg)]/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--rk-indigo)] backdrop-blur-md">
                          <Sparkles className="h-3 w-3" />
                          Destacado
                        </span>
                      )}
                    </div>

                    {project.stars && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg)]/70 px-2 py-1 font-mono text-[9px] font-medium text-[var(--rk-gold)] backdrop-blur-md">
                        <Star className="h-2.5 w-2.5 fill-current" />
                        {project.stars}
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rk-eyebrow text-[var(--rk-cyan)]">{project.year}</span>
                      <span className="rk-eyebrow text-[var(--rk-text-faint)]">{project.category}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold leading-tight text-[var(--rk-text)] transition-colors duration-300 group-hover:text-[var(--rk-sky)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-serif text-[15px] font-medium italic leading-snug text-[var(--rk-text-muted)]">
                      {project.tagline}
                    </p>
                    <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-[var(--rk-text-muted)]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span key={tag} className="rk-chip">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 5 && (
                        <span className="rk-chip rk-chip-muted">+{project.tags.length - 5}</span>
                      )}
                    </div>

                    {/* Actions Bar */}
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--rk-border)] pt-4">
                      <button
                        id={`project-details-btn-${project.id}`}
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--rk-text-muted)] transition-colors hover:text-[var(--rk-sky)] cursor-pointer"
                      >
                        <Info className="h-3.5 w-3.5 text-[var(--rk-cyan)]" />
                        <span>Detalles</span>
                      </button>

                      <a
                        id={`project-github-link-${project.id}`}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--rk-cyan)] transition-colors hover:text-[var(--rk-sky)]"
                        title="Ver repositorio de código"
                        aria-label={`Repositorio GitHub de ${project.title}`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* GitHub Banner */}
        <div className="glass-panel mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl p-6 sm:p-7 md:flex-row">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-blue)]/10 text-[var(--rk-cyan)] sm:flex">
              <Github className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-serif text-2xl font-semibold leading-tight text-[var(--rk-text)]">
                Explora todos los repositorios en GitHub
              </h4>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--rk-text-muted)]">
                Proyectos de código abierto, apps móviles con IA, APIs en Spring Boot, React 19 y más.
              </p>
            </div>
          </div>
          <a
            id="github-all-repos-cta"
            href="https://github.com/RuisuTech?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="rk-btn rk-btn-primary shrink-0"
          >
            <span>Ver GitHub @RuisuTech</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
