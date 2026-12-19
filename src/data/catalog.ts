export type CategorySlug =
  | 'all'
  | 'roses'
  | 'orchids'
  | 'hatboxes'
  | 'peonies'
  | 'centerpieces'
  | 'preserved';

export interface ProductSize {
  label: 'Classic' | 'Grand' | 'Royal';
  stems: string;
  priceAdd: number;
  dimensions: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  arabicName: string;
  subtitle: string;
  category: Exclude<CategorySlug, 'all'>;
  price: number; // Base price in AED
  image: string;
  gallery: string[];
  badge?: string;
  featured?: boolean;
  description: string;
  notes: string[];
  origin: string;
  vaseIncluded: boolean;
  careTips: string[];
  sizes: ProductSize[];
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
  quote: string;
}

export interface EventShowcase {
  id: string;
  title: string;
  venue: string;
  type: string;
  year: string;
  stems: string;
  image: string;
  description: string;
}

export const IMAGES = {
  heroArch:
    'https://images.pexels.com/photos/29040987/pexels-photo-29040987/free-photo-of-elegant-white-floral-arrangement-with-candles.jpeg?auto=compress&cs=tinysrgb&w=1800',
  peachRoses:
    'https://images.pexels.com/photos/30972357/pexels-photo-30972357/free-photo-of-bouquet-of-vibrant-peach-roses-close-up.jpeg?auto=compress&cs=tinysrgb&w=1400',
  pinkWhiteRoses:
    'https://images.pexels.com/photos/30891127/pexels-photo-30891127/free-photo-of-elegant-bouquet-of-pink-roses-and-white-flowers.jpeg?auto=compress&cs=tinysrgb&w=1400',
  crimsonRoses:
    'https://images.pexels.com/photos/11196806/pexels-photo-11196806.jpeg?auto=compress&cs=tinysrgb&w=1400',
  whiteOrchid:
    'https://images.pexels.com/photos/36230878/pexels-photo-36230878.jpeg?auto=compress&cs=tinysrgb&w=1400',
  sunlitBouquets:
    'https://images.pexels.com/photos/36171894/pexels-photo-36171894/free-photo-of-colorful-floral-bouquets-in-sunlit-room.jpeg?auto=compress&cs=tinysrgb&w=1400',
  windowPeonies:
    'https://images.pexels.com/photos/38653452/pexels-photo-38653452/free-photo-of-beautiful-bouquet-of-pink-peonies-by-a-window.jpeg?auto=compress&cs=tinysrgb&w=1400',
  minimalPeonies:
    'https://images.pexels.com/photos/11808193/pexels-photo-11808193/free-photo-of-vibrant-pink-peonies-arranged-in-a-white-geometric-vase-on-a-minimal-background.jpeg?auto=compress&cs=tinysrgb&w=1400',
  driedPampas:
    'https://images.unsplash.com/photo-1550054191-d9cc4b82bffc?auto=format&fit=crop&w=1400&q=85',
  goldArchWedding:
    'https://images.unsplash.com/photo-1786125493306-070c11318d48?auto=format&fit=crop&w=1600&q=85',
  candleTable:
    'https://images.unsplash.com/photo-1791394550126-bb4fa4ad7b2e?auto=format&fit=crop&w=1600&q=85',
  giftBoxes:
    'https://images.pexels.com/photos/30828526/pexels-photo-30828526/free-photo-of-arrangement-of-floral-gift-boxes-on-display.jpeg?auto=compress&cs=tinysrgb&w=1400',
  colorGiftBoxes:
    'https://images.pexels.com/photos/30828535/pexels-photo-30828535/free-photo-of-vibrant-floral-arrangements-in-colorful-gift-boxes.jpeg?auto=compress&cs=tinysrgb&w=1400',
  whiteBoxRose:
    'https://images.pexels.com/photos/13977748/pexels-photo-13977748.jpeg?auto=compress&cs=tinysrgb&w=1400',
  floristHands:
    'https://images.pexels.com/photos/7858828/pexels-photo-7858828.jpeg?auto=compress&cs=tinysrgb&w=1400',
  floristStudio:
    'https://images.pexels.com/photos/5414007/pexels-photo-5414007.jpeg?auto=compress&cs=tinysrgb&w=1400',
  boutiqueHandoff:
    'https://images.pexels.com/photos/6764299/pexels-photo-6764299.jpeg?auto=compress&cs=tinysrgb&w=1400',
  boutiqueDisplay:
    'https://images.pexels.com/photos/36171894/pexels-photo-36171894/free-photo-of-colorful-floral-bouquets-in-sunlit-room.jpeg?auto=compress&cs=tinysrgb&w=1400',
  storefront:
    'https://images.pexels.com/photos/15979836/pexels-photo-15979836.jpeg?auto=compress&cs=tinysrgb&w=1400',
  receivingBouquet:
    'https://images.pexels.com/photos/39219369/pexels-photo-39219369/free-photo-of-woman-receiving-bouquet-of-flowers-indoors.jpeg?auto=compress&cs=tinysrgb&w=1400',
};

