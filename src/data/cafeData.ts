export const BUSINESS_INFO = {
  name: 'Cafe Hideout',
  branch: 'Boring Road, Patna',
  address: '1st & 2nd Floor, Boring Road, Opposite PC Jeweller, Mainpura, Patna, Bihar – 800001.',
  shortAddress: '1st & 2nd Floor, Opposite PC Jeweller, Boring Road, Patna – 800001',
  phoneDisplay: '+91 96931 27381',
  phoneHref: 'tel:+919693127381',
  whatsappNumber: '919693127381',
  hours: 'Daily, 11:00 AM – 11:00 PM',
  shortHours: '11 AM – 11 PM, Daily',
  googleRating: '4.6',
  googleReviewsCount: '10,296+',
  googleMapsUrl: 'https://www.google.com/maps?cid=15200386955394755735',
  cuisine: 'North Indian, Chinese, Continental, Cafe & Beverages',
  costForTwo: '₹1,000',
  orderOnlineUrl: 'https://order.cafehideout.com/',
  officialWebsiteUrl: 'https://cafehideout.com/',
} as const;

export type MenuCategory =
  | 'Popular Picks'
  | 'Starters'
  | 'North Indian'
  | 'Chinese'
  | 'Continental'
  | 'Pizza & Pasta'
  | 'Beverages'
  | 'Coffee & Shakes'
  | 'Desserts';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Popular Picks',
  'Starters',
  'North Indian',
  'Chinese',
  'Continental',
  'Pizza & Pasta',
  'Beverages',
  'Coffee & Shakes',
  'Desserts',
];

export type DietaryType = 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Popular Picks'>;
  isPopular?: boolean;
  price: number | null;
  isIndicativePrice: boolean;
  dietary: DietaryType;
  description: string;
  image?: string;
  imageIsReal?: boolean;
}

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    category: 'Starters',
    isPopular: true,
    price: 365,
    isIndicativePrice: true,
    dietary: 'veg',
    description:
      'Char-grilled cottage cheese cubes marinated in spiced yogurt, roasted bell peppers, and served with crisp onion rings.',
    image: '/images/real/hideout-tikka.jpg',
    imageIsReal: true,
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'North Indian',
    isPopular: true,
    price: 395,
    isIndicativePrice: true,
    dietary: 'veg',
    description:
      'Soft cottage cheese simmered in a rich tomato-cashew gravy finished with butter, cream, and aromatic kasuri methi.',
    image: '/src/assets/images/dish_paneer_butter_masala_1798639250117.jpg',
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    category: 'North Indian',
    isPopular: true,
    price: 350,
    isIndicativePrice: true,
    dietary: 'veg',
    description:
      'Whole black lentils slow-cooked overnight with tomatoes, subtle warm spices, white butter, and fresh cream.',
    image: '/src/assets/images/dish_dal_makhani_1798639252017.jpg',
  },
  {
    id: 'fish-curry',
    name: 'Fish Curry',
    category: 'North Indian',
    isPopular: false,
    price: 499,
    isIndicativePrice: true,
    dietary: 'non-veg',
    description:
      'Fresh fish fillets gently braised in an aromatic spiced onion-tomato gravy with curry leaves and warm Indian aromatics.',
    image: '/src/assets/images/dish_fish_curry_1798639252207.jpg',
  },
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken',
    category: 'Chinese',
    isPopular: true,
    price: 425,
    isIndicativePrice: true,
    dietary: 'non-veg',
    description:
      'Wok-tossed crispy chicken glazed in soy, garlic, fresh green chillies, crisp capsicum, and spring onions.',
    image: '/images/real/hideout-shakes-chilli.jpg',
    imageIsReal: true,
  },
  {
    id: 'chilli-paneer',
    name: 'Chilli Paneer',
    category: 'Chinese',
    isPopular: true,
    price: 385,
    isIndicativePrice: true,
    dietary: 'veg',
    description:
      'Golden-fried cottage cheese tossed in a smoky Indo-Chinese chilli garlic sauce with crunchy bell peppers.',
    image: '/images/real/hideout-chilli-platter.jpg',
    imageIsReal: true,
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    category: 'Starters',
    isPopular: false,
    price: 190,
    isIndicativePrice: true,
    dietary: 'veg',
    description:
      'Crisp golden potato batons lightly seasoned and served hot for easy table sharing over coffee or shakes.',
  },
  {
    id: 'filter-coffee',
    name: 'Filter Coffee',
    category: 'Coffee & Shakes',
    isPopular: true,
    price: 120,
    isIndicativePrice: true,
    dietary: 'veg',
    description:
      'Freshly brewed South Indian-style decoction blended with hot frothed milk for a bold, comforting roast.',
    image: '/src/assets/images/dish_filter_coffee_1798639250725.jpg',
  },
  {
    id: 'choco-brownie',
    name: 'Choco Brownie',
    category: 'Desserts',
    isPopular: true,
    price: 129,
    isIndicativePrice: true,
    dietary: 'veg',
    description:
      'Warm dark chocolate fudge brownie with a crackly top, finished with rich chocolate sauce.',
    image: '/src/assets/images/dish_choco_brownie_1798639252071.jpg',
  },
  {
    id: 'signature-chocolate-shake',
    name: 'Chocolate Thick Shake',
    category: 'Coffee & Shakes',
    isPopular: true,
    price: null,
    isIndicativePrice: false,
    dietary: 'veg',
    description:
      'Rich chilled chocolate shake drizzled with dark cocoa syrup — a Boring Road guest favourite.',
    image: '/images/real/hideout-choco-shake.jpg',
    imageIsReal: true,
  },
  {
    id: 'continental-sizzlers-platters',
    name: 'Continental Platters & Grills',
    category: 'Continental',
    isPopular: false,
    price: null,
    isIndicativePrice: false,
    dietary: 'veg',
    description:
      'Seasonal herb-grilled mains, creamy sauces, and crispy sides prepared fresh in our Boring Road kitchen.',
  },
  {
    id: 'cafe-pizzas-pastas',
    name: 'Artisanal Pizzas & Baked Pastas',
    category: 'Pizza & Pasta',
    isPopular: false,
    price: null,
    isIndicativePrice: false,
    dietary: 'veg',
    description:
      'Thin-crust pizzas and rich Alfredo, Arrabbiata, or pink-sauce pastas ideal for group sharing.',
  },
  {
    id: 'refreshing-coolers-teas',
    name: 'Mocktails, Coolers & Iced Teas',
    category: 'Beverages',
    isPopular: false,
    price: null,
    isIndicativePrice: false,
    dietary: 'veg',
    description:
      'Chilled citrus coolers, mint mojitos, and brewed iced teas crafted for warm Patna afternoons and rooftop evenings.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspectClass?: string;
}

