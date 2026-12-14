export type VehicleCategory =
  | 'Flagship & GT'
  | 'Executive Sedans'
  | 'Luxury SUVs'
  | 'Modern Touring';

export type FleetFilter = 'All' | VehicleCategory;

export interface VehicleSpec {
  engine: string;
  power: string;
  acceleration: string;
  drivetrain: string;
  luggage: string;
  minimumAge: string;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  generation: string;
  year: number;
  category: VehicleCategory;
  transmission: 'Automatic' | 'PDK Dual-Clutch' | 'DSG Automatic';
  fuelType: 'Petrol' | 'Mild Hybrid' | 'Diesel' | 'Plug-in Hybrid';
  passengers: number;
  dailyPriceMad: number;
  image: string;
  imageAlt: string;
  summary: string;
  editorialNote: string;
  highlights: string[];
  specs: VehicleSpec;
  rentalTerms: string[];
}

export const HERO_IMAGE = '/images/vehicles/hero_porsche_evening.jpg';
export const ATELIER_IMAGE = '/images/vehicles/atelier_s_class.jpg';
export const EXPERIENCE_IMAGE = '/images/vehicles/experience_s_class_interior.jpg';

export const FLEET_FILTERS: FleetFilter[] = [
  'All',
  'Flagship & GT',
  'Executive Sedans',
  'Luxury SUVs',
  'Modern Touring',
];

