import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Calendar, MapPin, Tag, Users } from 'lucide-react';
import { HERO_SLIDES, Sanctuary } from '../data/resortsData';
import { ResilientImage } from './ResilientImage';

export interface BookingQuery {
  sanctuaryId: Sanctuary['id'];
  checkIn: string;
  checkOut: string;
  guests: number;
  promoCode: string;
}

interface HeroSectionProps {
  bookingQuery: BookingQuery;
  onChangeBookingQuery: (next: BookingQuery) => void;
  onCheckAvailability: (query: BookingQuery) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SLIDE_DURATION_MS = 6000;

export function HeroSection({
  bookingQuery,
  onChangeBookingQuery,
  onCheckAvailability,
}: HeroSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentSlide = HERO_SLIDES[activeSlideIndex];

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const copyFadeOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.25]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckAvailability(bookingQuery);
  };

  return (
    <section
      ref={heroRef}
      id="top"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[820px] lg:min-h-[90vh] flex flex-col justify-between overflow-hidden bg-[#1C1B18]"
    >
      {/* Full-bleed atmospheric Ken Burns crossfade slideshow with scroll parallax */}
      <motion.div style={{ y: bgParallaxY }} className="absolute inset-0 will-change-transform">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: 'easeInOut' },
              scale: { duration: 7, ease: 'easeOut' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <ResilientImage
              src={currentSlide.image}
              alt={`${currentSlide.label} luxury sanctuary`}
              fallbackTitle={currentSlide.label}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured scrim ensuring >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111913]/90 via-[#141A15]/45 to-[#141310]/40"
        />
      </motion.div>

      {/* Top spacer for fixed navbar */}
      <div className="h-24" aria-hidden="true" />

      {/* Center / Left Editorial Hero Copy */}
      <motion.div
        style={{ opacity: copyFadeOpacity }}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10 my-auto py-12"
      >
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
            >
              <p className="text-[13px] tracking-[0.16em] uppercase text-[#E5D3B8] font-medium mb-4">
                {currentSlide.kicker}
              </p>
              <h1
                className="font-serif text-white font-normal leading-[1.06] tracking-[-0.01em] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
              >
                {currentSlide.headline}
              </h1>
              <p className="mt-5 text-base md:text-lg text-[#F0EAE0]/90 leading-relaxed max-w-xl">
                {currentSlide.subcopy}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Sanctuary Switcher Controls with Live Progress Fill */}
          <div className="mt-8 flex flex-wrap items-center gap-6" role="tablist" aria-label="Featured Destinations">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlideIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveSlideIndex(idx);
                    onChangeBookingQuery({ ...bookingQuery, sanctuaryId: slide.id });
                  }}
                  className={`relative pb-2.5 text-sm tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'text-white font-medium' : 'text-white/65 hover:text-white/95'
                  }`}
                >
                  <span>
                    0{idx + 1}. {slide.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-white/20 overflow-hidden"
                  >
                    {isActive && (
                      <motion.span
                        key={`${slide.id}-${isPaused ? 'paused' : 'running'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 1 : 1 }}
                        transition={{
                          duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        className="block w-full h-full origin-left bg-[#D6B58B]"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Persistent Hospitality Booking Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.15, ease: LUXURY_EASE }}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10 pb-8 lg:pb-12"
      >
        <form
          onSubmit={handleSubmit}
          aria-label="Reservation availability search"
          className="bg-white text-[#1C1B18] border border-[#E5E0D6] shadow-2xl grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#E5E0D6]"
        >
          {/* Destination */}
          <div className="md:col-span-2 lg:col-span-3 px-4 py-3.5 flex flex-col justify-center">
            <label
              htmlFor="hero-sanctuary"
              className="flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase text-[#6D6559] font-medium mb-1"
            >
              <MapPin className="w-3.5 h-3.5 text-[#1F3626]" aria-hidden="true" />
              Resort
            </label>
            <select
              id="hero-sanctuary"
              value={bookingQuery.sanctuaryId}
              onChange={(e) => {
                const nextId = e.target.value as Sanctuary['id'];
                onChangeBookingQuery({ ...bookingQuery, sanctuaryId: nextId });
                const matchedIdx = HERO_SLIDES.findIndex((s) => s.id === nextId);
                if (matchedIdx !== -1) setActiveSlideIndex(matchedIdx);
              }}
              className="w-full bg-transparent text-sm font-medium text-[#1C1B18] py-1 cursor-pointer"
            >
              <option value="chikmagalur">VIBE MUNNAR</option>
              <option value="bandipur">WILD PLANET JUNGLE RESORT</option>
              <option value="kabini">DUNE ECOVILLAGE &amp; SPA</option>
              <option value="havelock">Barefoot at Havelock</option>
            </select>
          </div>

          {/* Check-in */}
          <div className="md:col-span-2 lg:col-span-2 px-4 py-3.5 flex flex-col justify-center">
            <label
              htmlFor="hero-checkin"
              className="flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase text-[#6D6559] font-medium mb-1"
            >
              <Calendar className="w-3.5 h-3.5 text-[#1F3626]" aria-hidden="true" />
              Check-In
            </label>
            <input
              id="hero-checkin"
              type="date"
              value={bookingQuery.checkIn}
              onChange={(e) => onChangeBookingQuery({ ...bookingQuery, checkIn: e.target.value })}
              className="w-full bg-transparent text-sm font-medium text-[#1C1B18] py-1 tabular-nums"
              required
            />
          </div>

          {/* Check-out */}
          <div className="md:col-span-2 lg:col-span-2 px-4 py-3.5 flex flex-col justify-center">
            <label
              htmlFor="hero-checkout"
              className="flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase text-[#6D6559] font-medium mb-1"
            >
              <Calendar className="w-3.5 h-3.5 text-[#1F3626]" aria-hidden="true" />
              Check-Out
            </label>
            <input
              id="hero-checkout"
              type="date"
              value={bookingQuery.checkOut}
              min={bookingQuery.checkIn}
              onChange={(e) => onChangeBookingQuery({ ...bookingQuery, checkOut: e.target.value })}
              className="w-full bg-transparent text-sm font-medium text-[#1C1B18] py-1 tabular-nums"
              required
            />
          </div>

          {/* Guests */}
          <div className="md:col-span-2 lg:col-span-1 px-4 py-3.5 flex flex-col justify-center">
            <label
              htmlFor="hero-guests"
              className="flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase text-[#6D6559] font-medium mb-1"
            >
              <Users className="w-3.5 h-3.5 text-[#1F3626]" aria-hidden="true" />
              Guests
            </label>
            <select
              id="hero-guests"
              value={bookingQuery.guests}
              onChange={(e) =>
                onChangeBookingQuery({ ...bookingQuery, guests: Number(e.target.value) })
              }
              className="w-full bg-transparent text-sm font-medium text-[#1C1B18] py-1 tabular-nums cursor-pointer"
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
            </select>
          </div>

          {/* Promo Code */}
          <div className="md:col-span-2 lg:col-span-2 px-4 py-3.5 flex flex-col justify-center">
            <label
              htmlFor="hero-promo"
              className="flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase text-[#6D6559] font-medium mb-1"
            >
              <Tag className="w-3.5 h-3.5 text-[#1F3626]" aria-hidden="true" />
              Promo Code
            </label>
            <input
              id="hero-promo"
              type="text"
              value={bookingQuery.promoCode}
              onChange={(e) =>
                onChangeBookingQuery({ ...bookingQuery, promoCode: e.target.value.toUpperCase() })
              }
              placeholder="Optional"
              className="w-full bg-transparent text-sm font-medium text-[#1C1B18] placeholder:text-[#9C9486] py-1 uppercase"
            />
          </div>

          {/* Primary Action */}
          <div className="md:col-span-2 lg:col-span-2 p-2.5 flex items-stretch bg-white">
            <motion.button
              type="submit"
              whileTap={{ scale: 0.985 }}
              className="group w-full min-h-[48px] px-4 py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-[13px] tracking-[0.06em] font-medium inline-flex items-center justify-center gap-2 transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              <span>Book Now</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
