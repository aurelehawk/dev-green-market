import Link from 'next/link';
import { Logo } from './Logo';
import { Github, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Freshness delivered to your door.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/markets/products" className="text-muted-foreground hover:text-foreground">All Products</Link></li>
              <li><Link href="/markets/categories" className="text-muted-foreground hover:text-foreground">Categories</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Deals</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">About</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Our Story</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Press</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Instagram size={20} /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Github size={20} /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BioBloom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
