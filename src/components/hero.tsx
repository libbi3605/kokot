import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import placeholderData from '@/lib/placeholder-images.json';

export function Hero() {
  const heroImage = placeholderData.placeholderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-white">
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
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-center p-4">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg">
          Your Journey to Luxury Begins Here
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl mb-8 drop-shadow-md">
          Unforgettable destinations. Unparalleled service. Memories that last a lifetime.
        </p>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href="/destinations">Start Exploring</Link>
        </Button>
      </div>
    </section>
  );
}
