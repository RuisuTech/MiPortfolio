import React, { useState } from 'react';
import { Send, Mail, Github, Linkedin, Copy, Check, Sparkles, MessageSquare, Clock, MapPin, ExternalLink } from 'lucide-react';
import { profileInfo } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Por favor ingresa tu nombre completo.';
    if (!formData.email.trim()) {
      errs.email = 'Por favor ingresa tu correo electrónico.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Ingresa un formato de correo válido.';
    }
    if (!formData.subject.trim()) errs.subject = 'Indica el motivo o asunto.';
    if (!formData.message.trim() || formData.message.length < 10) {
      errs.message = 'El mensaje debe tener al menos 10 caracteres.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const emailSubject = encodeURIComponent(`[Contacto Portafolio] ${formData.subject}`);
    const emailBody = encodeURIComponent(
      `Hola Jose Luis,\n\n` +
      `Nombre: ${formData.name}\n` +
      `Correo de contacto: ${formData.email}\n\n` +
      `Mensaje:\n${formData.message}\n\n` +
      `--\nEnviado desde el portafolio web de Jose Luis Guzman (RuisuTech)`
    );
    const mailtoUrl = `mailto:${profileInfo.email}?subject=${emailSubject}&body=${emailBody}`;
    setLastMailtoUrl(mailtoUrl);

    try {
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.location.href = mailtoUrl;
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 600);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profileInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const labelClass = 'mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--rk-text-muted)]';

  return (
    <section id="contacto" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-9 max-w-2xl">
          <div className="mb-4 flex items-center gap-3.5">
            <span className="rk-eyebrow text-[var(--rk-cyan)]">04</span>
            <span className="rk-eyebrow">Contacto</span>
            <span className="rk-rule" aria-hidden="true" />
          </div>
          <h2 className="rk-display text-[clamp(2.1rem,5vw,3.1rem)] text-[var(--rk-text)]">
            Hablemos <em>sin ruido</em>.
          </h2>
          <p className="mt-3 font-serif text-lg font-medium italic leading-relaxed text-[var(--rk-text-muted)] sm:text-xl">
            Para consultas sobre proyectos, oportunidades laborales o preguntas técnicas, puedes escribirme por los siguientes medios.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Direct channels */}
          <div className="lg:col-span-5">
            <div className="glass-panel space-y-1 rounded-2xl p-6 sm:p-7">
              <h3 className="mb-3 flex items-center gap-2 font-serif text-2xl font-semibold text-[var(--rk-text)]">
                <Sparkles className="h-4 w-4 text-[var(--rk-cyan)]" />
                <span>Canales directos</span>
              </h3>

              {/* Email */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--rk-border)] py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/10 text-[var(--rk-cyan)]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="rk-eyebrow block text-[9px] text-[var(--rk-text-faint)]">
                      Correo electrónico
                    </span>
                    <span className="block truncate text-[13px] font-medium text-[var(--rk-text)]">
                      {profileInfo.email}
                    </span>
                  </div>
                </div>

                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--rk-border)] text-[var(--rk-text-muted)] transition-colors hover:border-[var(--rk-border-strong)] hover:text-[var(--rk-cyan)]"
                  title="Copiar correo al portapapeles"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5 text-[var(--rk-cyan)]" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--rk-border)] py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/10 text-[var(--rk-cyan)]">
                    <Github className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="rk-eyebrow block text-[9px] text-[var(--rk-text-faint)]">
                      Repositorios en GitHub
                    </span>
                    <span className="block truncate text-[13px] font-medium text-[var(--rk-text)]">
                      {profileInfo.githubUrl.replace('https://', '')}
                    </span>
                  </div>
                </div>

                <a
                  id="contact-github-direct-link"
                  href={profileInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--rk-cyan)] transition-colors hover:text-[var(--rk-sky)]"
                >
                  Ver ↗
                </a>
              </div>

              {/* Website */}
              {profileInfo.websiteUrl && (
                <div className="flex items-center justify-between gap-3 border-b border-[var(--rk-border)] py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/10 text-[var(--rk-cyan)]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="rk-eyebrow block text-[9px] text-[var(--rk-text-faint)]">
                        Portafolio web
                      </span>
                      <span className="block truncate text-[13px] font-medium text-[var(--rk-text)]">
                        {profileInfo.websiteUrl.replace('https://', '').replace(/\/$/, '')}
                      </span>
                    </div>
                  </div>

                  <a
                    id="contact-website-direct-link"
                    href={profileInfo.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--rk-cyan)] transition-colors hover:text-[var(--rk-sky)]"
                  >
                    Visitar ↗
                  </a>
                </div>
              )}

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--rk-border)] py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--rk-border)] bg-[var(--rk-blue)]/10 text-[var(--rk-cyan)]">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="rk-eyebrow block text-[9px] text-[var(--rk-text-faint)]">
                      LinkedIn
                    </span>
                    <span className="block truncate text-[13px] font-medium text-[var(--rk-text)]">
                      {profileInfo.linkedinUrl.replace('https://', '').replace(/\/$/, '')}
                    </span>
                  </div>
                </div>

                <a
                  id="contact-linkedin-direct-link"
                  href={profileInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--rk-cyan)] transition-colors hover:text-[var(--rk-sky)]"
                >
                  Ver ↗
                </a>
              </div>

              {/* Notes */}
              <div className="space-y-2 pt-4 text-xs text-[var(--rk-text-muted)]">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--rk-cyan)]" />
                  <span>Respuesta estimada: en menos de 24 horas.</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--rk-text-faint)]" />
                  <span>Ubicación: {profileInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[var(--rk-text)]">
                Enviar un mensaje
              </h3>
              <p className="mb-6 mt-1 text-[13px] leading-relaxed text-[var(--rk-text-muted)]">
                Completa el formulario y responderé a tu correo a la brevedad.
              </p>

              {submitted ? (
                <div
                  id="contact-form-success"
                  className="space-y-4 rounded-2xl border border-[var(--rk-border-strong)] bg-[var(--rk-blue)]/10 p-8 text-center animate-fade-in"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--rk-border-strong)] bg-[var(--rk-blue)]/20 text-[var(--rk-cyan)]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[var(--rk-text)]">
                    ¡Mensaje preparado para enviar!
                  </h4>
                  <p className="mx-auto max-w-md text-[13px] leading-relaxed text-[var(--rk-text-muted)]">
                    Se preparó el correo con destino a{' '}
                    <span className="font-mono font-medium text-[var(--rk-cyan)]">{profileInfo.email}</span>{' '}
                    en tu gestor de correo predeterminado.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {lastMailtoUrl && (
                      <a
                        id="contact-mailto-fallback-link"
                        href={lastMailtoUrl}
                        className="rk-btn rk-btn-primary"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Abrir app de correo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rk-btn cursor-pointer"
                    >
                      Redactar otro mensaje
                    </button>
                  </div>
                </div>
              ) : (
                <form id="contact-quick-form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        Nombre y apellido *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Tu nombre"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`rk-field ${errors.name ? 'rk-field-error' : ''}`}
                      />
                      {errors.name && (
                        <span className="mt-1 block text-[11px] text-[var(--rk-cyan)]">{errors.name}</span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        Correo electrónico *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="tu-correo@ejemplo.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`rk-field ${errors.email ? 'rk-field-error' : ''}`}
                      />
                      {errors.email && (
                        <span className="mt-1 block text-[11px] text-[var(--rk-cyan)]">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className={labelClass}>
                      Asunto *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Motivo del mensaje"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`rk-field ${errors.subject ? 'rk-field-error' : ''}`}
                    />
                    {errors.subject && (
                      <span className="mt-1 block text-[11px] text-[var(--rk-cyan)]">{errors.subject}</span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      Mensaje *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Escribe aquí tu mensaje..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`rk-field resize-y ${errors.message ? 'rk-field-error' : ''}`}
                    />
                    {errors.message && (
                      <span className="mt-1 block text-[11px] text-[var(--rk-cyan)]">{errors.message}</span>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <span className="text-[11px] leading-relaxed text-[var(--rk-text-faint)]">
                      * Al pulsar enviar, se abrirá tu aplicación de correo para enviar a {profileInfo.email}.
                    </span>

                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="rk-btn rk-btn-primary w-full shrink-0 cursor-pointer disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                          <span>Enviando...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          <span>Enviar mensaje</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
