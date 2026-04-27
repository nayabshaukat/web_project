
"use client";

import { useState } from 'react';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User as UserIcon, 
  Package, 
  Heart, 
  Settings, 
  LogOut, 
  ShoppingBag,
  CreditCard,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  if (isUserLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Sparkles className="w-10 h-10 animate-spin mx-auto text-accent mb-4" />
        <p className="font-headline font-medium">Accessing your luxury suite...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto text-muted-foreground">
          <UserIcon className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-headline font-bold">Welcome to Lumina</h1>
        <p className="text-muted-foreground max-w-sm mx-auto">Please sign in to view your profile and manage your orders.</p>
        <Button size="lg" className="rounded-2xl px-8" onClick={() => toast({ title: "Auth Required", description: "Authentication module is being initialized." })}>
          Sign In / Register
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 space-y-12">
      <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
        <div className="flex items-center gap-6">
          <Avatar className="w-24 h-24 border-4 border-background shadow-xl">
            <AvatarImage src={user.photoURL || ''} />
            <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-headline">
              {user.displayName?.charAt(0) || user.email?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h1 className="text-4xl font-headline font-bold">{user.displayName || 'Lumina Guest'}</h1>
            <p className="text-muted-foreground">{user.email}</p>
            <Badge variant="secondary" className="mt-2">Member Since 2024</Badge>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl gap-2" onClick={() => setIsEditing(!isEditing)}>
            <Settings className="w-4 h-4" /> {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
          <Button variant="ghost" className="rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10">
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="bg-secondary/50 p-1 rounded-2xl h-14 w-full md:w-auto grid grid-cols-3 md:flex gap-1">
          <TabsTrigger value="overview" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Overview
          </TabsTrigger>
          <TabsTrigger value="orders" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Orders
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="rounded-xl px-8 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            Wishlist
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline">Personal Information</CardTitle>
                <CardDescription>Update your contact details and shipping preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue={user.displayName || ''} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" defaultValue={user.email || ''} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+1 (555) 000-0000" disabled={!isEditing} />
                  </div>
                </div>
                {isEditing && (
                  <Button className="rounded-xl px-8" onClick={() => {
                    setIsEditing(false);
                    toast({ title: "Profile Updated", description: "Your changes have been saved." });
                  }}>Save Changes</Button>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Primary Address</CardTitle>
                  <MapPin className="w-4 h-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-sm space-y-1">
                    <p className="font-bold">Home</p>
                    <p className="text-muted-foreground">123 Luxury Lane, Suite 100</p>
                    <p className="text-muted-foreground">Beverly Hills, CA 90210</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Default Payment</CardTitle>
                  <CreditCard className="w-4 h-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-sm space-y-1">
                    <p className="font-bold">Visa Ending in 8892</p>
                    <p className="text-muted-foreground">Expires 12/26</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-8">
            <Card className="border-none shadow-sm bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Lumina Rewards</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold font-headline">2,450 pts</div>
                <p className="text-sm opacity-80">You're 550 points away from your next $50 reward voucher.</p>
                <Button variant="secondary" className="w-full rounded-xl">View Benefits</Button>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { event: 'Added to Wishlist', item: 'Celestial Necklace', date: '2 days ago' },
                  { event: 'Order Shipped', item: '#ORD-8821', date: '1 week ago' },
                  { event: 'Profile Updated', item: 'Avatar changed', date: '2 weeks ago' },
                ].map((act, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm border-b last:border-0 pb-3 last:pb-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5" />
                    <div className="flex-1">
                      <p className="font-medium">{act.event}</p>
                      <p className="text-xs text-muted-foreground">{act.item} • {act.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="orders">
          <Card className="border-none shadow-sm py-20 text-center space-y-4">
            <Package className="w-12 h-12 mx-auto text-muted-foreground/50" />
            <h3 className="text-xl font-headline font-bold">No Orders Found</h3>
            <p className="text-muted-foreground max-w-xs mx-auto text-sm">Once you've made a purchase, your order history will appear here for easy tracking.</p>
            <Button variant="outline" className="rounded-xl">Start Shopping</Button>
          </Card>
        </TabsContent>

        <TabsContent value="wishlist">
          <Card className="border-none shadow-sm py-20 text-center space-y-4">
            <Heart className="w-12 h-12 mx-auto text-muted-foreground/50" />
            <h3 className="text-xl font-headline font-bold">Your Wishlist is Empty</h3>
            <p className="text-muted-foreground max-w-xs mx-auto text-sm">Save your favorite jewelry and beauty items to access them later.</p>
            <Button variant="outline" className="rounded-xl">Browse Collection</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
