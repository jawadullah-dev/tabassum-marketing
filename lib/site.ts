export const siteConfig = {
  brand: "TMBD®",
  companyName: "Tabassum Marketing & Business Developers",
  legalName: "Tabassum Marketing & Business Developers (SMC) Pvt Ltd",
  tagline: "THE NAME OF TRUST",
  subTagline: "Where Dreams Come True",
  secondaryTaglines: ["Love People with TMBD®", "Think Global – Grow Together"],
  urduHeroLine: "اعتماد کا نام — آپ کے خوابوں کی تکمیل",
  urduPrayer: "اللہ پاک ہر کسی کو اپنا گھر نصیب کرے۔ آمین",
  urduPrayerEn: "May Allah bless everyone with a home of their own.",
  urduOverseasHeading: "پاکستان سے پوری دنیا تک — پراپرٹی اور انویسٹمنٹ کا ایک بااعتماد نام",
  ceoName: "Muhammad Irfan Tabassum",
  ceoTitle: "Chief Executive Officer (CEO)",
  ceoAvatar: "/images/irfan-tabassum-instagram-profile.jpg",
  logo: "/images/tmbd-logo.jpg",
  heroImage: {
    src: "/images/frames/2026-12-02-5marla-2.5storey-sale-1.jpg",
    alt: "Modern 5 marla 2.5-storey house in Sector H-13, Islamabad",
    objectPosition: "50% 15%",
  },
  phoneDisplay: "0343-7821354",
  phoneHref: "tel:+923437821354",
  whatsappNumber: "923437821354",
  officeAddressShort: "Sector H-13, Islamabad",
  officeAddress: "Head Office: Sector H-13, Islamabad (near NUST & Srinagar Highway)",
  mapsEmbedUrl: "https://www.google.com/maps?q=Sector+H-13+Islamabad&output=embed",
  social: {
    facebook: "https://facebook.com/profile.php?id=100064036920643",
    facebookPersonal: "https://facebook.com/irfan.tabassum.3363",
    instagram: "https://www.instagram.com/irfantabassum56/",
    instagramHandle: "@irfantabassum56",
  },
  disclaimer:
    "Prices and availability change — please confirm on call/WhatsApp before making a decision.",
  showRecognition: true,
  isDemo: process.env.NEXT_PUBLIC_DEMO === "true",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://tabassummarketing.com"),
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Buy", href: "/properties?purpose=sale" },
  { label: "Rent", href: "/properties?purpose=rent" },
  { label: "Services", href: "/services" },
  { label: "Areas", href: "/areas" },
  { label: "Video Tours", href: "/video-tours" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const trustStripItems = [
  "Registered (SMC) Pvt Ltd",
  "Head Office H-13 Islamabad",
  "Registry / Intiqal / Transfer Facility",
  "24/7 Contact 0343-7821354",
] as const;

export const servicesList = [
  {
    id: "buy",
    title: "Buy Property",
    description:
      "Verified houses, plots and apartments in CDA sectors and top housing projects, with registry, intiqal and transfer facility.",
  },
  {
    id: "sell",
    title: "Sell Property",
    description:
      "Professional marketing of your house, plot or plaza to our buyer network in Pakistan and overseas.",
  },
  {
    id: "rent",
    title: "Rent Property",
    description:
      "Houses, portions and apartments for families, professionals and companies — from PKR 20,000/month.",
  },
  {
    id: "commercial",
    title: "Commercial & Plazas",
    description:
      "Shops, offices and plazas with rental-income potential in H-13 and B-17.",
  },
  {
    id: "investment",
    title: "Investment Consultancy",
    description:
      "Secure investment guidance in NOC-approved projects and CDA sectors, including adjustment deals (50% cash / 50% adjustment on selected properties).",
  },
  {
    id: "business",
    title: "Business Development",
    description:
      "Connecting investors, builders and developers for partnerships and projects across Pakistan.",
  },
] as const;

export const howItWorksSteps = [
  {
    step: 1,
    title: "Tell us your requirement",
    description: "Area, size (marla), budget, sale or rent — on call or WhatsApp.",
  },
  {
    step: 2,
    title: "Get matched options",
    description: "Photos, video tours, prices and full features.",
  },
  {
    step: 3,
    title: "Visit with our team",
    description: "Site visit arranged at your time.",
  },
  {
    step: 4,
    title: "Deal with confidence",
    description: "Documentation, registry/intiqal/transfer handled with you step by step.",
  },
] as const;

export const whyTmbdPoints = [
  {
    title: "The Name of Trust",
    description: "Registered company, registered head office in H-13.",
  },
  {
    title: "Complete paperwork support",
    description: "Registry, intiqal and transfer facility.",
  },
  {
    title: "Video tours first",
    description:
      "See the property before you visit; hundreds of tours on our Facebook (~250K followers) and Instagram.",
  },
  {
    title: "For overseas Pakistanis",
    description:
      "KPK, UK, UAE, Saudi and Gulf clients buy and invest with us from abroad.",
  },
  {
    title: "One call does it all",
    description: "Sale, purchase, rent and investment on 0343-7821354, 24/7.",
  },
] as const;

export const faqItems = [
  {
    question: "Where is your office?",
    answer:
      "Sector H-13, Islamabad, near NUST University and Srinagar Highway. Call 0343-7821354 before visiting so our team can receive you.",
  },
  {
    question: "Which areas do you deal in?",
    answer:
      "H-13, B-17, Faisal Hills, Top City, Mumtaz City, CDA sectors of Islamabad and Rawalpindi — plus projects across Pakistan for investors.",
  },
  {
    question: "Do you help with registry and transfer?",
    answer:
      "Yes, registry, intiqal and transfer facility is available on our sale listings.",
  },
  {
    question: "Can I see a property before visiting?",
    answer:
      "Yes — most listings have a full video tour. Message us on WhatsApp and we will send the tour and details.",
  },
  {
    question: "I live overseas. Can I buy through you?",
    answer:
      "Yes, we regularly serve overseas Pakistanis. Share your budget and area on WhatsApp to start.",
  },
  {
    question: "I want to sell my property. What do I do?",
    answer:
      "Call or WhatsApp 0343-7821354 with your property details; our team will market it to buyers in Pakistan and abroad.",
  },
] as const;

export const areasServed = [
  {
    name: "H-13",
    displayName: "Sector H-13, Islamabad",
    subtitle: "Head Office · Near NUST & Srinagar Highway",
    featured: true,
  },
  {
    name: "B-17",
    displayName: "B-17 Multi Gardens",
    subtitle: "Apartments, Safa Burj Mall & Floria Heights",
    featured: true,
  },
  {
    name: "Faisal Hills",
    displayName: "Faisal Hills",
    subtitle: "Residential plots & investment deals",
    featured: false,
  },
  {
    name: "Top City",
    displayName: "Top City-1",
    subtitle: "Near Islamabad International Airport & M-1/M-2",
    featured: false,
  },
  {
    name: "Mumtaz City",
    displayName: "Mumtaz City",
    subtitle: "Residential & commercial investment",
    featured: false,
  },
  {
    name: "CDA Sectors",
    displayName: "CDA Sectors Islamabad",
    subtitle: "Adjustment deals & verified properties",
    featured: false,
  },
  {
    name: "Rawalpindi",
    displayName: "Rawalpindi",
    subtitle: "Sale, purchase & rental properties",
    featured: false,
  },
] as const;
