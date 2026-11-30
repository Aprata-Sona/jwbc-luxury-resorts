import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import {
  EXPERIENCES,
  ExperienceItem,
  formatINR,
  SANCTUARIES,
  Sanctuary,
  SEASONAL_OFFERS,
  SeasonalOffer,
  SPA_RITUALS,
  SpaRitual,
} from '../data/resortsData';
import { BookingQuery } from './HeroSection';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingQuery: BookingQuery;
  onChangeBookingQuery: (next: BookingQuery) => void;
  initialVillaId?: string;
  initialOffer?: SeasonalOffer | null;
  initialExperience?: ExperienceItem | null;
  initialSpaRitual?: SpaRitual | null;
}

export function ReservationModal({
  isOpen,
  onClose,
  bookingQuery,
  onChangeBookingQuery,
  initialVillaId,
  initialOffer,
  initialExperience,
  initialSpaRitual,
}: ReservationModalProps) {
  const activeSanctuary =
    SANCTUARIES.find((s) => s.id === bookingQuery.sanctuaryId) ?? SANCTUARIES[0];

  const [mode, setMode] = useState<'book' | 'manage'>('book');
  const [lookupRef, setLookupRef] = useState('');
  const [lookupResult, setLookupResult] = useState<string | null>(null);
  const [savedBookings, setSavedBookings] = useState<
    Array<{ ref: string; sanctuary: string; villa: string; dates: string; total: number }>
  >([]);

  const [selectedVillaId, setSelectedVillaId] = useState<string>(
    initialVillaId ?? activeSanctuary.villas[0].id
  );
  const [selectedOfferId, setSelectedOfferId] = useState<string>(initialOffer?.id ?? '');
  const [selectedExpIds, setSelectedExpIds] = useState<string[]>(
    initialExperience ? [initialExperience.id] : []
  );
  const [selectedSpaId, setSelectedSpaId] = useState<string>(initialSpaRitual?.id ?? '');

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmedRef(null);
    setFormError('');
    setLookupResult(null);
    if (initialVillaId) {
      setSelectedVillaId(initialVillaId);
    } else if (!activeSanctuary.villas.some((v) => v.id === selectedVillaId)) {
      setSelectedVillaId(activeSanctuary.villas[0].id);
    }
    if (bookingQuery.promoCode) {
      const matched = SEASONAL_OFFERS.find(
        (o) => o.code.toUpperCase() === bookingQuery.promoCode.trim().toUpperCase()
      );
      if (matched) setSelectedOfferId(matched.id);
    }
  }, [isOpen, initialVillaId, activeSanctuary, selectedVillaId, bookingQuery.promoCode]);

  useEffect(() => {
    if (initialOffer) setSelectedOfferId(initialOffer.id);
  }, [initialOffer]);

  useEffect(() => {
    if (initialExperience) {
      setSelectedExpIds((prev) =>
        prev.includes(initialExperience.id) ? prev : [...prev, initialExperience.id]
      );
    }
  }, [initialExperience]);

  useEffect(() => {
    if (initialSpaRitual) setSelectedSpaId(initialSpaRitual.id);
  }, [initialSpaRitual]);

  const nights = useMemo(() => {
    const start = new Date(bookingQuery.checkIn);
    const end = new Date(bookingQuery.checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 2;
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(1, diff);
  }, [bookingQuery.checkIn, bookingQuery.checkOut]);

  const selectedVilla =
    activeSanctuary.villas.find((v) => v.id === selectedVillaId) ?? activeSanctuary.villas[0];
  const selectedOffer = SEASONAL_OFFERS.find((o) => o.id === selectedOfferId) ?? null;
  const selectedSpa = SPA_RITUALS.find((r) => r.id === selectedSpaId) ?? null;

  const sanctuaryExperiences = EXPERIENCES.filter(
    (e) => e.sanctuaryId === activeSanctuary.id
  );

  const pricing = useMemo(() => {
    const roomSubtotal = selectedVilla.ratePerNight * nights;
    const discountAmount = selectedOffer
      ? Math.round((roomSubtotal * selectedOffer.discountPercent) / 100)
      : 0;
    const expTotal = selectedExpIds.reduce((sum, id) => {
      const exp = EXPERIENCES.find((e) => e.id === id);
      return sum + (exp ? exp.addonPrice * bookingQuery.guests : 0);
    }, 0);
    const spaTotal = selectedSpa ? selectedSpa.price : 0;
    const taxable = roomSubtotal - discountAmount + expTotal + spaTotal;
    const taxes = Math.round(taxable * 0.18);
    return {
      roomSubtotal,
      discountAmount,
      expTotal,
      spaTotal,
      taxes,
      grandTotal: taxable + taxes,
    };
  }, [selectedVilla, nights, selectedOffer, selectedExpIds, bookingQuery.guests, selectedSpa]);

  const toggleExp = (id: string) => {
    setSelectedExpIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSanctuaryChange = (nextId: Sanctuary['id']) => {
    onChangeBookingQuery({ ...bookingQuery, sanctuaryId: nextId });
    const nextSanctuary = SANCTUARIES.find((s) => s.id === nextId);
    if (nextSanctuary) {
      setSelectedVillaId(nextSanctuary.villas[0].id);
    }
    setSelectedExpIds([]);
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (guestName.trim().length < 2) {
      setFormError('Please enter the primary guest full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(guestEmail.trim())) {
      setFormError('Please enter a valid email address for reservation correspondence.');
      return;
    }
    const phoneDigits = guestPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setFormError('Please enter a valid 10-digit contact telephone number.');
      return;
    }

    const codePrefix = activeSanctuary.shortTitle.slice(0, 3).toUpperCase();
    const randomSuffix = Math.floor(100000 + Math.random() * 899999);
    const refCode = `JWBC-${codePrefix}-${randomSuffix}`;
    setSavedBookings((prev) => [
      ...prev,
      {
        ref: refCode,
        sanctuary: activeSanctuary.name,
        villa: selectedVilla.name,
        dates: `${bookingQuery.checkIn} to ${bookingQuery.checkOut}`,
        total: pricing.grandTotal,
      },
    ]);
    setConfirmedRef(refCode);
  };

  const handleManageLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupRef.trim().toUpperCase();
    const match = savedBookings.find((b) => b.ref === cleaned);
    if (match) {
      setLookupResult(
        `Confirmed: ${match.sanctuary} (${match.villa}) · ${match.dates} · Total ${formatINR(match.total)}`
      );
    } else {
      setLookupResult(
        'No active online itinerary found for that reference. For existing bookings made via travel partners, call +91 80 4889 3964 or email enquiries@jwbc.in.'
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="bg-white border border-[#E5E0D6] max-w-4xl w-full my-8 shadow-2xl relative"
          >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation window"
          className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center text-[#554E45] hover:text-[#1C1B18] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Mode Tabs: Book Now | Manage Booking */}
        <div className="px-6 md:px-8 pt-6 border-b border-[#E5E0D6] flex items-center gap-6">
          <button
            type="button"
            onClick={() => {
              setMode('book');
              setConfirmedRef(null);
            }}
            className={`pb-3.5 text-xs tracking-[0.08em] uppercase font-medium border-b-2 transition-colors cursor-pointer ${
              mode === 'book'
                ? 'border-[#1F3626] text-[#1F3626]'
                : 'border-transparent text-[#6D6559] hover:text-[#1C1B18]'
            }`}
          >
            New Reservation
          </button>
          <button
            type="button"
            onClick={() => setMode('manage')}
            className={`pb-3.5 text-xs tracking-[0.08em] uppercase font-medium border-b-2 transition-colors cursor-pointer ${
              mode === 'manage'
                ? 'border-[#1F3626] text-[#1F3626]'
                : 'border-transparent text-[#6D6559] hover:text-[#1C1B18]'
            }`}
          >
            Manage Booking
          </button>
        </div>

        {mode === 'manage' ? (
          <form onSubmit={handleManageLookup} className="p-8 md:p-10 max-w-xl">
            <p className="text-xs tracking-[0.12em] uppercase text-[#1F3626] font-medium">
              Direct Booking Lookup
            </p>
            <h2 id="reservation-modal-title" className="mt-1 font-serif text-3xl text-[#1C1B18]">
              Manage Your Booking
            </h2>
            <p className="mt-2 text-sm text-[#554E45]">
              Enter your reservation reference (e.g. JWBC-CHI-123456) to inspect your stay summary or contact our reservations desk.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <label htmlFor="manage-ref" className="sr-only">
                Booking Reference Number
              </label>
              <input
                id="manage-ref"
                type="text"
                value={lookupRef}
                onChange={(e) => setLookupRef(e.target.value.toUpperCase())}
                placeholder="JWBC-CHI-XXXXXX"
                className="flex-1 px-4 py-3 bg-[#FAF9F6] border border-[#DDD4C4] text-sm uppercase tabular-nums"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-xs font-medium tracking-[0.06em] whitespace-nowrap cursor-pointer transition-colors"
              >
                Retrieve Booking
              </button>
            </div>
            {lookupResult && (
              <div className="mt-5 p-4 bg-[#FAF9F6] border border-[#E5E0D6] text-sm text-[#1C1B18]">
                {lookupResult}
              </div>
            )}
          </form>
        ) : confirmedRef ? (
          <div className="p-8 md:p-12 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 mx-auto border border-[#1F3626] text-[#1F3626] flex items-center justify-center mb-6">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#1F3626] font-medium">
              Reservation Request Confirmed
            </p>
            <h2 id="reservation-modal-title" className="mt-2 font-serif text-3xl md:text-4xl text-[#1C1B18]">
              We Look Forward to Welcoming You
            </h2>
            <p className="mt-4 text-sm text-[#554E45] leading-relaxed">
              Your stay request at <strong className="font-medium text-[#1C1B18]">{activeSanctuary.name}</strong> ({selectedVilla.name}) for{' '}
              <span className="tabular-nums">{nights} {nights === 1 ? 'night' : 'nights'}</span> has been registered. Our sanctuary concierge will send your formal itinerary to{' '}
              <strong className="font-medium text-[#1C1B18]">{guestEmail}</strong>.
            </p>

            <div className="mt-8 bg-[#FAF9F6] border border-[#E5E0D6] p-6 text-left space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6D6559]">Booking Reference</span>
                <span className="font-medium text-[#1C1B18] tabular-nums">{confirmedRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6D6559]">Dates</span>
                <span className="text-[#1C1B18] tabular-nums">
                  {bookingQuery.checkIn} to {bookingQuery.checkOut}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6D6559]">Estimated Total (incl. taxes)</span>
                <span className="font-medium text-[#1C1B18] tabular-nums">
                  {formatINR(pricing.grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-8 px-6 py-3 bg-[#1F3626] hover:bg-[#5C4028] text-white text-xs font-medium tracking-[0.06em] cursor-pointer transition-colors"
            >
              Return to JWBC
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirmSubmit} noValidate>
            <div className="p-6 md:p-8 border-b border-[#E5E0D6]">
              <p className="text-xs tracking-[0.12em] uppercase text-[#1F3626] font-medium">
                Direct Sanctuary Reservations
              </p>
              <h2 id="reservation-modal-title" className="mt-1 font-serif text-3xl text-[#1C1B18]">
                Configure Your Stay
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Configuration Column */}
              <div className="lg:col-span-7 p-6 md:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#E3DDD1]">
                {/* Sanctuary & Dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="res-sanctuary" className="block text-xs text-[#6D6559] mb-1.5">
                      Sanctuary
                    </label>
                    <select
                      id="res-sanctuary"
                      value={bookingQuery.sanctuaryId}
                      onChange={(e) => handleSanctuaryChange(e.target.value as Sanctuary['id'])}
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18]"
                    >
                      {SANCTUARIES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-guests" className="block text-xs text-[#6D6559] mb-1.5">
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={bookingQuery.guests}
                      onChange={(e) =>
                        onChangeBookingQuery({ ...bookingQuery, guests: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18] tabular-nums"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-checkin" className="block text-xs text-[#6D6559] mb-1.5">
                      Check-In
                    </label>
                    <input
                      id="res-checkin"
                      type="date"
                      value={bookingQuery.checkIn}
                      onChange={(e) =>
                        onChangeBookingQuery({ ...bookingQuery, checkIn: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18] tabular-nums"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-checkout" className="block text-xs text-[#6D6559] mb-1.5">
                      Check-Out
                    </label>
                    <input
                      id="res-checkout"
                      type="date"
                      value={bookingQuery.checkOut}
                      min={bookingQuery.checkIn}
                      onChange={(e) =>
                        onChangeBookingQuery({ ...bookingQuery, checkOut: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18] tabular-nums"
                    />
                  </div>
                </div>

                {/* Villa Selection */}
                <div>
                  <span className="block text-xs text-[#6D6559] mb-2">
                    Select Villa Category
                  </span>
                  <div className="space-y-2">
                    {activeSanctuary.villas.map((villa) => {
                      const active = villa.id === selectedVilla.id;
                      return (
                        <button
                          key={villa.id}
                          type="button"
                          onClick={() => setSelectedVillaId(villa.id)}
                          className={`w-full text-left p-3.5 border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                            active
                              ? 'bg-[#FDFCF9] border-[#1C1B18]'
                              : 'bg-transparent border-[#E3DDD1] hover:border-[#B9AA95]'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-medium text-[#1C1B18]">{villa.name}</div>
                            <div className="text-xs text-[#6D6559] mt-0.5">{villa.highlight}</div>
                          </div>
                          <div className="text-sm font-medium text-[#1C1B18] tabular-nums whitespace-nowrap">
                            {formatINR(villa.ratePerNight)}/nt
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Add-ons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label htmlFor="res-offer" className="block text-xs text-[#6D6559] mb-1.5">
                      Seasonal Privilege
                    </label>
                    <select
                      id="res-offer"
                      value={selectedOfferId}
                      onChange={(e) => setSelectedOfferId(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18]"
                    >
                      <option value="">Standard Best Available Rate</option>
                      {SEASONAL_OFFERS.map((offer) => (
                        <option key={offer.id} value={offer.id}>
                          {offer.title} (-{offer.discountPercent}%)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-spa" className="block text-xs text-[#6D6559] mb-1.5">
                      Oma Spa Ritual (Optional)
                    </label>
                    <select
                      id="res-spa"
                      value={selectedSpaId}
                      onChange={(e) => setSelectedSpaId(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18]"
                    >
                      <option value="">No pre-booked spa ritual</option>
                      {SPA_RITUALS.map((ritual) => (
                        <option key={ritual.id} value={ritual.id}>
                          {ritual.name} ({formatINR(ritual.price)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {sanctuaryExperiences.length > 0 && (
                  <div>
                    <span className="block text-xs text-[#6D6559] mb-2">
                      Add Guided Experiences at {activeSanctuary.shortTitle}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {sanctuaryExperiences.map((exp) => {
                        const checked = selectedExpIds.includes(exp.id);
                        return (
                          <button
                            key={exp.id}
                            type="button"
                            onClick={() => toggleExp(exp.id)}
                            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#1C1B18] border-[#1C1B18] text-[#F8F6F1]'
                                : 'bg-[#FDFCF9] border-[#DDD4C4] text-[#4A443C] hover:border-[#8C653E]'
                            }`}
                          >
                            {exp.title} (+{formatINR(exp.addonPrice)}/guest)
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Guest Details */}
                <div className="pt-4 border-t border-[#E3DDD1] space-y-4">
                  <span className="block text-xs uppercase tracking-[0.08em] text-[#6D6559] font-medium">
                    Primary Guest Details
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="res-name" className="block text-xs text-[#6D6559] mb-1">
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. Aditi Rao"
                        className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18]"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="res-phone" className="block text-xs text-[#6D6559] mb-1">
                        Phone Number
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+91 98450 00000"
                        className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18] tabular-nums"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="res-email" className="block text-xs text-[#6D6559] mb-1">
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="aditi@domain.com"
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="res-notes" className="block text-xs text-[#6D6559] mb-1">
                      Arrival Preferences or Dietary Notes (Optional)
                    </label>
                    <input
                      id="res-notes"
                      type="text"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Airport transfer, celebration setup, or dietary notes"
                      className="w-full px-3 py-2.5 bg-[#FDFCF9] border border-[#DDD4C4] text-sm text-[#1C1B18]"
                    />
                  </div>
                </div>
              </div>

              {/* Right Summary Column */}
              <div className="lg:col-span-5 p-6 md:p-8 bg-[#F2EDE3] flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#1C1B18]">Stay Summary</h3>
                  <p className="mt-1 text-xs text-[#6D6559]">
                    {activeSanctuary.name} · {selectedVilla.name}
                  </p>

                  <dl className="mt-6 space-y-3 text-sm border-t border-[#DDD4C4] pt-5">
                    <div className="flex justify-between">
                      <dt className="text-[#554E45]">
                        Villa Tariff ({nights} {nights === 1 ? 'night' : 'nights'})
                      </dt>
                      <dd className="text-[#1C1B18] font-medium tabular-nums">
                        {formatINR(pricing.roomSubtotal)}
                      </dd>
                    </div>

                    {pricing.discountAmount > 0 && selectedOffer && (
                      <div className="flex justify-between text-[#2F5238]">
                        <dt>Offer ({selectedOffer.code})</dt>
                        <dd className="font-medium tabular-nums">
                          -{formatINR(pricing.discountAmount)}
                        </dd>
                      </div>
                    )}

                    {pricing.expTotal > 0 && (
                      <div className="flex justify-between">
                        <dt className="text-[#554E45]">
                          Guided Experiences ({bookingQuery.guests}{' '}
                          {bookingQuery.guests === 1 ? 'guest' : 'guests'})
                        </dt>
                        <dd className="text-[#1C1B18] font-medium tabular-nums">
                          {formatINR(pricing.expTotal)}
                        </dd>
                      </div>
                    )}

                    {pricing.spaTotal > 0 && (
                      <div className="flex justify-between">
                        <dt className="text-[#554E45]">Oma Spa Ritual</dt>
                        <dd className="text-[#1C1B18] font-medium tabular-nums">
                          {formatINR(pricing.spaTotal)}
                        </dd>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <dt className="text-[#554E45]">Estimated GST &amp; Hospitality Tax (18%)</dt>
                      <dd className="text-[#1C1B18] tabular-nums">{formatINR(pricing.taxes)}</dd>
                    </div>

                    <div className="pt-4 border-t border-[#DDD4C4] flex justify-between items-baseline">
                      <dt className="font-serif text-xl text-[#1C1B18]">Total Estimate</dt>
                      <dd className="font-serif text-2xl text-[#1C1B18] tabular-nums">
                        {formatINR(pricing.grandTotal)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8">
                  {formError && (
                    <p role="alert" className="mb-3 text-xs text-[#9B2C2C] font-medium">
                      {formError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 bg-[#1F3626] hover:bg-[#5C4028] text-white text-[13px] font-medium tracking-[0.06em] transition-colors cursor-pointer"
                  >
                    Confirm Reservation Request
                  </button>
                  <p className="mt-3 text-[11px] text-[#6D6559] leading-relaxed text-center">
                    No immediate charge. Our reservations desk confirms villa allocation directly.
                  </p>
                </div>
              </div>
            </div>
          </form>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
