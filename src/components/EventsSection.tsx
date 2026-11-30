import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, X } from 'lucide-react';
import { SANCTUARIES, Sanctuary } from '../data/resortsData';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function EventsSection() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedResortId, setSelectedResortId] = useState<Sanctuary['id']>('chikmagalur');
  const [eventType, setEventType] = useState('Corporate Offsite');
  const [guestCount, setGuestCount] = useState('40');
  const [organizerName, setOrganizerName] = useState('');
  const [organizerEmail, setOrganizerEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openEnquiry = (resortId: Sanctuary['id']) => {
    setSelectedResortId(resortId);
    setSubmitted(false);
    setError('');
    setInquiryOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (organizerName.trim().length < 2) {
      setError('Please enter your name or organization.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(organizerEmail.trim())) {
      setError('Please enter a valid work or personal email.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="events" className="py-20 lg:py-24 bg-[#FAF9F6] border-t border-[#E5E0D6]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.14em] uppercase text-[#1F3626] font-medium mb-3">
              Meetings, Events &amp; Celebrations
            </p>
            <h2
              className="font-serif text-[#1C1B18] font-normal leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              Gatherings Framed by Nature
            </h2>
            <p className="mt-4 text-[#554E45] leading-relaxed">
              Dedicated boardrooms, wilderness conference halls, and riverside lawns designed for leadership offsites and intimate destination celebrations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEnquiry('chikmagalur')}
            className="px-5 py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-[13px] font-medium tracking-[0.05em] whitespace-nowrap shrink-0 self-start lg:self-auto transition-colors cursor-pointer"
          >
            Request Event Proposal
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SANCTUARIES.map((resort, idx) => (
            <motion.div
              key={resort.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: LUXURY_EASE }}
              className="group bg-white border border-[#E5E0D6] p-6 flex flex-col justify-between transition-colors hover:border-[#1F3626]/50"
            >
              <div>
                <p className="text-xs font-medium text-[#8C653E]">{resort.shortTitle}</p>
                <h3 className="mt-1.5 font-serif text-2xl text-[#1C1B18]">{resort.name}</h3>
                <p className="mt-3 text-sm text-[#4A443C] leading-relaxed">
                  {resort.eventsCapacity}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F0ECE3] flex items-center justify-between">
                <span className="text-xs text-[#6D6559]">AV &amp; Catering Included</span>
                <button
                  type="button"
                  onClick={() => openEnquiry(resort.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1F3626] hover:text-[#5C4028] cursor-pointer"
                >
                  <span>Enquire</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="events-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              className="bg-white border border-[#E5E0D6] max-w-lg w-full p-7 md:p-8 relative shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close event inquiry"
                className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center text-[#554E45] hover:text-[#1C1B18] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {submitted ? (
                <div className="py-6 text-center">
                  <div className="w-11 h-11 mx-auto border border-[#1F3626] text-[#1F3626] flex items-center justify-center mb-4">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 id="events-modal-title" className="font-serif text-3xl text-[#1C1B18]">
                    Proposal Request Received
                  </h3>
                  <p className="mt-3 text-sm text-[#554E45] leading-relaxed">
                    Our Corporate &amp; Celebrations Desk (corporate@jwbc.in) will share floorplans and custom menus for{' '}
                    <strong className="text-[#1C1B18]">
                      {SANCTUARIES.find((s) => s.id === selectedResortId)?.name}
                    </strong>{' '}
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(false)}
                    className="mt-6 px-5 py-2.5 bg-[#1F3626] text-white text-xs font-medium tracking-[0.05em] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#1F3626] font-medium">
                      Corporate &amp; Celebrations Desk
                    </p>
                    <h3 id="events-modal-title" className="mt-1 font-serif text-3xl text-[#1C1B18]">
                      Plan Your Event
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label htmlFor="ev-resort" className="block text-xs text-[#6D6559] mb-1">
                        Preferred Sanctuary
                      </label>
                      <select
                        id="ev-resort"
                        value={selectedResortId}
                        onChange={(e) => setSelectedResortId(e.target.value as Sanctuary['id'])}
                        className="w-full px-3 py-2.5 bg-[#FAF9F6] border border-[#DDD4C4] text-sm"
                      >
                        {SANCTUARIES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="ev-type" className="block text-xs text-[#6D6559] mb-1">
                        Gathering Type
                      </label>
                      <select
                        id="ev-type"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#FAF9F6] border border-[#DDD4C4] text-sm"
                      >
                        <option>Corporate Offsite</option>
                        <option>Leadership Boardroom</option>
                        <option>Intimate Destination Wedding</option>
                        <option>Family Milestone Retreat</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ev-guests" className="block text-xs text-[#6D6559] mb-1">
                        Estimated Guests
                      </label>
                      <input
                        id="ev-guests"
                        type="number"
                        min={10}
                        max={250}
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#FAF9F6] border border-[#DDD4C4] text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="ev-name" className="block text-xs text-[#6D6559] mb-1">
                        Name / Company
                      </label>
                      <input
                        id="ev-name"
                        type="text"
                        value={organizerName}
                        onChange={(e) => setOrganizerName(e.target.value)}
                        placeholder="Your name or organization"
                        className="w-full px-3 py-2.5 bg-[#FAF9F6] border border-[#DDD4C4] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ev-email" className="block text-xs text-[#6D6559] mb-1">
                      Email Address
                    </label>
                    <input
                      id="ev-email"
                      type="email"
                      value={organizerEmail}
                      onChange={(e) => setOrganizerEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3 py-2.5 bg-[#FAF9F6] border border-[#DDD4C4] text-sm"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-[#9B2C2C] font-medium">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-xs font-medium tracking-[0.06em] cursor-pointer transition-colors"
                  >
                    Submit Event Request
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
