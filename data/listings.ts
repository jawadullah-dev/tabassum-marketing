export type ListingPurpose = "sale" | "rent";

export type ListingType =
  | "house"
  | "portion"
  | "plot"
  | "apartment"
  | "shop"
  | "plaza";

export interface ListingImage {
  src: string;
  alt: string;
  objectPosition: string;
}

export interface Listing {
  slug: string;
  title: string;
  purpose: ListingPurpose;
  type: ListingType;
  area: string;
  subArea?: string;
  marla?: number;
  sizeLabel: string;
  pricePkr: number | null;
  priceDisplay: string;
  priceNote?: string;
  beds?: number;
  baths?: number;
  features: string[];
  postedAt: string;
  postedLabel: string;
  brandNew?: boolean;
  featuredHome?: boolean;
  featuredRent?: boolean;
  cover?: ListingImage;
  gallery: ListingImage[];
  videoUrl?: string;
  videoFile?: string;
  sourceLabel?: string;
}

export const LISTING_TYPE_LABELS: Record<ListingType, string> = {
  house: "House",
  portion: "Portion",
  plot: "Plot",
  apartment: "Apartment",
  shop: "Shop",
  plaza: "Commercial Plaza",
};

export const listings: Listing[] = [
  {
    slug: "5-marla-2-5-storey-brandnew-h13-265cr",
    title: "5 Marla 2.5-Storey Brand-New House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 26500000,
    priceDisplay: "PKR 2.65 Crore",
    beds: 2,
    baths: 3,
    features: [
      "2 Bedrooms with attached bathrooms (Ground)",
      "Drawing room with attached bath",
      "TV lounge",
      "Brand new construction",
    ],
    postedAt: "2026-12-18",
    postedLabel: "18 Dec 2026",
    brandNew: true,
    featuredHome: true,
    cover: {
      src: "/images/frames/2026-12-18-5marla-2.5storey-brandnew-2.65cr-3.jpg",
      alt: "5 Marla 2.5-Storey Brand-New House in Sector H-13, Islamabad",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-18-5marla-2.5storey-brandnew-2.65cr-3.jpg",
        alt: "Terrace and exterior view of 5 Marla 2.5-Storey House in H-13",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-18-5marla-2.5storey-brandnew-2.65cr-1.jpg",
        alt: "Interior entrance of 5 Marla 2.5-Storey House in H-13",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-18-5marla-2.5storey-brandnew-2.65cr-2.jpg",
        alt: "Staircase inside 5 Marla 2.5-Storey House in H-13",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.instagram.com/reel/DhGa-vHtWWX/",
    sourceLabel: "Instagram Reel",
  },
  {
    slug: "5-75-marla-single-storey-brandnew-h13-140cr",
    title: "5.75 Marla Single-Storey Brand-New House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "5.75 Marla",
    marla: 5.75,
    pricePkr: 14000000,
    priceDisplay: "PKR 1.40 Crore",
    beds: 2,
    baths: 3,
    features: [
      "2 Bedrooms with attached bathrooms",
      "Drawing room with attached bath",
      "TV lounge",
      "Brand new single-storey",
    ],
    postedAt: "2026-12-18",
    postedLabel: "18 Dec 2026",
    brandNew: true,
    featuredHome: true,
    cover: {
      src: "/images/frames/2026-12-18-5.75marla-single-storey-1.40cr-2.jpg",
      alt: "Interior rooms of 5.75 Marla Single-Storey House in Sector H-13",
      objectPosition: "50% 40%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-18-5.75marla-single-storey-1.40cr-2.jpg",
        alt: "Bedroom doorways in 5.75 Marla Single-Storey House",
        objectPosition: "50% 40%",
      },
      {
        src: "/images/frames/2026-12-18-5.75marla-single-storey-1.40cr-1.jpg",
        alt: "Front gate of 5.75 Marla Single-Storey House in H-13",
        objectPosition: "50% 25%",
      },
      {
        src: "/images/frames/2026-12-18-5.75marla-single-storey-1.40cr-3.jpg",
        alt: "Hallway of 5.75 Marla Single-Storey House",
        objectPosition: "50% 35%",
      },
    ],
    videoUrl: "https://www.instagram.com/reel/DhGaUxbNkRf/",
    sourceLabel: "Instagram Reel",
  },
  {
    slug: "2-5-marla-double-storey-brandnew-h13-125cr",
    title: "2.5 Marla Double-Storey Brand-New House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "2.5 Marla",
    marla: 2.5,
    pricePkr: 12500000,
    priceDisplay: "PKR 1.25 Crore",
    beds: 1,
    baths: 2,
    features: [
      "1 Bedroom with attached bath (Ground)",
      "Drawing room with attached bath",
      "Kitchen",
      "Brand new double-storey",
    ],
    postedAt: "2026-12-16",
    postedLabel: "16 Dec 2026",
    brandNew: true,
    cover: {
      src: "/images/frames/2026-12-16-2.5marla-double-storey-1.25cr-1.jpg",
      alt: "Exterior of 2.5 Marla Double-Storey House in Sector H-13",
      objectPosition: "50% 12%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-16-2.5marla-double-storey-1.25cr-1.jpg",
        alt: "Front elevation of 2.5 Marla Double-Storey House",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-12-16-2.5marla-double-storey-1.25cr-2.jpg",
        alt: "Upper windows of 2.5 Marla Double-Storey House",
        objectPosition: "50% 12%",
      },
    ],
    videoUrl: "https://www.instagram.com/reel/DhBOPI4tGAC/",
    sourceLabel: "Instagram Reel",
  },
  {
    slug: "5-marla-basement-2-storey-h13-260cr",
    title: "5 Marla Basement + 2-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 26000000,
    priceDisplay: "PKR 2.60 Crore",
    beds: 7,
    features: [
      "7 Bedrooms (Basement 2, Ground 2, First 2, Second 1 + Mumty)",
      "2 Drawing rooms",
      "2 TV lounges",
      "2 Kitchens",
      "Car porch",
      "3 WAPDA electricity meters",
      "Gas meter",
      "Water bore",
      "Registry, intiqal & transfer facility",
    ],
    postedAt: "2026-12-15",
    postedLabel: "15 Dec 2026",
    featuredHome: true,
    cover: {
      src: "/images/frames/2026-12-15-5marla-basement-2storey-sale-2.jpg",
      alt: "5 Marla Basement + 2-Storey House exterior in Sector H-13",
      objectPosition: "50% 12%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-15-5marla-basement-2storey-sale-2.jpg",
        alt: "Front facade of 5 Marla Basement + 2-Storey House",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-12-15-5marla-basement-2storey-sale-1.jpg",
        alt: "Angle view of 5 Marla Basement + 2-Storey House",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-12-15-5marla-basement-2storey-sale-3.jpg",
        alt: "Exterior elevation of 5 Marla Basement + 2-Storey House",
        objectPosition: "50% 12%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1190981023385261/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-commercial-plaza-h13-370cr",
    title: "5 Marla Commercial Plaza",
    purpose: "sale",
    type: "plaza",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 37000000,
    priceDisplay: "PKR 3.70 Crore",
    features: [
      "Basement + Ground + 2 Floors",
      "Basement hall",
      "Ground floor shops",
      "Commercial investment location in H-13",
    ],
    postedAt: "2026-12-14",
    postedLabel: "14 Dec 2026",
    featuredHome: true,
    cover: {
      src: "/images/frames/2026-12-14-5marla-commercial-plaza-3.70cr-1.jpg",
      alt: "5 Marla Commercial Plaza exterior in Sector H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-14-5marla-commercial-plaza-3.70cr-1.jpg",
        alt: "Front facade of 5 Marla Commercial Plaza in H-13",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-14-5marla-commercial-plaza-3.70cr-2.jpg",
        alt: "Multi-storey commercial plaza view",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-14-5marla-commercial-plaza-3.70cr-3.jpg",
        alt: "Interior hall of 5 Marla Commercial Plaza",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.instagram.com/reel/Dg77CReNgFa/",
    sourceLabel: "Instagram Reel",
  },
  {
    slug: "5-marla-1-5-storey-paris-city-h13-175cr",
    title: "5 Marla 1.5-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    subArea: "Paris City, F-Block",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 17500000,
    priceDisplay: "PKR 1.75 Crore",
    beds: 3,
    baths: 4,
    features: [
      "Ground: 2 Bedrooms with attached bath, Drawing + bath, TV lounge, Kitchen, Car porch",
      "First: 1 Bedroom with attached bath, Mumty",
      "WAPDA electricity meter",
      "Water bore",
      "Registry facility",
    ],
    postedAt: "2026-12-14",
    postedLabel: "14 Dec 2026",
    cover: {
      src: "/images/frames/2026-12-14-5marla-1.5storey-sale-1.jpg",
      alt: "Street and exterior of 5 Marla 1.5-Storey House in Paris City, H-13",
      objectPosition: "50% 80%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-14-5marla-1.5storey-sale-1.jpg",
        alt: "Street approach in Paris City, F-Block, H-13",
        objectPosition: "50% 80%",
      },
      {
        src: "/images/frames/2026-12-14-5marla-1.5storey-sale-2.jpg",
        alt: "Living space inside 5 Marla 1.5-Storey House",
        objectPosition: "50% 80%",
      },
      {
        src: "/images/frames/2026-12-14-5marla-1.5storey-sale-3.jpg",
        alt: "Bathroom finish in 5 Marla 1.5-Storey House",
        objectPosition: "50% 80%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/2890261188022122/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "furnished-apartment-sapphire-heights-2-h13-190cr",
    title: "Fully Furnished Luxury Apartment",
    purpose: "sale",
    type: "apartment",
    area: "H-13",
    subArea: "Sapphire Heights 2",
    sizeLabel: "2-Bed Furnished",
    pricePkr: 19000000,
    priceDisplay: "PKR 1.90 Crore",
    priceNote: "Monthly rental income PKR 100,000 claimed",
    beds: 2,
    features: [
      "Fully furnished luxury apartment",
      "Family building (Sapphire Heights 2)",
      "Monthly rental income PKR 100,000 claimed",
    ],
    postedAt: "2026-12-13",
    postedLabel: "13 Dec 2026",
    featuredHome: true,
    cover: {
      src: "/images/frames/2026-12-13-furnished-apartment-sapphire-heights2-1.90cr-1.jpg",
      alt: "Fully furnished apartment in Sapphire Heights 2, H-13",
      objectPosition: "50% 12%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-13-furnished-apartment-sapphire-heights2-1.90cr-1.jpg",
        alt: "Living room in Sapphire Heights 2 apartment",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-12-13-furnished-apartment-sapphire-heights2-1.90cr-2.jpg",
        alt: "Furnished bedroom in Sapphire Heights 2",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-12-13-furnished-apartment-sapphire-heights2-1.90cr-3.jpg",
        alt: "Interior doorway in Sapphire Heights 2",
        objectPosition: "50% 12%",
      },
    ],
    videoUrl: "https://www.instagram.com/reel/Dg4_KF6NLvu/",
    sourceLabel: "Instagram Reel",
  },
  {
    slug: "2-marla-corner-2-shops-h13-95lac",
    title: "2 Marla Corner — 2 Commercial Shops",
    purpose: "sale",
    type: "shop",
    area: "H-13",
    sizeLabel: "2 Marla",
    marla: 2,
    pricePkr: 9500000,
    priceDisplay: "PKR 95 Lac",
    features: [
      "Corner commercial — 2 shops",
      "WAPDA electricity meter",
      "Water tank",
      "Registry, intiqal & transfer facility",
    ],
    postedAt: "2026-12-12",
    postedLabel: "12 Dec 2026",
    featuredHome: true,
    cover: {
      src: "/images/frames/2026-12-12-2marla-corner-2shops-sale-2.jpg",
      alt: "2 Marla Corner 2 Shops exterior in Sector H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-12-2marla-corner-2shops-sale-2.jpg",
        alt: "Corner building exterior with shops in H-13",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-12-2marla-corner-2shops-sale-1.jpg",
        alt: "Shop shutter front in H-13",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-12-2marla-corner-2shops-sale-3.jpg",
        alt: "Commercial shop entrance in H-13",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/2217310938860543/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-first-floor-rent-h13-40k",
    title: "5 Marla First Floor Portion for Rent",
    purpose: "rent",
    type: "portion",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 40000,
    priceDisplay: "PKR 40,000 / month",
    beds: 2,
    baths: 2,
    features: [
      "2 Bedrooms with attached bathrooms",
      "Drawing room",
      "TV lounge",
      "Kitchen",
      "Separate WAPDA electricity meter",
      "Water boring",
    ],
    postedAt: "2026-12-10",
    postedLabel: "10 Dec 2026",
    featuredRent: true,
    cover: {
      src: "/images/frames/2026-12-10-5marla-first-floor-rent-40k-3.jpg",
      alt: "5 Marla First Floor Portion for Rent in Sector H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-10-5marla-first-floor-rent-40k-3.jpg",
        alt: "Bedroom inside 5 Marla First Floor Portion",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-10-5marla-first-floor-rent-40k-2.jpg",
        alt: "TV lounge area of 5 Marla First Floor Portion",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-10-5marla-first-floor-rent-40k-1.jpg",
        alt: "Balcony view of 5 Marla First Floor Portion",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1059796803813232/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-2-5-storey-rent-h13-100k",
    title: "5 Marla 2.5-Storey House for Rent",
    purpose: "rent",
    type: "house",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 100000,
    priceDisplay: "PKR 100,000 / month",
    priceNote: "Final demand",
    beds: 7,
    features: [
      "7 Bedrooms",
      "2 Drawing rooms",
      "2 TV lounges",
      "Kitchens",
      "Car porch",
      "2 WAPDA electricity meters",
      "Water boring",
    ],
    postedAt: "2026-12-10",
    postedLabel: "10 Dec 2026",
    featuredRent: true,
    cover: {
      src: "/images/frames/2026-12-10-5marla-2.5storey-rent-1.jpg",
      alt: "Interior of 5 Marla 2.5-Storey House for Rent in H-13",
      objectPosition: "50% 12%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-10-5marla-2.5storey-rent-1.jpg",
        alt: "Ceiling and lounge of 5 Marla 2.5-Storey House for Rent",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-12-10-5marla-2.5storey-rent-2.jpg",
        alt: "Staircase inside 5 Marla 2.5-Storey House",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-12-10-5marla-2.5storey-rent-3.jpg",
        alt: "Room doorway in 5 Marla 2.5-Storey House",
        objectPosition: "50% 12%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1538197215091414/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-double-storey-rent-h13-82k",
    title: "5 Marla Double-Storey House for Rent",
    purpose: "rent",
    type: "house",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 82000,
    priceDisplay: "PKR 82,000 / month",
    beds: 4,
    baths: 6,
    features: [
      "4 Bedrooms with attached baths",
      "2 Drawing rooms with attached baths",
      "2 TV lounges",
      "2 Kitchens",
      "Car porch & store",
      "Water tank + bore",
    ],
    postedAt: "2026-12-09",
    postedLabel: "9 Dec 2026",
    featuredRent: true,
    cover: {
      src: "/images/frames/2026-12-09-5marla-double-storey-rent-82k-2.jpg",
      alt: "Marble TV lounge in 5 Marla Double-Storey House for Rent",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-09-5marla-double-storey-rent-82k-2.jpg",
        alt: "TV lounge with marble floor",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-09-5marla-double-storey-rent-82k-3.jpg",
        alt: "Spacious interior hall",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-09-5marla-double-storey-rent-82k-1.jpg",
        alt: "Exterior of 5 Marla Double-Storey House",
        objectPosition: "50% 10%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/2330984814361777/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-2-5-storey-house-h13-250cr",
    title: "5 Marla 2.5-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 25000000,
    priceDisplay: "PKR 2.50 Crore",
    beds: 4,
    features: [
      "4 Bedrooms",
      "2 Drawing rooms",
      "2 TV lounges",
      "2 Kitchens",
      "Car porch & mumty",
      "2 WAPDA electricity meters",
      "Own water bore",
      "Registry, intiqal & transfer facility",
    ],
    postedAt: "2026-12-02",
    postedLabel: "2 Dec 2026",
    cover: {
      src: "/images/frames/2026-12-02-5marla-2.5storey-sale-1.jpg",
      alt: "Modern 5 Marla 2.5-Storey House exterior in Sector H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-12-02-5marla-2.5storey-sale-1.jpg",
        alt: "Front facade of 5 Marla 2.5-Storey House",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-02-5marla-2.5storey-sale-2.jpg",
        alt: "Side elevation with palm tree",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-12-02-5marla-2.5storey-sale-3.jpg",
        alt: "Corner street view of 5 Marla 2.5-Storey House",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/2340163589892649/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-double-storey-h13-190cr",
    title: "5 Marla Double-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: 19000000,
    priceDisplay: "PKR 1.90 Crore",
    beds: 4,
    features: [
      "4 Bedrooms",
      "2 Drawing rooms",
      "2 TV lounges",
      "2 Kitchens",
      "Car porch & mumty",
      "WAPDA electricity meter",
      "Water bore",
      "Registry facility",
    ],
    postedAt: "2026-11-30",
    postedLabel: "30 Nov 2026",
    cover: {
      src: "/images/frames/2026-11-30-5marla-double-storey-sale-1.jpg",
      alt: "5 Marla Double-Storey House exterior in Sector H-13",
      objectPosition: "50% 12%",
    },
    gallery: [
      {
        src: "/images/frames/2026-11-30-5marla-double-storey-sale-1.jpg",
        alt: "Balcony and front elevation",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-11-30-5marla-double-storey-sale-2.jpg",
        alt: "Street view of 5 Marla Double-Storey House",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-11-30-5marla-double-storey-sale-3.jpg",
        alt: "Front facade with iron gate",
        objectPosition: "50% 12%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1903721553955517/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "10-marla-house-rent-h13-150k",
    title: "10 Marla House for Rent",
    purpose: "rent",
    type: "house",
    area: "H-13",
    sizeLabel: "10 Marla",
    marla: 10,
    pricePkr: 150000,
    priceDisplay: "PKR 150,000 / month",
    beds: 12,
    baths: 8,
    features: [
      "12 Bedrooms, 8 attached bathrooms",
      "2 Drawing rooms",
      "2 TV lounges",
      "2 Kitchens & mumty",
      "Gas + WAPDA electricity + water bore/tank",
      "Suitable for large family, company guest house or office",
    ],
    postedAt: "2026-11-13",
    postedLabel: "13 Nov 2026",
    featuredRent: true,
    gallery: [],
  },
  {
    slug: "10-marla-commercial-plot-khayaban-e-faiz-32lac",
    title: "10 Marla Commercial Plot (45×55 ft)",
    purpose: "sale",
    type: "plot",
    area: "H-13",
    subArea: "Khayaban-e-Faiz",
    sizeLabel: "10 Marla (45×55 ft)",
    marla: 10,
    pricePkr: 32000000,
    priceDisplay: "PKR 32 Lac / Marla",
    features: [
      "Dimensions: 45×55 ft",
      "Premium commercial location on Khayaban-e-Faiz",
      "Registry, intiqal & transfer facility",
    ],
    postedAt: "2026-11-10",
    postedLabel: "10 Nov 2026",
    gallery: [],
  },
  {
    slug: "5-marla-4-storey-h13",
    title: "5 Marla 4-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: null,
    priceDisplay: "Price on request",
    features: [
      "Grey stone facade",
      "Curved balconies",
      "Solar panels installed",
    ],
    postedAt: "2026-10-21",
    postedLabel: "21 Oct 2026",
    cover: {
      src: "/images/frames/2026-10-21-5marla-4storey-sale-1.jpg",
      alt: "5 Marla 4-Storey House grey stone facade in H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-10-21-5marla-4storey-sale-1.jpg",
        alt: "Grey stone facade with curved balconies",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-21-5marla-4storey-sale-2.jpg",
        alt: "Upper storey view",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-21-5marla-4storey-sale-3.jpg",
        alt: "Full elevation of 5 Marla 4-Storey House",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1110189958271504/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-ground-portion-rent-h13",
    title: "5 Marla Ground Portion for Rent",
    purpose: "rent",
    type: "portion",
    area: "H-13",
    sizeLabel: "5 Marla",
    marla: 5,
    pricePkr: null,
    priceDisplay: "Price on request",
    features: ["Newly finished interior", "Ground floor portion in H-13"],
    postedAt: "2026-10-10",
    postedLabel: "10 Oct 2026",
    cover: {
      src: "/images/frames/2026-10-10-5marla-ground-portion-rent-2.jpg",
      alt: "Newly finished interior of 5 Marla Ground Portion in H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-10-10-5marla-ground-portion-rent-2.jpg",
        alt: "Built-in wood wardrobes",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-10-5marla-ground-portion-rent-3.jpg",
        alt: "Media wall and living room",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-10-5marla-ground-portion-rent-1.jpg",
        alt: "Entrance of ground portion",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1621013769806216/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "5-marla-2-units-khayaban-e-faiz-h13-195cr",
    title: "5 Marla — 2 Double-Storey Units",
    purpose: "sale",
    type: "house",
    area: "H-13",
    subArea: "Near Khayaban-e-Faiz",
    sizeLabel: "5 Marla each",
    marla: 5,
    pricePkr: 19500000,
    priceDisplay: "PKR 1.95 Crore each",
    priceNote: "PKR 3.90 Crore for both units",
    beds: 8,
    features: [
      "Total 8 Bedrooms across both units",
      "4 Drawing rooms",
      "4 TV lounges",
      "4 Kitchens",
      "2 Car porches",
    ],
    postedAt: "2026-10-04",
    postedLabel: "4 Oct 2026",
    cover: {
      src: "/images/frames/2026-10-04-5marla-2units-sale-2.jpg",
      alt: "5 Marla double-storey units near Khayaban-e-Faiz, H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-10-04-5marla-2units-sale-2.jpg",
        alt: "Front facade of double-storey unit",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-04-5marla-2units-sale-3.jpg",
        alt: "Exterior elevation of twin units",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-04-5marla-2units-sale-1.jpg",
        alt: "Street view near Khayaban-e-Faiz",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1115063034318089/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "4-5-9-marla-plots-h13",
    title: "4 / 5 / 9 Marla Residential Plots",
    purpose: "sale",
    type: "plot",
    area: "H-13",
    sizeLabel: "4 / 5 / 9 Marla",
    marla: 5,
    pricePkr: null,
    priceDisplay: "Price on request",
    features: ["Vacant residential plots", "Developed street access in H-13"],
    postedAt: "2026-10-04",
    postedLabel: "4 Oct 2026",
    cover: {
      src: "/images/frames/2026-10-04-4-5-9marla-plots-sale-3.jpg",
      alt: "Residential plots available in Sector H-13, Islamabad",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-10-04-4-5-9marla-plots-sale-3.jpg",
        alt: "Plot site in Sector H-13",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-04-4-5-9marla-plots-sale-2.jpg",
        alt: "Street access to plots",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-04-4-5-9marla-plots-sale-1.jpg",
        alt: "Neighborhood road in H-13",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1641966310699368/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "3-5-marla-single-storey-h13",
    title: "3.5 Marla Single-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "3.5 Marla",
    marla: 3.5,
    pricePkr: null,
    priceDisplay: "Price on request",
    features: [
      "Modern facade",
      "Marble floors",
      "Fitted kitchen & wardrobes",
    ],
    postedAt: "2026-10-03",
    postedLabel: "3 Oct 2026",
    cover: {
      src: "/images/frames/2026-10-03-3.5marla-single-storey-sale-1.jpg",
      alt: "3.5 Marla Single-Storey House modern facade in H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-10-03-3.5marla-single-storey-sale-1.jpg",
        alt: "Modern gate and exterior",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-03-3.5marla-single-storey-sale-2.jpg",
        alt: "Tiled washroom with vanity",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-10-03-3.5marla-single-storey-sale-3.jpg",
        alt: "Washroom interior finish",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1096950126148279/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "4-marla-3-storey-near-nust-h13",
    title: "4 Marla 3-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    subArea: "Near NUST",
    sizeLabel: "4 Marla",
    marla: 4,
    pricePkr: null,
    priceDisplay: "Price on request",
    features: [
      "Stone-cladding facade",
      "LED staircase",
      "Rooftop terrace",
      "Near NUST University",
    ],
    postedAt: "2026-09-18",
    postedLabel: "18 Sep 2026",
    cover: {
      src: "/images/frames/2026-09-18-4marla-3storey-sale-1.jpg",
      alt: "4 Marla 3-Storey House interior staircase near NUST, H-13",
      objectPosition: "50% 15%",
    },
    gallery: [
      {
        src: "/images/frames/2026-09-18-4marla-3storey-sale-1.jpg",
        alt: "Decorative wall and staircase",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-09-18-4marla-3storey-sale-3.jpg",
        alt: "Fitted kitchen with cabinetry",
        objectPosition: "50% 15%",
      },
      {
        src: "/images/frames/2026-09-18-4marla-3storey-sale-2.jpg",
        alt: "Solid wood room door",
        objectPosition: "50% 15%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/852641031270490/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "2-5-marla-single-storey-h13",
    title: "2.5 Marla Single-Storey Compact Family House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "2.5 Marla",
    marla: 2.5,
    pricePkr: null,
    priceDisplay: "Price on request",
    features: ["Compact family house", "Video tour available"],
    postedAt: "2026-05-03",
    postedLabel: "3 May 2026",
    cover: {
      src: "/images/frames/2026-05-03-2.5marla-single-storey-sale-2.jpg",
      alt: "Interior of 2.5 Marla Single-Storey House in H-13",
      objectPosition: "50% 45%",
    },
    gallery: [
      {
        src: "/images/frames/2026-05-03-2.5marla-single-storey-sale-2.jpg",
        alt: "Living room with ceiling finish",
        objectPosition: "50% 45%",
      },
      {
        src: "/images/frames/2026-05-03-2.5marla-single-storey-sale-1.jpg",
        alt: "Front gate",
        objectPosition: "50% 45%",
      },
      {
        src: "/images/frames/2026-05-03-2.5marla-single-storey-sale-3.jpg",
        alt: "Rooftop terrace",
        objectPosition: "50% 45%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/968909305495087/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "1-bed-apartment-h13-40lac",
    title: "1-Bed Brand-New Apartment (3rd Floor)",
    purpose: "sale",
    type: "apartment",
    area: "H-13",
    sizeLabel: "400 sq ft",
    pricePkr: 4000000,
    priceDisplay: "PKR 40 Lac",
    beds: 1,
    baths: 1,
    features: [
      "1 Bedroom with attached bath",
      "Kitchen",
      "Separate WAPDA meter",
      "24/7 water",
      "Underground parking",
      "Near Metro, NUST & Islamabad Airport",
    ],
    postedAt: "2026-03-29",
    postedLabel: "29 Mar 2026",
    brandNew: true,
    cover: {
      src: "/images/frames/2026-03-29-1bed-apartment-h13-40lac-1.jpg",
      alt: "1-Bed Brand-New Apartment interior in Sector H-13",
      objectPosition: "50% 12%",
    },
    gallery: [
      {
        src: "/images/frames/2026-03-29-1bed-apartment-h13-40lac-1.jpg",
        alt: "Bedroom and ceiling finish",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-03-29-1bed-apartment-h13-40lac-2.jpg",
        alt: "Fitted open kitchen",
        objectPosition: "50% 12%",
      },
      {
        src: "/images/frames/2026-03-29-1bed-apartment-h13-40lac-3.jpg",
        alt: "Window view",
        objectPosition: "50% 12%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/1266663981587413/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "10-marla-plot-h13",
    title: "10 Marla Walled Plot",
    purpose: "sale",
    type: "plot",
    area: "H-13",
    sizeLabel: "10 Marla",
    marla: 10,
    pricePkr: null,
    priceDisplay: "Price on request",
    features: ["Walled plot with existing structure", "Sector H-13, Islamabad"],
    postedAt: "2026-02-20",
    postedLabel: "20 Feb 2026",
    cover: {
      src: "/images/frames/2026-02-20-10marla-plot-sale-2.jpg",
      alt: "10 Marla Walled Plot in Sector H-13",
      objectPosition: "50% 45%",
    },
    gallery: [
      {
        src: "/images/frames/2026-02-20-10marla-plot-sale-2.jpg",
        alt: "Boundary gate of 10 Marla Plot",
        objectPosition: "50% 45%",
      },
      {
        src: "/images/frames/2026-02-20-10marla-plot-sale-1.jpg",
        alt: "Street boundary wall",
        objectPosition: "50% 45%",
      },
      {
        src: "/images/frames/2026-02-20-10marla-plot-sale-3.jpg",
        alt: "Interior structure on plot",
        objectPosition: "50% 45%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/888006620766303/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "4-marla-double-storey-h13-165cr",
    title: "4 Marla Double-Storey House",
    purpose: "sale",
    type: "house",
    area: "H-13",
    sizeLabel: "4 Marla",
    marla: 4,
    pricePkr: 16500000,
    priceDisplay: "PKR 1.65 Crore",
    beds: 3,
    baths: 3,
    features: [
      "3 Bedrooms with attached baths",
      "2 Drawing rooms",
      "2 TV lounges",
      "2 Kitchens",
      "Car porch & mumty",
      "WAPDA electricity + water",
    ],
    postedAt: "2026-01-10",
    postedLabel: "10 Jan 2026",
    cover: {
      src: "/images/frames/2026-01-10-4marla-double-storey-1.65cr-1.jpg",
      alt: "Street view of 4 Marla Double-Storey House in H-13",
      objectPosition: "50% 45%",
    },
    gallery: [
      {
        src: "/images/frames/2026-01-10-4marla-double-storey-1.65cr-1.jpg",
        alt: "Street approach to 4 Marla Double-Storey House",
        objectPosition: "50% 45%",
      },
      {
        src: "/images/frames/2026-01-10-4marla-double-storey-1.65cr-2.jpg",
        alt: "Marble-style wall paneling",
        objectPosition: "50% 45%",
      },
      {
        src: "/images/frames/2026-01-10-4marla-double-storey-1.65cr-3.jpg",
        alt: "Granite step entrance",
        objectPosition: "50% 45%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/852875400844652/",
    sourceLabel: "Facebook Reel",
  },
  {
    slug: "1-bed-apartment-b17-plaza77-28lac",
    title: "1-Bed Apartment (2nd Floor), Plaza 77",
    purpose: "sale",
    type: "apartment",
    area: "B-17",
    subArea: "Plaza 77",
    sizeLabel: "175 sq ft",
    pricePkr: 2800000,
    priceDisplay: "PKR 28 Lac",
    priceNote: "Est. rental income PKR 18,000 / month",
    beds: 1,
    features: [
      "2nd floor 1-bed apartment (175 sq ft)",
      "Plaza 77, B-17",
      "Electricity + water available",
      "Rental income PKR 18,000",
    ],
    postedAt: "2025-12-19",
    postedLabel: "19 Dec 2025",
    cover: {
      src: "/images/frames/2025-12-19-1bed-apartment-b17-28lac-1.jpg",
      alt: "Plaza 77 building exterior in B-17",
      objectPosition: "50% 35%",
    },
    gallery: [
      {
        src: "/images/frames/2025-12-19-1bed-apartment-b17-28lac-1.jpg",
        alt: "Plaza 77 building facade",
        objectPosition: "50% 35%",
      },
      {
        src: "/images/frames/2025-12-19-1bed-apartment-b17-28lac-3.jpg",
        alt: "Kitchenette sink and counter",
        objectPosition: "50% 35%",
      },
      {
        src: "/images/frames/2025-12-19-1bed-apartment-b17-28lac-2.jpg",
        alt: "Interior window",
        objectPosition: "50% 35%",
      },
    ],
    videoUrl: "https://www.facebook.com/reel/753560544438541/",
    sourceLabel: "Facebook Reel",
  },
];

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug);
}

export function getFeaturedListings(): Listing[] {
  return listings.filter((l) => l.featuredHome);
}

export function getFeaturedRentals(): Listing[] {
  return listings.filter((l) => l.featuredRent);
}

export function getVideoTourListings(): Listing[] {
  return listings.filter((l) => Boolean(l.videoUrl || l.videoFile));
}

export function getAreaCounts(): { area: string; count: number }[] {
  const map = new Map<string, number>();
  for (const l of listings) {
    map.set(l.area, (map.get(l.area) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([area, count]) => ({ area, count }));
}
