"use client";

import Link from 'next/link';
import { ShoppingBag, User, Search, Menu, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/cart-context';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Navbar() {
  const { totalItems } = useCart();
  const { user } = useUser();
  const db = useFirestore();

  const adminRef = useMemoFirebase(() => user ? doc(db, 'admins', user.uid) : null, [db, user]);
  const { data: adminData } = useDoc(adminRef);

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon"><Menu className="w-6 h-6" /></Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px]">
              <div className="flex flex-col gap-6 mt-10">
                <Link href="/" className="text-2xl font-headline font-bold text-primary">Lumina</Link>
                <Link href="/products" className="text-lg hover:text-accent transition-colors">All Beauty</Link>
                <Link href="/products?category=Jewelry" className="text-lg hover:text-accent transition-colors">Jewelry</Link>
                <Link href="/products?category=Makeup" className="text-lg hover:text-accent transition-colors">Makeup</Link>
                <Link href="/products?category=Accessories" className="text-lg hover:text-accent transition-colors">Accessories</Link>
                {adminData && (
                  <Link href="/admin" className="text-lg font-bold text-primary flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5" /> Admin Panel
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground group-hover:rotate-12 transition-transform shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="text-2xl font-headline font-bold tracking-tight hidden sm:inline-block">Lumina</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/products?category=Jewelry" className="hover:text-primary transition-colors">Jewelry</Link>
          <Link href="/products?category=Makeup" className="hover:text-primary transition-colors">Makeup</Link>
          <Link href="/products?category=Accessories" className="hover:text-primary transition-colors">Accessories</Link>
          {adminData && (
            <Link href="/admin" className="text-primary font-bold flex items-center gap-1.5 hover:text-primary/80 transition-colors">
              <ShieldCheck className="w-4 h-4" /> Admin
            </Link>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-4">
          <div className="hidden lg:flex relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search elegance..." 
              className="pl-10 w-48 bg-secondary/30 border-none focus-visible:ring-1 focus-visible:ring-primary rounded-full transition-all focus:w-64"
            />
          </div>
          
          <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full">
            <Heart className="w-5 h-5" />
          </Button>
          
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="w-5 h-5" />
            </Button>
          </Link>

          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative rounded-full">
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground border-2 border-background">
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
