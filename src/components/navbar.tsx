
"use client";

import Link from 'next/link';
import { ShoppingBag, User, Search, Menu, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/cart-context';
import { useUser } from '@/firebase';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Navbar() {
  const { totalItems } = useCart();
  const { user } = useUser();

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-xl border-b border-primary/5">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between gap-8">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full"><Menu className="w-6 h-6" /></Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] rounded-r-[2rem]">
              <div className="flex flex-col gap-8 mt-16 px-4">
                <Link href="/" className="text-4xl font-headline font-bold text-primary">Lumina</Link>
                {user && (
                  <>
                    <Link href="/products?category=Jewelry" className="text-xl font-medium hover:text-accent transition-colors">Jewelry</Link>
                    <Link href="/products?category=Makeup" className="text-xl font-medium hover:text-accent transition-colors">Makeup</Link>
                    <Link href="/products?category=Accessories" className="text-xl font-medium hover:text-accent transition-colors">Accessories</Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-primary-foreground group-hover:rotate-12 transition-transform shadow-xl">
            <Sparkles className="w-7 h-7" />
          </div>
          <span className="text-3xl font-headline font-bold tracking-tight hidden sm:inline-block">Lumina</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-[0.1em]">
          {user && (
            <>
              <Link href="/products?category=Jewelry" className="hover:text-primary transition-all">Jewelry</Link>
              <Link href="/products?category=Makeup" className="hover:text-primary transition-all">Makeup</Link>
              <Link href="/products?category=Accessories" className="hover:text-primary transition-all">Accessories</Link>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-6">
          {user && (
            <div className="hidden lg:flex relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search the collection..." 
                className="pl-12 w-64 bg-secondary/50 border-none rounded-full h-11 focus-visible:ring-1 focus-visible:ring-primary transition-all focus:w-80"
              />
            </div>
          )}
          
          <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full h-12 w-12 hover:bg-secondary">
            <Heart className="w-6 h-6" />
          </Button>
          
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-secondary">
              <User className="w-6 h-6" />
            </Button>
          </Link>

          {user && (
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative rounded-full h-12 w-12 hover:bg-secondary">
                <ShoppingBag className="w-6 h-6" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-6 w-6 flex items-center justify-center p-0 bg-accent text-accent-foreground border-2 border-background font-bold text-xs">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