export const CATEGORIES: { slug: CategorySlug; label: string }[] = [
  { slug: 'all', label: 'All Creations' },
  { slug: 'roses', label: 'Garden Roses' },
  { slug: 'orchids', label: 'Orchids' },
  { slug: 'hatboxes', label: 'Velvet Hatboxes' },
  { slug: 'peonies', label: 'Seasonal Peonies' },
  { slug: 'centerpieces', label: 'Tablescapes' },
  { slug: 'preserved', label: 'Preserved' },
];

export const RIBBON_COLORS = [
  { name: 'Ivory Raw Silk', hex: '#F3EDE3' },
  { name: 'Rosella Plum', hex: '#5E2331' },
  { name: 'Burnished Brass', hex: '#B5935A' },
  { name: 'Velvet Obsidian', hex: '#1A1513' },
];

const STANDARD_SIZES: ProductSize[] = [
  { label: 'Classic', stems: '24 Stems', priceAdd: 0, dimensions: 'H 42 × W 36 cm' },
  { label: 'Grand', stems: '40 Stems', priceAdd: 360, dimensions: 'H 54 × W 48 cm' },
  { label: 'Royal', stems: '65 Stems', priceAdd: 890, dimensions: 'H 68 × W 62 cm' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'rsl-01',
    slug: 'serenade-de-difc',
    name: 'Sérénade de DIFC',
    arabicName: 'سيريناد',
    subtitle: 'Blush Garden Roses & Ivory Ranunculus',
    category: 'roses',
    price: 780,
    image: IMAGES.pinkWhiteRoses,
    gallery: [IMAGES.pinkWhiteRoses, IMAGES.peachRoses, IMAGES.floristHands],
    badge: 'Signature',
    featured: true,
    description:
      'Hand-tied inside our Gate Village studio using fragrant O’Hara blush roses, crisp Dutch white ranunculus, and trailing silver eucalyptus. Wrapped in heavy cotton tissue and finished with raw silk ribbon and a wax-sealed card.',
    notes: ['Pink O’Hara Garden Rose', 'Ivory Clooney Ranunculus', 'Champagne Lisianthus', 'Silver Dollar Eucalyptus'],
    origin: 'Flown chilled from Aalsmeer, Netherlands & Cayambe, Ecuador',
    vaseIncluded: false,
    careTips: [
      'Trim stems diagonally by 2 cm every 48 hours using clean floral shears.',
      'Refresh with chilled filtered water away from direct Dubai sunlight and AC vents.',
      'Remove submerged foliage to keep water crystalline and fragrant.',
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'rsl-02',
    slug: 'al-qasr-white-orchid',
    name: 'Al Qasr Phalaenopsis',
    arabicName: 'أوركيد القصر',
    subtitle: 'Triple-Spike Sculptural White Orchid',
    category: 'orchids',
    price: 1150,
    image: IMAGES.whiteOrchid,
    gallery: [IMAGES.whiteOrchid, IMAGES.heroArch, IMAGES.driedPampas],
    badge: 'Atelier Piece',
    featured: true,
    description:
      'Architectural elegance designed for Dubai penthouses and private majlis lounges. Three cascading white Phalaenopsis stems rise gracefully from a hand-thrown matte ceramic vessel dressed with preserved pillow moss.',
    notes: ['Cascading White Phalaenopsis', 'Natural Willow Branch', 'Preserved Emerald Moss', 'Matte Ceramic Vessel'],
    origin: 'Cultivated in Noordwijk, Netherlands',
    vaseIncluded: true,
    careTips: [
      'Mist aerial roots lightly twice weekly; water sparingly with 60 ml every 7 days.',
      'Position in bright, indirect daylight inside a climate-controlled room (20–24°C).',
      'Blossoms remain luminous for 8 to 14 weeks with gentle care.',
    ],
    sizes: [
      { label: 'Classic', stems: '3 Cascades', priceAdd: 0, dimensions: 'H 65 × W 42 cm' },
      { label: 'Grand', stems: '5 Cascades', priceAdd: 620, dimensions: 'H 78 × W 56 cm' },
      { label: 'Royal', stems: '8 Cascades', priceAdd: 1450, dimensions: 'H 92 × W 70 cm' },
    ],
  },
  {
    id: 'rsl-03',
    slug: 'velvet-crimson-sonnet',
    name: 'Crimson Sonnet',
    arabicName: 'سونيتا قرمزية',
    subtitle: 'Long-Stemmed Ecuadorian Velvet Roses',
    category: 'roses',
    price: 920,
    image: IMAGES.crimsonRoses,
    gallery: [IMAGES.crimsonRoses, IMAGES.whiteBoxRose, IMAGES.receivingBouquet],
    badge: 'Bestseller',
    featured: true,
    description:
      'Dramatic, deep-bordeaux Explorer and Freedom roses chosen for their thick velvety petals and monumental head size. Composed in a tight Parisian dome that unfolds richly over ten days.',
    notes: ['Explorer Velvet Rose', 'Burgundy Astrantia', 'Dark Plum Scabiosa', 'Raw Silk Ribbon'],
    origin: 'High-altitude volcanic slopes of Cotopaxi, Ecuador',
    vaseIncluded: false,
    careTips: [
      'Place immediately into a deep ceramic or crystal vase filled two-thirds with cool water.',
      'Keep outer guard petals intact for the first 48 hours as they protect the inner bloom.',
      'Add one sachet of Rosella botanical nourishment on day one and day five.',
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'rsl-04',
    slug: 'jumeirah-peony-cloud',
    name: 'Jumeirah Peony Cloud',
    arabicName: 'غيمة الفاوانيا',
    subtitle: 'Sarah Bernhardt Blush Peonies',
    category: 'peonies',
    price: 1280,
    image: IMAGES.windowPeonies,
    gallery: [IMAGES.windowPeonies, IMAGES.minimalPeonies, IMAGES.sunlitBouquets],
    badge: 'Limited Season',
    featured: true,
    description:
      'A breathtaking cloud of ruffled blush peonies arriving semi-closed so the recipient witnesses each silky petal unfurl in morning light. Scented naturally with sweet citrus and honeyed rose notes.',
    notes: ['Sarah Bernhardt Peony', 'Coral Charm Accent', 'White Sweet Pea', 'Hand-blown Glass Option'],
    origin: 'Boutique family farms in Holland & France',
    vaseIncluded: false,
    careTips: [
      'Peonies drink generously — check water level daily and top up with cool water.',
      'Gently wipe any sweet nectar from outer buds with a warm damp cotton cloth.',
      'Display in cooler rooms overnight to extend peak bloom longevity.',
    ],
    sizes: [
      { label: 'Classic', stems: '18 Stems', priceAdd: 0, dimensions: 'H 44 × W 40 cm' },
      { label: 'Grand', stems: '30 Stems', priceAdd: 540, dimensions: 'H 52 × W 50 cm' },
      { label: 'Royal', stems: '50 Stems', priceAdd: 1280, dimensions: 'H 62 × W 60 cm' },
    ],
  },
  {
    id: 'rsl-05',
    slug: 'the-difc-hatbox',
    name: 'Maison Velvet Hatbox',
    arabicName: 'صندوق المخمل',
    subtitle: 'Couture Brass-Stamped Floral Coffer',
    category: 'hatboxes',
    price: 860,
    image: IMAGES.giftBoxes,
    gallery: [IMAGES.giftBoxes, IMAGES.colorGiftBoxes, IMAGES.whiteBoxRose],
    badge: 'Signature Gift',
    featured: true,
    description:
      'Our iconic keepsake presentation box crafted in heavyweight suede-touch board and finished with gold foil cresting. Filled with densely sculpted garden roses hydrated by our zero-foam eco botanical reservoir.',
    notes: ['Champagne Vendela Rose', 'Blush Spray Rose', 'Ivory Hydrangea', 'Velvet Keepsake Box'],
    origin: 'Assembled daily at Rosella DIFC Atelier',
    vaseIncluded: true,
    careTips: [
      'Pour 80 ml of chilled water delicately into the center every other morning.',
      'Avoid wetting the velvet lid or brass emblem lettering.',
      'Repurpose the keepsake hatbox afterwards for scarves, jewelry, or stationery.',
    ],
    sizes: [
      { label: 'Classic', stems: '20–25 Blooms', priceAdd: 0, dimensions: 'Ø 22 × H 24 cm' },
      { label: 'Grand', stems: '38–42 Blooms', priceAdd: 420, dimensions: 'Ø 28 × H 28 cm' },
      { label: 'Royal', stems: '65+ Blooms', priceAdd: 980, dimensions: 'Ø 35 × H 32 cm' },
    ],
  },
  {
    id: 'rsl-06',
    slug: 'mirage-amber-centerpiece',
    name: 'Mirage Candlelit Table',
    arabicName: 'سراب المائدة',
    subtitle: 'Low Architectural Dining Centerpiece',
    category: 'centerpieces',
    price: 1490,
    image: IMAGES.heroArch,
    gallery: [IMAGES.heroArch, IMAGES.candleTable, IMAGES.goldArchWedding],
    badge: 'Host Edit',
    featured: true,
    description:
      'Engineered to sit gracefully below eye level so dinner conversation flows uninterrupted across the table. Abundant ivory blooms paired with antique brass beeswax taper candles create an unforgettable evening atmosphere.',
    notes: ['Ivory Garden Roses', 'White Delphinium', 'Trailing Jasmine', '4 Beeswax Taper Candles'],
    origin: 'Bespoke table architecture crafted in Dubai',
    vaseIncluded: true,
    careTips: [
      'Trim taper candle wicks to 5 mm before lighting for a calm drip-free flame.',
      'Lightly mist blossoms four hours before guests arrive for crisp garden vitality.',
      'We gladly collect vessels for reuse on Emirates Hills and Palm Jumeirah orders.',
    ],
    sizes: [
      { label: 'Classic', stems: '60 cm Length', priceAdd: 0, dimensions: 'L 60 × W 32 × H 22 cm' },
      { label: 'Grand', stems: '95 cm Length', priceAdd: 780, dimensions: 'L 95 × W 38 × H 25 cm' },
      { label: 'Royal', stems: '140 cm Runner', priceAdd: 1650, dimensions: 'L 140 × W 42 × H 28 cm' },
    ],
  },
  {
    id: 'rsl-07',
    slug: 'desert-atelier-preserved',
    name: 'Sable & Silk Preserved',
    arabicName: 'رمال وحرير',
    subtitle: 'Sculptural Dried & Preserved Botanicals',
    category: 'preserved',
    price: 690,
    image: IMAGES.driedPampas,
    gallery: [IMAGES.driedPampas, IMAGES.sunlitBouquets, IMAGES.whiteOrchid],
    description:
      'Sun-bleached desert minimalism inspired by the dunes outside Al Marmoom. Featherlight pampas, translucent lunaria, and preserved eucalyptus styled permanently inside a textured stoneware vessel.',
    notes: ['Bleached Pampas Plumes', 'Ivory Lunaria', 'Preserved Ruscus', 'Stoneware Vessel'],
    origin: 'Sustainably preserved botanicals from Spain & Italy',
    vaseIncluded: true,
    careTips: [
      'Keep strictly dry and away from bathrooms or outdoor coastal humidity.',
      'Dust delicately with a soft feather brush or cool hairdryer on lowest setting.',
      'Retains sculptural beauty effortlessly for 2–4 years.',
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'rsl-08',
    slug: 'peach-solstice-roses',
    name: 'Solstice Peach Bouquet',
    arabicName: 'شروق الخوخ',
    subtitle: 'Juliet Peach & Apricot Garden Roses',
    category: 'roses',
    price: 840,
    image: IMAGES.peachRoses,
    gallery: [IMAGES.peachRoses, IMAGES.pinkWhiteRoses, IMAGES.floristStudio],
    description:
      'Luminous peach and warm honey tones echoing golden hour across the Arabian Gulf. Crafted from prized David Austin Juliet roses layered with buttery apricot carnations and soft airy greenery.',
    notes: ['David Austin Juliet Rose', 'Kahala Apricot Rose', 'Warm Ranunculus', 'Gold Wax Seal'],
    origin: 'Aalsmeer Auction & Kenya Highland Estates',
    vaseIncluded: false,
    careTips: [
      'Give stems a fresh angled cut under running cool water upon arrival.',
      'Display near diffused daylight to accentuate velvety peach undertones.',
      'Change water every second day for up to 10 days of fragrance.',
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'rsl-09',
    slug: 'sculptural-peony-vessel',
    name: 'Atelier Geometric Peonies',
    arabicName: 'تحفة الفاوانيا',
    subtitle: 'Pink Peonies in Matte White Vessel',
    category: 'peonies',
    price: 980,
    image: IMAGES.minimalPeonies,
    gallery: [IMAGES.minimalPeonies, IMAGES.windowPeonies, IMAGES.boutiqueDisplay],
    description:
      'Modern gallery restraint meets lush floral abundance. Crisp architectural geometry grounds exuberant pink peony domes for contemporary offices, dressing rooms, and artful living spaces.',
    notes: ['Monsieur Jules Elie Peony', 'Matte Porcelain Vase', 'Hand-trimmed Foliage'],
    origin: 'Seasonal import from Loire Valley & Holland',
    vaseIncluded: true,
    careTips: [
      'Top up the opaque vessel daily to keep the dense peony stems submerged.',
      'Enjoy natural scent progression from fresh citrus to soft rose musk.',
    ],
    sizes: [
      { label: 'Classic', stems: '15 Stems + Vase', priceAdd: 0, dimensions: 'H 38 × W 32 cm' },
      { label: 'Grand', stems: '25 Stems + Vase', priceAdd: 480, dimensions: 'H 46 × W 42 cm' },
      { label: 'Royal', stems: '40 Stems + Vase', priceAdd: 980, dimensions: 'H 54 × W 50 cm' },
    ],
  },
  {
    id: 'rsl-10',
    slug: 'signature-solitaire-coffer',
    name: 'Noir & Rouge Gift Box',
    arabicName: 'هدية روج',
    subtitle: 'Single Stem Forever Rose & Keepsake Box',
    category: 'hatboxes',
    price: 420,
    image: IMAGES.whiteBoxRose,
    gallery: [IMAGES.whiteBoxRose, IMAGES.giftBoxes, IMAGES.crimsonRoses],
    description:
      'An understated gesture of timeless refinement. A flawless long-stemmed velvet rose presented atop an ivory linen ribbon coffer, accompanied by hand-lettered calligraphy on cotton rag stock.',
    notes: ['Grade-AAA Velvet Rose', 'Ivory Ribbon Coffer', 'Custom Calligraphy Card'],
    origin: 'Cotopaxi Ecuadorian Estate',
    vaseIncluded: true,
    careTips: [
      'Hydrate stem end delicately inside the concealed water vial before display.',
      'Perfect for romantic notes, VIP welcome suites, and private dining tables.',
    ],
    sizes: [
      { label: 'Classic', stems: 'Single Solitaire', priceAdd: 0, dimensions: 'L 32 × W 14 cm' },
      { label: 'Grand', stems: 'Trio Presentation', priceAdd: 240, dimensions: 'L 38 × W 20 cm' },
      { label: 'Royal', stems: 'Dozen Coffer', priceAdd: 580, dimensions: 'L 54 × W 28 cm' },
    ],
  },
  {
    id: 'rsl-11',
    slug: 'majlis-evening-edit',
    name: 'Majlis Candlelit Edition',
    arabicName: 'مجموعة المجلس',
    subtitle: 'Complete Ballroom-Scale Table Composition',
    category: 'centerpieces',
    price: 2250,
    image: IMAGES.candleTable,
    gallery: [IMAGES.candleTable, IMAGES.heroArch, IMAGES.goldArchWedding],
    badge: 'Bespoke',
    description:
      'Designed for private villa majlis gatherings, Ramadan Iftar hosting, and celebratory dinners across Dubai. Includes three interconnected botanical arrangements with brass votives and crystal hurricane sleeves.',
    notes: ['Ivory Garden Roses', 'White Hydrangea', 'Olive & Eucalyptus', 'Brass Votive Trio'],
    origin: 'Installed by Rosella white-glove event stylists',
    vaseIncluded: true,
    careTips: [
      'Includes complimentary placement by our stylist team within Dubai city limits.',
      'Vessels remain yours or can be refreshed weekly via Private Subscription.',
    ],
    sizes: [
      { label: 'Classic', stems: 'Table of 8', priceAdd: 0, dimensions: '3 Modular Pieces' },
      { label: 'Grand', stems: 'Table of 14', priceAdd: 1150, dimensions: '5 Modular Pieces' },
      { label: 'Royal', stems: 'Gala Table of 24', priceAdd: 2400, dimensions: 'Full Estate Runner' },
    ],
  },
  {
    id: 'rsl-12',
    slug: 'palais-color-edition',
    name: 'Palais Garden Boxes',
    arabicName: 'حدائق القصر',
    subtitle: 'Curated Hatbox Collection Trio',
    category: 'hatboxes',
    price: 1620,
    image: IMAGES.colorGiftBoxes,
    gallery: [IMAGES.colorGiftBoxes, IMAGES.giftBoxes, IMAGES.sunlitBouquets],
    description:
      'Three harmonious floral hatboxes composed for monumental gifting, Eid celebrations, bridal mornings, and luxury brand launches across the UAE. Presented on a gilded delivery pedestal.',
    notes: ['Seasonal Couture Stems', 'Trio Keepsake Boxes', 'Satin Ribbon Wrap', 'Same-Day Concierge'],
    origin: 'Handcrafted to order at Rosella DIFC',
    vaseIncluded: true,
    careTips: [
      'Keep each box away from direct window heat and top up with 60 ml chilled water every 48 hours.',
    ],
    sizes: [
      { label: 'Classic', stems: 'Trio Petite', priceAdd: 0, dimensions: '3 × Ø 18 cm' },
      { label: 'Grand', stems: 'Trio Signature', priceAdd: 680, dimensions: '3 × Ø 24 cm' },
      { label: 'Royal', stems: 'Quintet Gallery', priceAdd: 1480, dimensions: '5 × Mixed Heights' },
    ],
  },
];

export const EVENTS_SHOWCASE: EventShowcase[] = [
  {
    id: 'ev-1',
    title: 'Ivory Archway Ceremony',
    venue: 'Bulgari Resort Dubai',
    type: 'Couture Wedding',
    year: '2026',
    stems: '14,000+ Stems',
    image: IMAGES.goldArchWedding,
    description:
      'A sculptural circular gold floral sanctuary veiled in ivory garden roses, cascading orchids, and white delphiniums overlooking Jumeirah Bay at sunset.',
  },
  {
    id: 'ev-2',
    title: 'Candlelit Glasshouse Banquet',
    venue: 'Atlantis The Royal',
    type: 'Private Gala Dinner',
    year: '2026',
    stems: '8,500+ Stems',
    image: IMAGES.candleTable,
    description:
      'Mirror-topped banquet tables lined with low cloud-like rose runners and over 400 hand-poured beeswax tapers casting golden reflections into the night.',
  },
  {
    id: 'ev-3',
    title: 'Soirée of White Blooms',
    venue: 'Armani Hotel, Burj Khalifa',
    type: 'Luxury Brand Launch',
    year: '2025',
    stems: '6,200+ Stems',
    image: IMAGES.heroArch,
    description:
      'Monochromatic architectural plinths celebrating quiet minimalism for a Parisian haute-parfumerie debut high above Downtown Dubai.',
  },
  {
    id: 'ev-4',
    title: 'The Atelier Floral Table',
    venue: 'Emirates Hills Villa',
    type: 'Private Residence Hosting',
    year: '2026',
    stems: '3,800+ Stems',
    image: IMAGES.sunlitBouquets,
    description:
      'Seasonal Mediterranean florals flowing organically across limestone courtyards and sunlit dining loggias for an intimate weekend celebration.',
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'j-1',
    slug: 'art-of-scent-layering-dubai-homes',
    title: 'The Art of Scent Layering: Pairing Oud, Amber & Garden Roses',
    category: 'Interior Styling',
    readTime: '5 min read',
    date: 'November 2026',
    image: IMAGES.windowPeonies,
    excerpt:
      'How Dubai’s finest residences weave living floral fragrance with smoky bakhoor, bergamot, and sunlit limestone textures.',
    quote:
      'A room remembers fragrance long before it recalls the silhouette of the sofa or the tone of the plaster.',
    paragraphs: [
      'In the arid brilliance of Dubai, fragrance acts as architecture’s invisible twin. While western floral styling often treats scent as an accidental gift, Middle Eastern hospitality has always elevated aroma into a ceremonial welcome.',
      'At Rosella, we pair intensely fragrant David Austin O’Hara roses and white jasmine vines with subtle botanical placements beside warm bakhoor trays. The honeyed top notes of fresh petals soften resinous oud, creating an atmospheric harmony that feels neither heavy nor fleeting.',
      'When arranging fragrant stems inside climate-controlled rooms, position them away from direct AC supply grilles. Cool, still air allows essential oils to hover delicately across the dining table and entryway throughout the evening.',
    ],
  },
  {
    id: 'j-2',
    slug: 'inside-our-zero-foam-floral-architecture',
    title: 'Zero-Foam Craft: Inside Rosella’s Sustainable Mechanics',
    category: 'Atelier Craft',
    readTime: '4 min read',
    date: 'October 2026',
    image: IMAGES.floristHands,
    excerpt:
      'Why our master florists retired synthetic floral foam in favor of reusable brass kenzans, chicken-wire lattices, and natural moss.',
    quote:
      'True luxury never harms the soil that grew the stem. Precision mechanics allow flowers to breathe, drink, and dance naturally.',
    paragraphs: [
      'Traditional event floristry relied heavily on single-use phenolic foam bricks—convenient for hurried installations, yet deeply harsh on both stem hydration and the surrounding environment.',
      'Every Rosella centerpiece, ballroom arch, and velvet hatbox is constructed using traditional Japanese kenzan pin-frogs, hand-shaped wire armatures, and biodegradable moisture vessels. Not only does this honor the ecology of our farms in Ecuador and Holland, it yields radically livelier, airier silhouettes.',
      'Because stems drink pure, unrestricted water rather than struggling through dense resin, clients consistently report arrangements remaining crisp three to five days longer in Dubai residences.',
    ],
  },
  {
    id: 'j-3',
    slug: 'designing-candlelit-dinner-tables',
    title: 'Candlelight & Proportion: Designing an Unforgettable Majlis Table',
    category: 'Entertaining',
    readTime: '6 min read',
    date: 'September 2026',
    image: IMAGES.candleTable,
    excerpt:
      'From low eye-line sightlines to taper height rhythm, our senior stylists reveal the rules behind serene evening tablescapes.',
    quote:
      'Great table flowers never interrupt a laugh or obscure a glance—they simply soften the horizon between guests.',
    paragraphs: [
      'When hosting an intimate dinner for eight or a grand celebration for forty, proportion matters far more than sheer volume. Keep primary floral mounds below 26 centimeters in height so every guest remains visibly connected across the linen.',
      'Introduce vertical elegance through slim, hand-dipped beeswax taper candles rather than tall dense vases. Flickering flames at varying elevations bring organic shimmer to cutlery, crystal rims, and soft rose petals alike.',
      'Finally, embrace asymmetry. Pairing one lush focal runner with smaller bud-vase clusters creates effortless movement resembling a living garden unfolding down the table.',
    ],
  },
  {
    id: 'j-4',
    slug: 'ecuador-to-difc-cold-chain-journey',
    title: 'From Volcanic Slopes to DIFC: The 48-Hour Cold-Chain Journey',
    category: 'Provenance',
    readTime: '5 min read',
    date: 'August 2026',
    image: IMAGES.peachRoses,
    excerpt:
      'Tracing how our long-stemmed Explorer and Juliet roses travel at a hushed 2°C from Cotopaxi highlands directly to your doorstep.',
    quote:
      'Freshness is not a miracle—it is quiet choreography measured in single degrees and minutes.',
    paragraphs: [
      'Ecuador’s equatorial highlands offer nearly twelve hours of crisp sunlight every single day of the year, producing garden roses with extraordinary stem strength, petal counts exceeding sixty layers, and deep saturated pigment.',
      'Harvested at dawn while sugar reserves peak, stems are immediately chilled, graded by hand, and flown directly into Dubai’s temperature-controlled cargo sanctuary before dawn breaks over the skyline.',
      'Within forty-eight hours of leaving the mountain farm, those blooms are hydrated inside Rosella’s marble conditioning vault in Gate Village, ready to be sculpted exclusively to your commission.',
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Rosella transformed our wedding reception at Bulgari Resort into an architectural dream. Guests still speak about the scent of ivory roses greeting them along the seafront arch.',
    author: 'Amira Al-Mansoori',
    role: 'Private Bride · Jumeirah Bay Island',
  },
  {
    quote:
      'Unrivaled taste, discreet punctuality, and flowers that genuinely endure a full two weeks. Their weekly DIFC residence subscription has become a non-negotiable ritual for our home.',
    author: 'Henrik & Nadia Lindqvist',
    role: 'Art Collectors · Palm Jumeirah',
  },
  {
    quote:
      'For every haute-joaillerie preview we host in Dubai, Rosella understands restraint and luxury instantly. Their velvet hatboxes leave an indelible impression on our VIP clientele.',
    author: 'Camille Laurent',
    role: 'Regional Director · Parisian Maison, Dubai',
  },
];

export const DUBAI_VENUES = [
  'Burj Al Arab Jumeirah',
  'Bulgari Resort Dubai',
  'Atlantis The Royal',
  'Armani Hotel Dubai',
  'Four Seasons Resort Jumeirah',
  'One&Only The Palm',
  'DIFC Gate Village Galleries',
  'Emirates Hills Private Estates',
];

export const DELIVERY_ZONES = [
  { area: 'DIFC & Downtown Dubai', window: '90 Minutes Express', fee: 'Complimentary over AED 850' },
  { area: 'Jumeirah & City Walk', window: '2 Hours Same-Day', fee: 'Complimentary over AED 850' },
  { area: 'Palm Jumeirah & Dubai Marina', window: '2–3 Hours Same-Day', fee: 'Complimentary over AED 850' },
  { area: 'Emirates Hills & Arabian Ranches', window: '3 Hours Scheduled', fee: 'Complimentary over AED 850' },
  { area: 'Abu Dhabi & Sharjah VIP', window: 'Next-Day Chilled Van', fee: 'AED 180 Flat Concierge' },
];
