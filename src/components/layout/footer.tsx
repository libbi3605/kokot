import Link from 'next/link';

export function AppFooter() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <h3 className="font-headline text-lg font-bold mb-4">Exotic Escapes</h3>
                <p className="text-sm text-muted-foreground">Curated luxury travel packages from Europe to the world's most breathtaking destinations.</p>
            </div>
            <div>
                <h4 className="font-semibold mb-3">Quick Links</h4>
                <div className="flex flex-col space-y-2 text-sm">
                    <Link href="/" className="text-muted-foreground hover:text-primary">Home</Link>
                    <Link href="/destinations" className="text-muted-foreground hover:text-primary">All Packages</Link>
                    <Link href="/travel-style-quiz" className="text-muted-foreground hover:text-primary">AI Travel Quiz</Link>
                     <Link href="/why-choose-us" className="text-muted-foreground hover:text-primary">Why Choose Us</Link>
                </div>
            </div>
            <div>
                <h4 className="font-semibold mb-3">Support</h4>
                 <div className="flex flex-col space-y-2 text-sm">
                    <Link href="#" className="text-muted-foreground hover:text-primary">Contact Us</Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary">FAQ</Link>
                </div>
            </div>
             <div>
                <h4 className="font-semibold mb-3">Legal</h4>
                 <div className="flex flex-col space-y-2 text-sm">
                    <Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link>
                </div>
            </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Exotic Escapes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
