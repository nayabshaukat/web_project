
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, CreditCard, ShieldCheck, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { useUser } from '@/firebase';

export default function CartPage() {
  const { user, isUserLoading } = useUser();
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (isUserLoading) return <div className="py-24 text-center">Loading your cart...</div>;

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-6">
        <Lock className="w-12 h-12 text-primary" />
        <h2 className="text-3xl font-headline font-bold">Access Denied</h2>
        <p className="text-muted-foreground max-w-sm">Please sign in to access your personal shopping cart and finalize your acquisitions.</p>
        <Link href="/profile">
          <Button className="rounded-xl px-8 h-12">Sign In</Button>
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto text-muted-foreground">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-headline font-bold">Your cart is empty</h1>
        <p className="text-muted-foreground max-w-sm mx-auto">Looks like you haven't added anything to your cart yet. Let's find you some amazing pieces!</p>
        <Link href="/products" className="block">
          <Button size="lg" className="rounded-2xl h-12 px-8">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 space-y-10">
      <div className="flex items-center gap-4">
        <Link href="/products">
          <Button variant="ghost" size="icon" className="rounded-full"><ArrowLeft className="w-5 h-5" /></Button>
        </Link>
        <h1 className="text-4xl font-headline font-bold">Shopping Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <Card key={item.id} className="overflow-hidden border-none bg-card shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="relative w-full sm:w-32 aspect-square rounded-2xl overflow-hidden bg-secondary/20">
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-headline font-bold text-xl">{item.name}</h3>
                        <p className="text-sm text-muted-foreground uppercase tracking-wider">{item.category}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                    <div className="flex justify-between items-end pt-4">
                      <div className="flex items-center border rounded-xl overflow-hidden bg-background">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-10 w-10 rounded-none border-r"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-12 text-center font-medium text-sm">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-10 w-10 rounded-none border-l"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xl font-bold font-headline">${(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-card p-6 sm:p-8 space-y-6 sticky top-24">
            <h3 className="text-2xl font-headline font-bold">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <Separator />
              <div className="flex justify-between text-xl font-bold font-headline">
                <span>Total</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <Link href="/checkout" className="block pt-4">
              <Button className="w-full h-14 rounded-2xl text-lg gap-3">
                Checkout Now <CreditCard className="w-5 h-5" />
              </Button>
            </Link>

            <div className="space-y-4 pt-6 border-t mt-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                Secure Payment Processing
              </div>
              <p>By proceeding, you agree to Lumina's Terms of Service and Privacy Policy.</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
