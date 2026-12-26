import React, { useState, useMemo } from 'react';
import { Cpu, Search, Sparkles, Code2, Database, Cloud, Wrench, Smartphone } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Todas');
  const [skillSearch, setSkillSearch] = useState<string>('');

  const categories = [
    'Todas',
    'Frontend',
    'Backend',
    'Mobile',
    'Bases de datos',
    'DevOps',
    'AI & Automation',
    'Tools'
  ];

  const categoryIcons: Record<string, React.ReactNode> = {
    'Todas': <Sparkles className="h-4 w-4" />,
    'Frontend': <Code2 className="h-4 w-4" />,
    'Backend': <Cpu className="h-4 w-4" />,
    'Mobile': <Smartphone className="h-4 w-4" />,
    'Bases de datos': <Database className="h-4 w-4" />,
    'DevOps': <Cloud className="h-4 w-4" />,
    'AI & Automation': <Sparkles className="h-4 w-4" />,
    'Tools': <Wrench className="h-4 w-4" />
  };

  const filteredSkills = useMemo(() => {
    return skillsData.filter((skill) => {
      const matchCat = activeCategory === 'Todas' || skill.category === activeCategory;
      const matchSearch =
        !skillSearch ||
        skill.name.toLowerCase().includes(skillSearch.toLowerCase().trim()) ||
        skill.category.toLowerCase().includes(skillSearch.toLowerCase().trim());
      return matchCat && matchSearch;
    });
  }, [activeCategory, skillSearch]);

  return (
    <section id="tecnologias" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 max-w-2xl">
          <div className="mb-4 flex items-center gap-3.5">
            <span className="rk-eyebrow text-[var(--rk-cyan)]">02</span>
            <span className="rk-eyebrow">Stack</span>
            <span className="rk-rule" aria-hidden="true" />
            <span className="rk-eyebrow hidden text-[var(--rk-text-faint)] sm:inline">
              {filteredSkills.length} / {skillsData.length}
            </span>
          </div>
          <h2 className="rk-display text-[clamp(2.1rem,5vw,3.1rem)] text-[var(--rk-text)]">
            Tecnologías <em>y herramientas</em>.
          </h2>
          <p className="mt-3 font-serif text-lg font-medium italic leading-relaxed text-[var(--rk-text-muted)] sm:text-xl">
            Lenguajes, frameworks, bases de datos y herramientas listadas en el perfil técnico.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mb-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            id="skill-category-filters"
            className="flex max-w-full items-center gap-0.5 self-start overflow-x-auto rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/70 p-1 backdrop-blur-xl lg:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rk-tab ${activeCategory === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--rk-text-muted)]" />
            <input
              id="search-skills-input"
              type="text"
              placeholder="Buscar tecnología..."
              value={skillSearch}
              onChange={(e) => setSkillSearch(e.target.value)}
              className="rk-field py-2.5 pl-10 text-xs"
            />
          </div>
        </div>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="glass-panel rounded-2xl border-dashed py-14 text-center">
            <p className="font-serif text-lg italic text-[var(--rk-text-muted)]">
              No hay tecnologías que coincidan con la búsqueda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                id={`skill-item-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                className="glass-panel group flex items-center gap-3.5 rounded-2xl p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/10 text-[var(--rk-cyan)] transition-all duration-500 group-hover:border-[var(--rk-border-strong)] group-hover:shadow-[0_0_24px_-8px_var(--rk-glow)]">
                  {categoryIcons[skill.category] || <Code2 className="h-4 w-4" />}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-[var(--rk-text)] transition-colors group-hover:text-[var(--rk-sky)]">
                    {skill.name}
                  </h3>
                  <span className="rk-eyebrow block truncate text-[9px] text-[var(--rk-text-faint)]">
                    {skill.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
