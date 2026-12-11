import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-light-surface-container-low py-section-sm lg:py-section-md border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        <div className="lg:col-span-4 flex flex-col gap-gutter-xs lg:gap-gutter-sm">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
            {ABOUT_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.3px] lg:leading-[32px] lg:tracking-[-0.2px] font-bold text-light-primary text-balance">
            {ABOUT_CONTENT.title}
          </h2>
        </div>

        <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md lg:rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
          <p className="font-body text-[16px] leading-[26px] lg:text-[18px] lg:leading-[28px] text-light-on-surface text-pretty">
            {ABOUT_CONTENT.leadParagraph}
          </p>
          <p className="font-body text-[14px] leading-[22px] lg:text-[16px] lg:leading-[26px] text-light-on-surface-variant text-pretty">
            {ABOUT_CONTENT.secondaryParagraph}
          </p>
        </div>
      </div>
    </section>
  );
}
