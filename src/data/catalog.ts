export const ASSETS = {
  heroGrocery: '/src/assets/images/hero_mathina_grocery_1798694091095.jpg',
  grainsPulses: '/src/assets/images/cat_grains_pulses_1798694092252.jpg',
  freshVegetables: '/src/assets/images/cat_fresh_vegetables_1798694092812.jpg',
  spicesMasala: '/src/assets/images/cat_spices_masala_1798694092553.jpg',
  oilsDairy: '/src/assets/images/cat_oils_dairy_1798694092667.jpg',
  storyShelf: '/src/assets/images/story_maligai_shelf_1798694093256.jpg',
} as const;

export type PackSilhouette =
  | 'sack'
  | 'pouch'
  | 'bottle'
  | 'carton'
  | 'box'
  | 'tube'
  | 'jar'
  | 'can'
  | 'bar';

export interface ProductPackVisual {
  silhouette: PackSilhouette;
  backdrop: string;
  packColor: string;
  labelColor: string;
  accentColor: string;
  inkColor: string;
  labelTitle: string;
  labelSub: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  mrp?: number;
}

export interface Category {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image?: string;
  objectPosition?: string;
  iconKey:
    | 'wheat'
    | 'bean'
    | 'droplet'
    | 'flame'
    | 'carrot'
    | 'apple'
    | 'cookie'
    | 'coffee'
    | 'sparkles'
    | 'milk'
    | 'cup'
    | 'heart'
    | 'home'
    | 'spray'
    | 'package';
  spotlight?: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  categoryId: string;
  description: string;
  origin: string;
  storageNote: string;
  inStock: boolean;
  featured?: boolean;
  tag?: string;
  image?: string;
  objectPosition?: string;
  visual?: ProductPackVisual;
  variants: ProductVariant[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'rice-wheat-grains',
    name: 'Rice, Wheat & Grains',
    shortName: 'Grains & Atta',
    description: 'Aged basmati, daily ponni rice, whole wheat atta, and rava.',
    image: ASSETS.grainsPulses,
    objectPosition: 'left center',
    iconKey: 'wheat',
    spotlight: true,
  },
  {
    id: 'dals-pulses',
    name: 'Dals & Pulses',
    shortName: 'Dals & Pulses',
    description: 'Clean, unpolished toor, moong, urad, and chana dals.',
    image: ASSETS.grainsPulses,
    objectPosition: 'center center',
    iconKey: 'bean',
  },
  {
    id: 'cooking-oils',
    name: 'Cooking Oils',
    shortName: 'Cooking Oils',
    description: 'Refined sunflower, cold-pressed gingelly, and groundnut oils.',
    image: ASSETS.oilsDairy,
    objectPosition: 'left center',
    iconKey: 'droplet',
    spotlight: true,
  },
  {
    id: 'spices-masala',
    name: 'Spices & Masala',
    shortName: 'Spices & Masala',
    description: 'Aromatic South Indian blends, whole spices, and ground powders.',
    image: ASSETS.spicesMasala,
    objectPosition: 'center center',
    iconKey: 'flame',
    spotlight: true,
  },
  {
    id: 'fresh-vegetables',
    name: 'Fresh Vegetables',
    shortName: 'Vegetables',
    description: 'Handpicked farm-fresh tomatoes, onions, potatoes, and greens.',
    image: ASSETS.freshVegetables,
    objectPosition: 'center center',
    iconKey: 'carrot',
    spotlight: true,
  },
  {
    id: 'fresh-fruits',
    name: 'Fresh Fruits',
    shortName: 'Fresh Fruits',
    description: 'Crisp seasonal apples, ripe bananas, and juicy citrus.',
    iconKey: 'apple',
  },
  {
    id: 'snacks-biscuits',
    name: 'Snacks & Biscuits',
    shortName: 'Snacks',
    description: 'Teatime classics, glucose biscuits, rusks, and savory mixes.',
    iconKey: 'cookie',
  },
  {
    id: 'tea-coffee',
    name: 'Tea & Coffee',
    shortName: 'Tea & Coffee',
    description: 'Rich dust tea, Assam leaf blends, and aromatic instant coffee.',
    iconKey: 'coffee',
  },
  {
    id: 'sugar-salt',
    name: 'Sugar & Salt',
    shortName: 'Sugar & Salt',
    description: 'Iodised crystal salt, free-flow table salt, and pure cane sugar.',
    iconKey: 'sparkles',
  },
  {
    id: 'dairy-products',
    name: 'Dairy Products',
    shortName: 'Dairy',
    description: 'Chilled toned milk, fresh thick curd, and salted table butter.',
    image: ASSETS.oilsDairy,
    objectPosition: 'right center',
    iconKey: 'milk',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    shortName: 'Beverages',
    description: 'Refreshing mango drinks, malt mixes, and bottled fruit juices.',
    iconKey: 'cup',
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    shortName: 'Personal Care',
    description: 'Trusted daily oral care, herbal bathing soaps, and hair care.',
    iconKey: 'heart',
  },
  {
    id: 'household-essentials',
    name: 'Household Essentials',
    shortName: 'Household',
    description: 'Aluminium foil, storage bags, incense sticks, and kitchen rolls.',
    iconKey: 'home',
  },
  {
    id: 'cleaning-products',
    name: 'Cleaning Products',
    shortName: 'Cleaning',
    description: 'Detergent powders, dishwash gels, and surface disinfectants.',
    iconKey: 'spray',
  },
  {
    id: 'packaged-foods',
    name: 'Packaged Foods',
    shortName: 'Packaged Foods',
    description: 'Instant noodles, breakfast mixes, vermicelli, and pickles.',
    iconKey: 'package',
  },
];

