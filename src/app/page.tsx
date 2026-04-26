
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PRODUCTS } from '@/app/lib/db-mock';
import { ProductCard } from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { aiProductRecommendations } from '@/ai/flows/ai-product-recommendations-flow';

async function getRecommendedProducts() {
  try {
    const res = await aiProductRecommendations({
      availableProductsDetails: PRODUCTS,
      numberOfRecommendations: 4,
    });
    return PRODUCTS.filter(p => res.recommendedProductIds.includes(p.id));
  } catch (e) {
    return PRODUCTS.slice(0, 4);
  }
}

export default async function HomePage() {
  const recommendations = await getRecommendedProducts();
  const trending = PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={PlaceHolderImages.find(img => img.id === 'hero-tech')?.imageUrl || ''}
            alt="Hero background"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 backdrop-blur-md text-accent text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            AI-Enhanced Experience
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold max-w-2xl leading-tight">
            Next Gen <span className="text-accent">Shopping</span> is Here.
          </h1>
          <p className="text-xl text-gray-300 max-w-xl">
            AuraCart uses smart technology to help you discover products you'll actually love. Quality meet Intelligence.
          </p>
          <div className="flex gap-4 pt-4">
            <Link href="/products">
              <Button size="lg" className="h-14 px-8 rounded-2xl gap-2 text-lg">
                Shop the Drop <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/products?category=Electronics">
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-2xl text-lg bg-white/10 hover:bg-white/20 text-white border-white/20">
                Browse Tech
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl bg-card border shadow-sm flex flex-col items-center text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <Zap className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold">Fast Delivery</h3>
          <p className="text-muted-foreground text-sm">Lightning fast shipping to your doorstep across the globe.</p>
        </div>
        <div className="p-8 rounded-3xl bg-card border shadow-sm flex flex-col items-center text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
            <Sparkles className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold">AI Discovery</h3>
          <p className="text-muted-foreground text-sm">Smart recommendations tailored to your unique style and needs.</p>
        </div>
        <div className="p-8 rounded-3xl bg-card border shadow-sm flex flex-col items-center text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-600">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold">Secure Checkout</h3>
          <p className="text-muted-foreground text-sm">Industry standard encryption and multiple payment options.</p>
        </div>
      </section>

      {/* Smart Recommendations */}
      <section className="container mx-auto px-4 space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-accent font-semibold uppercase tracking-widest text-xs">
              <Sparkles className="w-4 h-4" />
              Smart Picks
            </div>
            <h2 className="text-3xl font-headline font-bold">For You</h2>
          </div>
          <Link href="/products" className="text-accent hover:underline flex items-center gap-1 font-medium">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendations.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Bento */}
      <section className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
        <div className="col-span-1 md:col-span-2 relative rounded-3xl overflow-hidden group">
          <Image src={PlaceHolderImages.find(img => img.id === 'category-electronics')?.imageUrl || ''} alt="Electronics" fill className="object-cover brightness-75 group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
            <h3 className="text-3xl font-headline font-bold mb-2">The Tech Lab</h3>
            <p className="mb-6 max-w-md">Discover next-generation devices designed to power your life.</p>
            <Link href="/products?category=Electronics">
              <Button variant="secondary" className="w-fit gap-2 rounded-xl">Explore Category <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden group">
          <Image src={PlaceHolderImages.find(img => img.id === 'category-accessories')?.imageUrl || ''} alt="Accessories" fill className="object-cover brightness-75 group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
            <h3 className="text-2xl font-headline font-bold mb-2">Elite Accessories</h3>
            <Link href="/products?category=Accessories">
              <Button size="sm" variant="secondary" className="w-fit rounded-lg">Browse</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Items */}
      <section className="container mx-auto px-4 space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-red-500 font-semibold uppercase tracking-widest text-xs">
              <TrendingUp className="w-4 h-4" />
              Hot Right Now
            </div>
            <h2 className="text-3xl font-headline font-bold">Trending Products</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
