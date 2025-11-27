
import Link from 'next/link';
import { MountainSnow, Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

export function AppFooter() {
  return (
    <footer className="bg-card/30 border-t border-primary/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12">
            <div className='col-span-2 md:col-span-2'>
                <div className="flex items-center gap-2 mb-4">
                  <MountainSnow className="text-primary h-8 w-8" />
                  <span className="font-headline text-2xl font-bold">Exotic Escapes</span>
                </div>
                <p className="text-sm text-foreground/60 mb-6">A family-owned legacy from Germany, crafting bespoke luxury travel packages to the world's most breathtaking destinations.</p>
                <div className="flex space-x-4">
                  <Link href="#" className="text-foreground/70 hover:text-primary"><Facebook size={20} /></Link>
                  <Link href="#" className="text-foreground/70 hover:text-primary"><Twitter size={20} /></Link>
                  <Link href="#" className="text-foreground/70 hover:text-primary"><Instagram size={20} /></Link>
                  <Link href="#" className="text-foreground/70 hover:text-primary"><Youtube size={20} /></Link>
                </div>
            </div>

            <div>
                <h4 className="font-semibold mb-4 text-primary tracking-wider uppercase text-sm">About Us</h4>
                <div className="flex flex-col space-y-3 text-sm">
                    <Link href="/why-choose-us" className="text-foreground/80 hover:text-primary transition-colors">Our Difference</Link>
                    <Link href="/why-choose-us" className="text-foreground/80 hover:text-primary transition-colors">Our Story</Link>
                    <Link href="/press" className="text-foreground/80 hover:text-primary transition-colors">Press</Link>
                    <Link href="/blog" className="text-foreground/80 hover:text-primary transition-colors">Blog</Link>
                    <Link href="/careers" className="text-foreground/80 hover:text-primary transition-colors">Careers</Link>
                </div>
            </div>

            <div>
                <h4 className="font-semibold mb-4 text-primary tracking-wider uppercase text-sm">Destinations</h4>
                <div className="flex flex-col space-y-3 text-sm">
                    <Link href="/destinations#thailand" className="text-foreground/80 hover:text-primary transition-colors">Thailand</Link>
                    <Link href="/destinations#maldives" className="text-foreground/80 hover:text-primary transition-colors">Maldives</Link>
                    <Link href="/destinations#uae" className="text-foreground/80 hover:text-primary transition-colors">UAE</Link>
                    <Link href="/destinations#seychelles" className="text-foreground/80 hover:text-primary transition-colors">Seychelles</Link>
                    <Link href="/destinations" className="text-foreground/80 hover:text-primary transition-colors">All Destinations</Link>
                </div>
            </div>

            <div>
                <h4 className="font-semibold mb-4 text-primary tracking-wider uppercase text-sm">For Professionals</h4>
                <div className="flex flex-col space-y-3 text-sm">
                    <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">Travel Agents</Link>
                    <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">Corporate Travel</Link>
                    <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">Gift Cards</Link>
                </div>
            </div>

            <div className='col-span-2 md:col-span-1'>
                <h4 className="font-semibold mb-4 text-primary tracking-wider uppercase text-sm">Newsletter</h4>
                <p className='text-sm text-foreground/60 mb-4'>Sign up for exclusive offers and inspiration.</p>
                <div className="flex w-full max-w-sm items-center space-x-2">
                  <Input type="email" placeholder="Email" className="bg-background/50 border-primary/20" />
                  <Button type="submit" size="icon"><ArrowRight size={16} /></Button>
                </div>
            </div>
        </div>
        <div className="border-t border-primary/10 mt-12 pt-8 text-center">
            <p className="text-sm text-foreground/50">&copy; {new Date().getFullYear()} Exotic Escapes. All rights reserved. A demonstration of luxury.</p>
        </div>
      </div>
    </footer>
  );
}
