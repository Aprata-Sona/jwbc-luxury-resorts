import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { BookingQuery, HeroSection } from './components/HeroSection';
import { SanctuariesSection } from './components/SanctuariesSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { WellnessDiningSection } from './components/WellnessDiningSection';
import { EventsSection } from './components/EventsSection';
import { OffersAndProofSection } from './components/OffersAndProofSection';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';
import {
  ExperienceItem,
  Sanctuary,
  SeasonalOffer,
  SpaRitual,
} from './data/resortsData';

function getDefaultDates() {
  const checkInDate = new Date();
  checkInDate.setDate(checkInDate.getDate() + 14);
  const checkOutDate = new Date(checkInDate);
  checkOutDate.setDate(checkOutDate.getDate() + 2);

  const toISO = (d: Date) => d.toISOString().split('T')[0];
  return { checkIn: toISO(checkInDate), checkOut: toISO(checkOutDate) };
}

export default function App() {
  const defaults = getDefaultDates();

  const [bookingQuery, setBookingQuery] = useState<BookingQuery>({
    sanctuaryId: 'chikmagalur',
    checkIn: defaults.checkIn,
    checkOut: defaults.checkOut,
    guests: 2,
    promoCode: '',
  });

  const [reservationOpen, setReservationOpen] = useState(false);
  const [preselectedVillaId, setPreselectedVillaId] = useState<string | undefined>(undefined);
  const [preselectedOffer, setPreselectedOffer] = useState<SeasonalOffer | null>(null);
  const [preselectedExperience, setPreselectedExperience] = useState<ExperienceItem | null>(null);
  const [preselectedSpaRitual, setPreselectedSpaRitual] = useState<SpaRitual | null>(null);

  const openReservationModal = () => {
    setReservationOpen(true);
  };

  const handleSelectVilla = (sanctuaryId: Sanctuary['id'], villaId: string) => {
    setBookingQuery((prev) => ({ ...prev, sanctuaryId }));
    setPreselectedVillaId(villaId);
    setReservationOpen(true);
  };

  const handleAddExperience = (experience: ExperienceItem) => {
    setBookingQuery((prev) => ({ ...prev, sanctuaryId: experience.sanctuaryId }));
    setPreselectedVillaId(undefined);
    setPreselectedExperience(experience);
    setReservationOpen(true);
  };

  const handleReserveSpaRitual = (ritual: SpaRitual) => {
    setPreselectedSpaRitual(ritual);
    setReservationOpen(true);
  };

  const handleApplyOffer = (offer: SeasonalOffer) => {
    setPreselectedOffer(offer);
    setBookingQuery((prev) => ({ ...prev, promoCode: offer.code }));
    setReservationOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#1C1B18]">
        <Navbar onOpenReservation={openReservationModal} />

        <main className="flex-1">
          <HeroSection
            bookingQuery={bookingQuery}
            onChangeBookingQuery={setBookingQuery}
            onCheckAvailability={() => openReservationModal()}
          />

          <SanctuariesSection onSelectVillaToBook={handleSelectVilla} />

          <ExperiencesSection onAddExperienceToStay={handleAddExperience} />

          <WellnessDiningSection onReserveSpaRitual={handleReserveSpaRitual} />

          <EventsSection />

          <OffersAndProofSection onApplyOffer={handleApplyOffer} />
        </main>

        <Footer onOpenReservation={openReservationModal} />

        <ReservationModal
          isOpen={reservationOpen}
          onClose={() => setReservationOpen(false)}
          bookingQuery={bookingQuery}
          onChangeBookingQuery={setBookingQuery}
          initialVillaId={preselectedVillaId}
          initialOffer={preselectedOffer}
          initialExperience={preselectedExperience}
          initialSpaRitual={preselectedSpaRitual}
        />
      </div>
    </MotionConfig>
  );
}
