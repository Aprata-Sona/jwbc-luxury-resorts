import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'Wellness', href: '#oma-spa' },
  { label: 'Events', href: '#events' },
  { label: 'Offers', href: '#offers' },
];

const RESORT_LINKS = [
  { label: 'VIBE MUNNAR', lines: ['VIBE MUNNAR'], href: `${import.meta.env.BASE_URL}vibe-munnar.html` },
  { label: 'WILD PLANET JUNGLE RESORT', lines: ['WILD PLANET', 'JUNGLE RESORT'], href: `${import.meta.env.BASE_URL}wild-planet.html` },
  { label: 'DUNE ECOVILLAGE & SPA', lines: ['DUNE', 'ECOVILLAGE & SPA'], href: '#sanctuaries' },
];

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Navbar({ onOpenReservation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resortMenuOpen, setResortMenuOpen] = useState(false);
  const [mobileResortMenuOpen, setMobileResortMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: LUXURY_EASE }}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E0D6] text-[#1C1B18]'
          : 'bg-gradient-to-b from-black/60 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand logo */}
        <a
          href="#top"
          aria-label="JWBC — Jungle Walks Base Camp Home"
          className="inline-flex items-center shrink-0"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-11-27_at_3.50.06_PM-Photoroom_4c4fd39b.png`}
            alt="JWBC — Jungle Walks Base Camp"
            referrerPolicy="no-referrer"
            className={`h-11 md:h-14 w-auto object-contain transition-all duration-300 ${
              scrolled || mobileMenuOpen ? 'brightness-0' : 'brightness-0 invert drop-shadow-sm'
            }`}
          />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          <div
            className="relative"
            onMouseEnter={() => setResortMenuOpen(true)}
            onMouseLeave={() => setResortMenuOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={resortMenuOpen}
              onClick={() => setResortMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 text-[13px] tracking-[0.06em] font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:transition-all after:duration-200 cursor-pointer ${
                scrolled
                  ? 'text-[#3D3932] hover:text-[#1F3626] after:bg-[#1F3626]'
                  : 'text-white/90 hover:text-white after:bg-white'
              }`}
            >
              Resorts
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${resortMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {resortMenuOpen && (
                <motion.div
                  role="menu"
                  aria-label="Resorts"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: LUXURY_EASE }}
                  className="absolute left-1/2 top-full mt-3 w-[270px] -translate-x-1/2 border border-[#E5E0D6] bg-[#F8F6F1] py-2 shadow-[0_18px_50px_rgba(28,27,24,0.14)]"
                >
                  {RESORT_LINKS.map((resort) => (
                    <a
                      key={resort.label}
                      role="menuitem"
                      href={resort.href}
                      onClick={(event) => {
                        setResortMenuOpen(false);
                        if (resort.label === 'VIBE MUNNAR') {
                          event.preventDefault();
                          window.location.assign(`${import.meta.env.BASE_URL}vibe-munnar.html`);
                        }
                        if (resort.label === 'WILD PLANET JUNGLE RESORT') {
                          event.preventDefault();
                          window.location.assign(`${import.meta.env.BASE_URL}wild-planet.html`);
                        }
                      }}
                      className="flex min-h-16 items-center px-5 py-3 text-[12px] leading-[1.35] tracking-[0.08em] font-medium text-[#2A2620] hover:bg-[#ECE6DA] hover:text-[#1F3626] transition-colors"
                    >
                      <span>
                        {resort.lines.map((line) => (
                          <span key={line} className="block">{line}</span>
                        ))}
                      </span>
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[13px] tracking-[0.06em] font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                scrolled
                  ? 'text-[#3D3932] hover:text-[#1F3626] after:bg-[#1F3626]'
                  : 'text-white/90 hover:text-white after:bg-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenReservation}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] tracking-[0.06em] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
              scrolled
                ? 'bg-[#1F3626] text-white hover:bg-[#5C4028]'
                : 'bg-white text-[#1F3626] hover:bg-[#F3EFE7]'
            }`}
          >
            Book Now
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className={`h-[2px] origin-left transition-opacity duration-200 ${
          scrolled ? 'bg-[#1F3626] opacity-100' : 'bg-[#D6B58B]/70 opacity-0'
        }`}
      />

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="md:hidden bg-[#F8F6F1] border-t border-[#E3DDD1] px-6 py-6 text-[#1C1B18]"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              <div className="border-b border-[#E3DDD1]/70">
                <button
                  type="button"
                  aria-expanded={mobileResortMenuOpen}
                  aria-controls="mobile-resorts-menu"
                  onClick={() => setMobileResortMenuOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between py-3 text-base font-medium text-[#2A2620] cursor-pointer"
                >
                  Resorts
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${mobileResortMenuOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {mobileResortMenuOpen && (
                    <motion.div
                      id="mobile-resorts-menu"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      {RESORT_LINKS.map((resort) => (
                        <a
                          key={resort.label}
                          href={resort.href}
                          onClick={(event) => {
                            setMobileResortMenuOpen(false);
                            setMobileMenuOpen(false);
                            if (resort.label === 'VIBE MUNNAR') {
                              event.preventDefault();
                              window.location.assign(`${import.meta.env.BASE_URL}vibe-munnar.html`);
                            }
                            if (resort.label === 'WILD PLANET JUNGLE RESORT') {
                              event.preventDefault();
                              window.location.assign(`${import.meta.env.BASE_URL}wild-planet.html`);
                            }
                          }}
                          className="flex min-h-12 items-center py-2 pl-4 text-sm leading-[1.35] tracking-[0.06em] text-[#554E45]"
                        >
                          <span>
                            {resort.lines.map((line) => (
                              <span key={line} className="block">{line}</span>
                            ))}
                          </span>
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.04, ease: LUXURY_EASE }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-base font-medium text-[#2A2620] border-b border-[#E3DDD1]/70 whitespace-nowrap"
                >
                  {item.label}
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="mt-4 w-full py-3.5 px-5 bg-[#1F3626] text-white text-sm font-medium tracking-[0.06em] cursor-pointer"
              >
                Book Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
