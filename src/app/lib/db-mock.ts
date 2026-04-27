
import { Product } from '@/context/cart-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const CATEGORIES = ["Jewelry", "Makeup", "Skincare", "Fragrance"];

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/600/600`;

export const PRODUCTS: Product[] = [
  {
    id: 'prod1',
    name: 'Celestial Diamond Necklace',
    description: 'A breathtaking 18k white gold necklace featuring a 2-carat ethically sourced brilliant-cut diamond. Perfect for galas and special evenings.',
    price: 2499.99,
    category: 'Jewelry',
    imageUrl: getImage('product-necklace'),
    stock: 5,
    rating: 5.0,
    tags: ['luxury', 'diamond', 'gold']
  },
  {
    id: 'prod2',
    name: 'Velvet Matte Lipstick',
    description: 'Long-lasting, weightless liquid lipstick with a high-pigment matte finish. Infused with rosehip oil for ultimate comfort.',
    price: 32.00,
    category: 'Makeup',
    imageUrl: getImage('product-lipstick'),
    stock: 120,
    rating: 4.8,
    tags: ['beauty', 'lipstick', 'matte']
  },
  {
    id: 'prod3',
    name: 'Pearl Drop Earrings',
    description: 'Elegant Tahitian black pearls suspended from delicate 14k yellow gold hoops. A timeless addition to any collection.',
    price: 450.00,
    category: 'Jewelry',
    imageUrl: getImage('product-earrings'),
    stock: 15,
    rating: 4.9,
    tags: ['pearl', 'classic', 'gold']
  },
  {
    id: 'prod4',
    name: 'Radiance Silk Foundation',
    description: 'A light-to-medium coverage foundation that blurs imperfections and gives a natural luminous glow. Available in 40 shades.',
    price: 58.00,
    category: 'Makeup',
    imageUrl: getImage('product-foundation'),
    stock: 80,
    rating: 4.7,
    tags: ['glow', 'complexion', 'professional']
  },
  {
    id: 'prod5',
    name: 'Enchanted Rose Quartz Ring',
    description: 'Handcrafted silver ring featuring a large, polished rose quartz stone surrounded by tiny sapphires for a romantic touch.',
    price: 299.00,
    category: 'Jewelry',
    imageUrl: getImage('product-ring'),
    stock: 10,
    rating: 4.6,
    tags: ['silver', 'quartz', 'handmade']
  },
  {
    id: 'prod6',
    name: 'Midnight Bloom Palette',
    description: '12 highly pigmented eyeshadow shades ranging from soft rose shimmers to deep velvety mattes. Perfect for smoky eye looks.',
    price: 65.00,
    category: 'Makeup',
    imageUrl: getImage('product-palette'),
    stock: 200,
    rating: 4.9,
    tags: ['eyes', 'colors', 'artistry']
  },
  {
    id: 'prod7',
    name: 'Golden Hour Bangle',
    description: 'A solid 14k gold hammered bangle designed to catch the light from every angle. Minimalist yet sophisticated.',
    price: 899.00,
    category: 'Jewelry',
    imageUrl: getImage('product-bangle'),
    stock: 12,
    rating: 4.5,
    tags: ['gold', 'minimalist', 'handcrafted']
  },
  {
    id: 'prod8',
    name: 'Pure Essence Serum',
    description: 'Highly concentrated Vitamin C serum with hyaluronic acid for intense hydration and a youthful, brightening effect.',
    price: 45.00,
    category: 'Skincare',
    imageUrl: getImage('product-serum'),
    stock: 50,
    rating: 4.8,
    tags: ['vitamin-c', 'hydration', 'skincare']
  },
  {
    id: 'prod9',
    name: 'Ethereal Sapphire Studs',
    description: 'Deep blue sapphires set in polished platinum. These studs are the epitome of understated luxury.',
    price: 1200.00,
    category: 'Jewelry',
    imageUrl: 'https://picsum.photos/seed/sapphire/600/600',
    stock: 8,
    rating: 5.0,
    tags: ['sapphire', 'platinum', 'studs']
  },
  {
    id: 'prod10',
    name: 'Champagne Glow Highlighter',
    description: 'Ultra-fine milled powder that gives skin a glass-like finish. Infused with crushed pearls.',
    price: 42.00,
    category: 'Makeup',
    imageUrl: 'https://picsum.photos/seed/highlighter/600/600',
    stock: 150,
    rating: 4.9,
    tags: ['glow', 'makeup', 'pearls']
  }
];

export const REVIEWS = [
  "Absolutely stunning quality. The diamond sparkles beautifully in person.",
  "The lipstick is so creamy and doesn't dry out my lips. New favorite!",
  "Elegant packaging and the shipping was faster than expected.",
  "The foundation gives such a natural finish, I get compliments every time I wear it.",
  "Love the handcrafted feel of the jewelry. Truly unique pieces."
];
