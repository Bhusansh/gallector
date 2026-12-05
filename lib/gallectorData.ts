export interface CategoryDefinition {
  id: string;
  name: string;
  subcategories: string[];
  detailExamples?: Record<string, string[]>;
}

export const MAIN_CATEGORIES: CategoryDefinition[] = [
  {
    id: "fashion-clothing",
    name: "Fashion & Clothing",
    subcategories: [
      "Jackets & Outerwear",
      "Pants & Bottomwear",
      "Tops & Shirts",
      "Women's Clothing",
      "Fashion Accessories",
      "Footwear",
    ],
    detailExamples: {
      "Jackets & Outerwear": [
        "Denim",
        "Leather",
        "Bomber",
        "Varsity",
        "Puffer",
        "Windbreakers",
        "Blazers",
        "Overcoats",
      ],
      "Pants & Bottomwear": [
        "Jeans",
        "Cargo Pants",
        "Chinos",
        "Trousers",
        "Joggers",
        "Shorts",
        "Sweatpants",
      ],
      "Tops & Shirts": [
        "T-Shirts",
        "Graphic Tees",
        "Oversized Tees",
        "Polo Shirts",
        "Formal Shirts",
        "Hoodies",
        "Sweaters",
      ],
      "Women's Clothing": [
        "Dresses",
        "Skirts",
        "Sarees",
        "Kurtis",
        "Lehengas",
        "Co-ord Sets",
      ],
      "Fashion Accessories": [
        "Belts",
        "Caps",
        "Hats",
        "Scarves",
        "Sunglasses",
        "Wallets",
        "Watches",
        "Perfumes",
      ],
      Footwear: ["Sneakers", "Boots", "Loafers", "Formal Shoes", "Sandals"],
    },
  },
  {
    id: "toys-collectibles",
    name: "Toys & Collectibles",
    subcategories: [
      "Diecast & Hot Wheels",
      "Action Figures",
      "Building Sets & LEGO",
      "Vintage Toys",
      "Designer & Art Toys",
    ],
  },
  {
    id: "cards-paper",
    name: "Cards & Paper Collectibles",
    subcategories: [
      "Pokémon & TCGs",
      "Sports Cards",
      "Comic Books & Manga",
      "Postcards & Tickets",
      "Autographs & Ephemera",
    ],
  },
  {
    id: "tech-electronics",
    name: "Technology & Electronics",
    subcategories: [
      "Vintage Mobile Phones",
      "Cameras & Lenses",
      "Retro Consoles & Handhelds",
      "Computers & Keyboards",
      "Audio & Radios",
    ],
  },
  {
    id: "vehicles-transport",
    name: "Vehicles & Transportation",
    subcategories: [
      "Scale Models",
      "Classic Cars & Motorcycles",
      "Railway Models",
      "Aviation & Maritime",
      "Automotive Memorabilia",
    ],
  },
  {
    id: "art-creative",
    name: "Art & Creative Works",
    subcategories: [
      "Paintings & Drawings",
      "Prints & Posters",
      "Sculptures & Ceramics",
      "Photography",
      "Handmade Crafts",
    ],
  },
  {
    id: "coins-currency-history",
    name: "Coins, Currency & History",
    subcategories: [
      "Coins & Exonumia",
      "Banknotes & Paper Currency",
      "Stamps & Postal History",
      "Medals & Historical Artifacts",
    ],
  },
  {
    id: "books-literature",
    name: "Books & Literature",
    subcategories: [
      "First Editions",
      "Signed Books",
      "Architectural & Art Monographs",
      "Maps & Atlases",
      "Zines & Magazines",
    ],
  },
  {
    id: "music-entertainment",
    name: "Music & Entertainment",
    subcategories: [
      "Vinyl Records",
      "Cassettes & CDs",
      "Instruments & Gear",
      "Film & TV Memorabilia",
      "Concert Posters",
    ],
  },
  {
    id: "sports-fitness",
    name: "Sports & Fitness",
    subcategories: [
      "Jerseys & Kits",
      "Signed Equipment",
      "Olympic & Racing Memorabilia",
      "Trophies & Medals",
    ],
  },
  {
    id: "nature-science",
    name: "Nature & Science",
    subcategories: [
      "Fossils & Minerals",
      "Crystals & Rocks",
      "Shells & Botanical Specimens",
      "Scientific Instruments",
    ],
  },
  {
    id: "lifestyle-everyday",
    name: "Lifestyle & Everyday Objects",
    subcategories: [
      "Perfumes & Fragrances",
      "Watches & Timepieces",
      "Pens & Stationery",
      "Lighters, Mugs & Packaging",
    ],
  },
  {
    id: "travel-places",
    name: "Travel & Places",
    subcategories: [
      "Souvenirs & Magnets",
      "Airline & Hotel Memorabilia",
      "Passport Stamps & Maps",
      "Local Heritage Objects",
    ],
  },
  {
    id: "digital-collections",
    name: "Digital Collections",
    subcategories: [
      "Digital Art",
      "Game Items & Skins",
      "Software Media & Archives",
      "Virtual Trading Cards",
    ],
  },
];

