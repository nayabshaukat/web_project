import { Product } from '@/context/cart-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const CATEGORIES = ["Jewelry", "Makeup", "Skincare", "Fragrance"];

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/600/600`;

export const PRODUCTS: Product[] = [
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
    id: 'prod2',
    name: 'Velvet Matte Lipstick',
    description: 'Long-lasting, weightless liquid lipstick with a high-pigment matte finish. Infused with rosehip oil.',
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
    description: 'Elegant Tahitian black pearls suspended from delicate 14k yellow gold hoops.',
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
    description: 'A light-to-medium coverage foundation that blurs imperfections and gives a natural luminous glow.',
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
    description: 'Handcrafted silver ring featuring a large, polished rose quartz stone surrounded by tiny sapphires.',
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
    description: '12 highly pigmented eyeshadow shades ranging from soft shimmers to deep velvety mattes.',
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
    description: 'A solid 14k gold hammered bangle designed to catch the light from every angle.',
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
    description: 'Highly concentrated Vitamin C serum with hyaluronic acid for intense hydration and brightening.',
    price: 45.00,
    category: 'Skincare',
    imageUrl: getImage('product-serum'),
    stock: 50,
    rating: 4.8,
    tags: ['vitamin-c', 'hydration', 'skincare']
  }
];

export const REVIEWS = [
  "Absolutely stunning quality. The diamond sparkles beautifully in person.",
  "The lipstick is so creamy and doesn't dry out my lips. New favorite!",
  "Elegant packaging and the shipping was faster than expected.",
  "The foundation gives such a natural finish, I get compliments every time I wear it.",
  "Love the handcrafted feel of the jewelry. Truly unique pieces."
];
