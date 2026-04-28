
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Sparkles, Star, ShieldCheck, Heart, Lock } from 'lucide-react';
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
  const { data: dbProducts, isLoading } = useCollection<Product>(productsRef);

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
          <p className="text-muted-foreground font-headline font-medium">Loading your luxury boutique...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center space-y-8">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary">
          <Lock className="w-10 h-10" />
        </div>
        <div className="space-y-4 max-w-lg">
          <h1 className="text-5xl font-headline font-bold">Access Restricted</h1>
          <p className="text-xl text-muted-foreground">Lumina is an exclusive boutique experience. Please sign in or create an account to view our curated collection of gems and beauty.</p>
        </div>
        <Link href="/profile">
          <Button size="lg" className="h-14 px-12 rounded-full text-lg gap-2 shadow-xl">
            Get Started <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-secondary/20">
          <Image
            src={heroImage}
            alt="Hero background"
            fill
            className="object-cover brightness-[0.7] transition-opacity duration-1000"
            priority
            data-ai-hint="luxury banner"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-lg text-white text-sm font-medium">
            <Sparkles className="w-4 h-4 text-accent" />
            Curated Elegance
          </div>
          <h1 className="text-6xl md:text-8xl font-headline font-bold max-w-3xl leading-[1.1]">
            Elegance <span className="italic font-normal text-accent">Redefined</span>.
          </h1>
          <p className="text-xl text-white/80 max-w-xl font-light">
            Exquisite jewelry and professional beauty essentials, tailored for your unique glow.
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
            <p className="text-muted-foreground font-light">Every gem and product is verified for authenticity and ethical sourcing.</p>
          </div>
          <div className="space-y-4">
            <Star className="w-10 h-10 mx-auto text-accent" />
            <h3 className="text-xl font-bold font-headline">Artisan Crafted</h3>
            <p className="text-muted-foreground font-light">Hand-selected pieces from the world's most talented designers.</p>
          </div>
          <div className="space-y-4">
            <Heart className="w-10 h-10 mx-auto text-accent" />
            <h3 className="text-xl font-bold font-headline">Sustainably Made</h3>
            <p className="text-muted-foreground font-light">Commitment to beauty that's kind to the planet and its people.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