export type CollectionPrivacy = "public" | "private" | "unlisted";
export type ItemOwnershipStatus = "owned" | "wishlist" | "previously_owned";

export interface CollectionItem {
  id: string;
  collectionId: string;
  name: string;
  brand: string;
  model: string;
  year: string;
  acquisitionDate?: string;
  estimatedValue?: string;
  status: ItemOwnershipStatus;
  tags: string[];
  description: string;
  photoCount: number;
}

export interface GallectorCollection {
  id: string;
  title: string;
  description: string;
  mainCategory: string;
  subcategory: string;
  isCustomCategory?: boolean;
  privacy: CollectionPrivacy;
  featured: boolean;
  tags: string[];
  ownerHandle: string;
  ownerInitials: string;
  likes: number;
  createdAt: string;
}

export interface CollectorProfileData {
  displayName: string;
  handle: string;
  bio: string;
  interests: string[];
}

export const DEFAULT_PROFILE: CollectorProfileData = {
  displayName: "Collector Archive",
  handle: "collector_name",
  bio: "Collecting things that tell stories — from vintage denim and Hot Wheels to retro phones and horology.",
  interests: [
    "Hot Wheels",
    "Denim Jackets",
    "Pokémon Cards",
    "Vintage Phones",
    "Watches",
  ],
};

