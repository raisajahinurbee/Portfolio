import { CalendarCheck, Presentation, TrendingUp } from 'lucide-react';
import { EXPERIENCE_CONTENT, type NextgenRole } from '../data/portfolioData';

function RoleIcon({ icon }: { icon: NextgenRole['icon'] }) {
  switch (icon) {
    case 'trending':
      return <TrendingUp className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />;
    case 'calendar':
      return <CalendarCheck className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />;
    case 'presentation':
      return <Presentation className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  const { currentIdentity, previousOrg, foundation } = EXPERIENCE_CONTENT;

  return (
    <section
      id="experience"
      className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
            {EXPERIENCE_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.3px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
            {EXPERIENCE_CONTENT.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-stretch">
          {/* Timeline Column */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-md lg:gap-gutter-lg">
            {/* Current Identity */}
            <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md">
              <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="inline-flex items-center px-3 py-1 rounded bg-deep-navy text-warm-white font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] uppercase">
                  {currentIdentity.badge}
                </span>
                <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  {currentIdentity.label}
                </span>
              </header>
              <h3 className="font-headline text-[18px] leading-[26px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-0.2px] font-bold text-light-primary">
                {currentIdentity.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] lg:text-[16px] lg:leading-[26px] text-light-on-surface-variant text-pretty">
                {currentIdentity.description}
              </p>
            </article>

            {/* Previous Organization */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
              <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm lg:pb-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-light-secondary">
                    {previousOrg.kicker}
                  </span>
                  <h3 className="font-headline text-[18px] leading-[26px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-0.2px] font-bold text-light-primary">
                    {previousOrg.name}
                  </h3>
                </div>
                <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  {previousOrg.period}
                </span>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                {previousOrg.roles.map((role) => (
                  <div
                    key={role.id}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs"
                  >
                    <RoleIcon icon={role.icon} />
                    <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-primary mt-1">
                      {role.title}
                    </h4>
                    <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant">
                      {role.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Background Summary Column */}
          <div className="lg:col-span-4">
            <aside className="bg-deep-navy text-warm-white rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg h-full justify-between">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-slate-blue">
                  {foundation.kicker}
                </span>
                <h3 className="font-headline text-[22px] leading-[30px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-0.2px] font-bold text-warm-white">
                  {foundation.title}
                </h3>
                <p className="font-body text-[15px] leading-[25px] lg:text-[16px] lg:leading-[26px] text-slate-blue text-pretty">
                  {foundation.description}
                </p>
              </div>
              <div className="border-t border-slate-blue/30 pt-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.8px] text-slate-blue">
                  {foundation.strengthsLabel}
                </span>
                <p className="font-body text-[14px] leading-[22px] text-warm-white">
                  {foundation.strengths}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
