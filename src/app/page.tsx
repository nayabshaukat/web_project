
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Sparkles, Star, ShieldCheck, Heart, Lock, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { aiProductRecommendations } from '@/ai/flows/ai-product-recommendations-flow';
import { useFirestore, useCollection, useMemoFirebase, useDoc, useUser } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Product } from '@/context/cart-context';
import { PRODUCTS } from '@/app/lib/db-mock';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomePage() {
  const { user, isUserLoading } = useUser();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const db = useFirestore();

  const configRef = useMemoFirebase(() => doc(db, 'siteConfig', 'hero'), [db]);
  const { data: configData } = useDoc(configRef);

  const productsRef = useMemoFirebase(() => collection(db, 'products'), [db]);
  const { data: dbProducts } = useCollection<Product>(productsRef);

  const allProducts = useMemo(() => {
    const merged = [...PRODUCTS];
    if (dbProducts && dbProducts.length > 0) {
      dbProducts.forEach(dbP => {
        const index = merged.findIndex(p => p.id === dbP.id);
        if (index !== -1) {
          merged[index] = { ...merged[index], ...dbP };
        } else {
          merged.push(dbP);
        }
      });
    }
    return merged;
  }, [dbProducts]);

  useEffect(() => {
    async function fetchRecs() {
      if (user && allProducts && allProducts.length > 0) {
        try {
          const res = await aiProductRecommendations({
            availableProductsDetails: allProducts,
            numberOfRecommendations: 4,
          });
          const recIds = new Set(res.recommendedProductIds);
          const filtered = allProducts.filter(p => recIds.has(p.id));
          setRecommendations(filtered.length > 0 ? filtered : allProducts.slice(0, 4));
        } catch (e) {
          setRecommendations(allProducts.slice(0, 4));
        }
      }
    }
    fetchRecs();
  }, [allProducts, user]);

  const getPlaceholder = (id: string, fallback: string) => {
    const found = PlaceHolderImages.find(img => img.id === id);
    return found?.imageUrl || fallback;
  };

  const heroImage = useMemo(() => {
    if (configData?.heroImageUrl) return configData.heroImageUrl;
    return getPlaceholder('hero-jewelry', 'https://picsum.photos/seed/jewelry-hero/1200/600');
  }, [configData]);

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Sparkles className="w-12 h-12 animate-pulse mx-auto text-accent" />
          <p className="text-muted-foreground font-headline font-medium">Accessing the vault...</p>
        </div>
      </div>
    );
  }

  // Authentication Gate
  if (!user) {
    return (
      <div className="min-h-[90vh] flex flex-col items-center justify-center px-4 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary blur-[120px]" />
        </div>

        <div className="max-w-2xl w-full space-y-12 text-center relative z-10">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-secondary/50 border border-primary/10 shadow-inner mb-4">
            <Lock className="w-10 h-10 text-primary" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight">
              Welcome to <span className="text-primary">Lumina</span>
            </h1>
            <p className="text-xl text-muted-foreground font-light max-w-lg mx-auto leading-relaxed">
              Experience the world's most exclusive collection of fine jewelry and professional beauty. Please sign in to enter the boutique.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/profile">
              <Button size="lg" className="h-16 px-12 rounded-2xl text-lg gap-3 shadow-xl bg-primary hover:bg-primary/90">
                Sign In / Sign Up <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-primary/5 max-w-md mx-auto">
            <div className="space-y-1">
              <p className="text-2xl font-bold font-headline">24k</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Gold Purity</p>
            </div>
            <div className="space-y-1 border-x border-primary/5">
              <p className="text-2xl font-bold font-headline">AI</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Expert Care</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold font-headline">100%</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Authentic</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[750px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Hero background"
            fill
            className="object-cover brightness-[0.7] transition-opacity duration-1000"
            priority
            data-ai-hint="luxury banner"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-lg text-white text-sm font-medium">
            <Sparkles className="w-4 h-4 text-accent" />
            Exclusive Member Access
          </div>
          <h1 className="text-6xl md:text-8xl font-headline font-bold max-w-3xl leading-[1.1]">
            Your Glow, <span className="italic font-normal text-accent">Our Passion</span>.
          </h1>
          <p className="text-xl text-white/80 max-w-xl font-light">
            Discover a curated world of artisan-crafted gems and professional beauty essentials.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/products">
              <Button size="lg" className="h-16 px-10 rounded-full gap-3 text-lg bg-accent hover:bg-accent/90 text-white border-none shadow-xl transition-all hover:scale-105 active:scale-95">
                Explore Collection <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AI Smart Picks */}
      <section className="container mx-auto px-4 space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-accent font-bold uppercase tracking-[0.2em] text-xs">
              <Sparkles className="w-4 h-4" />
              Personalized Edit
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Recommended for You</h2>
          </div>
          <Link href="/products" className="text-primary hover:underline flex items-center gap-2 font-semibold group">
            View All Products <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(recommendations.length > 0 ? recommendations : allProducts.slice(0, 4)).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Markers */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-y py-16 border-primary/10">
          <div className="space-y-4">
            <ShieldCheck className="w-10 h-10 mx-auto text-accent" />
            <h3 className="text-xl font-bold font-headline">Certified Quality</h3>
            <p className="text-muted-foreground font-light text-sm">Every gem and product is verified for authenticity and ethical sourcing.</p>
          </div>
          <div className="space-y-4">
            <Star className="w-10 h-10 mx-auto text-accent" />
            <h3 className="text-xl font-bold font-headline">Artisan Crafted</h3>
            <p className="text-muted-foreground font-light text-sm">Hand-selected pieces from the world's most talented designers.</p>
          </div>
          <div className="space-y-4">
            <Heart className="w-10 h-10 mx-auto text-accent" />
            <h3 className="text-xl font-bold font-headline">Sustainably Made</h3>
            <p className="text-muted-foreground font-light text-sm">Commitment to beauty that's kind to the planet and its people.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
