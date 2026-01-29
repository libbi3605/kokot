import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MountainSnow, Menu, ChevronDown } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from '../theme-toggle';

export function AppHeader() {
  return (
    <header className="bg-background/30 backdrop-blur-lg sticky top-0 left-0 right-0 z-40 border-b border-primary/10">
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-2 group">
          <MountainSnow className="text-primary group-hover:animate-pulse" />
          <span className="font-headline text-2xl font-bold tracking-wider text-foreground">Exotic Escapes</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/destinations" className="text-foreground/80 hover:text-primary transition-colors duration-300">Destinations</Link>
          <Link href="/experiences" className="text-foreground/80 hover:text-primary transition-colors duration-300">Experiences</Link>
          <Link href="/merch" className="text-foreground/80 hover:text-primary transition-colors duration-300">Merch</Link>
          <Link href="/compare" className="text-foreground/80 hover:text-primary transition-colors duration-300">Compare</Link>
          <Link href="/#why-us" className="text-foreground/80 hover:text-primary transition-colors duration-300">Loyalty</Link>
          <Link href="/travel-style-quiz" className="text-foreground/80 hover:text-primary transition-colors duration-300">AI Travel Quiz</Link>
          <Link href="/faq" className="text-foreground/80 hover:text-primary transition-colors duration-300">FAQ</Link>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-2">
           <ThemeToggle />
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
           <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="text-primary"/>
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background/90 backdrop-blur-lg">
              <SheetHeader>
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </SheetHeader>
              <div className="p-4">
                <nav className="flex flex-col gap-4 text-lg font-medium mt-8">
                    <SheetClose asChild>
                        <Link href="/destinations" className="hover:text-primary transition-colors">Destinations</Link>
                    </SheetClose>
                     <SheetClose asChild>
                        <Link href="/experiences" className="hover:text-primary transition-colors">Experiences</Link>
                    </SheetClose>
                     <SheetClose asChild>
                        <Link href="/merch" className="hover:text-primary transition-colors">Merch</Link>
                    </SheetClose>
                     <SheetClose asChild>
                        <Link href="/compare" className="hover:text-primary transition-colors">Compare</Link>
                    </SheetClose>
                    <SheetClose asChild>
                         <Link href="/#why-us" className="hover:text-primary transition-colors">Loyalty</Link>
                    </SheetClose>
                    <SheetClose asChild>
                         <Link href="/travel-style-quiz" className="hover:text-primary transition-colors">AI Travel Quiz</Link>
                    </SheetClose>
                    <SheetClose asChild>
                         <Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link>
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
