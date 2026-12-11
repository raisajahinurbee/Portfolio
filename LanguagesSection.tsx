import { AudioLines, Languages } from 'lucide-react';
import { LANGUAGES_CONTENT } from '../data/portfolioData';

export function LanguagesSection() {
  return (
    <section className="bg-light-surface py-section-sm lg:py-section-md border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
            {LANGUAGES_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.3px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary">
            {LANGUAGES_CONTENT.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
          {LANGUAGES_CONTENT.items.map((lang) => (
            <article
              key={lang.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg lg:p-gutter-xl flex items-center justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-md">
                {lang.icon === 'translate' ? (
                  <Languages className="w-6 h-6 text-light-primary shrink-0" aria-hidden="true" />
                ) : (
                  <AudioLines className="w-6 h-6 text-light-primary shrink-0" aria-hidden="true" />
                )}
                <h3 className="font-headline text-[18px] leading-[26px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-0.2px] font-bold text-light-primary">
                  {lang.name}
                </h3>
              </div>
              <span className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant text-right">
                {lang.context}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