export const INITIAL_COLLECTIONS: GallectorCollection[] = [
  {
    id: "col-hot-wheels",
    title: "My Diecast Hot Wheels Museum",
    description:
      "Mainline JDM castings, Red Line Club releases, and vintage blister cards organized by era.",
    mainCategory: "Toys & Collectibles",
    subcategory: "Diecast & Hot Wheels",
    privacy: "public",
    featured: true,
    tags: ["diecast", "1:64", "jdm", "vintage"],
    ownerHandle: "collector_name",
    ownerInitials: "CN",
    likes: 142,
    createdAt: "2026-10-12",
  },
  {
    id: "col-denim-jackets",
    title: "My Vintage Denim Jackets",
    description:
      "Type I, Type II, and Type III selvedge denim jackets from Levi's, Lee, and Wrangler.",
    mainCategory: "Fashion & Clothing",
    subcategory: "Jackets & Outerwear",
    privacy: "public",
    featured: true,
    tags: ["denim", "selvedge", "vintage", "outerwear"],
    ownerHandle: "collector_name",
    ownerInitials: "CN",
    likes: 118,
    createdAt: "2026-10-20",
  },
  {
    id: "col-vintage-phones",
    title: "Early Mobile Phone Icons",
    description:
      "Candybar, slider, and early communicator phones from 1996 to 2008 in working condition.",
    mainCategory: "Technology & Electronics",
    subcategory: "Vintage Mobile Phones",
    privacy: "public",
    featured: true,
    tags: ["nokia", "ericsson", "retro-tech"],
    ownerHandle: "collector_name",
    ownerInitials: "CN",
    likes: 96,
    createdAt: "2026-11-02",
  },
  {
    id: "col-pokemon-cards",
    title: "WOTC Holo & Japanese Promos",
    description:
      "Base Set through Neo Destiny holos alongside sealed Japanese promo cards.",
    mainCategory: "Cards & Paper Collectibles",
    subcategory: "Pokémon & TCGs",
    privacy: "public",
    featured: false,
    tags: ["pokemon", "tcg", "holo"],
    ownerHandle: "collector_name",
    ownerInitials: "CN",
    likes: 84,
    createdAt: "2026-11-10",
  },
  {
    id: "col-watches",
    title: "Mechanical Chronographs & Field Watches",
    description:
      "Steel hand-wound and automatic timepieces from the 1960s and 1970s.",
    mainCategory: "Lifestyle & Everyday Objects",
    subcategory: "Watches & Timepieces",
    privacy: "private",
    featured: false,
    tags: ["horology", "mechanical", "chronograph"],
    ownerHandle: "collector_name",
    ownerInitials: "CN",
    likes: 61,
    createdAt: "2026-11-18",
  },
  {
    id: "col-rangefinders",
    title: "Industrial Rangefinders & Lenses",
    description:
      "German and Japanese brass rangefinder bodies with manual prime optics.",
    mainCategory: "Technology & Electronics",
    subcategory: "Cameras & Lenses",
    privacy: "public",
    featured: true,
    tags: ["35mm", "rangefinder", "optics"],
    ownerHandle: "m_leica_archive",
    ownerInitials: "ML",
    likes: 128,
    createdAt: "2026-09-14",
  },
  {
    id: "col-coins",
    title: "Commonwealth Silver & Mint Errors",
    description:
      "Pre-decimal silver coinage and documented strike errors with die notes.",
    mainCategory: "Coins, Currency & History",
    subcategory: "Coins & Exonumia",
    privacy: "public",
    featured: false,
    tags: ["silver", "numismatics", "mint-error"],
    ownerHandle: "numisma_vault",
    ownerInitials: "NV",
    likes: 76,
    createdAt: "2026-09-25",
  },
  {
    id: "col-monographs",
    title: "First-Edition Architectural Monographs",
    description:
      "Out-of-print post-war Japanese and Swiss architectural monographs.",
    mainCategory: "Books & Literature",
    subcategory: "Architectural & Art Monographs",
    privacy: "public",
    featured: false,
    tags: ["architecture", "first-edition", "print"],
    ownerHandle: "folio_press",
    ownerInitials: "FP",
    likes: 110,
    createdAt: "2026-10-01",
  },
  {
    id: "col-fossils",
    title: "Devonian Trilobites & Crystal Strata",
    description:
      "Field-collected mineral specimens and preserved Paleozoic fossils.",
    mainCategory: "Nature & Science",
    subcategory: "Fossils & Minerals",
    privacy: "public",
    featured: false,
    tags: ["fossils", "minerals", "geology"],
    ownerHandle: "strata_keeper",
    ownerInitials: "SK",
    likes: 141,
    createdAt: "2026-10-08",
  },
  {
    id: "col-vinyl",
    title: "Blue Note & Modal Jazz Pressings",
    description:
      "Original mono and early stereo jazz pressings from 1958 to 1967.",
    mainCategory: "Music & Entertainment",
    subcategory: "Vinyl Records",
    privacy: "public",
    featured: false,
    tags: ["vinyl", "jazz", "mono"],
    ownerHandle: "wax_curator",
    ownerInitials: "WC",
    likes: 103,
    createdAt: "2026-10-15",
  },
  {
    id: "col-sneakers",
    title: "1985–1994 Court Sneakers",
    description:
      "Original leather basketball silhouettes and deadstock box archives.",
    mainCategory: "Fashion & Clothing",
    subcategory: "Footwear",
    privacy: "public",
    featured: false,
    tags: ["sneakers", "vintage", "footwear"],
    ownerHandle: "court_archive",
    ownerInitials: "CA",
    likes: 89,
    createdAt: "2026-10-24",
  },
  {
    id: "col-maritime",
    title: "Grandfather’s Maritime Instruments",
    description:
      "Brass sextants, deck logs, and port letters passed down across three generations.",
    mainCategory: "Travel & Places",
    subcategory: "Local Heritage Objects",
    privacy: "public",
    featured: false,
    tags: ["heirloom", "maritime", "legacy"],
    ownerHandle: "harbor_heirloom",
    ownerInitials: "HH",
    likes: 163,
    createdAt: "2026-11-01",
  },
];

