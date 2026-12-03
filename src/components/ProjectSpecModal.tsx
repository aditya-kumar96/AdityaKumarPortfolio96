import { useEffect } from 'react';
import type { PortfolioProject } from '../types/portfolio';

interface ProjectSpecModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onDiscuss: () => void;
}

export function ProjectSpecModal({ project, onClose, onDiscuss }: ProjectSpecModalProps) {


  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;



  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-surface-container-low border border-surface-container-highest shadow-2xl p-space-lg space-y-space-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-space-md pb-space-md border-b border-surface-container-highest/60">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-code-sm text-code-sm text-secondary">
              {project.featured && (
                <div className="flex">
                  <span className="font-code-sm text-code-sm px-2 py-0.5 rounded bg-surface-container-high text-secondary">
                    Featured
                  </span>
                </div>
              )}
              {/* <span aria-hidden="true">·</span>
              <span className="text-outline">{project.badgeLabel}</span> */}
            </div>
            <h2
              id="project-modal-title"
              className="font-headline-lg text-headline-lg text-on-surface"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Overview */}
        <div className="space-y-2">
          <h3 className="font-code-sm text-code-sm text-outline uppercase tracking-wider">
            Project Overview
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-code-sm text-code-sm text-outline uppercase tracking-wider">
            Technology Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tech_stack
              .split(',')
              .map((tech) => tech.trim())
              .filter(Boolean)
              .map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-code-sm text-code-sm"
                >
                  {tech}
                </span>
              ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-md border-t border-surface-container-highest/60">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">code</span>
              <span>Open Repository</span>
              <span className="material-symbols-outlined text-[16px] text-outline">
                north_east
              </span>
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              onClose();
              onDiscuss();
            }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-label-md text-label-md transition-colors"
          >
            <span>Discuss This Project</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
}
