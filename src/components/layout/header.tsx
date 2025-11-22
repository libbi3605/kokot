import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MountainSnow, Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"

export function AppHeader() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <MountainSnow className="text-primary" />
          <span className="font-headline text-xl font-bold">Exotic Escapes</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/destinations" className="hover:text-primary transition-colors">All Packages</Link>
          <Link href="/travel-style-quiz" className="hover:text-primary transition-colors">AI Travel Quiz</Link>
          <Link href="/why-choose-us" className="hover:text-primary transition-colors">Why Choose Us</Link>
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
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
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
