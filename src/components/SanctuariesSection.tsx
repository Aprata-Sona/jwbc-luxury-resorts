import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { formatINR, SANCTUARIES, Sanctuary, VillaTier } from '../data/resortsData';
import { ResilientImage } from './ResilientImage';

interface SanctuariesSectionProps {
  onSelectVillaToBook: (sanctuaryId: Sanctuary['id'], villaId: string) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SanctuariesSection({ onSelectVillaToBook }: SanctuariesSectionProps) {
  const [selectedId, setSelectedId] = useState<Sanctuary['id']>('chikmagalur');
  const activeSanctuary = SANCTUARIES.find((s) => s.id === selectedId) ?? SANCTUARIES[0];

  const handleDiscover = (id: Sanctuary['id']) => {
    setSelectedId(id);
    const el = document.getElementById('sanctuary-detail');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="sanctuaries" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Inspired Resorts Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="max-w-2xl mb-12"
        >
          <p className="text-[13px] tracking-[0.14em] uppercase text-[#1F3626] font-medium mb-3">
            Inspired Resorts · Living Sanctuaries
          </p>
          <h2
            className="font-serif text-[#1C1B18] font-normal leading-[1.12] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
          >
            Our Resorts Across Distinct Landscapes
          </h2>
          <p className="mt-4 text-[#554E45] text-base leading-relaxed">
            Each property is sculpted by its geography—shade-grown coffee estates, dry deciduous tiger reserves, tranquil river backwaters, and Andaman coral shores.
          </p>
        </motion.div>

        {/* Signature 4-Card "Discover" Portfolio Grid with Curtain Image Reveal & Card Lift */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-16 border-b border-[#E5E0D6]">
          {SANCTUARIES.map((resort, idx) => {
            const isActive = resort.id === selectedId;
            return (
              <motion.article
                key={resort.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
                className={`group flex flex-col justify-between border transition-colors duration-200 ${
                  isActive
                    ? 'border-[#1F3626] bg-[#FAF9F6]'
                    : 'border-[#E5E0D6] bg-white hover:border-[#B9AA95]'
                }`}
              >
                <div>
                  <motion.div
                    initial={{ scale: 1.06, opacity: 0.7 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, delay: idx * 0.08, ease: LUXURY_EASE }}
                    className="aspect-[4/3] overflow-hidden bg-[#EAE3D5]"
                  >
                    <ResilientImage
                      src={resort.image}
                      alt={resort.name}
                      fallbackTitle={resort.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </motion.div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-[#8C653E]">{resort.inspiredBy}</p>
                    <h3 className="mt-1.5 font-serif text-2xl text-[#1C1B18]">{resort.name}</h3>
                    <p className="mt-2 text-xs text-[#554E45] leading-relaxed">
                      {resort.tagline}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F0ECE3] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#6D6559] tabular-nums">
                    From {formatINR(resort.villas[0].ratePerNight)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDiscover(resort.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      isActive
                        ? 'text-[#1F3626]'
                        : 'text-[#1C1B18] hover:text-[#1F3626]'
                    }`}
                  >
                    <span>{isActive ? 'Selected' : 'Discover'}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Active Sanctuary Detail View */}
        <div id="sanctuary-detail" className="pt-16 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h3 className="font-serif text-3xl text-[#1C1B18]">{activeSanctuary.name}</h3>
            <div
              role="tablist"
              aria-label="Switch Sanctuary Details"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE7] border border-[#E5E0D6] self-start"
            >
              {SANCTUARIES.map((sanctuary) => {
                const isSelected = sanctuary.id === selectedId;
                return (
                  <button
                    key={sanctuary.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(sanctuary.id)}
                    className={`relative px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected ? 'text-white' : 'text-[#554E45] hover:text-[#1C1B18]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="sanctuary-tab-bg"
                        transition={{ duration: 0.25, ease: LUXURY_EASE }}
                        className="absolute inset-0 bg-[#1F3626]"
                      />
                    )}
                    <span className="relative z-10">{sanctuary.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Stretched Sanctuary Showcase with Smooth Crossfade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSanctuary.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.42, ease: LUXURY_EASE }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[460px] overflow-hidden bg-[#EAE3D5] group">
                  <motion.div
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.9, ease: LUXURY_EASE }}
                    className="w-full h-full"
                  >
                    <ResilientImage
                      src={activeSanctuary.image}
                      alt={activeSanctuary.name}
                      fallbackTitle={activeSanctuary.name}
                      className="w-full h-full lg:h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </motion.div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#6D6559]">
                      <span className="font-medium text-[#1F3626]">
                        {activeSanctuary.inspiredBy}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeSanctuary.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeSanctuary.elevationOrSetting}</span>
                    </div>

                    <p className="mt-4 text-[#4A443C] leading-relaxed">
                      {activeSanctuary.narrative}
                    </p>

                    <dl className="mt-8 pt-6 border-t border-[#E5E0D6] grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <dt className="text-xs uppercase tracking-[0.08em] text-[#7A7165]">Access</dt>
                        <dd className="mt-1 text-sm font-medium text-[#1C1B18]">
                          {activeSanctuary.driveFromBengaluru}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-[0.08em] text-[#7A7165]">
                          Events &amp; Conferences
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#1C1B18]">
                          {activeSanctuary.eventsCapacity}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E5E0D6] flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-xs text-[#7A7165]">Villas starting from</span>
                      <span className="font-serif text-2xl text-[#1C1B18] tabular-nums">
                        {formatINR(activeSanctuary.villas[0].ratePerNight)}
                        <span className="font-sans text-xs text-[#6D6559]"> / night</span>
                      </span>
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        onSelectVillaToBook(activeSanctuary.id, activeSanctuary.villas[0].id)
                      }
                      className="px-5 py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-[13px] tracking-[0.05em] font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
                    >
                      <span>Book {activeSanctuary.shortTitle}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Villa & Suite Tiers */}
              <div className="mt-14 pt-10 border-t border-[#E5E0D6]">
                <div className="flex items-baseline justify-between gap-4 mb-7">
                  <h4 className="font-serif text-2xl text-[#1C1B18]">
                    Villas &amp; Suites at {activeSanctuary.shortTitle}
                  </h4>
                  <span className="text-xs text-[#6D6559] hidden sm:inline">
                    Includes breakfast &amp; guided orientation
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {activeSanctuary.villas.map((villa: VillaTier, vIdx) => (
                    <motion.div
                      key={villa.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.4, delay: vIdx * 0.07, ease: LUXURY_EASE }}
                      className="bg-[#FAF9F6] border border-[#E5E0D6] p-6 lg:p-7 flex flex-col justify-between transition-colors hover:border-[#1F3626]/50"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#6D6559] tabular-nums">
                          <span>{villa.sizeSqFt.toLocaleString('en-IN')} sq. ft.</span>
                          <span aria-hidden="true">·</span>
                          <span>Up to {villa.maxGuests} Guests</span>
                        </div>
                        <h5 className="mt-2 font-serif text-2xl text-[#1C1B18]">{villa.name}</h5>
                        <p className="mt-2 text-xs font-medium text-[#8C653E]">{villa.highlight}</p>
                        <p className="mt-3 text-sm text-[#554E45] leading-relaxed">
                          {villa.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#EBE6DC] flex items-center justify-between gap-4">
                        <div className="tabular-nums">
                          <span className="font-serif text-xl text-[#1C1B18]">
                            {formatINR(villa.ratePerNight)}
                          </span>
                          <span className="text-xs text-[#6D6559]"> / night</span>
                        </div>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onSelectVillaToBook(activeSanctuary.id, villa.id)}
                          className="px-4 py-2 border border-[#1F3626] text-[#1F3626] hover:bg-[#1F3626] hover:text-white text-xs tracking-[0.05em] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
                        >
                          Book Now
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
