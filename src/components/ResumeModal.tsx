import { useEffect } from 'react';
import { EXPERIENCE_ROLES, downloadResumePdf } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContact: () => void;
}

export function ResumeModal({ isOpen, onClose, onContact }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-surface-container-low border border-surface-container-highest shadow-2xl p-space-lg space-y-space-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-space-md pb-space-md border-b border-surface-container-highest/60">
          <div>
            <span className="font-code-sm text-code-sm text-secondary uppercase tracking-wider">
              Curriculum Vitae · Updated Q1 2025
            </span>
            <h2 id="resume-modal-title" className="font-headline-lg text-headline-lg text-on-surface mt-1">
              Alex Chen — Staff / Senior Mobile &amp; Full-Stack Engineer
            </h2>
            <p className="font-code-sm text-code-sm text-outline mt-1">
              San Francisco, CA (Remote Worldwide) · alex@chen.engineering · GPG: 0x8F4E27A1
            </p>
          </div>
          <button
            type="button"
            aria-label="Close resume preview"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Summary */}
        <div className="p-space-md rounded-xl bg-surface-container">
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Product-minded mobile and full-stack software engineer with 5+ years of production experience building 60/120fps React Native (Fabric / JSI TurboModules) applications, hardened Android Kotlin kiosk software, and high-concurrency Python / FastAPI distributed services.
          </p>
        </div>

        {/* Experience Summary */}
        <div className="space-y-space-md">
          <h3 className="font-code-sm text-code-sm text-outline uppercase tracking-wider">
            Professional History
          </h3>
          {EXPERIENCE_ROLES.map((role) => (
            <div key={role.id} className="p-space-md rounded-xl bg-surface-container space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h4 className="font-headline-md text-headline-md text-on-surface">{role.title}</h4>
                  <p className="font-body-sm text-body-sm text-secondary font-medium">{role.company}</p>
                </div>
                <span className="font-code-sm text-code-sm text-outline">{role.periodBadge}</span>
              </div>
              <ul className="space-y-1.5 pt-1">
                {role.contributions.map((c) => (
                  <li key={c} className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="text-secondary mt-0.5">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-md border-t border-surface-container-highest/60">
          <button
            type="button"
            onClick={() => {
              onClose();
              onContact();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">mail</span>
            <span>Contact Directly</span>
          </button>
          <button
            type="button"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-fixed font-label-md text-label-md transition-colors shadow-md"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Download Resume (.PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
