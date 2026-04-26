
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Product, useCart } from '@/context/cart-context';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300">
      <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-secondary/20">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          data-ai-hint="product image"
        />
        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <Button 
            variant="secondary" 
            size="icon" 
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            onClick={(e) => {
              e.preventDefault();
              // wishlist logic
            }}
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
        {product.stock < 5 && (
          <Badge variant="destructive" className="absolute bottom-2 left-2">Only {product.stock} left</Badge>
        )}
      </Link>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs font-medium text-accent uppercase tracking-wider">{product.category}</p>
          <div className="flex items-center gap-1 text-xs font-semibold">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            {product.rating}
          </div>
        </div>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-headline font-bold text-lg leading-tight mb-2 hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-muted-foreground text-sm line-clamp-2 h-10 mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold font-headline">${product.price.toLocaleString()}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gap-2 rounded-xl h-11"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
