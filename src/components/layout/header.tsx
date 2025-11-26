import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MountainSnow, Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { cn } from '@/lib/utils';

export function AppHeader() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b border-primary/20">
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-2 group">
          <MountainSnow className="text-primary group-hover:animate-pulse" />
          <span className="font-headline text-2xl font-bold tracking-wider text-foreground">Exotic Escapes</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-foreground/80 hover:text-primary transition-colors duration-300">Home</Link>
          <Link href="/destinations" className="text-foreground/80 hover:text-primary transition-colors duration-300">All Packages</Link>
          <Link href="/travel-style-quiz" className="text-foreground/80 hover:text-primary transition-colors duration-300">AI Travel Quiz</Link>
          <Link href="/why-choose-us" className="text-foreground/80 hover:text-primary transition-colors duration-300">Why Choose Us</Link>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="text-primary"/>
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background/90 backdrop-blur-lg">
              <div className="p-4">
                <nav className="flex flex-col gap-4 text-lg font-medium mt-8">
                    <SheetClose asChild>
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    </SheetClose>
                    <SheetClose asChild>
                        <Link href="/destinations" className="hover:text-primary transition-colors">All Packages</Link>
                    </SheetClose>
                     <SheetClose asChild>
                        <Link href="/travel-style-quiz" className="hover:text-primary transition-colors">AI Travel Quiz</Link>
                    </SheetClose>
                    <SheetClose asChild>
                         <Link href="/why-choose-us" className="hover:text-primary transition-colors">Why Choose Us</Link>
                    </SheetClose>
                </nav>
                <div className="flex flex-col gap-2 mt-8">
                    <SheetClose asChild>
                        <Button variant="ghost" asChild>
                            <Link href="/login">Log In</Link>
                        </Button>
                    </SheetClose>
                     <SheetClose asChild>
                        <Button asChild>
                            <Link href="/signup">Sign Up</Link>
                        </Button>
                    </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  );
}
