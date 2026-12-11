import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant no-print">
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl h-16 lg:h-20 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="inline-flex items-center gap-gutter-sm group whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded bg-deep-navy text-warm-white font-headline text-[16px] font-bold tracking-tight transition-transform duration-150 group-hover:scale-[1.03]">
            {PROFILE.monogram}
          </span>
          <span className="font-headline text-[16px] font-semibold leading-[24px] text-light-primary whitespace-nowrap shrink-0">
            {PROFILE.fullName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded ${
                  isActive
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-light-primary transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="hidden md:inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-surface text-light-primary border border-light-outline-variant font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] whitespace-nowrap shrink-0 hover:bg-light-surface-container-low hover:border-light-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-light-surface border-t border-light-outline-variant px-gutter-lg py-gutter-md">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-2.5 px-3 rounded font-body text-[14px] font-semibold leading-[20px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-light-surface-container-low text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
