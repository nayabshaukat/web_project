import { Product } from '@/context/cart-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const CATEGORIES = ["Jewelry", "Makeup", "Accessories"];

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/600/600`;

export const PRODUCTS: Product[] = [
  // --- JEWELRY (8) ---
  {
    id: 'prod1',
    name: 'Celestial Diamond Necklace',
    description: 'A breathtaking 18k white gold necklace featuring a 2-carat ethically sourced brilliant-cut diamond.',
    price: 2499.99,
    category: 'Jewelry',
    imageUrl: getImage('product-necklace'),
    stock: 5,
    rating: 5.0,
    tags: ['luxury', 'diamond', 'gold']
  },
  {
    id: 'prod3',
    name: 'Pearl Drop Earrings',
    description: 'Elegant Tahitian black pearls suspended from delicate 14k yellow gold hoops.',
    price: 450.00,
    category: 'Jewelry',
    imageUrl: getImage('product-earrings'),
    stock: 15,
    rating: 4.9,
    tags: ['pearl', 'classic', 'gold']
  },
  {
    id: 'prod5',
    name: 'Enchanted Rose Quartz Ring',
    description: 'Handcrafted silver ring featuring a large, polished rose quartz stone.',
    price: 299.00,
    category: 'Jewelry',
    imageUrl: getImage('product-ring'),
    stock: 10,
    rating: 4.6,
    tags: ['silver', 'quartz', 'handmade']
  },
  {
    id: 'prod7',
    name: 'Royal Gold Bangle',
    description: 'A solid 24k gold plated bangle with intricate hand-engraved floral patterns.',
    price: 890.00,
    category: 'Jewelry',
    imageUrl: getImage('product-bangle'),
    stock: 8,
    rating: 4.9,
    tags: ['gold', 'bangle', 'luxury']
  },
  {
    id: 'prod11',
    name: 'Sapphire Dream Bracelet',
    description: 'Deep blue sapphires set in a flexible platinum tennis chain.',
    price: 1850.00,
    category: 'Jewelry',
    imageUrl: 'https://picsum.photos/seed/sapphire/600/600',
    stock: 4,
    rating: 4.8,
    tags: ['sapphire', 'platinum', 'bracelet']
  },
  {
    id: 'prod12',
    name: 'Emerald Solitaire Pendant',
    description: 'A stunning pear-shaped emerald hanging from a delicate gold micro-chain.',
    price: 1200.00,
    category: 'Jewelry',
    imageUrl: 'https://picsum.photos/seed/emerald/600/600',
    stock: 7,
    rating: 4.7,
    tags: ['emerald', 'pendant', 'gold']
  },
  {
    id: 'prod13',
    name: 'Diamond Stud Earrings',
    description: 'Classic 1-carat total weight diamond studs with secure screw-back settings.',
    price: 950.00,
    category: 'Jewelry',
    imageUrl: 'https://picsum.photos/seed/studs/600/600',
    stock: 25,
    rating: 5.0,
    tags: ['diamond', 'staple', 'gold']
  },
  {
    id: 'prod14',
    name: 'Vintage Amethyst Brooch',
    description: 'Intricate Victorian-style brooch featuring a large amethyst and seed pearls.',
    price: 675.00,
    category: 'Jewelry',
    imageUrl: 'https://picsum.photos/seed/brooch/600/600',
    stock: 2,
    rating: 4.5,
    tags: ['vintage', 'amethyst', 'pearl']
  },

  // --- MAKEUP (8) ---
  {
    id: 'prod2',
    name: 'Velvet Matte Lipstick',
    description: 'Long-lasting, weightless liquid lipstick with a high-pigment matte finish.',
    price: 32.00,
    category: 'Makeup',
    imageUrl: getImage('product-lipstick'),
    stock: 120,
    rating: 4.8,
    tags: ['beauty', 'lipstick', 'matte']
  },
  {
    id: 'prod4',
    name: 'Radiance Silk Foundation',
    description: 'A light-to-medium coverage foundation that blurs imperfections and gives a natural luminous glow.',
    price: 58.00,
    category: 'Makeup',
    imageUrl: getImage('product-foundation'),
    stock: 80,
    rating: 4.7,
    tags: ['glow', 'complexion', 'professional']
  },
  {
    id: 'prod6',
    name: 'Midnight Bloom Eyeshadow Palette',
    description: 'A 12-shade palette featuring deep plums, shimmering golds, and velvet mattes for dramatic looks.',
    price: 65.00,
    category: 'Makeup',
    imageUrl: getImage('product-palette'),
    stock: 45,
    rating: 4.9,
    tags: ['eyes', 'palette', 'shimmer']
  },
  {
    id: 'prod15',
    name: 'Satin Finish Primer',
    description: 'Preps the skin for flawless makeup application with a smoothing, pore-blurring effect.',
    price: 42.00,
    category: 'Makeup',
    imageUrl: 'https://picsum.photos/seed/primer/600/600',
    stock: 60,
    rating: 4.6,
    tags: ['prep', 'smooth', 'complexion']
  },
  {
    id: 'prod16',
    name: 'Golden Glow Highlighter',
    description: 'Champagne-toned pressed powder that catches the light for a celestial radiance.',
    price: 38.00,
    category: 'Makeup',
    imageUrl: 'https://picsum.photos/seed/highlight/600/600',
    stock: 30,
    rating: 4.9,
    tags: ['glow', 'cheeks', 'shimmer']
  },
  {
    id: 'prod17',
    name: 'Precision Ink Eyeliner',
    description: 'Ultra-fine tip liquid eyeliner for sharp, waterproof wings that last all day.',
    price: 28.00,
    category: 'Makeup',
    imageUrl: 'https://picsum.photos/seed/liner/600/600',
    stock: 150,
    rating: 4.7,
    tags: ['eyes', 'black', 'waterproof']
  },
  {
    id: 'prod18',
    name: 'Petal Soft Blush',
    description: 'A buildable cream-to-powder blush that blends seamlessly for a natural flush.',
    price: 34.00,
    category: 'Makeup',
    imageUrl: 'https://picsum.photos/seed/blush/600/600',
    stock: 55,
    rating: 4.8,
    tags: ['cheeks', 'natural', 'soft']
  },
  {
    id: 'prod19',
    name: 'HD Finishing Powder',
    description: 'Translucent setting powder that locks in makeup and eliminates unwanted shine.',
    price: 40.00,
    category: 'Makeup',
    imageUrl: 'https://picsum.photos/seed/powder/600/600',
    stock: 70,
    rating: 4.9,
    tags: ['set', 'matte', 'finish']
  },

  // --- ACCESSORIES (8) ---
  {
    id: 'prod8',
    name: 'Timeless Gold Watch',
    description: 'A classic timepiece with a 24k gold-plated mesh strap and a minimal white dial.',
    price: 1250.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/watch-gold/600/600',
    stock: 12,
    rating: 4.9,
    tags: ['watch', 'gold', 'luxury']
  },
  {
    id: 'prod9',
    name: 'Quilted Leather Clutch',
    description: 'Supple Italian leather clutch with gold hardware and a detachable chain strap.',
    price: 550.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/bag-clutch/600/600',
    stock: 20,
    rating: 4.8,
    tags: ['bag', 'leather', 'evening']
  },
  {
    id: 'prod10',
    name: 'Silk Floral Scarf',
    description: 'Hand-painted 100% mulberry silk scarf featuring a vibrant botanical print.',
    price: 125.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/scarf-silk/600/600',
    stock: 35,
    rating: 4.7,
    tags: ['silk', 'scarf', 'hand-painted']
  },
  {
    id: 'prod20',
    name: 'Structured Leather Tote',
    description: 'Large everyday tote crafted from premium pebbled leather with a spacious interior.',
    price: 895.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/tote/600/600',
    stock: 10,
    rating: 4.9,
    tags: ['bag', 'leather', 'work']
  },
  {
    id: 'prod21',
    name: 'Aviator Sun-Shades',
    description: 'Handcrafted sunglasses with polarized gold-tinted lenses and ultra-light frames.',
    price: 320.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/shades/600/600',
    stock: 18,
    rating: 4.8,
    tags: ['eyewear', 'sun', 'luxury']
  },
  {
    id: 'prod22',
    name: 'Diamond Bezel Watch',
    description: 'A sophisticated ladies watch featuring a genuine diamond-encrusted bezel.',
    price: 2100.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/watch-diamond/600/600',
    stock: 5,
    rating: 5.0,
    tags: ['watch', 'diamond', 'status']
  },
  {
    id: 'prod23',
    name: 'Suede Crossbody Bag',
    description: 'Minimalist crossbody bag in butter-soft suede with a magnetic clasp.',
    price: 425.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/crossbody/600/600',
    stock: 22,
    rating: 4.7,
    tags: ['bag', 'suede', 'casual']
  },
  {
    id: 'prod24',
    name: 'Classic Leather Belt',
    description: 'Timeless leather belt with a polished gold monogram buckle.',
    price: 195.00,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/belt/600/600',
    stock: 40,
    rating: 4.6,
    tags: ['belt', 'leather', 'monogram']
  }
];

export const REVIEWS = [
  "Absolutely stunning quality. The diamond sparkles beautifully in person.",
  "The lipstick is so creamy and doesn't dry out my lips. New favorite!",
  "Elegant packaging and the shipping was faster than expected.",
  "The foundation gives such a natural finish, I get compliments every time I wear it.",
  "Love the handcrafted feel of the jewelry. Truly unique pieces."
];
