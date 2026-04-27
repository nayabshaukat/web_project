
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
    return (dbProducts && dbProducts.length > 0) ? dbProducts : PRODUCTS;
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

  if (!user || !adminData) {
    return (
      <div className="container mx-auto px-4 py-24 text-center space-y-8">
        <div className="w-20 h-20 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-headline font-bold">Access Restricted</h1>
          <p className="text-muted-foreground max-w-sm mx-auto">
            This area is reserved for boutique administrators. Please sign in with an authorized account.
          </p>
        </div>
        <Link href="/profile">
          <Button className="rounded-xl px-8 h-12">Go to Login</Button>
        </Link>
      </div>
    );
  }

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
    updateDocumentNonBlocking(docRef, editingProduct);
    setIsEditDialogOpen(false);
    setEditingProduct(null);
    toast({ title: "Product Updated", description: `${editingProduct.name} has been updated successfully.` });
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
      toast({ title: "Catalog Synced", description: `Added ${addedCount} products to Firestore.` });
    } else {
      toast({ title: "Already Synced", description: "All products are already in Firestore." });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-headline font-bold">Lumina Command Center</h1>
          <p className="text-muted-foreground">Manage your luxury inventory and track boutique performance.</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <Button variant="outline" size="lg" className="flex-1 md:flex-none gap-2 rounded-xl" onClick={handleSeedData}>
            <RefreshCw className="w-4 h-4" /> Sync Mock Catalog
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="flex-1 md:flex-none gap-2 rounded-xl">
                <Plus className="w-4 h-4" /> Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Luxury Item</DialogTitle>
                <DialogDescription>Enter the details for the new product to add it to the catalog.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Name</Label>
                  <Input id="name" placeholder="Item name" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="category" className="text-right">Category</Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">Price ($)</Label>
                  <Input id="price" type="number" placeholder="0.00" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => toast({ title: "Success", description: "New product added to catalog." })}>Save Product</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-8" onValueChange={setActiveTab}>
        <TabsList className="bg-secondary/50 p-1 rounded-2xl h-14 w-full md:w-auto grid grid-cols-3 md:flex gap-1">
          <TabsTrigger value="overview" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Overview
          </TabsTrigger>
          <TabsTrigger value="products" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Inventory
          </TabsTrigger>
          <TabsTrigger value="orders" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Orders
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <ShoppingBag className="w-4 h-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">$124,531.89</div>
                <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                  <ArrowUpRight className="w-3 h-3" /> +12.5% from last month
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                <Users className="w-4 h-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">+4,230</div>
                <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                  <ArrowUpRight className="w-3 h-3" /> +8.1% from last month
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Monthly Orders</CardTitle>
                <ClipboardList className="w-4 h-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">842</div>
                <p className="text-xs text-muted-foreground mt-1">Average $148 per order</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Stock Value</CardTitle>
                <Package className="w-4 h-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">${(productList?.reduce((acc, p) => acc + (p.price * (p.stock || 0)), 0) || 0).toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">{productList?.length || 0} unique references</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
            <Card className="lg:col-span-4 border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline">Sales Analytics</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px] sm:h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Bar dataKey="total" radius={[4, 4, 0, 0]}>
                      {revenueData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === revenueData.length - 1 ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="lg:col-span-3 border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {[
                    { user: 'Isabella Ross', amount: '+$2,499.00', status: 'Shipped', initials: 'IR' },
                    { user: 'Liam Thorne', amount: '+$124.00', status: 'Pending', initials: 'LT' },
                    { user: 'Sofia Vergara', amount: '+$580.00', status: 'Processing', initials: 'SV' },
                    { user: 'Noah James', amount: '+$2,100.00', status: 'Delivered', initials: 'NJ' },
                    { user: 'Emma Stone', amount: '+$32.00', status: 'Delivered', initials: 'ES' },
                  ].map((order, i) => (
                    <div key={i} className="flex items-center">
                      <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-xs font-medium">
                        {order.initials}
                      </div>
                      <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{order.user}</p>
                        <p className="text-xs text-muted-foreground">{order.status}</p>
                      </div>
                      <div className="ml-auto font-medium text-sm">{order.amount}</div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-6 text-accent">View all transactions</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="font-headline">Product Inventory</CardTitle>
                <CardDescription>Manage your product images, prices, and stock levels.</CardDescription>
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
                        <th className="text-left py-4 font-medium">Stock</th>
                        <th className="text-right py-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-secondary/20 transition-colors">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg overflow-hidden relative bg-secondary">
                                {p.imageUrl ? (
                                  <img src={p.imageUrl} alt={p.name} className="object-cover w-full h-full" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                    <ImageIcon className="w-4 h-4" />
                                  </div>
                                )}
                              </div>
                              <span className="font-medium">{p.name}</span>
                            </div>
                          </td>
                          <td className="py-4"><Badge variant="outline">{p.category}</Badge></td>
                          <td className="py-4 font-medium">${p.price.toLocaleString()}</td>
                          <td className="py-4">
                            <span className={(p.stock || 0) < 10 ? "text-destructive font-bold" : ""}>
                              {p.stock || 0} units
                            </span>
                          </td>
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
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-destructive hover:text-destructive"
                                onClick={() => handleDelete(p.id)}
                              >
                                <Trash2 className="w-4 h-4" />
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

        <TabsContent value="orders">
          <Card className="border-none shadow-sm py-20 text-center space-y-4">
            <ClipboardList className="w-12 h-12 mx-auto text-muted-foreground/50" />
            <h3 className="text-xl font-headline font-bold">Order Management Coming Soon</h3>
            <p className="text-muted-foreground max-w-xs mx-auto text-sm">We are currently integrating the real-time fulfillment tracker.</p>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Product Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Luxury Item</DialogTitle>
            <DialogDescription>Modify the details of this item in your boutique collection. Changes are saved to your database.</DialogDescription>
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
                <Label htmlFor="edit-category" className="text-right">Category</Label>
                <Select 
                  value={editingProduct.category} 
                  onValueChange={(val) => setEditingProduct({ ...editingProduct, category: val })}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-price" className="text-right">Price ($)</Label>
                <Input 
                  id="edit-price" 
                  type="number" 
                  value={editingProduct.price} 
                  onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                  className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-image" className="text-right">Image URL</Label>
                <Input 
                  id="edit-image" 
                  value={editingProduct.imageUrl} 
                  onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })}
                  className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <div className="col-start-2 col-span-3 flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-lg overflow-hidden border bg-secondary flex-shrink-0">
                    {editingProduct.imageUrl ? (
                      <img src={editingProduct.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">Live preview of your custom image URL.</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button type="submit" onClick={handleUpdateProduct}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
