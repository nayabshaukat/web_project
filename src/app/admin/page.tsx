
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Plus, 
  Package, 
  Search,
  Edit,
  RefreshCw,
  Sparkles,
  Image as ImageIcon,
  LayoutDashboard,
  Settings,
  Palette
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Product } from '@/context/cart-context';
import { useFirestore, useCollection, useMemoFirebase, setDocumentNonBlocking, useUser, useDoc } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { PRODUCTS } from '@/app/lib/db-mock';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  // Hero Image State
  const [heroUrlInput, setHeroUrlInput] = useState('');
  const configRef = useMemoFirebase(() => doc(db, 'siteConfig', 'hero'), [db]);
  const { data: configData } = useDoc(configRef);

  useEffect(() => {
    if (configData?.heroImageUrl) {
      setHeroUrlInput(configData.heroImageUrl);
    }
  }, [configData]);

  const adminRef = useMemoFirebase(() => user ? doc(db, 'admins', user.uid) : null, [db, user]);
  const { data: adminData, isLoading: isAdminLoading } = useDoc(adminRef);

  const productsRef = useMemoFirebase(() => collection(db, 'products'), [db]);
  const { data: dbProducts, isLoading: isProductsLoading } = useCollection<Product>(productsRef);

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
    return productList.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [productList, searchQuery]);

  if (isUserLoading || isAdminLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <Sparkles className="w-12 h-12 animate-pulse text-accent" />
        <p className="font-headline font-medium">Verifying luxury credentials...</p>
      </div>
    );
  }

  const openEditDialog = (product: Product) => {
    setEditingProduct({ ...product });
    setIsEditDialogOpen(true);
  };

  const handleUpdateProduct = () => {
    if (!editingProduct) return;
    const docRef = doc(db, 'products', editingProduct.id);
    setDocumentNonBlocking(docRef, editingProduct, { merge: true });
    setIsEditDialogOpen(false);
    setEditingProduct(null);
    toast({ title: "Product Updated", description: `${editingProduct.name} has been updated.` });
  };

  const handleUpdateHero = () => {
    if (!configRef) return;
    setDocumentNonBlocking(configRef, {
      id: 'hero',
      heroImageUrl: heroUrlInput,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    toast({ title: "Branding Updated", description: "The Home Page banner has been updated." });
  };

  const handleSeedData = () => {
    const existingIds = new Set(dbProducts?.map(p => p.id) || []);
    let addedCount = 0;
    
    PRODUCTS.forEach(product => {
      if (!existingIds.has(product.id)) {
        const docRef = doc(db, 'products', product.id);
        setDocumentNonBlocking(docRef, product, { merge: true });
        addedCount++;
      }
    });

    if (addedCount > 0) {
      toast({ title: "Catalog Synced", description: `Added ${addedCount} missing products to your database.` });
    } else {
      toast({ title: "Already Synced", description: "Your custom Supabase images are safe and persistent." });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-headline font-bold text-primary">Lumina Command Center</h1>
          <p className="text-muted-foreground">Manage your jewelry, beauty, and boutique visuals.</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <Button variant="outline" size="lg" className="flex-1 md:flex-none gap-2 rounded-xl border-primary/20" onClick={handleSeedData}>
            <RefreshCw className="w-4 h-4" /> Sync Catalog
          </Button>
        </div>
      </div>

      <Tabs defaultValue="inventory" className="space-y-8" onValueChange={setActiveTab}>
        <TabsList className="bg-secondary/50 p-1 rounded-2xl h-14 w-full md:w-auto grid grid-cols-3 md:flex gap-1">
          <TabsTrigger value="inventory" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2">
            <Package className="w-4 h-4" /> Inventory
          </TabsTrigger>
          <TabsTrigger value="branding" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2">
            <Palette className="w-4 h-4" /> Branding
          </TabsTrigger>
          <TabsTrigger value="overview" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2">
            <LayoutDashboard className="w-4 h-4" /> Stats
          </TabsTrigger>
        </TabsList>

        <TabsContent value="branding" className="space-y-8">
          <Card className="border-none shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Site Branding</CardTitle>
              <CardDescription>Update your Home Page banner and core visuals.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="hero-url">Home Hero Image (Supabase URL)</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="hero-url" 
                      value={heroUrlInput} 
                      onChange={(e) => setHeroUrlInput(e.target.value)}
                      placeholder="https://..."
                      className="rounded-xl"
                    />
                    <Button onClick={handleUpdateHero} className="rounded-xl px-8">Save Hero</Button>
                  </div>
                </div>
                
                <div className="bg-secondary/20 p-6 rounded-2xl space-y-4">
                  <p className="text-sm font-medium">Hero Banner Preview</p>
                  <div className="relative w-full h-[300px] rounded-xl overflow-hidden border bg-background flex items-center justify-center">
                    {heroUrlInput ? (
                      <img src={heroUrlInput} alt="Hero Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center space-y-2">
                        <ImageIcon className="w-12 h-12 mx-auto text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">No image set. Using placeholder.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <Card className="border-none shadow-sm rounded-2xl">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="font-headline text-2xl">Product Inventory</CardTitle>
                <CardDescription>Edit products or update their Supabase images.</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search catalog..." 
                  className="pl-10 rounded-xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              {isProductsLoading ? (
                <div className="py-20 text-center flex flex-col items-center gap-4">
                  <Sparkles className="w-8 h-8 animate-spin text-accent" />
                  <p>Loading catalog...</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-muted-foreground">
                        <th className="text-left py-4 font-medium">Product</th>
                        <th className="text-left py-4 font-medium">Category</th>
                        <th className="text-left py-4 font-medium">Price</th>
                        <th className="text-right py-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-secondary/20 transition-colors">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg overflow-hidden relative bg-secondary flex items-center justify-center">
                                {p.imageUrl ? (
                                  <img src={p.imageUrl} alt={p.name} className="object-cover w-full h-full" />
                                ) : (
                                  <ImageIcon className="w-4 h-4 text-muted-foreground" />
                                )}
                              </div>
                              <span className="font-medium">{p.name}</span>
                            </div>
                          </td>
                          <td className="py-4"><Badge variant="outline" className="rounded-full">{p.category}</Badge></td>
                          <td className="py-4 font-medium">${p.price.toLocaleString()}</td>
                          <td className="py-4 text-right">
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => openEditDialog(p)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overview">
           <Card className="border-none shadow-sm rounded-2xl">
              <CardHeader><CardTitle className="text-sm font-medium">Inventory Overview</CardTitle></CardHeader>
              <CardContent>
                <div className="text-4xl font-bold font-headline">${(productList?.reduce((acc, p) => acc + (p.price * (p.stock || 0)), 0) || 0).toLocaleString()}</div>
                <p className="text-muted-foreground text-sm mt-1">Total market value of current catalog</p>
              </CardContent>
           </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline">Edit Product</DialogTitle>
            <DialogDescription>Update info or paste your Supabase image URL.</DialogDescription>
          </DialogHeader>
          {editingProduct && (
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Product Name</Label>
                <Input 
                  id="edit-name" 
                  value={editingProduct.name} 
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="rounded-xl"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-image">Image URL (Supabase)</Label>
                <Input 
                  id="edit-image" 
                  value={editingProduct.imageUrl || ''} 
                  placeholder="https://..."
                  onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })}
                  className="rounded-xl"
                />
              </div>
              <div className="bg-secondary/20 p-4 rounded-2xl flex gap-4 items-center">
                <div className="w-20 h-20 rounded-xl overflow-hidden border bg-background flex-shrink-0 flex items-center justify-center">
                  {editingProduct.imageUrl ? (
                    <img src={editingProduct.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground italic">Check if your Supabase URL displays correctly here.</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="ghost" className="rounded-xl" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button className="rounded-xl px-8" onClick={handleUpdateProduct}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
