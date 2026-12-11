import { BadgeCheck } from 'lucide-react';
import { EDUCATION_CONTENT } from '../data/portfolioData';

export function EducationSection() {
  const { kicker, title, undergraduate, secondary, certifications } = EDUCATION_CONTENT;

  return (
    <section
      id="education"
      className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
            {kicker}
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.3px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
          {/* Academic Timeline */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <article className="bg-deep-navy text-warm-white rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-sm border border-deep-navy">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-slate-blue">
                  {undergraduate.badge}
                </span>
                <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-slate-blue tabular-nums">
                  {undergraduate.period}
                </span>
              </div>
              <h3 className="font-headline text-[18px] leading-[26px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-0.2px] font-bold text-warm-white">
                {undergraduate.degree}
              </h3>
              <p className="font-body text-[15px] leading-[24px] lg:text-[16px] font-semibold text-slate-blue">
                {undergraduate.institution}
              </p>
              <p className="font-body text-[14px] leading-[22px] text-warm-white pt-gutter-xs">
                {undergraduate.status}
              </p>
            </article>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {secondary.map((item) => (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-light-secondary tabular-nums">
                    {item.period}
                  </span>
                  <h3 className="font-headline text-[16px] leading-[24px] lg:text-[18px] lg:leading-[26px] font-semibold text-light-primary">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant">
                    {item.institution}
                  </p>
                  <p className="font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] text-light-primary pt-gutter-xs tabular-nums">
                    Result: {item.result}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Professional Qualifications */}
          <div className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
              Professional Qualifications
            </span>
            <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-primary">
              Certifications
            </h3>
            <div className="flex flex-col gap-gutter-md pt-gutter-xs">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md flex items-start gap-gutter-sm"
                >
                  <BadgeCheck
                    className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[15px] leading-[24px] lg:text-[16px] lg:leading-[26px] text-light-primary">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