export const FLEET_VEHICLES: Vehicle[] = [
  {
    id: 'mercedes-s-class',
    brand: 'Mercedes-Benz',
    model: 'S-Class 580 4MATIC',
    generation: 'W223 Generation',
    year: 2025,
    category: 'Flagship & GT',
    transmission: 'Automatic',
    fuelType: 'Mild Hybrid',
    passengers: 5,
    dailyPriceMad: 3200,
    image: '/images/vehicles/s_class.jpg',
    imageAlt: 'Mercedes-Benz S-Class W223 luxury sedan in matte graphite exterior finish',
    summary:
      'Whisper-quiet flagship cabin with active air suspension and first-class rear accommodation.',
    editorialNote:
      'Engineered for effortless intercity arrivals, diplomatic transfers, and unhurried coastal touring.',
    highlights: [
      'AIRMATIC active damping suspension',
      'Burmester 4D acoustic cabin',
      'Executive rear lounge seating',
      'Multibeam LED adaptive headlamps',
    ],
    specs: {
      engine: '4.0L V8 Biturbo EQ Boost',
      power: '503 hp',
      acceleration: '4.4 s (0–100 km/h)',
      drivetrain: '4MATIC All-Wheel Drive',
      luggage: '3 Suitcases',
      minimumAge: '25 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 3,200 MAD / 24h',
      'Includes 250 km daily allowance (demo terms)',
      'Comprehensive insurance & 24/7 roadside assistance',
      'Complimentary delivery within city zones',
    ],
  },
  {
    id: 'porsche-911-carrera',
    brand: 'Porsche',
    model: '911 Carrera',
    generation: '992 Generation',
    year: 2025,
    category: 'Flagship & GT',
    transmission: 'PDK Dual-Clutch',
    fuelType: 'Petrol',
    passengers: 2,
    dailyPriceMad: 4500,
    image: '/images/vehicles/porsche_911.jpg',
    imageAlt: 'Porsche 911 Carrera 992 generation coupe three-quarter front exterior view',
    summary:
      'Pure rear-engine grand touring precision with razor-sharp steering and unmistakable silhouette.',
    editorialNote:
      'Built for dawn canyon ascents, coastal highways, and clients who measure journeys by feel.',
    highlights: [
      '8-speed PDK dual-clutch transmission',
      'Sport Chrono driving mode selector',
      'Adaptive PASM chassis management',
      'Sculpted full-leather sport cockpit',
    ],
    specs: {
      engine: '3.0L Twin-Turbo Flat-6',
      power: '394 hp',
      acceleration: '3.9 s (0–100 km/h)',
      drivetrain: 'Rear-Wheel Drive',
      luggage: '2 Cabin Bags',
      minimumAge: '27 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 4,500 MAD / 24h',
      'Includes 200 km daily allowance (demo terms)',
      'Refundable security deposit required at handover',
      'Personal orientation walkthrough included',
    ],
  },
  {
    id: 'range-rover-sport',
    brand: 'Range Rover',
    model: 'Sport Dynamic SE',
    generation: 'L461 Generation',
    year: 2025,
    category: 'Luxury SUVs',
    transmission: 'Automatic',
    fuelType: 'Plug-in Hybrid',
    passengers: 5,
    dailyPriceMad: 2900,
    image: '/images/vehicles/range_rover_alt.jpg',
    imageAlt: 'Range Rover Sport L461 generation luxury SUV front three-quarter dusk view',
    summary:
      'Commanding architectural poise paired with effortless composure across city boulevards and mountain passes.',
    editorialNote:
      'Designed for Atlas retreats and grand family departures without compromising cabin serenity.',
    highlights: [
      'Dynamic Air Suspension with Terrain Response',
      'Semi-aniline perforated leather interior',
      'Meridian Signature sound environment',
      'Panoramic sliding glass roof',
    ],
    specs: {
      engine: '3.0L Inline-6 PHEV',
      power: '460 hp',
      acceleration: '5.5 s (0–100 km/h)',
      drivetrain: 'Intelligent AWD',
      luggage: '4 Suitcases',
      minimumAge: '25 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 2,900 MAD / 24h',
      'Includes 250 km daily allowance (demo terms)',
      'Full coverage & priority airport meet-and-greet',
      'Multi-day bespoke rate adjustments available',
    ],
  },
  {
    id: 'bmw-5-series',
    brand: 'BMW',
    model: '5 Series 550e xDrive',
    generation: 'G60 Generation',
    year: 2025,
    category: 'Executive Sedans',
    transmission: 'Automatic',
    fuelType: 'Plug-in Hybrid',
    passengers: 5,
    dailyPriceMad: 1750,
    image: '/images/vehicles/bmw_5_series.jpg',
    imageAlt: 'BMW 5 Series G60 550e executive sedan in black metallic finish',
    summary:
      'Balanced executive proportions combining athletic poise with refined long-distance comfort.',
    editorialNote:
      'A natural fit for corporate itineraries, boardroom schedules, and brisk highway cruising.',
    highlights: [
      'BMW Curved Display & driver cockpit',
      'M Sport adaptive suspension calibration',
      'Ambient contour cabin illumination',
      'Wireless Apple CarPlay & driver assist',
    ],
    specs: {
      engine: '3.0L Inline-6 Plug-in Hybrid',
      power: '489 hp',
      acceleration: '4.3 s (0–100 km/h)',
      drivetrain: 'xDrive All-Wheel Drive',
      luggage: '3 Suitcases',
      minimumAge: '23 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 1,750 MAD / 24h',
      'Includes 300 km daily allowance (demo terms)',
      'Flexible extension options via concierge',
      'Showroom or hotel handover included',
    ],
  },
  {
    id: 'audi-q5-sline',
    brand: 'Audi',
    model: 'Q5 S-Line quattro',
    generation: 'FY Generation',
    year: 2024,
    category: 'Luxury SUVs',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    passengers: 5,
    dailyPriceMad: 1450,
    image: '/images/vehicles/audi_q5.jpg',
    imageAlt: 'Audi Q5 FY S-Line quattro luxury SUV in deep blue exterior finish',
    summary:
      'Composed quattro traction, crisp digital ergonomics, and understated contemporary presence.',
    editorialNote:
      'Versatile, fuel-efficient, and poised for both coastal weekends and executive travel.',
    highlights: [
      'quattro ultra all-wheel drive',
      'Audi Virtual Cockpit Plus',
      'Matrix LED signature lighting',
      'Three-zone automatic climate control',
    ],
    specs: {
      engine: '2.0L TDI Clean Diesel',
      power: '204 hp',
      acceleration: '7.6 s (0–100 km/h)',
      drivetrain: 'quattro AWD',
      luggage: '4 Suitcases',
      minimumAge: '23 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 1,450 MAD / 24h',
      'Includes 300 km daily allowance (demo terms)',
      'Child seat & roof carrier available on request',
      '24/7 concierge support across major cities',
    ],
  },
  {
    id: 'mercedes-c-class',
    brand: 'Mercedes-Benz',
    model: 'C-Class AMG Line',
    generation: 'W206 Generation',
    year: 2025,
    category: 'Executive Sedans',
    transmission: 'Automatic',
    fuelType: 'Mild Hybrid',
    passengers: 5,
    dailyPriceMad: 1250,
    image: '/images/vehicles/c_class_alt.jpg',
    imageAlt: 'Mercedes-Benz C-Class W206 AMG Line sedan on showroom floor',
    summary:
      'Sculpted compact executive saloon bringing S-Class cabin digital artistry to urban routes.',
    editorialNote:
      'Ideal for refined daily mobility, hotel arrivals, and effortless highway efficiency.',
    highlights: [
      'AMG Line exterior & star-pattern grille',
      '11.9-inch portrait central display',
      '9G-TRONIC nine-speed automatic',
      'Active parking assist with 360 camera',
    ],
    specs: {
      engine: '2.0L Turbo EQ Boost',
      power: '204 hp',
      acceleration: '7.3 s (0–100 km/h)',
      drivetrain: 'Rear-Wheel Drive',
      luggage: '3 Suitcases',
      minimumAge: '23 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 1,250 MAD / 24h',
      'Includes 300 km daily allowance (demo terms)',
      'Comprehensive insurance included',
      'Airport & city delivery available',
    ],
  },
  {
    id: 'volkswagen-t-roc',
    brand: 'Volkswagen',
    model: 'T-Roc R-Line',
    generation: 'A11 Facelift',
    year: 2024,
    category: 'Modern Touring',
    transmission: 'DSG Automatic',
    fuelType: 'Petrol',
    passengers: 5,
    dailyPriceMad: 850,
    image: '/images/vehicles/t_roc.jpg',
    imageAlt: 'Volkswagen T-Roc R-Line compact crossover SUV front three-quarter angle',
    summary:
      'Agile modern crossover combining elevated visibility with crisp DSG automatic responsiveness.',
    editorialNote:
      'Tailored for boutique coastal escapes and nimble urban navigation in unmistakable style.',
    highlights: [
      '7-speed DSG dual-clutch gearbox',
      'Digital Cockpit Pro cluster',
      'IQ.LIGHT LED matrix headlights',
      'R-Line sport chassis & steering wheel',
    ],
    specs: {
      engine: '1.5L TSI EVO DSG',
      power: '150 hp',
      acceleration: '8.4 s (0–100 km/h)',
      drivetrain: 'Front-Wheel Drive',
      luggage: '3 Suitcases',
      minimumAge: '21 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 850 MAD / 24h',
      'Includes 300 km daily allowance (demo terms)',
      'Flexible daily and weekly demo packages',
      'Instant WhatsApp concierge confirmation',
    ],
  },
  {
    id: 'volkswagen-golf-8',
    brand: 'Volkswagen',
    model: 'Golf 8 Life / R-Line',
    generation: 'Mk8 (CD1)',
    year: 2024,
    category: 'Modern Touring',
    transmission: 'DSG Automatic',
    fuelType: 'Mild Hybrid',
    passengers: 5,
    dailyPriceMad: 720,
    image: '/images/vehicles/golf_8.jpg',
    imageAlt: 'Volkswagen Golf 8 black hatchback three-quarter front exterior view',
    summary:
      'Contemporary German hatchback benchmark offering clean digital poise and effortless agility.',
    editorialNote:
      'An understated modern companion for city appointments, short stays, and solo travelers.',
    highlights: [
      'eTSI mild-hybrid smooth start-stop',
      '7-speed DSG shift-by-wire',
      'Ambient 30-color interior lighting',
      'Adaptive cruise & lane guidance',
    ],
    specs: {
      engine: '1.5L eTSI Mild Hybrid',
      power: '150 hp',
      acceleration: '8.4 s (0–100 km/h)',
      drivetrain: 'Front-Wheel Drive',
      luggage: '2 Suitcases',
      minimumAge: '21 Years',
    },
    rentalTerms: [
      'Illustrative demo tariff: 720 MAD / 24h',
      'Includes 300 km daily allowance (demo terms)',
      'Comprehensive coverage included',
      'Seamless city pickup or drop-off',
    ],
  },
];

export interface ExperiencePillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    title: 'Curated Selection',
    subtitle: 'Specification over volume',
    description:
      'Every vehicle in the illustrative collection is configured with elevated trim lines, adaptive chassis engineering, and immaculate cabin finishes.',
  },
  {
    number: '02',
    title: 'Flexible Terms',
    subtitle: 'Built around your schedule',
    description:
      'From 24-hour executive transfers to multi-week coastal residencies, rental durations and mileage tiers adapt cleanly to your itinerary.',
  },
  {
    number: '03',
    title: 'Private Handover',
    subtitle: 'Airport, hotel, or residence',
    description:
      'Skip generic counters. Vehicles arrive inspected, fueled, and prepared at your chosen terminal, private villa, or city address.',
  },
  {
    number: '04',
    title: 'Dedicated Concierge',
    subtitle: 'Direct human assistance',
    description:
      'One direct conversation for vehicle preferences, route adjustments, or itinerary extensions—no automated call trees.',
  },
  {
    number: '05',
    title: 'Effortless Inquiry',
    subtitle: 'Instant WhatsApp preparation',
    description:
      'Select your preferred model, dates, and handover city to generate a structured concierge brief in seconds.',
  },
];
