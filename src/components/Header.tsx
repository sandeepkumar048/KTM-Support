import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { resolveActiveSection } from '../utils/motionHelpers';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeaderProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'partners', label: 'Partners', href: '#partners' },
  { id: 'equipment', label: 'Products', href: '#equipment' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'about', label: 'About', href: '#about' },
];

export function Header({ onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 16);

      const positions = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        return {
          id: link.id,
          top: el ? el.offsetTop : 0,
        };
      });

      setActiveSection(resolveActiveSection(positions, y, 180));
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const handleMobileNav = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  const handleContactAction = () => {
    setMobileMenuOpen(false);
    onContactClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_6px_24px_rgba(3,49,91,0.06)]'
          : 'bg-white/85 backdrop-blur-md border-b border-slate-200/70'
      }`}
    >
      {/* Dynamic scroll-progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-brand-900 via-brand-700 to-accent-600 origin-left z-50 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] sm:h-[76px] flex items-center justify-between gap-8">
          {/* Zone 1: Official KTM Support Pvt. Ltd. logo */}
          <a
            href="#top"
            onClick={() => setActiveSection('top')}
            aria-label="KTM Support Pvt. Ltd. — Home"
            className="flex items-center overflow-hidden shrink-0 transition-transform duration-150 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
          >
            <img
              src={resolveAssetUrl('/assets/aistudio/ktm-support-logo-blue-alt_9d692fb8.svg')}
              alt="KTM Support Pvt. Ltd."
              className="h-[68px] sm:h-[78px] w-auto object-contain shrink-0 mix-blend-multiply -my-1.5 -mx-2 sm:-mx-2.5"
            />
          </a>

          {/* Zone 2: Clean centered single-line navigation links with dynamic active bar */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[14px] font-display font-medium tracking-[-0.01em] text-slate-600"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 px-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800 ${
                    isActive
                      ? 'text-brand-900 font-semibold'
                      : 'text-slate-600 hover:text-brand-900'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-accent-600"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary CTA (+ mobile menu toggle) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              onClick={handleContactAction}
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-display font-semibold tracking-[-0.01em] text-white bg-brand-900 rounded-xl hover:bg-brand-800 shadow-[0_6px_18px_rgba(3,49,91,0.18)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
            >
              <span>Contact Us</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-brand-900/15 bg-white text-brand-900 hover:bg-brand-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden pb-4 pt-2 border-t border-slate-100"
            >
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => handleMobileNav(link.id)}
                      className={`px-3.5 py-2.5 text-sm font-display rounded-xl transition-colors ${
                        isActive
                          ? 'bg-brand-50 text-brand-900 font-semibold'
                          : 'font-medium text-slate-700 hover:text-brand-900 hover:bg-brand-50'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
