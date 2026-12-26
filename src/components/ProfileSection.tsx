import React, { useState } from 'react';
import { Briefcase, GraduationCap, Award, MapPin, Calendar, ChevronRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import { experienceData, educationData, certificationsData, profileInfo } from '../data/portfolioData';

export const ProfileSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experiencia' | 'educacion' | 'certificaciones'>('experiencia');

  return (
    <section id="perfil" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 max-w-2xl">
          <div className="mb-4 flex items-center gap-3.5">
            <span className="rk-eyebrow text-[var(--rk-cyan)]">03</span>
            <span className="rk-eyebrow">Trayectoria</span>
            <span className="rk-rule" aria-hidden="true" />
          </div>
          <h2 className="rk-display text-[clamp(2.1rem,5vw,3.1rem)] text-[var(--rk-text)]">
            Sobre mí <em>y trayectoria</em>.
          </h2>
          <p className="mt-3 font-serif text-lg font-medium italic leading-relaxed text-[var(--rk-text-muted)] sm:text-xl">
            Formación en desarrollo de software, experiencia en proyectos prácticos y constante aprendizaje técnico.
          </p>
        </div>

        {/* Bio Card */}
        <div className="glass-panel mb-10 rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-1">
              <div className="flex items-center gap-4">
                <div className="rounded-full border border-[var(--rk-border-strong)] bg-[var(--rk-bg-card)]/70 p-1">
                  <img
                    src={profileInfo.avatarUrl || "https://avatars.githubusercontent.com/u/138331809?v=4"}
                    alt={profileInfo.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl font-semibold leading-tight text-[var(--rk-text)]">
                    {profileInfo.name}
                  </h3>
                  <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--rk-cyan)]">
                    @{profileInfo.username || 'RuisuTech'}
                  </span>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--rk-text-faint)]">
                    {profileInfo.role}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--rk-border)] pt-5 text-[13px] text-[var(--rk-text-muted)]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--rk-cyan)]" />
                  <span>{profileInfo.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--rk-blue)]" />
                  <span>Proyectos de código abierto en GitHub</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <HeartHandshake className="h-4 w-4 shrink-0 text-[var(--rk-indigo)]" />
                  <span>Enfoque en código ordenado y buenas prácticas</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-[1.85] text-[var(--rk-text-muted)] lg:col-span-2 sm:text-[15px]">
              {profileInfo.bio.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'text-[var(--rk-text)]/90' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-9 flex justify-start sm:justify-center">
          <div
            id="profile-nav-tabs"
            className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/70 p-1 backdrop-blur-xl"
          >
            <button
              onClick={() => setActiveTab('experiencia')}
              className={`rk-tab ${activeTab === 'experiencia' ? 'is-active' : ''}`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Experiencia</span>
            </button>

            <button
              onClick={() => setActiveTab('educacion')}
              className={`rk-tab ${activeTab === 'educacion' ? 'is-active' : ''}`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Educación</span>
            </button>

            <button
              onClick={() => setActiveTab('certificaciones')}
              className={`rk-tab ${activeTab === 'certificaciones' ? 'is-active' : ''}`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>Certificaciones</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Experiencia */}
        {activeTab === 'experiencia' && (
          <div className="relative space-y-6 before:absolute before:inset-y-2 before:left-4 before:w-px before:bg-gradient-to-b before:from-[var(--rk-border-strong)] before:via-[var(--rk-border)] before:to-transparent sm:before:left-8">
            {experienceData.map((exp) => (
              <div
                key={exp.id}
                id={`exp-card-${exp.id}`}
                className="group relative pl-10 sm:pl-16"
              >
                <div className="absolute left-4 top-7 h-3 w-3 -translate-x-1/2 rotate-45 border border-[var(--rk-border-strong)] bg-[var(--rk-bg)] shadow-[0_0_14px_var(--rk-glow)] transition-transform duration-500 group-hover:scale-125 sm:left-8" />

                <div className="glass-panel rounded-2xl p-6 sm:p-7">
                  <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h4 className="font-serif text-2xl font-semibold leading-tight text-[var(--rk-text)]">
                        {exp.role}
                      </h4>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--rk-cyan)]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--rk-text-muted)]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-[var(--rk-cyan)]" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-[var(--rk-cyan)]" />
                        {exp.location}
                      </span>
                      <span className="rk-chip py-1 text-[9px]">{exp.type}</span>
                    </div>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-[var(--rk-text-muted)]">
                    {exp.summary}
                  </p>

                  {/* Achievements */}
                  <div className="mb-5 space-y-2.5">
                    <h5 className="rk-eyebrow text-[9px] text-[var(--rk-text-faint)]">
                      Logros cuantificables
                    </h5>
                    <ul className="space-y-2">
                      {exp.achievements.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[var(--rk-text-muted)]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--rk-cyan)]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-[var(--rk-border)] pt-4">
                    {exp.techStack.map((tech) => (
                      <span key={tech} className="rk-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Educación */}
        {activeTab === 'educacion' && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {educationData.map((edu) => (
              <div
                key={edu.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/10 text-[var(--rk-cyan)]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="rk-eyebrow text-[var(--rk-cyan)]">{edu.period}</span>
                  </div>

                  <h4 className="font-serif text-2xl font-semibold leading-snug text-[var(--rk-text)]">
                    {edu.degree}
                  </h4>
                  <p className="mt-1.5 text-sm font-medium text-[var(--rk-text)]/85">
                    {edu.institution}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--rk-text-faint)]">
                    <MapPin className="h-3 w-3 text-[var(--rk-cyan)]" />
                    {edu.location}
                  </p>

                  {edu.honors && (
                    <div
                      className={`mt-4 flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-snug ${
                        edu.honors.toLowerCase().includes('sin certificado')
                          ? 'border-[var(--rk-border)] bg-[var(--rk-blue)]/5 text-[var(--rk-text-muted)]'
                          : 'border-[var(--rk-gold)]/25 bg-[var(--rk-gold)]/10 text-[var(--rk-gold)]'
                      }`}
                    >
                      <Award className="h-4 w-4 shrink-0" />
                      <span>{edu.honors}</span>
                    </div>
                  )}

                  {edu.courses && edu.courses.length > 0 && (
                    <div className="mt-5">
                      <h5 className="rk-eyebrow mb-2.5 text-[9px] text-[var(--rk-text-faint)]">
                        Materias y módulos clave
                      </h5>
                      <ul className="space-y-1.5">
                        {edu.courses.map((course, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-[13px] leading-relaxed text-[var(--rk-text-muted)]"
                          >
                            <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--rk-cyan)]" />
                            <span>{course}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Certificaciones */}
        {activeTab === 'certificaciones' && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--rk-gold)]/25 bg-[var(--rk-gold)]/10 text-[var(--rk-gold)]">
                    <Award className="h-5 w-5" />
                  </div>
                  <h4 className="font-serif text-xl font-semibold leading-snug text-[var(--rk-text)]">
                    {cert.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--rk-text-muted)]">
                    Emisor: {cert.issuer}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--rk-cyan)]">
                    Año: {cert.issueDate}
                  </p>

                  {cert.credentialId && (
                    <div className="mt-4 rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/5 p-3 font-mono text-[11px] text-[var(--rk-text-muted)]">
                      <span className="rk-eyebrow block text-[9px] text-[var(--rk-text-faint)]">
                        Credencial ID
                      </span>
                      {cert.credentialId}
                    </div>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="mt-6 border-t border-[var(--rk-border)] pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--rk-cyan)] transition-colors hover:text-[var(--rk-sky)]"
                    >
                      <span>Ver certificado oficial</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
