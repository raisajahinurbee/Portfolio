import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION_CONTENT,
  EXPERIENCE_CONTENT,
  EXPERTISE_PILLARS,
  LANGUAGES_CONTENT,
  PROFILE,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const lines = [
      PROFILE.fullName.toUpperCase(),
      PROFILE.kicker,
      `Email: ${PROFILE.email}`,
      '',
      'PROFILE SUMMARY',
      PROFILE.intro,
      '',
      'EXPERIENCE',
      `${EXPERIENCE_CONTENT.currentIdentity.label} — ${EXPERIENCE_CONTENT.currentIdentity.title}`,
      EXPERIENCE_CONTENT.currentIdentity.description,
      '',
      `${EXPERIENCE_CONTENT.previousOrg.name} (${EXPERIENCE_CONTENT.previousOrg.period})`,
      ...EXPERIENCE_CONTENT.previousOrg.roles.map(
        (role) => `- ${role.title}: ${role.description}`
      ),
      '',
      'AREAS OF EXPERTISE',
      ...EXPERTISE_PILLARS.map(
        (pillar) => `- ${pillar.title}: ${pillar.skills.join(', ')}`
      ),
      '',
      'EDUCATION',
      `- ${EDUCATION_CONTENT.undergraduate.degree}, ${EDUCATION_CONTENT.undergraduate.institution} (${EDUCATION_CONTENT.undergraduate.period}) — ${EDUCATION_CONTENT.undergraduate.status}`,
      ...EDUCATION_CONTENT.secondary.map(
        (edu) => `- ${edu.title}, ${edu.institution} (${edu.period}) — ${edu.result}`
      ),
      '',
      'CERTIFICATIONS',
      ...EDUCATION_CONTENT.certifications.map((cert) => `- ${cert}`),
      '',
      'LANGUAGES',
      ...LANGUAGES_CONTENT.items.map((lang) => `- ${lang.name} (${lang.context})`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Raisa_Jahin_Urbee_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/70 p-gutter-md lg:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md no-print">
          <div>
            <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-light-secondary">
              Curriculum Vitae
            </span>
            <h3
              id="cv-modal-title"
              className="font-headline text-[20px] leading-[28px] font-bold text-light-primary"
            >
              {PROFILE.fullName}
            </h3>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-body text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors duration-150"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded bg-light-surface text-light-primary border border-light-outline-variant font-body text-[14px] font-semibold whitespace-nowrap shrink-0 hover:border-light-primary transition-colors duration-150"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Summary</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable CV Body */}
        <div className="flex flex-col gap-gutter-lg text-light-on-surface">
          <div className="flex flex-col gap-1">
            <h4 className="font-headline text-[24px] font-bold text-light-primary">
              {PROFILE.fullName}
            </h4>
            <p className="font-body text-[13px] font-semibold uppercase tracking-wider text-light-secondary">
              {PROFILE.kicker}
            </p>
            <p className="font-body text-[14px] text-light-on-surface-variant">
              {PROFILE.email}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
            <h5 className="font-headline text-[14px] font-bold uppercase tracking-wider text-light-primary">
              Professional Experience
            </h5>
            <p className="font-body text-[14px] font-semibold text-light-primary">
              {EXPERIENCE_CONTENT.previousOrg.name} — {EXPERIENCE_CONTENT.previousOrg.period}
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-1 font-body text-[14px] text-light-on-surface-variant">
              {EXPERIENCE_CONTENT.previousOrg.roles.map((role) => (
                <li key={role.id}>
                  <span className="font-semibold text-light-on-surface">{role.title}:</span>{' '}
                  {role.description}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
            <h5 className="font-headline text-[14px] font-bold uppercase tracking-wider text-light-primary">
              Core Capabilities
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {EXPERTISE_PILLARS.map((pillar) => (
                <div key={pillar.id} className="font-body text-[14px]">
                  <span className="font-semibold text-light-primary">{pillar.title}:</span>{' '}
                  <span className="text-light-on-surface-variant">
                    {pillar.skills.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
            <h5 className="font-headline text-[14px] font-bold uppercase tracking-wider text-light-primary">
              Education &amp; Certifications
            </h5>
            <p className="font-body text-[14px] text-light-on-surface">
              <span className="font-semibold">{EDUCATION_CONTENT.undergraduate.degree}</span> —{' '}
              {EDUCATION_CONTENT.undergraduate.institution} ({EDUCATION_CONTENT.undergraduate.period}) ·{' '}
              {EDUCATION_CONTENT.undergraduate.status}
            </p>
            {EDUCATION_CONTENT.secondary.map((edu) => (
              <p key={edu.id} className="font-body text-[14px] text-light-on-surface-variant">
                <span className="font-semibold text-light-on-surface">{edu.title}</span> —{' '}
                {edu.institution} ({edu.period}) · {edu.result}
              </p>
            ))}
            <p className="font-body text-[14px] text-light-on-surface-variant pt-1">
              <span className="font-semibold text-light-on-surface">Certifications:</span>{' '}
              {EDUCATION_CONTENT.certifications.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
