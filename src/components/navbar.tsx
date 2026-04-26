
"use client";

import Link from 'next/link';
import { ShoppingBag, User, Search, Menu, Heart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/cart-context';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Navbar() {
  const { totalItems } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon"><Menu className="w-6 h-6" /></Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px]">
              <div className="flex flex-col gap-6 mt-10">
                <Link href="/" className="text-xl font-headline font-bold">AuraCart</Link>
                <Link href="/products" className="text-lg hover:text-accent transition-colors">Shop All</Link>
                <Link href="/products?category=Electronics" className="text-lg hover:text-accent transition-colors">Electronics</Link>
                <Link href="/products?category=Accessories" className="text-lg hover:text-accent transition-colors">Accessories</Link>
                <Link href="/orders" className="text-lg hover:text-accent transition-colors">My Orders</Link>
                <Link href="/admin" className="text-lg font-medium text-primary mt-auto">Admin Panel</Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <span className="text-2xl font-headline font-bold hidden sm:inline-block">AuraCart</span>
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-md relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
          <Input 
            placeholder="Search smart products..." 
            className="pl-10 h-10 bg-secondary/50 border-none focus-visible:ring-1 focus-visible:ring-accent"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Heart className="w-5 h-5" />
          </Button>
          
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </Link>

          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
