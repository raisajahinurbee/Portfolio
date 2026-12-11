import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, type PortfolioCategory } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioCategory) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  return (
    <section
      id="portfolio"
      className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
            <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
              Selected Work
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.3px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
              Ideas Into Execution.
            </h2>
          </div>
          <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant max-w-sm">
            Structured portfolio categories ready to showcase campaigns, strategy decks, and event highlights.
          </p>
        </div>

        {/* Balanced 5-card art-directed gallery grid: 2 featured covers above + 3 aligned covers below on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {PORTFOLIO_CATEGORIES.map((project, index) => {
            const isTopRow = index < 2;
            const isFifth = index === 4;

            const spanClass = isTopRow
              ? 'lg:col-span-3'
              : isFifth
                ? 'md:col-span-2 lg:col-span-2'
                : 'lg:col-span-2';

            return (
              <article
                key={project.id}
                className={`group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between hover:border-light-primary transition-all duration-200 hover:shadow-[0_12px_32px_-12px_rgba(10,1,101,0.12)] ${spanClass}`}
              >
                <div
                  className={
                    isFifth
                      ? 'md:grid md:grid-cols-12 md:items-center lg:flex lg:flex-col flex-1'
                      : 'flex flex-col flex-1'
                  }
                >
                  {/* Mounted Editorial Cover Plate */}
                  <div
                    className={`bg-light-surface-container-low/70 p-3 pb-0 border-b border-light-outline-variant/60 ${
                      isFifth
                        ? 'md:col-span-6 md:h-full md:flex md:items-center md:p-3 md:border-b-0 md:border-r lg:block lg:h-auto lg:pb-0 lg:border-r-0 lg:border-b'
                        : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-t"
                    >
                      <div
                        className={`relative aspect-video w-full overflow-hidden border border-light-outline-variant/70 bg-light-surface-container-low ${
                          isFifth ? 'rounded-[4px] lg:rounded-b-none lg:border-b-0' : 'rounded-t-[4px] border-b-0'
                        }`}
                      >
                        <ResilientImage
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          fallbackLabel={project.title}
                          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-navy/10 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-200"
                        />
                      </div>
                    </button>
                  </div>

                  {/* Card Copy & Editorial Metadata */}
                  <div
                    className={`p-gutter-lg flex flex-col justify-between gap-gutter-sm flex-1 ${
                      isFifth ? 'md:col-span-6' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] uppercase text-light-secondary tabular-nums">
                        {project.indexLabel}
                      </span>
                      <h3
                        className={`font-headline font-semibold text-light-primary ${
                          isTopRow
                            ? 'text-[18px] leading-[26px] lg:text-[20px] lg:leading-[28px]'
                            : 'text-[18px] leading-[26px]'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant text-pretty">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>

                <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant bg-light-surface-container-low/30">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-light-primary font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] whitespace-nowrap shrink-0 hover:text-light-secondary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
                  >
                    <span>View Project</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
