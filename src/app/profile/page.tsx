
"use client";

import { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking, useAuth } from '@/firebase';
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
  LogOut, 
  Sparkles,
  Mail,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);

  const profileRef = useMemoFirebase(() => {
    if (!user || !db) return null;
    return doc(db, 'users', user.uid, 'profile', user.uid);
  }, [db, user?.uid]);

  const { data: profileData, isLoading: isProfileLoading } = useDoc(profileRef);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    if (profileData) {
      setFormData({
        fullName: profileData.fullName || '',
        phone: profileData.phone || '',
        address: profileData.address || ''
      });
    }
  }, [profileData]);

  if (isUserLoading || (user && isProfileLoading)) {
    return (
      <div className="container mx-auto px-4 py-24 text-center flex flex-col items-center gap-6">
        <Sparkles className="w-16 h-16 animate-pulse text-accent" />
        <p className="font-headline text-2xl">Accessing your luxury suite...</p>
      </div>
    );
  }

  // Auth gate handled by home page, but direct access to profile without user redirects home
  if (!user) {
    useEffect(() => {
      window.location.href = '/';
    }, []);
    return null;
  }

  const handleUpdateProfile = () => {
    if (!profileRef || !user) return;
    setDocumentNonBlocking(profileRef, {
      ...formData,
      id: user.uid,
      updatedAt: new Date().toISOString(),
      createdAt: profileData?.createdAt || new Date().toISOString()
    }, { merge: true });
    setIsEditing(false);
    toast({ title: "Profile Updated", description: "Your luxury details have been saved." });
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 space-y-16">
      <div className="flex flex-col md:flex-row gap-10 items-start md:items-center justify-between border-b pb-12 border-primary/5">
        <div className="flex items-center gap-8">
          <Avatar className="w-32 h-32 border-4 border-white shadow-2xl">
            <AvatarImage src={user.photoURL || undefined} />
            <AvatarFallback className="bg-primary text-primary-foreground text-4xl font-headline">
              {formData.fullName?.charAt(0) || user.email?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-2">
            <h1 className="text-5xl font-headline font-bold">{formData.fullName || 'Valued Member'}</h1>
            <p className="text-xl text-muted-foreground font-light">{user.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" className="rounded-2xl h-12 px-8 font-bold border-primary/20" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Discard Changes' : 'Edit Boutique Profile'}
          </Button>
          <Button variant="ghost" className="rounded-2xl h-12 px-8 font-bold text-destructive hover:bg-destructive/10" onClick={() => signOut(auth)}>
            Secure Sign Out
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-12">
        <TabsList className="bg-secondary/50 p-2 rounded-[2rem] h-16 w-full md:w-auto flex gap-2">
          <TabsTrigger value="overview" className="flex-1 md:flex-none rounded-2xl px-12 text-lg">My Suite</TabsTrigger>
          <TabsTrigger value="orders" className="flex-1 md:flex-none rounded-2xl px-12 text-lg">Acquisitions</TabsTrigger>
          <TabsTrigger value="wishlist" className="flex-1 md:flex-none rounded-2xl px-12 text-lg">The Vault</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card className="border-none shadow-sm rounded-[3rem] overflow-hidden">
            <CardHeader className="bg-secondary/20 p-10">
              <CardTitle className="font-headline text-3xl">Suite Details</CardTitle>
              <CardDescription className="text-lg">Update your preferred contact and shipping coordinates.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <Label className="opacity-60 uppercase text-xs font-bold tracking-widest">Full Legal Name</Label>
                  <Input value={formData.fullName} disabled={!isEditing} className="h-14 rounded-2xl bg-secondary/20 border-none px-6 text-lg" onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <Label className="opacity-60 uppercase text-xs font-bold tracking-widest">Private Phone</Label>
                  <Input value={formData.phone} disabled={!isEditing} className="h-14 rounded-2xl bg-secondary/20 border-none px-6 text-lg" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label className="opacity-60 uppercase text-xs font-bold tracking-widest">Primary Shipping Residence</Label>
                  <Input value={formData.address} disabled={!isEditing} className="h-14 rounded-2xl bg-secondary/20 border-none px-6 text-lg" onChange={(e) => setFormData({...formData, address: e.target.value})} />
                </div>
              </div>
              {isEditing && (
                <Button className="rounded-2xl px-16 h-14 text-xl shadow-xl hover:scale-105 transition-transform" onClick={handleUpdateProfile}>
                  Save Updates
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card className="border-none shadow-sm py-32 text-center space-y-8 rounded-[3rem]">
            <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mx-auto border border-primary/5">
              <Package className="w-12 h-12 opacity-30 text-primary" />
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-headline font-bold">No Acquisitions Found</h3>
              <p className="text-xl text-muted-foreground max-w-sm mx-auto font-light">Your collection is waiting to be curated. Explore our latest pieces.</p>
            </div>
            <Link href="/products">
              <Button size="lg" className="rounded-2xl h-14 px-12 text-lg">Explore Boutique</Button>
            </Link>
          </Card>
        </TabsContent>

        <TabsContent value="wishlist">
          <Card className="border-none shadow-sm py-32 text-center space-y-8 rounded-[3rem]">
            <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mx-auto border border-primary/5">
              <Heart className="w-12 h-12 opacity-30 text-primary" />
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-headline font-bold">Your Vault is Empty</h3>
              <p className="text-xl text-muted-foreground max-w-sm mx-auto font-light">Reserve the pieces you admire for future acquisition.</p>
            </div>
            <Link href="/products">
              <Button size="lg" className="rounded-2xl h-14 px-12 text-lg">Browse The Catalog</Button>
            </Link>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
