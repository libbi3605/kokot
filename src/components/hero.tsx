import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import placeholderData from '@/lib/placeholder-images.json';

export function Hero() {
  const heroImage = placeholderData.placeholderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center p-4">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold mb-4 drop-shadow-2xl">
          Your Journey, Perfected.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 dark:text-foreground/80 mb-8 drop-shadow-lg [text-shadow:_0_0_8px_white] dark:[text-shadow:none]">
          Unforgettable destinations. Unparalleled service. All-inclusive luxury packages designed to create memories that last a lifetime.
        </p>
        <Button asChild size="lg" className="font-bold tracking-wider text-lg">
          <Link href="/destinations">Explore Destinations</Link>
        </Button>
      </div>
      <div className="absolute bottom-10 z-10 animate-bounce">
         <ArrowDown className="w-8 h-8 text-white/70" />
      </div>
    </section>
  );
}