export const PRODUCTS: Product[] = [
  // Rice, Wheat & Grains
  {
    id: 'aashirvaad-atta',
    name: 'Aashirvaad Shudh Chakki Atta',
    brand: 'Aashirvaad',
    categoryId: 'rice-wheat-grains',
    description: 'Whole wheat flour stone-ground from MP wheat grains for soft, fluffy rotis that stay fresh longer.',
    origin: 'Madhya Pradesh Wheat',
    storageNote: 'Store in a cool, dry airtight container after opening.',
    inStock: true,
    featured: true,
    tag: 'Bestseller',
    visual: {
      silhouette: 'sack',
      backdrop: '#F3EFE6',
      packColor: '#D99B43',
      labelColor: '#FFF9EC',
      accentColor: '#9E2A2B',
      inkColor: '#2E2318',
      labelTitle: 'AASHIRVAAD',
      labelSub: 'Chakki Atta',
    },
    variants: [
      { id: '1kg', label: '1 kg', price: 62, mrp: 68 },
      { id: '5kg', label: '5 kg', price: 255, mrp: 285 },
      { id: '10kg', label: '10 kg', price: 495, mrp: 545 },
    ],
  },
  {
    id: 'india-gate-basmati',
    name: 'India Gate Basmati Rice',
    brand: 'India Gate',
    categoryId: 'rice-wheat-grains',
    description: 'Extra-long aged basmati grains with delicate floral aroma, ideal for fragrant biryanis and pulao.',
    origin: 'Himalayan Foothills',
    storageNote: 'Keep sealed away from direct sunlight and moisture.',
    inStock: true,
    featured: true,
    tag: 'Aged Grain',
    image: ASSETS.grainsPulses,
    objectPosition: 'left center',
    variants: [
      { id: '1kg', label: '1 kg', price: 118, mrp: 135 },
      { id: '5kg', label: '5 kg', price: 545, mrp: 620 },
    ],
  },
  // Dals & Pulses
  {
    id: 'toor-dal',
    name: 'Premium Toor Dal',
    brand: 'Mathina Select',
    categoryId: 'dals-pulses',
    description: 'Cleaned, split yellow pigeon peas that cook smoothly for comforting sambar, rasam, and everyday dal tadka.',
    origin: 'Maharashtra & Karnataka',
    storageNote: 'Store in a dry jar; sun-dry lightly if kept over 3 months.',
    inStock: true,
    featured: true,
    tag: 'Daily Staple',
    visual: {
      silhouette: 'pouch',
      backdrop: '#F4F1E8',
      packColor: '#E8B84B',
      labelColor: '#FFFFFF',
      accentColor: '#103B2B',
      inkColor: '#103B2B',
      labelTitle: 'TOOR DAL',
      labelSub: 'Unpolished',
    },
    variants: [
      { id: '500g', label: '500 g', price: 86, mrp: 95 },
      { id: '1kg', label: '1 kg', price: 168, mrp: 185 },
      { id: '2kg', label: '2 kg', price: 329, mrp: 365 },
    ],
  },
  {
    id: 'moong-dal',
    name: 'Split Yellow Moong Dal',
    brand: 'Mathina Select',
    categoryId: 'dals-pulses',
    description: 'Light, easy-to-digest yellow lentils perfect for pongal, kootu, khichdi, and everyday soups.',
    origin: 'Rajasthan Farms',
    storageNote: 'Keep tightly sealed in a cool pantry shelf.',
    inStock: true,
    image: ASSETS.grainsPulses,
    objectPosition: '62% center',
    variants: [
      { id: '500g', label: '500 g', price: 68, mrp: 76 },
      { id: '1kg', label: '1 kg', price: 132, mrp: 148 },
    ],
  },
  // Cooking Oils
  {
    id: 'sunflower-oil',
    name: 'Refined Sunflower Oil',
    brand: 'Gold Drop',
    categoryId: 'cooking-oils',
    description: 'Light, neutral-tasting sunflower cooking oil enriched with Vitamins A & D for crisp everyday frying and sautéing.',
    origin: 'Locally Bottled',
    storageNote: 'Store away from stove heat with cap tightly closed.',
    inStock: true,
    featured: true,
    image: ASSETS.oilsDairy,
    objectPosition: '22% center',
    variants: [
      { id: '1l', label: '1 L Pouch', price: 138, mrp: 155 },
      { id: '2l', label: '2 L Bottle', price: 278, mrp: 310 },
      { id: '5l', label: '5 L Can', price: 685, mrp: 760 },
    ],
  },
  {
    id: 'gingelly-oil',
    name: 'Cold-Pressed Gingelly Oil',
    brand: 'Idhayam',
    categoryId: 'cooking-oils',
    description: 'Traditional sesame oil with rich nutty aroma for idli podi, pickles, vatha kuzhambu, and tempering.',
    origin: 'Tamil Nadu Mills',
    storageNote: 'Keep in a shaded cupboard to retain natural aroma.',
    inStock: true,
    visual: {
      silhouette: 'bottle',
      backdrop: '#F3F0E7',
      packColor: '#C58A2B',
      labelColor: '#FFFDF7',
      accentColor: '#16834A',
      inkColor: '#2B2214',
      labelTitle: 'GINGELLY',
      labelSub: 'Sesame Oil',
    },
    variants: [
      { id: '500ml', label: '500 ml', price: 215, mrp: 235 },
      { id: '1l', label: '1 L Bottle', price: 418, mrp: 455 },
    ],
  },
  // Spices & Masala
  {
    id: 'aachi-masala',
    name: 'Aachi Kulambu Chilli Masala',
    brand: 'Aachi',
    categoryId: 'spices-masala',
    description: 'Signature South Indian curry masala blending sun-dried chillies, coriander, fenugreek, and roasted spices.',
    origin: 'Chennai, Tamil Nadu',
    storageNote: 'Use a dry spoon and fold pouch tightly after opening.',
    inStock: true,
    featured: true,
    tag: 'Kitchen Classic',
    visual: {
      silhouette: 'box',
      backdrop: '#F6EEEA',
      packColor: '#B8332A',
      labelColor: '#FFF9F0',
      accentColor: '#E8B84B',
      inkColor: '#3B1410',
      labelTitle: 'AACHI',
      labelSub: 'Kulambu Masala',
    },
    variants: [
      { id: '100g', label: '100 g', price: 44, mrp: 48 },
      { id: '200g', label: '200 g', price: 82, mrp: 90 },
      { id: '500g', label: '500 g', price: 195, mrp: 215 },
    ],
  },
  {
    id: 'sakthi-masala',
    name: 'Sakthi Turmeric & Sambar Masala',
    brand: 'Sakthi',
    categoryId: 'spices-masala',
    description: 'Freshly milled aromatic sambar powder crafted with roasted lentils, Erode turmeric, and fragrant spices.',
    origin: 'Erode, Tamil Nadu',
    storageNote: 'Transfer to an airtight steel or glass masala dabba.',
    inStock: true,
    featured: true,
    image: ASSETS.spicesMasala,
    objectPosition: 'center center',
    variants: [
      { id: '100g', label: '100 g', price: 46, mrp: 52 },
      { id: '200g', label: '200 g', price: 88, mrp: 96 },
      { id: '500g', label: '500 g', price: 210, mrp: 230 },
    ],
  },
  // Fresh Vegetables (All 5 required)
  {
    id: 'fresh-tomatoes',
    name: 'Fresh Tomatoes',
    brand: 'Local Farm Produce',
    categoryId: 'fresh-vegetables',
    description: 'Firm, vine-ripened red tomatoes picked every morning for tangy gravies, rasam, chutneys, and salads.',
    origin: 'Morning Mandi Arrival',
    storageNote: 'Refrigerate unwashed or keep in a ventilated basket.',
    inStock: true,
    featured: true,
    tag: 'Picked Today',
    image: ASSETS.freshVegetables,
    objectPosition: '12% 60%',
    variants: [
      { id: '500g', label: '500 g', price: 22, mrp: 28 },
      { id: '1kg', label: '1 kg', price: 42, mrp: 50 },
    ],
  },
  {
    id: 'fresh-onions',
    name: 'Fresh Onions',
    brand: 'Local Farm Produce',
    categoryId: 'fresh-vegetables',
    description: 'Crisp, aromatic Nashik-grade red onions with papery dry skins and balanced sharp sweetness.',
    origin: 'Morning Mandi Arrival',
    storageNote: 'Store in an open dry mesh basket away from potatoes.',
    inStock: true,
    featured: true,
    image: ASSETS.freshVegetables,
    objectPosition: '36% 42%',
    variants: [
      { id: '1kg', label: '1 kg', price: 48, mrp: 56 },
      { id: '2kg', label: '2 kg', price: 92, mrp: 108 },
    ],
  },
  {
    id: 'fresh-potatoes',
    name: 'Fresh Potatoes',
    brand: 'Local Farm Produce',
    categoryId: 'fresh-vegetables',
    description: 'Clean, thin-skinned everyday potatoes ideal for golden poriyal, kurma, parathas, and crispy fries.',
    origin: 'Morning Mandi Arrival',
    storageNote: 'Keep in a cool, dark ventilated spot.',
    inStock: true,
    image: ASSETS.freshVegetables,
    objectPosition: '50% 62%',
    variants: [
      { id: '1kg', label: '1 kg', price: 38, mrp: 45 },
      { id: '2kg', label: '2 kg', price: 72, mrp: 86 },
    ],
  },
  {
    id: 'fresh-carrots',
    name: 'Fresh Carrots',
    brand: 'Local Farm Produce',
    categoryId: 'fresh-vegetables',
    description: 'Sweet, crunchy orange hill carrots rich in beta-carotene for poriyal, sambar, soups, and fresh salads.',
    origin: 'Nilgiris Hill Farms',
    storageNote: 'Wrap in a breathable cotton bag inside the crisper.',
    inStock: true,
    image: ASSETS.freshVegetables,
    objectPosition: '72% 62%',
    variants: [
      { id: '500g', label: '500 g', price: 36, mrp: 42 },
      { id: '1kg', label: '1 kg', price: 68, mrp: 80 },
    ],
  },
  {
    id: 'fresh-green-chillies',
    name: 'Fresh Green Chillies',
    brand: 'Local Farm Produce',
    categoryId: 'fresh-vegetables',
    description: 'Glossy, vibrant green chillies with lively heat and crisp bite for daily tempering and chutneys.',
    origin: 'Morning Mandi Arrival',
    storageNote: 'Remove stems and refrigerate lined with a dry napkin.',
    inStock: true,
    image: ASSETS.freshVegetables,
    objectPosition: '90% 62%',
    variants: [
      { id: '100g', label: '100 g', price: 14, mrp: 18 },
      { id: '250g', label: '250 g', price: 32, mrp: 40 },
    ],
  },
  // Fresh Fruits
  {
    id: 'fresh-bananas',
    name: 'Robusta Green Bananas',
    brand: 'Local Orchard',
    categoryId: 'fresh-fruits',
    description: 'Naturally ripened sweet bananas packed with energy for morning bowls, smoothies, and lunchboxes.',
    origin: 'Local Groves',
    storageNote: 'Hang at room temperature away from direct sunlight.',
    inStock: true,
    visual: {
      silhouette: 'pouch',
      backdrop: '#F3F5E8',
      packColor: '#C9C63C',
      labelColor: '#FFFFFF',
      accentColor: '#16834A',
      inkColor: '#103B2B',
      labelTitle: 'BANANAS',
      labelSub: 'Farm Fresh',
    },
    variants: [
      { id: '6pc', label: '6 Pieces', price: 42, mrp: 48 },
      { id: '12pc', label: '1 Dozen', price: 78, mrp: 90 },
    ],
  },
  {
    id: 'fresh-apples',
    name: 'Shimla Red Apples',
    brand: 'Local Orchard',
    categoryId: 'fresh-fruits',
    description: 'Crisp, juicy red apples sorted for firm crunch and natural orchard sweetness.',
    origin: 'Himachal Pradesh',
    storageNote: 'Store chilled for maximum crispness.',
    inStock: true,
    visual: {
      silhouette: 'box',
      backdrop: '#F5EFEF',
      packColor: '#B5383E',
      labelColor: '#FFFDFB',
      accentColor: '#16834A',
      inkColor: '#3A1719',
      labelTitle: 'APPLES',
      labelSub: 'Crisp & Sweet',
    },
    variants: [
      { id: '500g', label: '500 g', price: 96, mrp: 112 },
      { id: '1kg', label: '1 kg', price: 185, mrp: 215 },
    ],
  },
  // Snacks & Biscuits
  {
    id: 'parle-g-biscuits',
    name: 'Parle-G Biscuits',
    brand: 'Parle',
    categoryId: 'snacks-biscuits',
    description: 'India’s timeless wheat and milk glucose biscuit — crisp, lightly sweet, and made for hot evening chai.',
    origin: 'Made in India',
    storageNote: 'Seal tightly in a biscuit tin after opening.',
    inStock: true,
    featured: true,
    visual: {
      silhouette: 'bar',
      backdrop: '#F7F3E6',
      packColor: '#F0C243',
      labelColor: '#FFFFFF',
      accentColor: '#C23328',
      inkColor: '#2B2111',
      labelTitle: 'PARLE-G',
      labelSub: 'Glucose Pack',
    },
    variants: [
      { id: '250g', label: '250 g', price: 28, mrp: 30 },
      { id: '800g', label: '800 g Family Pack', price: 82, mrp: 90 },
    ],
  },
  {
    id: 'good-day-biscuits',
    name: 'Good Day Butter Cookies',
    brand: 'Britannia',
    categoryId: 'snacks-biscuits',
    description: 'Rich, flaky butter cookies baked to a golden crunch for effortless hospitality and quick snacks.',
    origin: 'Made in India',
    storageNote: 'Store in a cool, dry place.',
    inStock: true,
    visual: {
      silhouette: 'bar',
      backdrop: '#EDF3FA',
      packColor: '#2D609E',
      labelColor: '#FFF9EC',
      accentColor: '#E5B23E',
      inkColor: '#1A3454',
      labelTitle: 'GOOD DAY',
      labelSub: 'Butter Cookies',
    },
    variants: [
      { id: '200g', label: '200 g', price: 35, mrp: 40 },
      { id: '600g', label: '600 g Value Pack', price: 98, mrp: 115 },
    ],
  },
  // Tea & Coffee
  {
    id: 'red-label-tea',
    name: 'Brooke Bond Red Label Tea',
    brand: 'Brooke Bond',
    categoryId: 'tea-coffee',
    description: 'Strong, brisk Assam CTC tea granules crafted to bring bright colour and warm aroma to every morning cup.',
    origin: 'Assam Gardens',
    storageNote: 'Keep inside an opaque airtight tea caddy.',
    inStock: true,
    visual: {
      silhouette: 'box',
      backdrop: '#F7EFEA',
      packColor: '#B3261E',
      labelColor: '#FFF8F0',
      accentColor: '#16834A',
      inkColor: '#3B1512',
      labelTitle: 'RED LABEL',
      labelSub: 'Assam Tea',
    },
    variants: [
      { id: '250g', label: '250 g', price: 145, mrp: 160 },
      { id: '500g', label: '500 g', price: 278, mrp: 310 },
    ],
  },
  {
    id: 'bru-instant-coffee',
    name: 'Bru Instant Coffee',
    brand: 'Bru',
    categoryId: 'tea-coffee',
    description: 'Balanced 70% South Indian coffee and 30% roasted chicory blend for rich frothy hot or cold coffee.',
    origin: 'Coorg & Chikmagalur',
    storageNote: 'Close lid firmly to prevent clumping.',
    inStock: true,
    visual: {
      silhouette: 'jar',
      backdrop: '#F2ECE7',
      packColor: '#5B3A29',
      labelColor: '#FBF6EE',
      accentColor: '#16834A',
      inkColor: '#2E1C13',
      labelTitle: 'BRU',
      labelSub: 'Instant Coffee',
    },
    variants: [
      { id: '100g', label: '100 g Jar', price: 215, mrp: 240 },
      { id: '200g', label: '200 g Pouch', price: 372, mrp: 410 },
    ],
  },
  // Sugar & Salt
  {
    id: 'tata-salt',
    name: 'Tata Salt Iodised',
    brand: 'Tata',
    categoryId: 'sugar-salt',
    description: 'Vacuum-evaporated, free-flowing iodised table salt known for consistent purity in every kitchen.',
    origin: 'Mithapur, Gujarat',
    storageNote: 'Store in a dry ceramic or glass salt jar.',
    inStock: true,
    featured: true,
    tag: 'Essential',
    visual: {
      silhouette: 'pouch',
      backdrop: '#EEF3F7',
      packColor: '#1B5E9C',
      labelColor: '#FFFFFF',
      accentColor: '#C8F169',
      inkColor: '#123A61',
      labelTitle: 'TATA SALT',
      labelSub: 'Iodised',
    },
    variants: [
      { id: '1kg', label: '1 kg Pack', price: 28, mrp: 30 },
      { id: '2kg', label: '2 kg Twin Pack', price: 54, mrp: 60 },
    ],
  },
  {
    id: 'refined-sugar',
    name: 'Sulphur-Free Cane Sugar',
    brand: 'Mathina Select',
    categoryId: 'sugar-salt',
    description: 'Sparkling clean white granulated sugar crystals ideal for filter coffee, desserts, and everyday baking.',
    origin: 'Indian Sugar Mills',
    storageNote: 'Keep sealed in a moisture-free container.',
    inStock: true,
    visual: {
      silhouette: 'pouch',
      backdrop: '#F1F4EF',
      packColor: '#DDE6DC',
      labelColor: '#FFFFFF',
      accentColor: '#16834A',
      inkColor: '#103B2B',
      labelTitle: 'SUGAR',
      labelSub: 'Pure Cane',
    },
    variants: [
      { id: '1kg', label: '1 kg', price: 48, mrp: 54 },
      { id: '2kg', label: '2 kg', price: 94, mrp: 105 },
    ],
  },
  // Dairy Products
  {
    id: 'amul-milk',
    name: 'Amul Taaza Toned Milk',
    brand: 'Amul',
    categoryId: 'dairy-products',
    description: 'Fresh, pasteurised toned milk with natural creaminess — ready for tea, coffee, porridge, and curd setting.',
    origin: 'Daily Chilled Stock',
    storageNote: 'Keep refrigerated below 4°C; boil pouch milk after opening.',
    inStock: true,
    featured: true,
    tag: 'Chilled Daily',
    image: ASSETS.oilsDairy,
    objectPosition: '56% center',
    variants: [
      { id: '500ml', label: '500 ml', price: 29, mrp: 30 },
      { id: '1l', label: '1 L Tetra', price: 72, mrp: 75 },
    ],
  },
  {
    id: 'amul-butter',
    name: 'Amul Pasteurised Butter',
    brand: 'Amul',
    categoryId: 'dairy-products',
    description: 'Classic salted creamery butter for crisp dosas, toasted bread, parathas, and baking.',
    origin: 'Anand, Gujarat',
    storageNote: 'Refrigerate immediately upon delivery.',
    inStock: true,
    image: ASSETS.oilsDairy,
    objectPosition: '82% 72%',
    variants: [
      { id: '100g', label: '100 g', price: 58, mrp: 60 },
      { id: '500g', label: '500 g', price: 278, mrp: 290 },
    ],
  },
  // Beverages
  {
    id: 'maaza-mango',
    name: 'Maaza Mango Drink',
    brand: 'Maaza',
    categoryId: 'beverages',
    description: 'Smooth, pulpy Alphonso-inspired mango beverage loved by guests and kids on warm afternoons.',
    origin: 'Made in India',
    storageNote: 'Serve chilled; refrigerate after opening and consume within 3 days.',
    inStock: true,
    visual: {
      silhouette: 'carton',
      backdrop: '#F7F1E6',
      packColor: '#E89524',
      labelColor: '#FFF9EC',
      accentColor: '#16834A',
      inkColor: '#3B2308',
      labelTitle: 'MAAZA',
      labelSub: 'Mango Drink',
    },
    variants: [
      { id: '600ml', label: '600 ml Bottle', price: 42, mrp: 45 },
      { id: '1.2l', label: '1.2 L Bottle', price: 72, mrp: 78 },
    ],
  },
  // Personal Care
  {
    id: 'colgate-toothpaste',
    name: 'Colgate Strong Teeth Toothpaste',
    brand: 'Colgate',
    categoryId: 'personal-care',
    description: 'Trusted daily calcium-boost toothpaste with refreshing mint flavour for strong enamel and fresh breath.',
    origin: 'Made in India',
    storageNote: 'Keep cap closed after brushing.',
    inStock: true,
    featured: true,
    visual: {
      silhouette: 'tube',
      backdrop: '#F7EEEC',
      packColor: '#D62828',
      labelColor: '#FFFFFF',
      accentColor: '#103B2B',
      inkColor: '#7A1111',
      labelTitle: 'COLGATE',
      labelSub: 'Strong Teeth',
    },
    variants: [
      { id: '100g', label: '100 g', price: 64, mrp: 70 },
      { id: '200g', label: '200 g Saver', price: 118, mrp: 132 },
    ],
  },
  {
    id: 'mysore-sandal-soap',
    name: 'Mysore Sandal Soap',
    brand: 'KSDL',
    categoryId: 'personal-care',
    description: 'Iconic bathing bar crafted with pure natural sandalwood oil and nourishing vegetable oils.',
    origin: 'Bengaluru, Karnataka',
    storageNote: 'Keep on a drained soap dish after use.',
    inStock: true,
    visual: {
      silhouette: 'bar',
      backdrop: '#F2EEE5',
      packColor: '#C59A5B',
      labelColor: '#FFFBF3',
      accentColor: '#103B2B',
      inkColor: '#362712',
      labelTitle: 'MYSORE',
      labelSub: 'Sandal Soap',
    },
    variants: [
      { id: '150g', label: '150 g Single', price: 78, mrp: 84 },
      { id: '450g', label: 'Pack of 3', price: 224, mrp: 245 },
    ],
  },
  // Household Essentials
  {
    id: 'kitchen-foil',
    name: 'Aluminium Kitchen Foil',
    brand: 'Mathina Home',
    categoryId: 'household-essentials',
    description: 'Food-grade, heat-retaining foil wrap ideal for packing warm tiffin boxes, chapatis, and oven baking.',
    origin: 'Made in India',
    storageNote: 'Store in a dry kitchen drawer.',
    inStock: true,
    visual: {
      silhouette: 'box',
      backdrop: '#EEF1F2',
      packColor: '#6E7F85',
      labelColor: '#FFFFFF',
      accentColor: '#16834A',
      inkColor: '#243034',
      labelTitle: 'FOIL WRAP',
      labelSub: 'Food Grade',
    },
    variants: [
      { id: '9m', label: '9 m Roll', price: 88, mrp: 99 },
      { id: '18m', label: '18 m Roll', price: 165, mrp: 185 },
    ],
  },
  {
    id: 'agarbatti-pack',
    name: 'Classic Sandalwood Agarbatti',
    brand: 'Cycle',
    categoryId: 'household-essentials',
    description: 'Calming, slow-burning daily pooja incense sticks with authentic floral and woody fragrance.',
    origin: 'Mysuru, Karnataka',
    storageNote: 'Keep inside the sealed sleeve to preserve scent.',
    inStock: true,
    visual: {
      silhouette: 'box',
      backdrop: '#F3EFE9',
      packColor: '#1E5242',
      labelColor: '#FFFBF2',
      accentColor: '#C8F169',
      inkColor: '#103B2B',
      labelTitle: 'CYCLE',
      labelSub: 'Agarbatti',
    },
    variants: [
      { id: '100g', label: '100 g Box', price: 55, mrp: 60 },
      { id: '250g', label: '250 g Family Box', price: 122, mrp: 135 },
    ],
  },
  // Cleaning Products
  {
    id: 'surf-excel-detergent',
    name: 'Surf Excel Easy Wash Detergent',
    brand: 'Surf Excel',
    categoryId: 'cleaning-products',
    description: 'Fine quick-dissolving detergent powder formulated to lift tough oil, turmeric, and tea stains effortlessly.',
    origin: 'Made in India',
    storageNote: 'Keep in a dry tub away from damp laundry floors.',
    inStock: true,
    featured: true,
    visual: {
      silhouette: 'pouch',
      backdrop: '#ECF1F7',
      packColor: '#1C4E9B',
      labelColor: '#FFFFFF',
      accentColor: '#E55A24',
      inkColor: '#122E5E',
      labelTitle: 'SURF EXCEL',
      labelSub: 'Easy Wash',
    },
    variants: [
      { id: '500g', label: '500 g', price: 76, mrp: 82 },
      { id: '1kg', label: '1 kg', price: 148, mrp: 162 },
      { id: '2kg', label: '2 kg Value', price: 288, mrp: 315 },
    ],
  },
  {
    id: 'vim-dishwash',
    name: 'Vim Lemon Dishwash Liquid',
    brand: 'Vim',
    categoryId: 'cleaning-products',
    description: 'Concentrated lemon-power dishwash gel that cuts through stubborn cooking grease and leaves vessels spotless.',
    origin: 'Made in India',
    storageNote: 'Dilute a few drops in water for everyday utensils.',
    inStock: true,
    featured: true,
    visual: {
      silhouette: 'bottle',
      backdrop: '#F3F6E6',
      packColor: '#D6CC2B',
      labelColor: '#FFFFFF',
      accentColor: '#16834A',
      inkColor: '#1E3A1C',
      labelTitle: 'VIM',
      labelSub: 'Lemon Gel',
    },
    variants: [
      { id: '250ml', label: '250 ml', price: 62, mrp: 68 },
      { id: '500ml', label: '500 ml', price: 112, mrp: 125 },
      { id: '750ml', label: '750 ml Pouch', price: 158, mrp: 175 },
    ],
  },
  // Packaged Foods
  {
    id: 'maggi-noodles',
    name: 'Maggi 2-Minute Masala Noodles',
    brand: 'Nestlé',
    categoryId: 'packaged-foods',
    description: 'Quick, comforting masala instant noodles packed with signature roasted spice tastemaker.',
    origin: 'Made in India',
    storageNote: 'Keep sealed in a cool, dry cupboard.',
    inStock: true,
    visual: {
      silhouette: 'pouch',
      backdrop: '#F8F2E2',
      packColor: '#F0BC2E',
      labelColor: '#FFFDF7',
      accentColor: '#C22720',
      inkColor: '#4A1210',
      labelTitle: 'MAGGI',
      labelSub: 'Masala Noodles',
    },
    variants: [
      { id: '280g', label: 'Pack of 4', price: 58, mrp: 60 },
      { id: '560g', label: 'Pack of 8', price: 112, mrp: 120 },
    ],
  },
  {
    id: 'mtr-idli-mix',
    name: 'MTR Rava Idli Breakfast Mix',
    brand: 'MTR',
    categoryId: 'packaged-foods',
    description: 'Traditional South Indian semolina idli mix with roasted cashews, curry leaves, and mild mustard seasoning.',
    origin: 'Bengaluru, Karnataka',
    storageNote: 'Store airtight; mix with fresh curd before steaming.',
    inStock: true,
    visual: {
      silhouette: 'box',
      backdrop: '#F4F1EC',
      packColor: '#C63B2F',
      labelColor: '#FFFFFF',
      accentColor: '#16834A',
      inkColor: '#3B1815',
      labelTitle: 'MTR',
      labelSub: 'Rava Idli Mix',
    },
    variants: [
      { id: '200g', label: '200 g', price: 65, mrp: 72 },
      { id: '500g', label: '500 g', price: 148, mrp: 162 },
    ],
  },
];

export const FREE_DELIVERY_THRESHOLD = 499;
export const STANDARD_DELIVERY_FEE = 30;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
