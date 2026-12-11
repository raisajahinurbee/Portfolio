import { ArrowDown, Briefcase, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Left / Primary Editorial Copy */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
            {PROFILE.kicker}
          </span>

          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <h1 className="font-headline text-[32px] leading-[38px] tracking-[-0.6px] lg:text-[56px] lg:leading-[62px] lg:tracking-[-1.2px] font-extrabold text-light-primary text-balance">
              {PROFILE.headline}
            </h1>
            <p className="font-headline text-[18px] leading-[26px] lg:text-[20px] lg:leading-[28px] lg:tracking-[-0.1px] font-semibold text-light-secondary text-pretty">
              {PROFILE.subheadline}
            </p>
          </div>

          <p className="font-body text-[16px] leading-[26px] lg:text-[18px] lg:leading-[28px] text-light-on-surface-variant max-w-prose text-pretty">
            {PROFILE.intro}
          </p>

          {/* Mobile-only inline portrait position matching Mobile Stitch spec */}
          <div className="lg:hidden w-3/4 mx-auto max-w-[260px] bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-sm flex flex-col gap-gutter-sm">
            <div className="relative aspect-[4/5] w-full rounded-md bg-light-surface-container-lowest overflow-hidden border border-light-outline-variant">
              <ResilientImage
                src={PROFILE.portraitUrl}
                alt={PROFILE.portraitAlt}
                fallbackLabel={PROFILE.fullName}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
              <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] uppercase text-light-secondary">
                {PROFILE.portraitCaptionLeft}
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant tabular-nums">
                {PROFILE.portraitCaptionRight}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm lg:gap-gutter-md pt-gutter-xs">
            {PROFILE.highlights.map((item) => (
              <div
                key={item.id}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm"
              >
                {item.icon === 'work' ? (
                  <Briefcase
                    className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <GraduationCap
                    className="w-[18px] h-[18px] text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs">
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-primary text-light-on-primary font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Explore My Journey</span>
              <ArrowDown className="w-4 h-4 hidden sm:inline-block" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-surface text-light-primary border border-light-outline-variant font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] whitespace-nowrap shrink-0 hover:bg-light-surface-container-low hover:border-light-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </div>

        {/* Desktop Editorial Portrait Frame */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="relative aspect-[4/5] w-full rounded-md bg-light-surface-container-lowest overflow-hidden border border-light-outline-variant">
              <ResilientImage
                src={PROFILE.portraitUrl}
                alt={PROFILE.portraitAlt}
                fallbackLabel={PROFILE.fullName}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
              <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] uppercase text-light-secondary">
                {PROFILE.portraitCaptionLeft}
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant tabular-nums">
                {PROFILE.portraitCaptionRight}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