export const REAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'rooftop-terrace',
    src: '/images/real/hideout-rooftop.jpg',
    alt: 'Open-air rooftop terrace seating at Cafe Hideout Boring Road with warm pendant lights and greenery',
    caption: 'Open-air rooftop terrace with greenery & evening lights',
    category: 'Rooftop Dining',
  },
  {
    id: 'terrace-canopy',
    src: '/images/real/hideout-terrace-lights.jpg',
    alt: 'Covered terrace lounge with geometric hanging Edison lights at Cafe Hideout Boring Road',
    caption: 'Covered terrace lounge under geometric Edison pendants',
    category: 'Evening Ambience',
  },
  {
    id: 'exterior-facade',
    src: '/images/real/hideout-exterior.jpg',
    alt: 'Cafe Hideout Lounge & Restaurant exterior signage at 1st and 2nd Floor, Boring Road, Patna',
    caption: '1st & 2nd Floor facade on Boring Road, opposite PC Jeweller',
    category: 'Boring Road Exterior',
  },
  {
    id: 'shakes-and-chilli',
    src: '/images/real/hideout-shakes-chilli.jpg',
    alt: 'Tall chocolate shakes and crispy chilli starter served on wooden indoor table at Cafe Hideout',
    caption: 'Thick chocolate shakes & wok-tossed chilli platter',
    category: 'Food & Shakes',
  },
  {
    id: 'birthday-lounge',
    src: '/images/real/hideout-birthday-lounge.jpg',
    alt: 'Indoor sofa seating decorated for a birthday celebration at Cafe Hideout Boring Road',
    caption: 'Indoor lounge seating during a birthday celebration',
    category: 'Celebrations',
  },
  {
    id: 'tandoor-tikka',
    src: '/images/real/hideout-tikka.jpg',
    alt: 'Freshly grilled tikka platter with spiced onion rings at Cafe Hideout',
    caption: 'Char-grilled tikka starter with masala onion rings',
    category: 'Starters',
  },
  {
    id: 'choco-shake-closeup',
    src: '/images/real/hideout-choco-shake.jpg',
    alt: 'Rich chocolate thick shake topped with cocoa shavings',
    caption: 'Signature thick chocolate shake with cocoa shavings',
    category: 'Coffee & Shakes',
  },
];
