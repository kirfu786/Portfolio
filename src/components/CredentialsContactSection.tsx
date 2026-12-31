import { useState } from 'react';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioMotion';

export function CredentialsContactSection() {
  const educationReveal = useScrollReveal();
  const certificationsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = (value: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(value)
        .then(() => {
          setCopiedLabel(label);
          window.setTimeout(() => {
            setCopiedLabel((prev) => (prev === label ? null : prev));
          }, 2200);
        })
        .catch(() => {
          // Ignore clipboard errors in restricted contexts; mailto/tel still triggers.
        });
    }
  };

  return (
    <>
      {/* 04. Education */}
      <section
        id="education"
        ref={educationReveal.ref}
        className={`${educationReveal.revealClass} mb-14 scroll-mt-20`}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-2xl font-medium text-gl-text">Education</h2>
          <span className="font-mono text-xs text-gl-blue">04 / ACADEMICS</span>
        </div>
        <div className="divide-y divide-gl-border border-t border-b border-gl-border">
          {EDUCATION.map((item) => (
            <div
              key={item.id}
              className={`row-anim ${item.paddingClass} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
            >
              <div>
                <h3 className={item.titleClass}>{item.degree}</h3>
                <p className="text-sm text-gl-muted mt-1">{item.institution}</p>
              </div>
              <div className={`font-mono text-xs sm:text-right shrink-0 tabular-nums ${item.scoreClass}`}>
                <div>{item.score}</div>
                <div className={`${item.periodMuted ? 'text-gl-muted ' : ''}mt-0.5`}>
                  {item.period}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05. Certifications */}
      <section
        id="certifications"
        ref={certificationsReveal.ref}
        className={`${certificationsReveal.revealClass} mb-14 scroll-mt-20`}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-2xl font-medium text-gl-text">Certifications</h2>
          <span className="font-mono text-xs text-gl-red">05 / CREDENTIALS</span>
        </div>
        <div className="divide-y divide-gl-border border-t border-b border-gl-border">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.id} className="row-anim py-3.5 flex items-center justify-between gap-4">
              <span className={`text-sm sm:text-base ${cert.titleClass}`}>{cert.title}</span>
              <span className={`font-mono text-xs shrink-0 tabular-nums ${cert.dateClass}`}>
                {cert.date}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 06. Contact */}
      <section
        id="contact"
        ref={contactReveal.ref}
        className={`${contactReveal.revealClass} scroll-mt-20 pt-4`}
      >
        <div className="spectrum-line mb-10" aria-hidden="true" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-medium text-gl-text">
              {PROFILE.contactHeadline}
            </h2>
            <p className="text-sm text-gl-muted mt-1">{PROFILE.contactNote}</p>
            {copiedLabel && (
              <p className="font-mono text-xs text-gl-green mt-2" role="status" aria-live="polite">
                {copiedLabel} copied to clipboard
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => handleCopy(PROFILE.email, 'Email')}
              className="px-5 py-2.5 rounded-full bg-gl-blue text-gl-bg text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phoneHref}`}
              onClick={() => handleCopy(PROFILE.phoneDisplay, 'Phone number')}
              className="px-5 py-2.5 rounded-full border border-gl-border text-xs sm:text-sm font-medium text-gl-text hover:bg-gl-surface transition-colors whitespace-nowrap shrink-0"
            >
              {PROFILE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
