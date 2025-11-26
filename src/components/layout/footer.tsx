import Link from 'next/link';
import { MountainSnow } from 'lucide-react';

export function AppFooter() {
  return (
    <footer className="bg-background border-t border-primary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className='md:col-span-1'>
                <div className="flex items-center gap-2 mb-4">
                  <MountainSnow className="text-primary" />
                  <span className="font-headline text-xl font-bold">Exotic Escapes</span>
                </div>
                <p className="text-sm text-foreground/60">Curated luxury travel packages from Europe to the world's most breathtaking destinations.</p>
            </div>
            <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-semibold mb-4 text-primary tracking-wider">Quick Links</h4>
                    <div className="flex flex-col space-y-3 text-sm">
                        <Link href="/" className="text-foreground/80 hover:text-primary transition-colors">Home</Link>
                        <Link href="/destinations" className="text-foreground/80 hover:text-primary transition-colors">All Packages</Link>
                        <Link href="/travel-style-quiz" className="text-foreground/80 hover:text-primary transition-colors">AI Travel Quiz</Link>
                         <Link href="/why-choose-us" className="text-foreground/80 hover:text-primary transition-colors">Why Choose Us</Link>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold mb-4 text-primary tracking-wider">Support</h4>
                     <div className="flex flex-col space-y-3 text-sm">
                        <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">Contact Us</Link>
                        <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">FAQ</Link>
                    </div>
                </div>
                 <div>
                    <h4 className="font-semibold mb-4 text-primary tracking-wider">Legal</h4>
                     <div className="flex flex-col space-y-3 text-sm">
                        <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">Privacy Policy</Link>
                    </div>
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
