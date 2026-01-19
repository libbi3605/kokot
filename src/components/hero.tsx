'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import placeholderData from '@/lib/placeholder-images.json';

export function Hero() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());
    const onSelect = (api: CarouselApi) => {
      setCurrent(api.selectedScrollSnap());
    };
    api.on('select', onSelect);

    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  const heroImages = placeholderData.placeholderImages.filter(p => 
    ['hero-1', 'hero-2', 'hero-3', 'hero-4', 'hero-5'].includes(p.id)
  );

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center text-white overflow-hidden">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="absolute inset-0 w-full h-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {heroImages.map((image, index) => (
            <CarouselItem key={image.id}>
              <div className="relative h-screen w-full">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className={cn(
                    'object-cover',
                    index === current && 'animate-kenburns'
                  )}
                  priority={index === 0}
                  data-ai-hint={image.imageHint}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center p-4">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl mb-4 drop-shadow-2xl">
          Your Journey, Perfected.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-white mb-8 drop-shadow-2xl">
          Unforgettable destinations. Unparalleled service. All-inclusive luxury packages designed to create memories that last a lifetime.
        </p>
        <Button asChild size="lg" className="font-bold tracking-wider text-lg text-primary-foreground bg-gradient-to-r from-primary via-secondary to-primary [background-size:200%] animate-background-pan border-0 hover:shadow-2xl hover:shadow-primary/20 transition-shadow duration-300">
          <Link href="/destinations">Explore Destinations</Link>
        </Button>
      </div>
      <div className="absolute bottom-10 z-10 animate-bounce">
         <ArrowDown className="w-8 h-8 text-white/70" />
      </div>
    </section>
  );
}
