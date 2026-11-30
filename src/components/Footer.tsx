import { useState } from 'react';
import { motion } from 'motion/react';

interface FooterProps {
  onOpenReservation: () => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Footer({ onOpenReservation }: FooterProps) {
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(email.trim())) {
      setStatusMessage({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setStatusMessage({
      type: 'success',
      text: 'Thank you. Seasonal notes and estate dispatches will arrive quietly in your inbox.',
    });
    setEmail('');
  };

  return (
    <footer className="bg-[#1C1B18] text-[#E6E0D4] pt-16 pb-12 border-t border-[#2E2B26]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6, ease: LUXURY_EASE }}
        className="max-w-[1360px] mx-auto px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#332F29]">
          {/* Brand & Philosophy */}
          <div className="md:col-span-4">
            <a
              href="#top"
              aria-label="JWBC — Jungle Walks Base Camp"
              className="inline-block"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-11-27_at_3.50.06_PM-Photoroom_4c4fd39b.png`}
                alt="JWBC — Jungle Walks Base Camp"
                referrerPolicy="no-referrer"
                className="h-20 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="mt-4 text-sm text-[#B8B0A2] leading-relaxed max-w-sm">
              A Sunil Fernandes Initiative — Adventure Top-Notch. Slow luxury wilderness camps across coffee highlands, Nilgiri jungles, Kabini backwaters, and Andaman shores.
            </p>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenReservation}
              className="mt-6 px-5 py-2.5 border border-[#8C653E] text-[#E5D3B8] hover:bg-[#8C653E] hover:text-white text-xs tracking-[0.06em] font-medium transition-colors cursor-pointer"
            >
              Central Reservations Desk
            </motion.button>
          </div>

          {/* Sanctuaries */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.12em] text-[#A89E8E] font-medium mb-4">
              Sanctuaries
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6CFC2]">
              <li>
                <a href="#sanctuaries" className="hover:text-white transition-colors">
                  VIBE MUNNAR
                </a>
              </li>
              <li>
                <a href="#sanctuaries" className="hover:text-white transition-colors">
                  WILD PLANET JUNGLE RESORT
                </a>
              </li>
              <li>
                <a href="#sanctuaries" className="hover:text-white transition-colors">
                  DUNE ECOVILLAGE &amp; SPA
                </a>
              </li>
              <li>
                <a href="#sanctuaries" className="hover:text-white transition-colors">
                  Barefoot at Havelock
                </a>
              </li>
              <li>
                <a href="#oma-spa" className="hover:text-white transition-colors">
                  Oma Spa &amp; Wellness
                </a>
              </li>
            </ul>
          </div>

          {/* Reservations Contact */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.12em] text-[#A89E8E] font-medium mb-4">
              Central Reservations
            </h3>
            <address className="not-italic space-y-2 text-sm text-[#D6CFC2]">
              <p className="tabular-nums">+91 80 4889 3964</p>
              <p>enquiries@jwbc.in</p>
              <p className="text-xs text-[#B8B0A2]">Events: corporate@jwbc.in</p>
              <p className="text-xs text-[#9B9385] pt-1 leading-relaxed">
                No. 19/1, R.V. Road, Visweswarapuram, Bengaluru – 560004
                <br />
                Mon–Sat: 09:30 AM – 06:00 PM
              </p>
            </address>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.12em] text-[#A89E8E] font-medium mb-4">
              Stay Informed
            </h3>
            <p className="text-xs text-[#B8B0A2] leading-relaxed mb-4">
              Subscribe for seasonal safari windows, estate harvests, and direct booking offers.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-2.5">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-3.5 py-2.5 bg-[#262420] border border-[#3E3932] text-sm text-white placeholder:text-[#8E8679]"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 px-4 bg-[#EAE3D5] hover:bg-white text-[#1C1B18] text-xs font-medium tracking-[0.06em] transition-colors cursor-pointer"
              >
                Subscribe Now
              </motion.button>
              {statusMessage && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className={`text-xs mt-1 ${
                    statusMessage.type === 'error' ? 'text-[#E89B9B]' : 'text-[#C8D8C2]'
                  }`}
                >
                  {statusMessage.text}
                </motion.p>
              )}
            </form>
          </div>
        </div>

        {/* Official Guest Booking Advisory */}
        <div className="py-5 border-b border-[#2E2B26] text-xs text-[#9B9385] leading-relaxed">
          <strong className="text-[#D6CFC2] font-medium">Guest Advisory:</strong> Always confirm reservations directly via our official booking portal or Central Reservations Desk (+91 80 4889 3964). JWBC — Jungle Walks Base Camp never requests payments through unauthorized personal accounts.
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9B9385]">
          <p>&copy; {new Date().getFullYear()} JWBC — Jungle Walks Base Camp. A Sunil Fernandes Initiative.</p>
          <div className="flex items-center gap-6">
            <a href="#sanctuaries" className="hover:text-[#E6E0D4] transition-colors">
              Privacy Policy
            </a>
            <a href="#offers" className="hover:text-[#E6E0D4] transition-colors">
              Booking Terms
            </a>
            <a href="#events" className="hover:text-[#E6E0D4] transition-colors">
              Events Charter
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
