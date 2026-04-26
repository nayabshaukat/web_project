
import { Product } from '@/context/cart-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const CATEGORIES = ["Electronics", "Accessories", "Footwear", "Appliances", "Fitness"];

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/600/600`;

export const PRODUCTS: Product[] = [
  {
    id: 'prod1',
    name: 'AuraBook Pro',
    description: 'Ultra-thin sleek laptop with amazing retina display and long-lasting battery life.',
    price: 1299.99,
    category: 'Electronics',
    imageUrl: getImage('product-laptop'),
    stock: 15,
    rating: 4.8,
    tags: ['laptop', 'work', 'premium']
  },
  {
    id: 'prod2',
    name: 'AuraBuds Max',
    description: 'Experience pure sound with noise cancelling wireless headphones that last for days.',
    price: 249.99,
    category: 'Electronics',
    imageUrl: getImage('product-headphones'),
    stock: 50,
    rating: 4.9,
    tags: ['audio', 'wireless', 'music']
  },
  {
    id: 'prod3',
    name: 'AuraWatch Horizon',
    description: 'The smart companion for your wrist. Track health, notifications, and more with elegance.',
    price: 349.99,
    category: 'Accessories',
    imageUrl: getImage('product-watch'),
    stock: 25,
    rating: 4.7,
    tags: ['watch', 'smart', 'health']
  },
  {
    id: 'prod4',
    name: 'AuraPhone 15 Ultra',
    description: 'The ultimate smartphone experience. Revolutionary camera and lightning fast performance.',
    price: 999.99,
    category: 'Electronics',
    imageUrl: getImage('product-phone'),
    stock: 10,
    rating: 4.9,
    tags: ['mobile', 'flagship', 'tech']
  },
  {
    id: 'prod5',
    name: 'AuraCam Mirrorless',
    description: 'Professional quality photography in a compact mirrorless design.',
    price: 1599.99,
    category: 'Electronics',
    imageUrl: getImage('product-camera'),
    stock: 8,
    rating: 4.6,
    tags: ['photography', 'camera', 'pro']
  },
  {
    id: 'prod6',
    name: 'AuraKey Mechanical',
    description: 'Typing perfection. Fully customizable mechanical wireless keyboard with RGB.',
    price: 129.99,
    category: 'Accessories',
    imageUrl: getImage('product-keyboard'),
    stock: 100,
    rating: 4.5,
    tags: ['keyboard', 'pc', 'setup']
  },
  {
    id: 'prod7',
    name: 'AuraStep Runners',
    description: 'Comfortable and stylish running shoes designed for performance.',
    price: 89.99,
    category: 'Footwear',
    imageUrl: 'https://picsum.photos/seed/shoes-runners/600/600',
    stock: 45,
    rating: 4.4,
    tags: ['footwear', 'sports', 'style']
  },
  {
    id: 'prod8',
    name: 'AuraDrip Coffee',
    description: 'Wake up to the perfect brew with our programmable drip coffee maker.',
    price: 59.99,
    category: 'Appliances',
    imageUrl: 'https://picsum.photos/seed/coffee/600/600',
    stock: 30,
    rating: 4.3,
    tags: ['kitchen', 'home', 'coffee']
  }
];

export const REVIEWS = [
  "This product changed the way I work! Highly recommend it.",
  "Decent build quality, but the shipping was a bit slow.",
  "Amazing value for money. The design is sleek and modern.",
  "I've been using this for a month and it still feels brand new.",
  "Best purchase of the year. AuraCart never disappoints!"
];
