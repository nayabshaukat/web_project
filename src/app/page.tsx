
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Sparkles, Star, ShieldCheck, Heart, Lock, User as UserIcon, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { aiProductRecommendations } from '@/ai/flows/ai-product-recommendations-flow';
import { useFirestore, useCollection, useMemoFirebase, useDoc, useUser, useAuth } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Product } from '@/context/cart-context';
import { PRODUCTS } from '@/app/lib/db-mock';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { initiateEmailSignUp, initiateEmailSignIn } from '@/firebase/non-blocking-login';

export default function HomePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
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

  const heroImage = useMemo(() => {
    if (configData?.heroImageUrl) return configData.heroImageUrl;
    return "https://xwulqssyzctonfhakvrj.supabase.co/storage/v1/object/public/products/Jeweller3.webp";
  }, [configData]);

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Sparkles className="w-12 h-12 animate-pulse text-accent" />
      </div>
    );
  }

  // --- AUTH GATE ---
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary blur-[150px]" />
        </div>

        <Card className="w-full max-w-md border-none shadow-2xl rounded-[2.5rem] overflow-hidden relative z-10">
          <CardHeader className="bg-primary text-primary-foreground text-center py-12">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-xl border border-white/30">
              <Sparkles className="w-10 h-10" />
            </div>
            <CardTitle className="text-4xl font-headline font-bold">Lumina</CardTitle>
            <CardDescription className="text-primary-foreground/90 text-lg mt-2">
              {authMode === 'signin' ? 'Welcome back to the boutique.' : 'Join our exclusive collective.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-10 space-y-8">
            <form onSubmit={(e) => {
              e.preventDefault();
              authMode === 'signin' ? initiateEmailSignIn(auth, email, password) : initiateEmailSignUp(auth, email, password);
            }} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="elegance@example.com" 
                    className="pl-10 h-12 rounded-xl"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10 h-12 rounded-xl"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button 
                type="submit"
                className="w-full h-14 rounded-2xl text-xl font-headline shadow-lg hover:shadow-xl transition-all"
              >
                {authMode === 'signin' ? 'Enter Boutique' : 'Create Access'}
              </Button>
            </form>
            <div className="text-center">
              <button 
                className="text-primary font-bold hover:underline transition-all" 
                onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
              >
                {authMode === 'signin' ? "Don't have an account? Sign Up" : "Already a member? Sign In"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // --- HOME CONTENT ---
  return (
    <div className="space-y-24 pb-24 bg-background">
      <section className="relative h-[800px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Luxury Banner"
            fill
            className="object-cover brightness-[0.7]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white space-y-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl text-white text-sm font-medium tracking-widest uppercase">
            <Sparkles className="w-4 h-4 text-accent" />
            Exclusive Membership Access
          </div>
          <h1 className="text-7xl md:text-9xl font-headline font-bold max-w-4xl leading-tight">
            Elegance <span className="italic font-normal text-accent">Redefined</span>.
          </h1>
          <p className="text-2xl text-white/90 max-w-2xl font-light leading-relaxed">
            Welcome to Lumina. Explore a world where luxury meets precision in every gem and brushstroke.
          </p>
          <div className="flex gap-4 pt-6">
            <Link href="/products">
              <Button size="lg" className="h-16 px-12 rounded-full text-xl gap-3 bg-accent hover:bg-accent/90 border-none shadow-2xl transition-transform hover:scale-105 active:scale-95">
                Explore The Vault <ArrowRight className="w-6 h-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 space-y-16">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-accent font-bold uppercase tracking-[0.3em] text-xs">
              <Sparkles className="w-4 h-4" />
              Your Private Collection
            </div>
            <h2 className="text-5xl md:text-6xl font-headline font-bold">Personalized Picks</h2>
          </div>
          <Link href="/products" className="text-primary hover:underline flex items-center gap-2 font-bold group text-lg">
            View Full Catalog <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {(recommendations.length > 0 ? recommendations : allProducts.slice(0, 4)).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center border-y py-24 border-primary/10">
          <div className="space-y-6">
            <ShieldCheck className="w-12 h-12 mx-auto text-accent" />
            <h3 className="text-2xl font-bold font-headline">Verified Sourcing</h3>
            <p className="text-muted-foreground font-light text-lg">Conflict-free gems and clinical-grade beauty essentials only.</p>
          </div>
          <div className="space-y-6 border-x border-primary/10 px-8">
            <Star className="w-12 h-12 mx-auto text-accent" />
            <h3 className="text-2xl font-bold font-headline">Master Craftsmanship</h3>
            <p className="text-muted-foreground font-light text-lg">Pieces curated from the world's most prestigious artisans.</p>
          </div>
          <div className="space-y-6">
            <Heart className="w-12 h-12 mx-auto text-accent" />
            <h3 className="text-2xl font-bold font-headline">Ethical Beauty</h3>
            <p className="text-muted-foreground font-light text-lg">Committed to sustainable luxury that honors the planet.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
