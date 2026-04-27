import Link from 'next/link';
import { ShoppingBag, Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-xl font-headline font-bold">Lumina</span>
          </Link>
          <p className="text-muted-foreground text-sm">
            Discover your inner glow with our curated collection of fine jewelry and professional cosmetics.
          </p>
          <div className="flex gap-4">
            <Instagram className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-accent transition-colors" />
            <Twitter className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-accent transition-colors" />
            <Facebook className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-accent transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Shop Collections</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/products" className="hover:text-accent transition-colors">All Products</Link></li>
            <li><Link href="/products?category=Jewelry" className="hover:text-accent transition-colors">Jewelry</Link></li>
            <li><Link href="/products?category=Makeup" className="hover:text-accent transition-colors">Makeup</Link></li>
            <li><Link href="/products?category=Accessories" className="hover:text-accent transition-colors">Accessories</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link href="#" className="hover:text-accent transition-colors">Contact</Link></li>
            <li><Link href="#" className="hover:text-accent transition-colors">Sustainability</Link></li>
            <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Newsletter</h4>
          <p className="text-sm text-muted-foreground mb-4">Subscribe for exclusive early access to new collections.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-background border rounded-md px-3 py-2 text-sm flex-1 focus:outline-none focus:ring-1 focus:ring-accent" 
            />
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Lumina Beauty & Gems. All rights reserved.
      </div>
    </footer>
  );
}
