import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Clock, Compass, X } from 'lucide-react';
import { EXPERIENCES, ExperienceItem, formatINR, Sanctuary } from '../data/resortsData';

interface ExperiencesSectionProps {
  onAddExperienceToStay: (experience: ExperienceItem) => void;
}

type FilterOption = 'all' | Sanctuary['id'];
const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ExperiencesSection({ onAddExperienceToStay }: ExperiencesSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);

  const filteredExperiences =
    filter === 'all' ? EXPERIENCES : EXPERIENCES.filter((exp) => exp.sanctuaryId === filter);

  return (
    <section id="experiences" className="py-20 lg:py-28 bg-[#F2EDE3] border-y border-[#E3DDD1]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Header + Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <p className="text-[13px] tracking-[0.12em] uppercase text-[#1F3626] font-medium mb-3">
              Curated Immersions
            </p>
            <h2
              className="font-serif text-[#1C1B18] font-normal leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              Trails Guided by Planters, Naturalists, and Boatmen
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter experiences by sanctuary"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E8E1D3] border border-[#DDD4C4] self-start"
          >
            {(
              [
                { id: 'all', label: 'All Trails' },
                { id: 'chikmagalur', label: 'VIBE MUNNAR' },
                { id: 'bandipur', label: 'WILD PLANET' },
                { id: 'kabini', label: 'DUNE' },
                { id: 'havelock', label: 'Havelock' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#554E45] hover:text-[#1C1B18]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-filter-bg"
                      transition={{ duration: 0.25, ease: LUXURY_EASE }}
                      className="absolute inset-0 bg-[#1F3626]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((item, idx) => {
              const isLead = idx === 0 && filteredExperiences.length > 2;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
                  className={`group bg-[#FDFCF9] border border-[#E3DDD1] p-7 lg:p-8 flex flex-col justify-between transition-colors hover:border-[#1F3626]/50 ${
                    isLead ? 'lg:col-span-7' : 'lg:col-span-5'
                  } ${idx >= 2 ? 'lg:col-span-6' : ''}`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6D6559] tabular-nums">
                      <span className="font-medium text-[#8C653E]">{item.sanctuaryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>Departs {item.bestTime}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl lg:text-3xl text-[#1C1B18] font-normal">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[#554E45] text-sm lg:text-base leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#EFEAE0] flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-[#1C1B18] tabular-nums">
                      {formatINR(item.addonPrice)}{' '}
                      <span className="text-xs font-normal text-[#6D6559]">per guest</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveExperience(item)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1F3626] hover:text-[#5C4028] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      <span>Explore Itinerary</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Animated Experience Itinerary Modal */}
      <AnimatePresence>
        {activeExperience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              className="bg-white border border-[#E5E0D6] max-w-xl w-full p-7 md:p-9 relative shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveExperience(null)}
                aria-label="Close itinerary details"
                className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center text-[#554E45] hover:text-[#1C1B18] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs text-[#1F3626] font-medium">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>{activeExperience.sanctuaryLabel} Immersion</span>
              </div>

              <h3 id="exp-modal-title" className="mt-3 font-serif text-3xl text-[#1C1B18]">
                {activeExperience.title}
              </h3>

              <div className="mt-3 flex items-center gap-4 text-xs text-[#6D6559] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {activeExperience.duration}
                </span>
                <span aria-hidden="true">·</span>
                <span>Recommended departure: {activeExperience.bestTime}</span>
              </div>

              <p className="mt-5 text-[#4A443C] text-sm md:text-base leading-relaxed">
                {activeExperience.details}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5E0D6]">
                <h4 className="text-xs uppercase tracking-[0.08em] text-[#6D6559] font-medium mb-3">
                  Included in This Trail
                </h4>
                <ul className="space-y-2 text-sm text-[#1C1B18]">
                  {activeExperience.inclusions.map((inc, incIdx) => (
                    <motion.li
                      key={inc}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.08 + incIdx * 0.06, ease: LUXURY_EASE }}
                      className="flex items-baseline gap-2.5"
                    >
                      <span className="text-[#8C653E]" aria-hidden="true">
                        —
                      </span>
                      <span>{inc}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E5E0D6] flex items-center justify-between gap-4">
                <div className="tabular-nums">
                  <span className="font-serif text-2xl text-[#1C1B18]">
                    {formatINR(activeExperience.addonPrice)}
                  </span>
                  <span className="text-xs text-[#6D6559]"> / guest</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = activeExperience;
                    setActiveExperience(null);
                    onAddExperienceToStay(chosen);
                  }}
                  className="px-5 py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-[13px] font-medium tracking-[0.05em] whitespace-nowrap cursor-pointer transition-colors"
                >
                  Include in Reservation
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
