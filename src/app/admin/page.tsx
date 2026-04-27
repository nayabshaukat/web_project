
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  ShoppingBag, 
  Users, 
  Plus, 
  Settings, 
  Package, 
  ArrowUpRight, 
  Search,
  Edit,
  Trash2,
  LayoutDashboard,
  Box,
  ClipboardList,
  Image as ImageIcon,
  Database,
  RefreshCw,
  Lock,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Product } from '@/context/cart-context';
import { useFirestore, useCollection, useMemoFirebase, setDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking, useUser, useDoc } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { PRODUCTS, CATEGORIES } from '@/app/lib/db-mock';
import Link from 'next/link';

const revenueData = [
  { name: 'Jan', total: 4500 },
  { name: 'Feb', total: 5200 },
  { name: 'Mar', total: 4800 },
  { name: 'Apr', total: 6100 },
  { name: 'May', total: 5900 },
  { name: 'Jun', total: 7500 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  // Check if user is an admin
  const adminRef = useMemoFirebase(() => user ? doc(db, 'admins', user.uid) : null, [db, user]);
  const { data: adminData, isLoading: isAdminLoading } = useDoc(adminRef);

  const productsRef = useMemoFirebase(() => collection(db, 'products'), [db]);
  const { data: dbProducts, isLoading: isProductsLoading } = useCollection<Product>(productsRef);

  const productList = useMemo(() => {
    // Merge mock products with database products. Database products (with your edits) take priority.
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
        <p className="font-headline font-medium">Verifying credentials...</p>
      </div>
    );
  }

  // Prototype override: Allow access if user is logged in for testing
  // if (!user || !adminData) { ... }

  const handleDelete = (id: string) => {
    const docRef = doc(db, 'products', id);
    deleteDocumentNonBlocking(docRef);
    toast({ title: "Product Deleted", description: "The item has been removed from inventory." });
  };

  const openEditDialog = (product: Product) => {
    setEditingProduct({ ...product });
    setIsEditDialogOpen(true);
  };

  const handleUpdateProduct = () => {
    if (!editingProduct) return;
    const docRef = doc(db, 'products', editingProduct.id);
    // This saves your custom image URL (e.g., from Supabase) to the database
    setDocumentNonBlocking(docRef, editingProduct, { merge: true });
    setIsEditDialogOpen(false);
    setEditingProduct(null);
    toast({ title: "Product Updated", description: `${editingProduct.name} has been updated with your new image.` });
  };

  const handleSeedData = () => {
    // Only seed missing products to avoid overwriting your manual edits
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
      toast({ title: "Catalog Synced", description: `Added ${addedCount} products to Firestore.` });
    } else {
      toast({ title: "Already Synced", description: "All products are already in Firestore. Your edits are safe." });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-headline font-bold">Lumina Command Center</h1>
          <p className="text-muted-foreground">Manage your luxury inventory. Edits here will show up on the home page.</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <Button variant="outline" size="lg" className="flex-1 md:flex-none gap-2 rounded-xl" onClick={handleSeedData}>
            <RefreshCw className="w-4 h-4" /> Sync Missing Items
          </Button>
        </div>
      </div>

      <Tabs defaultValue="products" className="space-y-8" onValueChange={setActiveTab}>
        <TabsList className="bg-secondary/50 p-1 rounded-2xl h-14 w-full md:w-auto grid grid-cols-2 md:flex gap-1">
          <TabsTrigger value="overview" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Overview
          </TabsTrigger>
          <TabsTrigger value="products" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Inventory
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Stock Value</CardTitle>
                <Package className="w-4 h-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">${(productList?.reduce((acc, p) => acc + (p.price * (p.stock || 0)), 0) || 0).toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">{productList?.length || 0} items in catalog</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="font-headline">Product Inventory</CardTitle>
                <CardDescription>Click the edit icon to change a product's image URL.</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Filter items..." 
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              {isProductsLoading ? (
                <div className="py-20 text-center">Loading luxury inventory...</div>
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
                              <div className="w-10 h-10 rounded-lg overflow-hidden relative bg-secondary">
                                <img src={p.imageUrl} alt={p.name} className="object-cover w-full h-full" />
                              </div>
                              <span className="font-medium">{p.name}</span>
                            </div>
                          </td>
                          <td className="py-4"><Badge variant="outline">{p.category}</Badge></td>
                          <td className="py-4 font-medium">${p.price.toLocaleString()}</td>
                          <td className="py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8"
                                onClick={() => openEditDialog(p)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </div>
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
      </Tabs>

      {/* Edit Product Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Product Details</DialogTitle>
            <DialogDescription>Paste your correct image URL below to save it permanently.</DialogDescription>
          </DialogHeader>
          {editingProduct && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">Name</Label>
                <Input 
                  id="edit-name" 
                  value={editingProduct.name} 
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-image" className="text-right">Image URL</Label>
                <Input 
                  id="edit-image" 
                  value={editingProduct.imageUrl} 
                  placeholder="Paste Supabase URL here..."
                  onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })}
                  className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <div className="col-start-2 col-span-3 flex gap-4 items-center">
                  <div className="w-24 h-24 rounded-lg overflow-hidden border bg-secondary flex-shrink-0">
                    <img src={editingProduct.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs text-muted-foreground italic">Preview of your correct image.</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button type="submit" onClick={handleUpdateProduct}>Save Correct Image</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
