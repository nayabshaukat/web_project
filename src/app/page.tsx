
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Sparkles, Star, ShieldCheck, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { aiProductRecommendations } from '@/ai/flows/ai-product-recommendations-flow';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Product } from '@/context/cart-context';
import { PRODUCTS } from '@/app/lib/db-mock';

export default function HomePage() {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const db = useFirestore();
  const productsRef = useMemoFirebase(() => collection(db, 'products'), [db]);
  const { data: dbProducts, isLoading } = useCollection<Product>(productsRef);

  // Use DB products if available, fallback to mock products only if DB is empty
  const allProducts = useMemo(() => {
    return (dbProducts && dbProducts.length > 0) ? dbProducts : PRODUCTS;
  }, [dbProducts]);

  useEffect(() => {
    async function fetchRecs() {
      if (allProducts && allProducts.length > 0) {
        try {
          const res = await aiProductRecommendations({
            availableProductsDetails: allProducts,
            numberOfRecommendations: 4,
          });
          // Match by ID but ensure we use the potentially updated object from allProducts
          const recIds = new Set(res.recommendedProductIds);
          setRecommendations(allProducts.filter(p => recIds.has(p.id)));
        } catch (e) {
          setRecommendations(allProducts.slice(0, 4));
        }
      }
    }
    fetchRecs();
  }, [allProducts]);

  const jewelryFeatured = allProducts.filter(p => p.category === 'Jewelry').slice(0, 4);

  const getPlaceholder = (id: string, fallback: string) => {
    return PlaceHolderImages.find(img => img.id === id)?.imageUrl || fallback;
  };

  if (isLoading && (!dbProducts || dbProducts.length === 0)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Sparkles className="w-12 h-12 animate-pulse mx-auto text-accent" />
          <p className="text-muted-foreground font-headline font-medium">Curating your experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={getPlaceholder('hero-jewelry', 'https://picsum.photos/seed/hero-fallback/1200/700')}
            alt="Hero background"
            fill
            className="object-cover brightness-[0.7]"
            priority
            data-ai-hint="luxury jewelry"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-lg text-white text-sm font-medium">
            <Sparkles className="w-4 h-4 text-accent" />
            Curated by AI Artisans
          </div>
          <h1 className="text-6xl md:text-8xl font-headline font-bold max-w-3xl leading-[1.1]">
            Elegance <span className="italic font-normal text-accent">Redefined</span>.
          </h1>
          <p className="text-xl text-white/80 max-w-xl font-light">
            Lumina brings you the world's most exquisite jewelry and professional beauty essentials, personalized for your unique glow.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/products">
              <Button size="lg" className="h-16 px-10 rounded-full gap-3 text-lg bg-accent hover:bg-accent/90 text-white border-none shadow-xl">
                Explore Collection <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/products?category=Jewelry">
              <Button size="lg" variant="outline" className="h-16 px-10 rounded-full text-lg bg-white/5 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm">
                Fine Jewelry
              </Button>
            </Link>
          </div>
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
            <p className="text-muted-foreground font-light">Hand-selected pieces from the world's most talented jewelry designers.</p>
          </div>
          <div className="space-y-4">
            <Heart className="w-10 h-10 mx-auto text-accent" />
            <h3 className="text-xl font-bold font-headline">Sustainably Made</h3>
            <p className="text-muted-foreground font-light">Commitment to beauty that's kind to the planet and its people.</p>
          </div>
        </div>
      </section>

      {/* AI Smart Picks */}
      <section className="container mx-auto px-4 space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-accent font-bold uppercase tracking-[0.2em] text-xs">
              <Sparkles className="w-4 h-4" />
              Personalized Edit
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Recommended for You</h2>
          </div>
          <Link href="/products" className="text-primary hover:underline flex items-center gap-2 font-semibold">
            The Full Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {recommendations.length > 0 ? (
            recommendations.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            allProducts.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>

      {/* Category Showcase */}
      <section className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px]">
        <Link href="/products?category=Jewelry" className="relative rounded-[2.5rem] overflow-hidden group">
          <Image 
            src={getPlaceholder('category-jewelry', 'https://picsum.photos/seed/jewelry-cat/800/400')} 
            alt="Fine Jewelry" 
            fill 
            className="object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.8]" 
            data-ai-hint="gold jewelry"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-12 text-white bg-gradient-to-t from-black/60 to-transparent">
            <h3 className="text-4xl font-headline font-bold mb-3">Timeless Gems</h3>
            <p className="text-white/80 max-w-sm mb-6">Discover masterfully crafted pieces that tell your story.</p>
            <Button variant="secondary" className="w-fit rounded-full px-8">Shop Jewelry</Button>
          </div>
        </Link>
        <Link href="/products?category=Makeup" className="relative rounded-[2.5rem] overflow-hidden group">
          <Image 
            src={getPlaceholder('category-makeup', 'https://picsum.photos/seed/makeup-cat/800/400')} 
            alt="Makeup" 
            fill 
            className="object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.8]" 
            data-ai-hint="makeup cosmetics"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-12 text-white bg-gradient-to-t from-black/60 to-transparent">
            <h3 className="text-4xl font-headline font-bold mb-3">Modern Artistry</h3>
            <p className="text-white/80 max-w-sm mb-6">Professional grade cosmetics for every mood and occasion.</p>
            <Button variant="secondary" className="w-fit rounded-full px-8">Shop Makeup</Button>
          </div>
        </Link>
      </section>

      {/* Featured Jewelry */}
      <section className="container mx-auto px-4 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl font-headline font-bold">Gifts of Radiance</h2>
          <p className="text-muted-foreground font-light">Explore our most-coveted jewelry pieces, perfect for marking life's most precious moments.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {jewelryFeatured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
