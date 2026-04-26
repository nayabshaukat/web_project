
"use client";

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product, useCart } from '@/context/cart-context';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Button 
      size="lg" 
      className="h-14 rounded-2xl flex-[2] gap-3 text-lg"
      onClick={() => addToCart(product)}
    >
      <ShoppingCart className="w-5 h-5" />
      Add to Cart
    </Button>
  );
}
