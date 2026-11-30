import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  GUEST_REFLECTIONS,
  SEASONAL_OFFERS,
  SeasonalOffer,
} from '../data/resortsData';

interface OffersAndProofSectionProps {
  onApplyOffer: (offer: SeasonalOffer) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function OffersAndProofSection({ onApplyOffer }: OffersAndProofSectionProps) {
  return (
    <section id="offers" className="py-20 lg:py-28 bg-[#F2EDE3] border-t border-[#E3DDD1]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Seasonal Offers Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="max-w-2xl mb-12"
        >
          <p className="text-[13px] tracking-[0.12em] uppercase text-[#1F3626] font-medium mb-3">
            Seasonal Privileges
          </p>
          <h2
            className="font-serif text-[#1C1B18] font-normal leading-[1.12] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
          >
            Curated Retreats &amp; Direct Booking Offers
          </h2>
        </motion.div>

        {/* 3-Column Offers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEASONAL_OFFERS.map((offer, idx) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
              className="group bg-[#FDFCF9] border border-[#E3DDD1] p-7 flex flex-col justify-between transition-colors hover:border-[#1F3626]/50"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6D6559] tabular-nums">
                  <span className="font-medium text-[#8C653E]">{offer.applicableTo}</span>
                  <span aria-hidden="true">·</span>
                  <span>{offer.validity}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-[#1C1B18]">{offer.title}</h3>
                <p className="mt-3 text-sm text-[#554E45] leading-relaxed">{offer.summary}</p>

                <ul className="mt-6 pt-5 border-t border-[#EFEAE0] space-y-2 text-xs text-[#2A2620]">
                  {offer.perks.map((perk) => (
                    <li key={perk} className="flex items-baseline gap-2">
                      <span className="text-[#8C653E]" aria-hidden="true">
                        —
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#EFEAE0] flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#6D6559] tabular-nums">
                  Code: {offer.code}
                </span>
                <button
                  type="button"
                  onClick={() => onApplyOffer(offer)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1F3626] hover:bg-[#5C4028] text-white text-xs font-medium tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Apply Offer</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Attributed Guest Reflections */}
        <div className="mt-20 pt-16 border-t border-[#DDD4C4]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          >
            <div>
              <p className="text-[13px] tracking-[0.12em] uppercase text-[#1F3626] font-medium mb-2">
                Guest Reflections
              </p>
              <h3 className="font-serif text-3xl text-[#1C1B18]">
                In the Words of Returning Guests
              </h3>
            </div>
            <p className="text-xs text-[#6D6559]">
              Verified direct-stay feedback across Chikmagalur, Bandipur &amp; Kabini
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {GUEST_REFLECTIONS.map((ref, idx) => (
              <motion.blockquote
                key={ref.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
                className="flex flex-col justify-between border-t border-[#CFC5B4] pt-6"
              >
                <p className="font-serif text-lg lg:text-xl text-[#2A2620] leading-relaxed italic">
                  &ldquo;{ref.quote}&rdquo;
                </p>
                <footer className="mt-6">
                  <div className="text-sm font-medium text-[#1C1B18]">{ref.guestName}</div>
                  <div className="mt-0.5 text-xs text-[#6D6559]">
                    {ref.location} · {ref.stayContext}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
