import { useState } from 'react';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

type ProjectViewMode = 'summary' | 'detail';

export function SkillsProjectsSection() {
  const [projectModes, setProjectModes] = useState<Record<string, ProjectViewMode>>({
    malaria: 'summary',
    venoscan: 'summary',
  });

  const handleToggle = (projectId: string, mode: ProjectViewMode) => {
    setProjectModes((prev) => ({ ...prev, [projectId]: mode }));
  };

  return (
    <>
      {/* 02. Skills & Technologies */}
      <section id="skills" className="mb-14 scroll-mt-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-medium text-gl-text">Skills</h2>
          <span className="font-mono text-xs text-gl-green">02 / CAPABILITIES</span>
        </div>

        <div className="space-y-6 border-t border-gl-border pt-6">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id}>
              <h3
                className={`font-mono text-xs uppercase tracking-wider mb-3 ${group.headingClass}`}
              >
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`skill-chip px-4 py-1.5 rounded-full border border-gl-border bg-gl-surface text-sm text-gl-text ${group.chipHoverClass}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03. Projects */}
      <section id="projects" className="mb-14 scroll-mt-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-medium text-gl-text">Projects</h2>
          <span className="font-mono text-xs text-gl-yellow">03 / WORK</span>
        </div>

        <div className="divide-y divide-gl-border border-t border-b border-gl-border">
          {PROJECTS.map((project) => {
            const mode = projectModes[project.id] ?? 'summary';
            const isSummary = mode === 'summary';

            return (
              <article key={project.id} className="py-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span
                      className={`font-mono text-xs uppercase tracking-wider ${project.categoryClass}`}
                    >
                      {project.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-gl-text mt-1">
                      {project.title}
                    </h3>
                  </div>

                  <div
                    role="group"
                    aria-label={`${project.title} view mode`}
                    className="inline-flex items-center rounded-full border border-gl-border bg-gl-surface p-0.5 self-start sm:self-center shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(project.id, 'summary')}
                      aria-pressed={isSummary}
                      className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isSummary
                          ? 'bg-gl-bg text-gl-blue shadow-sm'
                          : 'text-gl-muted hover:text-gl-text'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggle(project.id, 'detail')}
                      aria-pressed={!isSummary}
                      className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        !isSummary
                          ? 'bg-gl-bg text-gl-blue shadow-sm'
                          : 'text-gl-muted hover:text-gl-text'
                      }`}
                    >
                      {project.detailTabLabel}
                    </button>
                  </div>
                </div>

                {isSummary ? (
                  <div key="summary" className="fade-in mt-4">
                    <p className="text-sm sm:text-base text-gl-muted leading-relaxed max-w-4xl">
                      {project.summary}
                    </p>
                  </div>
                ) : (
                  <div
                    key="detail"
                    className={`step-reveal mt-5 grid ${project.detailColsClass} border-t border-gl-border/70 pt-5`}
                  >
                    {project.steps.map((step) => (
                      <div key={step.label}>
                        <div
                          className={`font-mono text-xs uppercase tracking-wider ${step.labelClass}`}
                        >
                          {step.label}
                        </div>
                        <p className="text-sm text-gl-muted mt-1">{step.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
