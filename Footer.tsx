import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep-navy text-warm-white py-gutter-xl lg:py-section-sm border-t border-light-outline-variant no-print">
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm lg:gap-gutter-md">
            <span className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded bg-warm-white text-deep-navy font-headline text-[16px] font-bold shrink-0">
              {PROFILE.monogram}
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-[16px] font-semibold leading-[24px] text-warm-white">
                {PROFILE.fullName}
              </span>
              <span className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-slate-blue">
                {PROFILE.footerTagline}
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="hidden sm:flex flex-wrap items-center gap-gutter-lg"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-slate-blue hover:text-warm-white transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-slate-blue/30 pt-gutter-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-slate-blue tabular-nums">
            © {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-slate-blue">
            {PROFILE.footerPhilosophy}
          </p>
        </div>
      </div>
    </footer>
  );
}
