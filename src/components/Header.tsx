import { useMemo } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { useActiveSection, useScrollProgress } from '../hooks/usePortfolioMotion';

export function Header() {
  const progress = useScrollProgress();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      />

      <header className="sticky top-0 z-30 bg-gp-bg/95 backdrop-blur-md border-b border-gp-border">
        <div className="w-full px-6 sm:px-10 lg:px-14 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 min-w-0 shrink-0 whitespace-nowrap">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="g-dot g-dot-1 w-2 h-2 rounded-full bg-gp-blue" />
              <span className="g-dot g-dot-2 w-2 h-2 rounded-full bg-gp-red" />
              <span className="g-dot g-dot-3 w-2 h-2 rounded-full bg-gp-yellow" />
              <span className="g-dot g-dot-4 w-2 h-2 rounded-full bg-gp-green" />
            </span>
            <span className="sm:hidden font-display text-base font-medium text-gp-text">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline font-display text-lg font-medium text-gp-text">
              {PROFILE.fullName}
            </span>
          </a>

          <nav
            aria-label="Portfolio sections"
            className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium shrink-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link whitespace-nowrap shrink-0 text-gp-muted transition-colors ${item.hoverClass} ${
                    item.responsiveClass ?? ''
                  } ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              className="px-3.5 py-1.5 rounded-full bg-gp-blue text-gp-bg text-xs font-medium hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
