import { Check, Megaphone, MessageSquare, PenTool, Users } from 'lucide-react';
import { EXPERTISE_PILLARS, type ExpertisePillar } from '../data/portfolioData';

function PillarIcon({ icon }: { icon: ExpertisePillar['icon'] }) {
  switch (icon) {
    case 'users':
      return <Users className="w-[18px] h-[18px]" aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className="w-[18px] h-[18px]" aria-hidden="true" />;
    case 'message':
      return <MessageSquare className="w-[18px] h-[18px]" aria-hidden="true" />;
    case 'pen':
      return <PenTool className="w-[18px] h-[18px]" aria-hidden="true" />;
  }
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
            Areas of Expertise
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.3px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
            What I Bring to the Table.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {EXPERTISE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                <PillarIcon icon={pillar.icon} />
              </div>
              <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-primary">
                {pillar.title}
              </h3>
              <ul className="flex flex-col gap-gutter-sm">
                {pillar.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant flex items-start gap-2"
                  >
                    <Check
                      className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
