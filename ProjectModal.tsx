import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { PortfolioCategory } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: PortfolioCategory | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/70 p-gutter-md lg:p-gutter-lg no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-light-secondary tabular-nums">
            {project.indexLabel} · Portfolio Category
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-video w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
          <ResilientImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackLabel={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3
            id="project-modal-title"
            className="font-headline text-[22px] leading-[30px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-0.2px] font-bold text-light-primary"
          >
            {project.title}
          </h3>
          <p className="font-body text-[15px] leading-[24px] lg:text-[16px] lg:leading-[26px] text-light-on-surface-variant text-pretty">
            {project.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-light-secondary">
              Key Focus Areas
            </span>
            <ul className="flex flex-col gap-1.5 mt-1">
              {project.focusAreas.map((item) => (
                <li
                  key={item}
                  className="font-body text-[14px] leading-[22px] text-light-on-surface flex items-start gap-2"
                >
                  <Check
                    className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-light-secondary">
                Core Deliverables
              </span>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                {project.deliverables.join(' · ')}
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-light-secondary">
                Tools &amp; Capabilities
              </span>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                {project.tools.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md">
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
            {project.outcomeNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2.5 rounded bg-light-surface text-light-primary border border-light-outline-variant font-body text-[14px] font-semibold leading-[20px] hover:border-light-primary transition-colors duration-150"
          >
            Close
          </button>
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-body text-[14px] font-semibold leading-[20px] hover:bg-light-primary-container transition-colors duration-150"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
