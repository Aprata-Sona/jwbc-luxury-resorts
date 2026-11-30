export interface VillaTier {
  id: string;
  name: string;
  sizeSqFt: number;
  maxGuests: number;
  highlight: string;
  description: string;
  ratePerNight: number;
}

export interface Sanctuary {
  id: 'chikmagalur' | 'bandipur' | 'kabini' | 'havelock';
  name: string;
  shortTitle: string;
  inspiredBy: string;
  region: string;
  terrain: string;
  elevationOrSetting: string;
  tagline: string;
  narrative: string;
  image: string;
  driveFromBengaluru: string;
  coordinates: string;
  eventsCapacity: string;
  villas: VillaTier[];
}

export interface ExperienceItem {
  id: string;
  sanctuaryId: 'chikmagalur' | 'bandipur' | 'kabini' | 'havelock';
  sanctuaryLabel: string;
  title: string;
  duration: string;
  bestTime: string;
  summary: string;
  details: string;
  inclusions: string[];
  addonPrice: number;
}

export interface SpaRitual {
  id: string;
  name: string;
  duration: string;
  origin: string;
  price: number;
  description: string;
  botanicals: string;
}

export interface DiningConcept {
  id: string;
  name: string;
  setting: string;
  hours: string;
  description: string;
  signatureDishes: string[];
}

export interface SeasonalOffer {
  id: string;
  code: string;
  title: string;
  validity: string;
  discountPercent: number;
  applicableTo: string;
  summary: string;
  perks: string[];
}

export interface GuestReflection {
  id: string;
  quote: string;
  guestName: string;
  location: string;
  stayContext: string;
}

const sanctuaryImage = (filename: string) =>
  `${import.meta.env.BASE_URL}src/assets/images/${filename}`;

export const HERO_SLIDES = [
  {
    id: 'chikmagalur' as const,
    label: 'VIBE MUNNAR',
    kicker: 'Inspired by Coffee · Western Ghats',
    headline: 'Living Sanctuaries Shaped by Mist, Timber, and Time',
    subcopy:
      'Set at the birthplace of Indian coffee across seventy acres of shade-grown arabica estates and private plunge pools.',
    image: sanctuaryImage('serai_chikmagalur_hero_1795687015408.jpg'),
  },
  {
    id: 'bandipur' as const,
    label: 'WILD PLANET',
    kicker: 'Inspired by the Jungle · Nilgiri Biosphere',
    headline: 'Where Wilderness Begins at Your Verandah',
    subcopy:
      'Stone-and-woven-timber lodges nestled quietly along the Bandipur tiger reserve boundary.',
    image: sanctuaryImage('serai_bandipur_wilderness_1795687015999.jpg'),
  },
  {
    id: 'kabini' as const,
    label: 'DUNE',
    kicker: 'Inspired by the Waterfront · Kabini Backwaters',
    headline: 'Waterfront Stillness Along the Kabini',
    subcopy:
      'Private riverfront decks overlooking golden backwaters, morning mist, and ancient elephant corridors.',
    image: sanctuaryImage('serai_kabini_waterfront_1795687016799.jpg'),
  },
  {
    id: 'havelock' as const,
    label: 'Havelock',
    kicker: 'Inspired by the Andamans · Radhanagar Beach',
    headline: 'Barefoot Eco-Luxury Where Rainforest Meets Reef',
    subcopy:
      'Handcrafted timber-and-thatch villas tucked inside coastal Andaman rainforest steps from white coral sands.',
    image: sanctuaryImage('serai_havelock_andamans_1795687250840.jpg'),
  },
];

