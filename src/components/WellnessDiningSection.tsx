import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DINING_CONCEPTS,
  DINING_IMAGE,
  formatINR,
  OMA_SPA_IMAGE,
  SPA_RITUALS,
  SpaRitual,
} from '../data/resortsData';
import { ResilientImage } from './ResilientImage';

interface WellnessDiningSectionProps {
  onReserveSpaRitual: (ritual: SpaRitual) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WellnessDiningSection({ onReserveSpaRitual }: WellnessDiningSectionProps) {
  const [selectedRitualId, setSelectedRitualId] = useState(SPA_RITUALS[0].id);
  const [selectedDiningId, setSelectedDiningId] = useState(DINING_CONCEPTS[0].id);

  const activeRitual = SPA_RITUALS.find((r) => r.id === selectedRitualId) ?? SPA_RITUALS[0];
  const activeDining = DINING_CONCEPTS.find((d) => d.id === selectedDiningId) ?? DINING_CONCEPTS[0];

  return (
    <div className="bg-white">
      {/* OMA SPA BLOCK */}
      <section id="oma-spa" className="py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Image Column */}
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
              className="lg:col-span-6 min-h-[340px] lg:min-h-[500px] overflow-hidden bg-[#EAE3D5] group"
            >
              <ResilientImage
                src={OMA_SPA_IMAGE}
                alt="Oma Spa courtyard with copper bowl of roasted estate coffee and botanical oils"
                fallbackTitle="Oma Spa Sanctuary"
                className="w-full h-full lg:h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </motion.div>

            {/* Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
              className="lg:col-span-6 flex flex-col justify-between py-2"
            >
              <div>
                <p className="text-[13px] tracking-[0.12em] uppercase text-[#1F3626] font-medium mb-3">
                  Oma Spa · The Life Giver
                </p>
                <h2
                  className="font-serif text-[#1C1B18] font-normal leading-[1.12] text-balance"
                  style={{ fontSize: 'clamp(2rem, 3vw, 2.85rem)' }}
                >
                  Botanical Therapies Rooted in Estate Craft
                </h2>
                <p className="mt-4 text-[#554E45] leading-relaxed">
                  Drawing from Sanskrit wellness heritage, Oma pairs Eastern Ayurvedic principles with local estate harvests—freshly roasted Chikmagalur arabica, wild vetiver, and Mysore sandalwood.
                </p>

                {/* Interactive Ritual Selector with Shared Active Pill */}
                <div
                  role="tablist"
                  aria-label="Select Oma Spa Ritual"
                  className="mt-8 flex flex-wrap gap-2 border-b border-[#E5E0D6] pb-4"
                >
                  {SPA_RITUALS.map((ritual) => {
                    const active = ritual.id === selectedRitualId;
                    return (
                      <button
                        key={ritual.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedRitualId(ritual.id)}
                        className={`relative px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1F3626] text-white'
                            : 'bg-transparent border-[#DDD4C4] text-[#554E45] hover:border-[#1F3626] hover:text-[#1C1B18]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="oma-ritual-active"
                            transition={{ duration: 0.25, ease: LUXURY_EASE }}
                            className="absolute inset-0 bg-[#1F3626]"
                          />
                        )}
                        <span className="relative z-10">{ritual.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Ritual Details with Crossfade */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRitual.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="mt-6"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#6D6559] tabular-nums">
                      <span>{activeRitual.origin}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeRitual.duration}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-[#1C1B18]">{activeRitual.name}</h3>
                    <p className="mt-2.5 text-sm text-[#4A443C] leading-relaxed">
                      {activeRitual.description}
                    </p>
                    <p className="mt-3 text-xs text-[#8C653E] font-medium">
                      Key Botanicals: {activeRitual.botanicals}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5E0D6] flex items-center justify-between gap-4">
                <div className="tabular-nums">
                  <span className="font-serif text-2xl text-[#1C1B18]">
                    {formatINR(activeRitual.price)}
                  </span>
                  <span className="text-xs text-[#6D6559]"> / ritual</span>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onReserveSpaRitual(activeRitual)}
                  className="px-5 py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-[13px] font-medium tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Request Spa Session
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DINING BLOCK */}
      <section id="dining" className="py-20 lg:py-28 border-t border-[#E5E0D6] bg-[#FAF9F6]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
              className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-between py-2"
            >
              <div>
                <p className="text-[13px] tracking-[0.12em] uppercase text-[#1F3626] font-medium mb-3">
                  Culinary Traditions
                </p>
                <h2
                  className="font-serif text-[#1C1B18] font-normal leading-[1.12] text-balance"
                  style={{ fontSize: 'clamp(2rem, 3vw, 2.85rem)' }}
                >
                  Malenadu Harvests &amp; Slow Evening Dining
                </h2>
                <p className="mt-4 text-[#554E45] leading-relaxed">
                  From ceremonial banana-leaf lunches rooted in Western Ghats hill kitchens to open-air dining beside estate lanterns, every table reflects the soil around it.
                </p>

                {/* Dining Concept Tabs with Shared Active Background */}
                <div
                  role="tablist"
                  aria-label="Select Dining Experience"
                  className="mt-8 flex flex-wrap gap-2 border-b border-[#E5E0D6] pb-4"
                >
                  {DINING_CONCEPTS.map((concept) => {
                    const active = concept.id === selectedDiningId;
                    return (
                      <button
                        key={concept.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedDiningId(concept.id)}
                        className={`relative px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1F3626] text-white'
                            : 'bg-transparent border-[#DDD4C4] text-[#554E45] hover:border-[#1F3626] hover:text-[#1C1B18]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="dining-concept-active"
                            transition={{ duration: 0.25, ease: LUXURY_EASE }}
                            className="absolute inset-0 bg-[#1F3626]"
                          />
                        )}
                        <span className="relative z-10">{concept.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Dining Concept Details with Staggered Tasting Highlights */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDining.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="mt-6"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#6D6559] tabular-nums">
                      <span>{activeDining.setting}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeDining.hours}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-[#1C1B18]">{activeDining.name}</h3>
                    <p className="mt-2.5 text-sm text-[#4A443C] leading-relaxed">
                      {activeDining.description}
                    </p>

                    <div className="mt-8 pt-6 border-t border-[#E5E0D6]">
                      <h4 className="text-xs uppercase tracking-[0.08em] text-[#6D6559] font-medium mb-3">
                        Tasting Highlights
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#1C1B18]">
                        {activeDining.signatureDishes.map((dish, dIdx) => (
                          <motion.li
                            key={dish}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: dIdx * 0.05, ease: LUXURY_EASE }}
                            className="flex items-baseline gap-2"
                          >
                            <span className="text-[#8C653E]" aria-hidden="true">
                              —
                            </span>
                            <span>{dish}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Image Column */}
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: 0.08, ease: LUXURY_EASE }}
              className="lg:col-span-6 order-1 lg:order-2 min-h-[340px] lg:min-h-[500px] overflow-hidden bg-[#EAE3D5] group"
            >
              <ResilientImage
                src={DINING_IMAGE}
                alt="Traditional Malenadu Bale Yele Oota served on a fresh banana leaf with brass bowls"
                fallbackTitle="Malenadu Dining"
                className="w-full h-full lg:h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
