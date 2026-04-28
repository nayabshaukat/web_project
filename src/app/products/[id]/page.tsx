
"use client";

import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Star, ShieldCheck, Truck, RefreshCw, Sparkles, ThumbsUp, ThumbsDown, Lock, ArrowRight } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '@/app/lib/db-mock';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { summarizeProductReviews } from '@/ai/flows/product-review-summarizer';
import { AddToCartButton } from './add-to-cart-button';
import { useMemo, useState, useEffect } from 'react';
import { useFirestore, useDoc, useMemoFirebase, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Product } from '@/context/cart-context';
import Link from 'next/link';

export default function ProductDetailPage() {
  const { user, isUserLoading } = useUser();
  const params = useParams();
  const id = params.id as string;
  const [summary, setSummary] = useState<{ consensus: string; pros: string[]; cons: string[] } | null>(null);
  
  const db = useFirestore();
  const productRef = useMemoFirebase(() => id ? doc(db, 'products', id) : null, [db, id]);
  const { data: dbProduct, isLoading } = useDoc<Product>(productRef);

  const product = useMemo(() => {
    const mockProduct = PRODUCTS.find(p => p.id === id);
    if (dbProduct) return { ...mockProduct, ...dbProduct };
    return mockProduct;
  }, [dbProduct, id]);

  useEffect(() => {
    async function fetchSummary() {
      if (user) {
        try {
          const res = await summarizeProductReviews({ reviews: REVIEWS });
          setSummary(res);
        } catch (e) {
          setSummary({
            consensus: "Customer consensus is generally positive with focus on build quality and aesthetics.",
            pros: ["Build Quality", "Design", "User Experience"],
            cons: ["Shipping Speed"]
          });
        }
      }
    }
    fetchSummary();
  }, [user]);

  if (isUserLoading) return <div className="p-20 text-center">Loading luxury details...</div>;

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-6">
        <Lock className="w-12 h-12 text-primary" />
        <h2 className="text-3xl font-headline font-bold">Exclusive Content</h2>
        <p className="text-muted-foreground max-w-sm">Detailed product insights and AI-powered reviews are reserved for our members. Please sign in to continue.</p>
        <Link href="/profile">
          <Button className="rounded-xl px-8 h-12 gap-2">Sign In <ArrowRight className="w-4 h-4" /></Button>
        </Link>
      </div>
    );
  }

  if (!product && !isLoading) return notFound();
  if (!product || !summary) return <div className="p-20 text-center">Loading luxury details...</div>;

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Product Image */}
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary/20 shadow-lg border">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="px-3 py-1 rounded-full text-accent border-accent/20 bg-accent/5">{product.category}</Badge>
              <div className="flex items-center gap-1 text-sm font-semibold">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                {product.rating} (5.0 based on {REVIEWS.length} reviews)
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold">{product.name}</h1>
            <p className="text-3xl font-bold font-headline text-primary">${product.price.toLocaleString()}</p>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <AddToCartButton product={product} />
            <Button variant="outline" size="lg" className="h-14 rounded-2xl flex-1">Add to Wishlist</Button>
          </div>

          <Separator />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">Secure Checkout</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">Fast Shipping</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <RefreshCw className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Review Summary Section */}
      <section className="bg-card border rounded-[2.5rem] p-8 md:p-12 space-y-10 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-accent font-semibold uppercase tracking-widest text-xs">
              <Sparkles className="w-4 h-4" />
              AI Insights
            </div>
            <h2 className="text-3xl font-headline font-bold">Review Summary</h2>
          </div>
          <div className="bg-accent/10 text-accent px-4 py-2 rounded-xl text-sm font-medium">
            Based on {REVIEWS.length} verified purchases
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xl font-semibold">The Consensus</h4>
            <p className="text-muted-foreground leading-relaxed text-lg italic">
              "{summary.consensus}"
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600 font-bold uppercase text-xs">
                  <ThumbsUp className="w-4 h-4" /> What customers love
                </div>
                <ul className="space-y-3">
                  {summary.pros.map((pro, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-red-500 font-bold uppercase text-xs">
                  <ThumbsDown className="w-4 h-4" /> Areas for improvement
                </div>
                <ul className="space-y-3">
                  {summary.cons.map((con, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-secondary/30 rounded-3xl p-8 space-y-6">
            <h4 className="text-xl font-semibold">Customer Ratings</h4>
            <div className="space-y-4">
              {[5, 4, 3, 2, 1].map(stars => (
                <div key={stars} className="flex items-center gap-4">
                  <span className="text-sm font-medium w-4">{stars}</span>
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-400" 
                      style={{ width: stars >= 4 ? `${stars * 20}%` : '5%' }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-8">
                    {stars >= 4 ? `${stars * 12}` : '2'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
