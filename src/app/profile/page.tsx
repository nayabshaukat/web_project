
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
  Settings, 
  LogOut, 
  Sparkles,
  Mail,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { doc } from 'firebase/firestore';
import { initiateEmailSignUp, initiateEmailSignIn } from '@/firebase/non-blocking-login';
import { signOut } from 'firebase/auth';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const profileRef = useMemoFirebase(() => {
    if (!user || !db) return null;
    return doc(db, 'users', user.uid, 'profile', user.uid);
  }, [db, user?.uid]);

  const adminRef = useMemoFirebase(() => {
    if (!user || !db) return null;
    return doc(db, 'admins', user.uid);
  }, [db, user?.uid]);

  const { data: profileData, isLoading: isProfileLoading } = useDoc(profileRef);
  const { data: adminData } = useDoc(adminRef);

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
      <div className="container mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <Sparkles className="w-12 h-12 animate-pulse text-accent" />
        <p className="font-headline font-medium">Accessing your luxury suite...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-24 flex justify-center">
        <Card className="w-full max-w-md border-none shadow-2xl rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-primary text-primary-foreground text-center py-10">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
              <UserIcon className="w-8 h-8" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold">
              {authMode === 'signin' ? 'Welcome Back' : 'Join Lumina'}
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              {authMode === 'signin' ? 'Sign in to your boutique account' : 'Register for luxury access'}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="name@example.com" 
                    className="pl-10 rounded-xl"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    className="pl-10 rounded-xl"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <Button 
              className="w-full h-12 rounded-xl text-lg font-headline"
              onClick={() => authMode === 'signin' ? initiateEmailSignIn(auth, email, password) : initiateEmailSignUp(auth, email, password)}
            >
              {authMode === 'signin' ? 'Sign In' : 'Create Account'}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              {authMode === 'signin' ? "Need an account?" : "Already have an account?"}{' '}
              <button className="text-primary font-bold hover:underline" onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}>
                {authMode === 'signin' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </CardContent>
        </Card>
      </div>
    );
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

  const handleMakeAdmin = () => {
    if (!user || !db) return;
    setDocumentNonBlocking(doc(db, 'admins', user.uid), {
      id: user.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, { merge: true });
    toast({ title: "Admin Access Granted", description: "You now have access to save correct image URLs." });
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 space-y-12">
      <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
        <div className="flex items-center gap-6">
          <Avatar className="w-24 h-24 border-4 border-white shadow-2xl">
            <AvatarImage src={user.photoURL || undefined} />
            <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-headline">
              {formData.fullName?.charAt(0) || user.email?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-4xl font-headline font-bold">{formData.fullName || 'Member'}</h1>
              {adminData && <Badge className="bg-accent text-accent-foreground rounded-full"><ShieldCheck className="w-3 h-3 mr-1" /> Admin</Badge>}
            </div>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {!adminData && <Button variant="outline" className="rounded-xl gap-2 h-11 border-accent text-accent hover:bg-accent/10" onClick={handleMakeAdmin}>Become Admin</Button>}
          <Button variant="outline" className="rounded-xl gap-2 h-11 border-primary/20" onClick={() => setIsEditing(!isEditing)}>{isEditing ? 'Cancel' : 'Edit Profile'}</Button>
          <Button variant="ghost" className="rounded-xl h-11 text-destructive hover:bg-destructive/10" onClick={() => signOut(auth)}>Sign Out</Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="bg-secondary/50 p-1 rounded-2xl h-14 w-full md:w-auto flex gap-1">
          <TabsTrigger value="overview" className="flex-1 md:flex-none rounded-xl px-8">Overview</TabsTrigger>
          <TabsTrigger value="orders" className="flex-1 md:flex-none rounded-xl px-8">Orders</TabsTrigger>
          <TabsTrigger value="wishlist" className="flex-1 md:flex-none rounded-xl px-8">Wishlist</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden">
            <CardHeader className="bg-secondary/20 p-8"><CardTitle className="font-headline text-2xl">Profile Information</CardTitle></CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="opacity-60 uppercase text-xs font-bold">Full Name</Label>
                  <Input value={formData.fullName} disabled={!isEditing} className="h-12 rounded-xl bg-secondary/10 border-none px-4" onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <Label className="opacity-60 uppercase text-xs font-bold">Phone Number</Label>
                  <Input value={formData.phone} disabled={!isEditing} className="h-12 rounded-xl bg-secondary/10 border-none px-4" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <Label className="opacity-60 uppercase text-xs font-bold">Shipping Address</Label>
                  <Input value={formData.address} disabled={!isEditing} className="h-12 rounded-xl bg-secondary/10 border-none px-4" onChange={(e) => setFormData({...formData, address: e.target.value})} />
                </div>
              </div>
              {isEditing && <Button className="rounded-xl px-12 h-12 shadow-lg" onClick={handleUpdateProfile}>Save Profile Changes</Button>}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card className="border-none shadow-sm py-24 text-center space-y-6 rounded-[2rem]">
            <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto">
              <Package className="w-10 h-10 opacity-20" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-headline font-bold">No acquisitions yet</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">Discover our collection and make your first acquisition.</p>
            </div>
            <Link href="/products">
              <Button variant="outline" className="rounded-xl h-11 px-8 border-primary/20">Explore Boutique</Button>
            </Link>
          </Card>
        </TabsContent>

        <TabsContent value="wishlist">
          <Card className="border-none shadow-sm py-24 text-center space-y-6 rounded-[2rem]">
            <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-10 h-10 opacity-20" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-headline font-bold">Your vault is empty</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">Save the pieces you love for later viewing.</p>
            </div>
            <Link href="/products">
              <Button variant="outline" className="rounded-xl h-11 px-8 border-primary/20">Browse Gems</Button>
            </Link>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
