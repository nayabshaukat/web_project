
"use client";

import { useState, useMemo, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES, PRODUCTS } from '@/app/lib/db-mock';
import { ProductCard } from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal, Sparkles, Lock, ArrowRight } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Product } from '@/context/cart-context';
import Link from 'next/link';

function ProductsContent() {
  const { user, isUserLoading } = useUser();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const db = useFirestore();
  const productsRef = useMemoFirebase(() => collection(db, 'products'), [db]);
  const { data: dbProducts, isLoading } = useCollection<Product>(productsRef);

  const productList = useMemo(() => {
    const merged = [...PRODUCTS];
    if (dbProducts) {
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

  const filteredProducts = useMemo(() => {
    return productList.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [productList, search, selectedCategory, sort]);

  if (isUserLoading) return <div className="py-24 text-center">Loading boutique...</div>;

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-6">
        <Lock className="w-12 h-12 text-primary" />
        <h2 className="text-3xl font-headline font-bold">Sign In Required</h2>
        <p className="text-muted-foreground max-w-sm">Please sign in to browse our exclusive collections of jewelry and beauty.</p>
        <Link href="/profile">
          <Button className="rounded-xl px-8 h-12 gap-2">Sign In Now <ArrowRight className="w-4 h-4" /></Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 space-y-10">
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-bold">Product Catalog</h1>
          <p className="text-muted-foreground">Browse our curated collection of luxury essentials.</p>
        </div>

        <div className="flex w-full md:w-auto items-center gap-3">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filter Products</SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-sm">Category</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="all" 
                        checked={selectedCategory === null} 
                        onCheckedChange={() => setSelectedCategory(null)}
                      />
                      <Label htmlFor="all">All Categories</Label>
                    </div>
                    {CATEGORIES.map(cat => (
                      <div key={cat} className="flex items-center space-x-2">
                        <Checkbox 
                          id={cat} 
                          checked={selectedCategory === cat} 
                          onCheckedChange={() => setSelectedCategory(cat)}
                        />
                        <Label htmlFor={cat}>{cat}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm">Sort By</h4>
                  <Select value={sort} onValueChange={setSort}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select sort" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="price-asc">Price: Low to High</SelectItem>
                      <SelectItem value="price-desc">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Top Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {isLoading && productList.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center gap-4">
          <Sparkles className="w-10 h-10 animate-spin text-accent" />
          <p>Accessing the vault...</p>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto text-muted-foreground">
            <Search className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold">No products found</h3>
          <p className="text-muted-foreground max-w-xs mx-auto">Try adjusting your search or filters to find what you're looking for.</p>
          <Button variant="outline" onClick={() => { setSearch(''); setSelectedCategory(null); }}>Clear all filters</Button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-24 text-center">Loading luxury catalog...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