export const INITIAL_ITEMS: CollectionItem[] = [
  {
    id: "item-1",
    collectionId: "col-denim-jackets",
    name: "Levi's Denim Jacket (Type III Big E)",
    brand: "Levi's",
    model: "70505-0217",
    year: "1969",
    acquisitionDate: "2024-04-12",
    estimatedValue: "$480",
    status: "owned",
    tags: ["big-e", "indigo", "type-iii"],
    description:
      "Deep natural fades along the sleeves with intact red tab and original copper shanks.",
    photoCount: 4,
  },
  {
    id: "item-2",
    collectionId: "col-denim-jackets",
    name: "Black Denim Jacket",
    brand: "Lee",
    model: "101J Rider",
    year: "1984",
    acquisitionDate: "2025-01-19",
    estimatedValue: "$220",
    status: "owned",
    tags: ["black-denim", "rider"],
    description:
      "Overdyed black twill weave with signature zig-zag placket stitching.",
    photoCount: 3,
  },
  {
    id: "item-3",
    collectionId: "col-denim-jackets",
    name: "Oversized Denim Jacket",
    brand: "Wrangler",
    model: "124MJ",
    year: "1978",
    acquisitionDate: "2025-07-03",
    estimatedValue: "$260",
    status: "owned",
    tags: ["broken-twill", "oversized"],
    description:
      "Broken-twill sanforized denim with boxy shoulder cut and brass snap closures.",
    photoCount: 3,
  },
  {
    id: "item-4",
    collectionId: "col-denim-jackets",
    name: "1953 Type II Selvedge Jacket",
    brand: "Levi's",
    model: "507XX",
    year: "1953",
    status: "wishlist",
    tags: ["grail", "selvedge", "type-ii"],
    description:
      "Searching for an unwashed or lightly faded size 42 with intact leather patch.",
    photoCount: 1,
  },
  {
    id: "item-5",
    collectionId: "col-hot-wheels",
    name: "Nissan Skyline GT-R (R34) RLC",
    brand: "Hot Wheels",
    model: "Red Line Club",
    year: "2022",
    acquisitionDate: "2024-11-08",
    estimatedValue: "$145",
    status: "owned",
    tags: ["skyline", "rlc", "spectraflame"],
    description:
      "Spectraflame chrome finish with opening hood and Real Riders wheels.",
    photoCount: 3,
  },
  {
    id: "item-6",
    collectionId: "col-hot-wheels",
    name: "Porsche 911 Carrera RS 2.7",
    brand: "Hot Wheels",
    model: "Car Culture",
    year: "2023",
    acquisitionDate: "2025-02-14",
    estimatedValue: "$28",
    status: "owned",
    tags: ["porsche", "car-culture"],
    description: "Grand Prix White casting with ducktail spoiler and green script.",
    photoCount: 2,
  },
  {
    id: "item-7",
    collectionId: "col-vintage-phones",
    name: "Nokia 8110 Banana Slider",
    brand: "Nokia",
    model: "8110",
    year: "1996",
    acquisitionDate: "2024-08-21",
    estimatedValue: "$310",
    status: "owned",
    tags: ["slider", "gsm", "90s"],
    description:
      "Curved spring-loaded keypad cover with original monochrome green display.",
    photoCount: 4,
  },
  {
    id: "item-8",
    collectionId: "col-pokemon-cards",
    name: "Charizard Holo 4/102",
    brand: "Wizards of the Coast",
    model: "Base Set Unlimited",
    year: "1999",
    acquisitionDate: "2023-12-05",
    estimatedValue: "$420",
    status: "owned",
    tags: ["base-set", "holo", "wotc"],
    description:
      "Clean front holofoil with light edge wear on back; stored in magnetic slab.",
    photoCount: 2,
  },
  {
    id: "item-9",
    collectionId: "col-watches",
    name: "Seiko Pogue Chronograph",
    brand: "Seiko",
    model: "6139-6002",
    year: "1974",
    status: "wishlist",
    tags: ["seiko", "automatic", "chronograph"],
    description: "Looking for an unpolished yellow-dial example with original H-link.",
    photoCount: 1,
  },
  {
    id: "item-10",
    collectionId: "col-rangefinders",
    name: "Leica M3 Double Stroke",
    brand: "Leitz",
    model: "M3",
    year: "1956",
    acquisitionDate: "2024-05-10",
    estimatedValue: "$2,100",
    status: "owned",
    tags: ["35mm", "brass", "leica"],
    description: "Smooth double-stroke film advance with 0.91x brightline finder.",
    photoCount: 5,
  },
];