export const SANCTUARIES: Sanctuary[] = [
  {
    id: 'chikmagalur',
    name: 'VIBE MUNNAR',
    shortTitle: 'VIBE MUNNAR',
    inspiredBy: 'Inspired by Coffee',
    region: 'Karnataka · Western Ghats',
    terrain: '70-Acre Coffee Estate',
    elevationOrSetting: '1,090 m Elevation',
    tagline: 'Private pool villas amidst misty arabica plantations',
    narrative:
      'Tucked deep inside the birthplace of Indian coffee, Chikmagalur balances architectural stone and seasoned timber with open-air living. Every villa frames silver-oak shadows, birdsong, and crisp mountain air.',
    image: sanctuaryImage('serai_chikmagalur_hero_1795687015408.jpg'),
    driveFromBengaluru: '4.5 hrs from Bengaluru',
    coordinates: '13.3153° N, 75.7754° E',
    eventsCapacity: 'Boardroom (50) & Conference Hall (up to 200 guests)',
    villas: [
      {
        id: 'chik-terrace',
        name: 'Estate Terrace',
        sizeSqFt: 1180,
        maxGuests: 3,
        highlight: 'Private courtyard verandah & rainforest shower',
        description:
          'Elevated stone suites looking straight into the canopy, with teak furnishings and breezy daybeds.',
        ratePerNight: 24500,
      },
      {
        id: 'chik-villa',
        name: 'Estate Villa with Pool',
        sizeSqFt: 2400,
        maxGuests: 3,
        highlight: 'Heated private plunge pool & open-sky bath',
        description:
          'Standalone luxury villa surrounded by coffee shrubs, featuring a sunlit pool deck and deep soaking tub.',
        ratePerNight: 32000,
      },
      {
        id: 'chik-residence',
        name: 'The Residence',
        sizeSqFt: 4200,
        maxGuests: 5,
        highlight: 'Two bedrooms, private pool & dining gazebo',
        description:
          'Expansive private sanctuary built for families or extended stays with dedicated butler hospitality.',
        ratePerNight: 54000,
      },
    ],
  },
  {
    id: 'bandipur',
    name: 'WILD PLANET JUNGLE RESORT',
    shortTitle: 'WILD PLANET',
    inspiredBy: 'Inspired by the Jungle',
    region: 'Karnataka · Nilgiri Foothills',
    terrain: 'Wilderness Sanctuary',
    elevationOrSetting: 'Forest Reserve Edge',
    tagline: 'Earthy lodges tuned to the rhythm of the jungle',
    narrative:
      'Built without felling a single mature tree, Wild Planet Jungle Resort weaves local stone, mud plaster, and rustic timber into the dry deciduous forest edge—opening straight onto elephant and tiger country.',
    image: sanctuaryImage('serai_bandipur_wilderness_1795687015999.jpg'),
    driveFromBengaluru: '4 hrs via Mysuru',
    coordinates: '11.6664° N, 76.6290° E',
    eventsCapacity: '1,015 sq. ft. Wilderness Hall (up to 70 guests)',
    villas: [
      {
        id: 'band-mountain',
        name: 'Mountain View Courtyard',
        sizeSqFt: 1050,
        maxGuests: 3,
        highlight: 'Nilgiri ridge view & private sit-out',
        description:
          'Quiet sanctuary chambers framed in warm terracotta and hand-hewn stone with uninterrupted forest views.',
        ratePerNight: 21500,
      },
      {
        id: 'band-loghut',
        name: 'The Log Hut',
        sizeSqFt: 1450,
        maxGuests: 3,
        highlight: 'Elevated timber deck & fireplace lounge',
        description:
          'Handcrafted timber-and-stone safari cottage designed for twilight wildlife listening from your deck.',
        ratePerNight: 27000,
      },
      {
        id: 'band-residence',
        name: 'The Residence',
        sizeSqFt: 2900,
        maxGuests: 4,
        highlight: 'Dual-pavilion suite & private wilderness garden',
        description:
          'Generous private quarters featuring expansive glass doors, outdoor rain shower, and private dining deck.',
        ratePerNight: 42000,
      },
    ],
  },
  {
    id: 'kabini',
    name: 'DUNE ECOVILLAGE & SPA',
    shortTitle: 'DUNE',
    inspiredBy: 'Inspired by the Waterfront',
    region: 'Karnataka · Nagarhole Backwaters',
    terrain: 'Riverfront Backwaters',
    elevationOrSetting: 'Kabini Riverbank',
    tagline: 'Riverfront verandahs facing tranquil backwaters',
    narrative:
      'Poised directly along the mirror-still curve of the Kabini River, each villa opens onto a timber deck where dawn mist lifts off the water and Malabar pied hornbills glide overhead.',
    image: sanctuaryImage('serai_kabini_waterfront_1795687016799.jpg'),
    driveFromBengaluru: '4.5 hrs via Mysuru',
    coordinates: '11.9380° N, 76.3450° E',
    eventsCapacity: '800 sq. ft. Riverfront Hall (up to 50 guests)',
    villas: [
      {
        id: 'kab-verandah',
        name: 'Waterfront Verandah',
        sizeSqFt: 980,
        maxGuests: 3,
        highlight: 'Direct riverfront deck & day lounge',
        description:
          'Intimate riverside suites with floor-to-ceiling teak glazing overlooking Kabini backwater sunsets.',
        ratePerNight: 23500,
      },
      {
        id: 'kab-villa',
        name: 'Waterfront Villa',
        sizeSqFt: 1650,
        maxGuests: 3,
        highlight: 'Private river-facing plunge pool & hammock deck',
        description:
          'Secluded architectural villa where the water view extends seamlessly from bedroom to private outdoor deck.',
        ratePerNight: 31500,
      },
      {
        id: 'kab-residence',
        name: 'The Residence',
        sizeSqFt: 3100,
        maxGuests: 5,
        highlight: 'Panoramic river corner & private jetty access',
        description:
          'Signature two-bedroom waterfront residence crafted for quiet gatherings beside the river.',
        ratePerNight: 49500,
      },
    ],
  },
  {
    id: 'havelock',
    name: 'Barefoot at Havelock',
    shortTitle: 'Havelock',
    inspiredBy: 'Inspired by the Andamans',
    region: 'Andaman Islands · Swaraj Dweep',
    terrain: 'Radhanagar Coastal Rainforest',
    elevationOrSetting: 'White Coral Shoreline',
    tagline: 'Eco-luxury thatch cottages beside pristine Andaman waters',
    narrative:
      'Hidden beneath towering Andaman mahua and padauk rainforest canopy just steps from Radhanagar Beach, Barefoot at Havelock celebrates low-impact island living, vibrant coral reefs, and quiet coastal horizons.',
    image: sanctuaryImage('serai_havelock_andamans_1795687250840.jpg'),
    driveFromBengaluru: 'Flight to Port Blair + 90m Ferry',
    coordinates: '11.9845° N, 92.9508° E',
    eventsCapacity: 'Private Beachfront Pavilion (up to 40 guests)',
    villas: [
      {
        id: 'hav-tent',
        name: 'Nicobari Tented Cottage',
        sizeSqFt: 720,
        maxGuests: 2,
        highlight: 'Hand-woven thatch roof & rainforest verandah',
        description:
          'Elevated timber-and-thatch island cottage designed for natural sea breeze ventilation beneath the canopy.',
        ratePerNight: 19500,
      },
      {
        id: 'hav-villa',
        name: 'Andaman Villa',
        sizeSqFt: 1120,
        maxGuests: 3,
        highlight: 'Open-air courtyard shower & private deck',
        description:
          'Spacious hardwood island villa featuring local cane craftsmanship and direct rainforest trail access to the beach.',
        ratePerNight: 26500,
      },
      {
        id: 'hav-duplex',
        name: 'The Duplex Lagoon Suite',
        sizeSqFt: 1680,
        maxGuests: 4,
        highlight: 'Two-level coastal pavilion & stargazing loft',
        description:
          'Designed for families and diving retreats with separate lounge quarters and bespoke island dining.',
        ratePerNight: 36500,
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-coffee-walk',
    sanctuaryId: 'chikmagalur',
    sanctuaryLabel: 'VIBE MUNNAR',
    title: 'Bean-to-Cup Estate Walk',
    duration: '2.5 Hours',
    bestTime: '07:30 AM',
    summary:
      'Trace shade-grown arabica and robusta cherries with our estate planter, followed by a single-origin cupping session.',
    details:
      'Wander through dew-soaked coffee blocks shaded by wild fig and silver oak. Learn hand-picking seasons, wet-mill pulping, and roast profiles before tasting three estate micro-lots brewed fresh over warm brass.',
    inclusions: ['Estate naturalist guide', 'Wet-mill & roastery walkthrough', 'Single-origin pour-over flight'],
    addonPrice: 2200,
  },
  {
    id: 'exp-bandipur-safari',
    sanctuaryId: 'bandipur',
    sanctuaryLabel: 'WILD PLANET',
    title: 'Dawn Biosphere Jeep Safari',
    duration: '3.5 Hours',
    bestTime: '06:00 AM',
    summary:
      'Venture into Bandipur National Park at first light with trained naturalists to track Asian elephants, gaur, and big cats.',
    details:
      'Depart before sunrise in an open 4x4 safari jeep along ancient teak corridors of the Nilgiri Biosphere Reserve. Our resident wildlife tracker interprets alarm calls, pugmarks, and seasonal grazing patterns.',
    inclusions: ['Park entry & forest permit', 'Resident naturalist', 'Hot estate coffee & trail hamper'],
    addonPrice: 5800,
  },
  {
    id: 'exp-kabini-coracle',
    sanctuaryId: 'kabini',
    sanctuaryLabel: 'DUNE',
    title: 'Sunset Coracle Drift & Boat Safari',
    duration: '2 Hours',
    bestTime: '04:30 PM',
    summary:
      'Glide silently along the Kabini backwaters in a traditional woven bamboo coracle as wildlife gathers at the shore.',
    details:
      'As afternoon heat softens, board a traditional round coracle piloted by local river boatmen. Spot river otters, ospreys, and herds of spotted deer drinking along the golden mudflats.',
    inclusions: ['Certified river boatman', 'Binoculars & birding checklist', 'Sundowner artisanal tea'],
    addonPrice: 3400,
  },
  {
    id: 'exp-havelock-reef',
    sanctuaryId: 'havelock',
    sanctuaryLabel: 'Havelock',
    title: 'Coral Reef Kayak & Rainforest Walk',
    duration: '3 Hours',
    bestTime: '06:30 AM',
    summary:
      'Paddle calm turquoise lagoons beside Radhanagar Beach and explore endemic Andaman birdlife with our marine naturalist.',
    details:
      'Begin at low tide exploring living hard-coral shelves by sea kayak before walking the shaded coastal ridge where Andaman woodpeckers and white-bellied sea eagles nest.',
    inclusions: ['Marine naturalist & safety gear', 'Tandem sea kayaks & snorkel kits', 'Fresh coconut & coastal breakfast'],
    addonPrice: 4100,
  },
];

export const OMA_SPA_IMAGE = sanctuaryImage('serai_oma_spa_1795687016890.jpg');
export const DINING_IMAGE = sanctuaryImage('serai_dining_malenadu_1795687016698.jpg');

export const SPA_RITUALS: SpaRitual[] = [
  {
    id: 'spa-coffee-cure',
    name: 'The Signature Coffee Cure',
    duration: '90 Mins',
    origin: 'Chikmagalur Estate Tradition',
    price: 6800,
    description:
      'Freshly roasted estate arabica grounds blended with cold-pressed sweet almond and vetiver oil exfoliate and invigorate circulation, followed by a slow restorative deep-tissue massage.',
    botanicals: 'Roasted Arabica · Vetiver Root · Cold-Pressed Almond',
  },
  {
    id: 'spa-abhyanga',
    name: 'Malenadu Warm Abhyanga',
    duration: '75 Mins',
    origin: 'Classical Ayurveda',
    price: 5900,
    description:
      'Synchronized rhythmic strokes using warm herbalized sesame and brahmi oils calm the nervous system and release deep muscular tension after long forest drives.',
    botanicals: 'Warm Sesame · Brahmi · Ashwagandha Infusion',
  },
  {
    id: 'spa-forest-renewal',
    name: 'Nilgiri Botanical Renewal',
    duration: '105 Mins',
    origin: 'Oma Holistic Ritual',
    price: 7600,
    description:
      'An open-air courtyard ritual pairing wild sandalwood clay wrapping, steam inhalation of eucalyptus leaves, and an aromatic scalp and foot marma therapy.',
    botanicals: 'Mysore Sandalwood · Wild Eucalyptus · Lemongrass',
  },
];

export const DINING_CONCEPTS: DiningConcept[] = [
  {
    id: 'dining-bale',
    name: 'Bale Yele Oota',
    setting: 'Verandah & Estate Courtyard',
    hours: '12:30 PM – 03:00 PM',
    description:
      'Our celebrated Malenadu regional feast served across fresh green plantain leaves in traditional sequence—celebrating mountain greens, wild jackfruit, heirloom rice, and unrefined cane jaggery.',
    signatureDishes: [
      'Akki Rotti with Roasted Garlic Chutney',
      'Malenadu Bamboo Shoot & Black Pepper Curry',
      'Koli Saaru & Neer Dosa',
      'Warm Gasagase Payasa with Cardamom',
    ],
  },
  {
    id: 'dining-odyssey',
    name: 'Odyssey',
    setting: 'Open-Air Timber Pavilion',
    hours: '07:30 AM – 10:30 PM',
    description:
      'All-day sanctuary dining showcasing seasonal farm harvests from our kitchen gardens alongside coastal Karnataka seafood, wood-fired flatbreads, and estate-brewed coffees.',
    signatureDishes: [
      'Coorg Pandi Curry with Steamed Sanna',
      'Charred Malabar Sea Bass in Banana Leaf',
      'Artisanal Estate Arabica Tiramisu',
      'Single-Estate Cold Brew Tonic',
    ],
  },
  {
    id: 'dining-bluesky',
    name: 'The Blue Sky Lounge',
    setting: 'Starlit Terrace & Bar',
    hours: '05:00 PM – 11:00 PM',
    description:
      'An unhurried twilight lounge serving botanical infusions, spiced estate coffee cocktails, and small-plate grills beneath the canopy.',
    signatureDishes: [
      'Smoked Cardamom & Espresso Old Fashioned',
      'Wild Honey & Kokum Botanical Fizz',
      'Peppercorn-Crusted Estate Skewers',
      'Hand-Cut Spiced Plantain Chips',
    ],
  },
];

export const SEASONAL_OFFERS: SeasonalOffer[] = [
  {
    id: 'offer-monsoon',
    code: 'MIST2026',
    title: 'Monsoon Mist Retreat',
    validity: 'Valid through September 30',
    discountPercent: 18,
    applicableTo: 'Chikmagalur & Kabini',
    summary:
      'Three nights of rain-washed estate mornings with complimentary Oma Spa Coffee Cure for two and private verandah dining.',
    perks: ['18% savings on Villa Tariffs', '60-min Oma Spa therapy for two', 'Guided estate coffee tasting'],
  },
  {
    id: 'offer-wilderness',
    code: 'SAFARI15',
    title: 'Biosphere Wilderness Trail',
    validity: 'Year-round Weekday Stays',
    discountPercent: 15,
    applicableTo: 'Bandipur & Kabini',
    summary:
      'Crafted for wildlife photographers and nature seekers, combining two guided reserve safaris with full-board Malenadu dining.',
    perks: ['15% savings on Cottages & Villas', 'Two guided wildlife safaris included', 'Early sunrise field breakfast'],
  },
  {
    id: 'offer-slow',
    code: 'SLOWLUXURY',
    title: 'The Slow Luxury Extended Stay',
    validity: 'Minimum 4-Night Stay',
    discountPercent: 22,
    applicableTo: 'All Sanctuaries',
    summary:
      'Settle into unhurried sanctuary living across four or more nights with private Bale Yele Oota lunch and flexible late departure.',
    perks: ['22% savings on 4+ night stays', 'Complimentary Bale Yele Oota feast', 'Guaranteed 02:00 PM late check-out'],
  },
];

export const GUEST_REFLECTIONS: GuestReflection[] = [
  {
    id: 'ref-1',
    quote:
      'Waking to mist drifting between silver oaks from our private pool deck felt worlds away from Bengaluru—the estate walk and Coffee Cure ritual turned a weekend into genuine restoration.',
    guestName: 'Ananya Deshpande',
    location: 'Bengaluru',
    stayContext: 'Estate Villa · VIBE MUNNAR',
  },
  {
    id: 'ref-2',
    quote:
      'At Bandipur, nothing feels staged. You sit by the lantern-lit verandah listening to night birds while the naturalists plan dawn routes with extraordinary care.',
    guestName: 'Rohan & Meera Kulkarni',
    location: 'Mumbai',
    stayContext: 'The Log Hut · WILD PLANET JUNGLE RESORT',
  },
  {
    id: 'ref-3',
    quote:
      'Watching elephants along the opposite bank of the Kabini from our verandah over morning filter coffee remains one of our most cherished travel memories.',
    guestName: 'Vikramaditya Rao',
    location: 'Hyderabad',
    stayContext: 'Waterfront Villa · DUNE ECOVILLAGE & SPA',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
