import { useState } from 'react';
import { PROFILE, PROFILE_METRICS } from '../data/portfolioData';
import { useMetricCountUp, useTypewriter } from '../hooks/usePortfolioMotion';

export function HeroAboutSection() {
  const focusText = useTypewriter(PROFILE.focusPhrases);
  const { sectionRef, displayValues } = useMetricCountUp(PROFILE_METRICS);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-gp-bg text-gp-text">
      <div className="w-full px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-14">
        {/* Personal Showcase Hero (Text Left, Portrait Right) */}
        <section className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 md:gap-12 pb-12">
          <div className="flex-1 min-w-0">
            <p className="hero-enter-1 font-mono text-xs uppercase tracking-widest text-gp-blue mb-2">
              {PROFILE.roleLine}
            </p>
            <h1 className="hero-enter-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-gp-text leading-tight">
              {PROFILE.fullName}
            </h1>
            <div className="hero-enter-2 mt-2 font-mono text-xs sm:text-sm text-gp-green min-h-6 flex items-center">
              <span className="text-gp-subtle mr-2">Focus:</span>
              <span>{focusText}</span>
              <span className="cursor-blink" aria-hidden="true" />
            </div>
            <p className="hero-enter-3 mt-3 text-base sm:text-lg text-gp-muted leading-relaxed max-w-3xl">
              {PROFILE.summary}
            </p>

            <div className="hero-enter-4 mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="px-5 py-2.5 rounded-full bg-gp-blue text-gp-bg text-xs sm:text-sm font-medium hover:opacity-90 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              >
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="anim-pill px-5 py-2.5 text-xs sm:text-sm font-medium text-gp-text hover:bg-gp-surface whitespace-nowrap shrink-0"
              >
                {PROFILE.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Circular Portrait with animated 4-color Google ring */}
          <div className="shrink-0 self-start md:self-center">
            <div className="google-ring w-40 h-40 sm:w-48 sm:h-48">
              {!imageError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top rounded-full bg-gp-surface"
                />
              ) : (
                <div
                  className="w-full h-full rounded-full bg-gp-surface flex items-center justify-center font-display text-4xl font-semibold text-gp-blue"
                  aria-label={PROFILE.portraitAlt}
                >
                  {PROFILE.initials}
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="spectrum-line mb-12" aria-hidden="true" />

        {/* 01. About Me */}
        <section id="about" ref={sectionRef} className="scroll-mt-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-medium text-gp-text">About Me</h2>
            <span className="font-mono text-xs text-gp-blue">01 / PROFILE</span>
          </div>
          <p className="text-sm sm:text-base text-gp-muted leading-relaxed max-w-4xl">
            {PROFILE.about}
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-gp-border pt-6">
            {PROFILE_METRICS.map((metric) => (
              <div key={metric.id}>
                <div
                  className={`font-display text-2xl sm:text-3xl font-semibold tabular-nums ${metric.colorClass}`}
                >
                  {displayValues[metric.id]}
                </div>
                <div className="text-xs text-gp-subtle mt-1">{metric.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
