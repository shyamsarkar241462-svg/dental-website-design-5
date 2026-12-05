export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  startsAt: string;
  duration: string;
  badge?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export interface LocalityItem {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface OpeningHoursItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface ComparisonRow {
  ourBrand: string;
  localVendors: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  locality: string;
  treatment: string;
  rating: number;
  date: string;
  text: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  locationBadge: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export interface SiteConfig {
  shortName: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  urgencyStrip: string;
  hero: {
    trustPill: string;
    headline: string;
    bullets: string[];
    image: string;
  };
  trustPillars: { title: string; subtitle: string }[];
  comparisonRows: ComparisonRow[];
  expressSteps: { step: string; title: string; subtitle: string }[];
  guarantee: {
    headline: string;
    text: string;
  };
  doctor: DoctorProfile;
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane Dental',
  subtitle: 'Same-Day Pain Relief & Express Care',
  name: 'Arvane Dental Clinic',
  niche: 'Dentist',
  nicheLabel: 'Emergency & Express Dental Clinic',
  tagline: 'Same-day dental pain relief & fixed upfront pricing in Jaipur.',
  description:
    'Emergency toothache relief, single-sitting painless RCT starting ₹4,500, and same-day dental care in Raja Park, Jaipur by Dr. Aian Khan.',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'care@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (Near Bees Dukaan)',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (Emergency & Pre-Booked)',
    },
  ],
  urgencyStrip:
    'Live Status: Same-Day Dental Emergency & Pain Relief Slots Available Across Jaipur (Raja Park, Adarsh Nagar, Tilak Nagar)',
  hero: {
    trustPill: '4.9 ★ Google Rated (850+ Jaipur Patients)',
    headline: 'Toothache or Dental Emergency? Same-Day Relief at Fixed Upfront Prices.',
    bullets: [
      'Same-day priority slot within 30 minutes of arrival—zero waiting room delay.',
      'Zero Hidden Charges — approve the written fixed rate before treatment starts.',
      'MDS specialist care with 7-step Class-B autoclave sterilisation & 1-year crown warranty.',
    ],
    image: '/images/hero-studio.jpg',
  },
  trustPillars: [
    { title: 'Same-Day Relief', subtitle: 'Open 9:30 AM – 8 PM + Sun' },
    { title: 'Fixed Rate Card', subtitle: 'Zero last-minute surprises' },
    { title: 'MDS Specialists', subtitle: '10+ Yrs Clinical Experience' },
    { title: 'Pay After Checkup', subtitle: 'UPI / Cash / Card Accepted' },
  ],
  comparisonRows: [
    {
      ourBrand: 'Same-day priority slot with zero waiting',
      localVendors: '2+ hour crowded waiting room delays',
    },
    {
      ourBrand: 'Written upfront rate card before starting',
      localVendors: 'Hidden add-on charges after treatment',
    },
    {
      ourBrand: 'Single-sitting 45-min painless RCT',
      localVendors: '4–5 painful visits dragging for weeks',
    },
    {
      ourBrand: 'Sealed Class-B autoclave sterile pouches',
      localVendors: 'Basic boiling or unsealed instruments',
    },
  ],
  expressSteps: [
    {
      step: '01',
      title: 'Call or Request Callback',
      subtitle: 'Takes 30 seconds — get instant slot confirmation.',
    },
    {
      step: '02',
      title: 'Digital X-Ray & Fixed Quote',
      subtitle: 'Dr. Aian Khan checks and shares exact written cost (zero obligation).',
    },
    {
      step: '03',
      title: 'Fast Pain-Free Fix & Pay After',
      subtitle: 'Same-day relief with digital bill & post-care support.',
    },
  ],
  guarantee: {
    headline: 'Our 100% Zero-Risk Promise',
    text: 'Agar aapko humara written quote pasand nahi aata, toh aap bina kisi pressure ke mana kar sakte hain. Aur root canal ya crown ke baad koi bhi discomfort aaye, toh follow-up checkup bilkul free rahega.',
  },
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Chief Implantologist & Endodontic Specialist',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years',
    locationBadge: 'Raja Park, Jaipur',
    quote:
      'Emergency tooth pain ko kal par nahi chhoda ja sakta—humara focus same-day pain relief aur honest upfront pricing hai.',
    bio: 'Dr. Aian Khan leads Arvane Dental Clinic with rapid digital diagnostics, painless local anaesthesia, and fixed upfront pricing.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology',
      'Single-Sitting Painless RCT & Keyhole Implants',
      '7-step Class-B autoclave sterilisation',
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Rajesh Sharma',
      initials: 'RS',
      locality: 'Raja Park, Jaipur',
      treatment: 'Emergency Root Canal',
      rating: 5,
      date: '1 week ago',
      text: 'Severe toothache tha subah se. Call karne ke 40 min ke andar slot mila aur single sitting me bilkul painless RCT ho gaya.',
    },
    {
      id: 'rev-2',
      name: 'Meera Khandelwal',
      initials: 'MK',
      locality: 'Adarsh Nagar, Jaipur',
      treatment: 'Broken Tooth Cap',
      rating: 5,
      date: '2 weeks ago',
      text: 'Zero waiting time aur pehle hi minute written cost bata di gayi. Koi extra charge nahi liya gaya.',
    },
    {
      id: 'rev-3',
      name: 'Ankur Agarwal',
      initials: 'AA',
      locality: 'Tilak Nagar, Jaipur',
      treatment: 'Dental Implant',
      rating: 5,
      date: '3 weeks ago',
      text: 'Very honest doctor. Fixed rate card follow karte hain aur procedure bilkul smooth aur pain-free raha.',
    },
  ],
  services: [
    {
      id: 'painless-root-canal',
      slug: 'painless-root-canal-jaipur',
      title: 'Single-Sitting Painless RCT',
      category: 'General',
      shortDescription:
        'Stop severe toothache in 45 mins with topical numbing gel & rotary cleaning.',
      fullDescription:
        'Apex-locator guided single-sitting root canal therapy with painless numbing gel and biocompatible sealing.',
      priceRange: '₹4,500 – ₹7,500',
      startsAt: 'Starts ₹4,500',
      duration: '45 Mins',
      badge: 'Same-Day Relief',
      featuredTier: 'primary',
      iconName: 'HeartHandshake',
      procedureSteps: [
        'Digital X-ray & topical numbing gel before anaesthesia',
        'Rotary automated cleaning in a single 45-minute sitting',
        'Protective ceramic/zirconia crown placement',
      ],
      faqs: [
        {
          question: 'Kya Root Canal ek hi sitting me ho jata hai?',
          answer:
            'Haan, 90% cases me single sitting (45 mins) me complete ho jata hai.',
        },
      ],
    },
    {
      id: 'wisdom-tooth',
      slug: 'kids-preventive-dentistry-jaipur',
      title: 'Checkup, Scaling & Cavity Fix',
      category: 'General',
      shortDescription:
        'Digital X-ray, painless tooth-colored filling & ultrasonic cleaning in 30 mins.',
      fullDescription:
        'Same-day dental checkup, painless composite fillings, and ultrasonic scaling with zero sensitivity.',
      priceRange: '₹800 – ₹2,500',
      startsAt: 'Starts ₹800',
      duration: '30 Mins',
      featuredTier: 'standard',
      iconName: 'Baby',
      procedureSteps: [
        'Quick digital checkup & cavity detection',
        'Painless composite filling or ultrasonic scaling',
        'Fixed upfront bill with post-care tips',
      ],
      faqs: [
        {
          question: 'Kya cavity filling me dard hota hai?',
          answer: 'Bilkul nahi, 20-minute painless procedure hota hai.',
        },
      ],
    },
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'Keyhole Dental Implants',
      category: 'Implants',
      shortDescription:
        'Replace missing teeth permanently with US-FDA approved titanium & zirconia implants.',
      fullDescription:
        'Guided keyhole implant placement with 3D CBCT planning for rapid healing and lifelike strength.',
      priceRange: '₹22,000 – ₹45,000',
      startsAt: 'Starts ₹22,000',
      duration: '1-Day Loading',
      badge: '20+ Yr Warranty',
      featuredTier: 'primary',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT digital jaw scan & bone assessment',
        'Painless keyhole placement under local anaesthesia',
        'Custom shade-matched zirconia crown fixation',
      ],
      faqs: [
        {
          question: 'Implant lagwane me kitna time lagta hai?',
          answer: 'Keyhole placement 30–45 minutes me complete ho jata hai.',
        },
      ],
    },
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: '45-Min Laser Whitening',
      category: 'Cosmetic',
      shortDescription:
        'Remove tea/coffee stains and brighten 4–6 shades in 1 single visit.',
      fullDescription:
        'Desensitising-infused Diode laser whitening for fast stain removal without enamel sensitivity.',
      priceRange: '₹7,500 – ₹12,000',
      startsAt: 'Starts ₹7,500',
      duration: '45 Mins',
      featuredTier: 'standard',
      iconName: 'Sun',
      procedureSteps: [
        'Shade check & ultrasonic polishing',
        'Gum barrier protection & desensitising gel',
        '3 cycles of cold-light laser activation',
      ],
      faqs: [
        {
          question: 'Kya whitening ke baad sensitivity hoti hai?',
          answer: 'Desensitising mineral gel ki wajah se sensitivity minimal ya zero rehti hai.',
        },
      ],
    },
    {
      id: 'smile-makeover',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Broken Tooth & Veneers',
      category: 'Cosmetic',
      shortDescription:
        'Repair chipped front teeth, gaps, or cracked crowns in 2 fast visits.',
      fullDescription:
        'Ultra-thin E-max porcelain veneers and zirconia crowns crafted for instant strength and natural look.',
      priceRange: '₹12,000 – ₹18,000 / tooth',
      startsAt: 'Starts ₹12,000',
      duration: '2 Visits',
      featuredTier: 'dark',
      iconName: 'Sparkles',
      procedureSteps: [
        'Digital scan & shade matching',
        'Minimal prep & temporary protection',
        'Permanent bonding of custom ceramic restoration',
      ],
      faqs: [
        {
          question: 'Chipped tooth kitne din me fix hota hai?',
          answer: 'Composite bonding 1 visit (30 mins) me aur veneers 2 visits me.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Clear Aligners & Braces',
      category: 'Cosmetic',
      shortDescription:
        'Straighten crooked teeth invisibly with 3D-scanned removable trays.',
      fullDescription:
        'Custom 3D-printed clear aligners designed for fast, comfortable alignment without metal brackets.',
      priceRange: '₹45,000 – ₹1,10,000',
      startsAt: 'Starts ₹45,000',
      duration: '6–14 Months',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        '60-second 3D intraoral scan',
        'Custom sequential aligner trays delivered',
        'Progress checks & retainers',
      ],
      faqs: [
        {
          question: 'Kya EMI ya installment available hai?',
          answer: 'Haan, easy milestone payment options available hain.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Behind Ramada Hotel', '2 mins from Bees Dukaan', 'M.D. Road'],
      description:
        'Same-day dental pain relief, painless RCT, and fixed upfront pricing at 362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur.',
      highlights: [
        'Priority same-day emergency slots',
        'Written upfront rate card',
        'Open Mon–Sat till 8 PM + Sunday mornings',
      ],
      faqs: [
        {
          question: 'Where is Arvane Dental Clinic in Raja Park?',
          answer: '362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur 302004.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park'],
      description:
        'Express toothache relief, single-sitting RCT, and dental implants 2 minutes from Bees Dukaan, Adarsh Nagar.',
      highlights: [
        'Zero waiting room delays',
        'MDS Specialist Dr. Aian Khan',
        'Pay after treatment via UPI/Card/Cash',
      ],
      faqs: [
        {
          question: 'How fast can I get an emergency slot from Adarsh Nagar?',
          answer: 'Call 63772732XX for same-day priority arrival within 30 minutes.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'C-Scheme'],
      description:
        'Same-day emergency dental care and single-sitting painless RCT for residents of Tilak Nagar and C-Scheme.',
      highlights: [
        '45-minute single-sitting painless RCT',
        'Direct callback in 5 minutes',
        'Easy parking right outside the clinic',
      ],
      faqs: [
        {
          question: 'Do you handle broken teeth emergencies from Tilak Nagar?',
          answer: 'Yes. Call or WhatsApp 63772732XX for immediate same-day repair.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Kitni der mein appointment ya emergency slot mil jayega?',
      answer:
        'Callback request karne ke 5 minute ke andar aapko confirmation call aati hai, aur emergency tooth pain ke liye same-day priority slot mil jata hai.',
    },
    {
      question: 'Kya checkup ya X-ray ke alag hidden charges lagte hain?',
      answer:
        'Bilkul nahi. Treatment shuru karne se pehle aapko written fixed rate card diya jata hai—jo rate aap approve karenge, wahi final bill hoga.',
    },
    {
      question: 'Kya Sunday aur evening mein clinic open rehta hai?',
      answer:
        'Haan, Mon–Sat subah 9:30 AM – 1:30 PM aur shaam 5:30 PM – 8:00 PM tak, aur Sunday ko 11:00 AM – 1:30 PM tak open rehta hai.',
    },
    {
      question: 'Payment kab aur kaise karni hoti hai?',
      answer:
        'Payment treatment complete hone ke baad UPI, Card, ya Cash se kar sakte hain, aur aapko proper digital receipt milti hai.',
    },
    {
      question: 'Kya Root Canal ek hi din me bina dard ke ho jata hai?',
      answer:
        'Haan, 90% cases me topical numbing gel aur rotary endodontics ke saath single 45-minute sitting me pain-free complete hota hai.',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 850,
  },
};
