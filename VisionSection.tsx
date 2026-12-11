import { Compass, Mic, TrendingUp } from 'lucide-react';
import { VISION_CONTENT, type VisionPillar } from '../data/portfolioData';

function VisionIcon({ icon }: { icon: VisionPillar['icon'] }) {
  switch (icon) {
    case 'compass':
      return <Compass className="w-6 h-6 text-slate-blue" aria-hidden="true" />;
    case 'mic':
      return <Mic className="w-6 h-6 text-slate-blue" aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className="w-6 h-6 text-slate-blue" aria-hidden="true" />;
  }
}

export function VisionSection() {
  return (
    <section className="bg-deep-navy text-warm-white py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-slate-blue">
            {VISION_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.4px] lg:text-[44px] lg:leading-[50px] lg:tracking-[-0.8px] font-bold text-warm-white text-balance">
            {VISION_CONTENT.title}
          </h2>
          <p className="font-body text-[16px] leading-[26px] lg:text-[18px] lg:leading-[28px] text-slate-blue text-pretty">
            {VISION_CONTENT.quote}
          </p>
          <p className="font-body text-[15px] leading-[25px] lg:text-[16px] lg:leading-[26px] text-warm-white/90 text-pretty">
            {VISION_CONTENT.statement}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
          {VISION_CONTENT.pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="border border-slate-blue/30 rounded-md p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <VisionIcon icon={pillar.icon} />
              <h3 className="font-headline text-[16px] leading-[24px] lg:text-[18px] lg:leading-[26px] font-semibold text-warm-white">
                {pillar.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-slate-blue">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
