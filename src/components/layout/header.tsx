import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MountainSnow } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <MountainSnow className="text-primary" />
          <span className="font-headline text-xl font-bold">Exotic Escapes</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/destinations" className="hover:text-primary transition-colors">Destinations</Link>
          <Link href="/recommendations" className="hover:text-primary transition-colors">AI Recommendations</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
