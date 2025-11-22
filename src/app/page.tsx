import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { getDestinations } from '@/lib/destinations';
import { Hero } from '@/components/hero';
import { DestinationCard } from '@/components/destination-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const destinations = getDestinations();
  const featuredDestinations = destinations.slice(0, 3);

  return (
    <div className="flex flex-col">
      <Hero />
      <section className="py-12 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">Discover Your Next Adventure</h2>
            <p className="text-lg text-muted-foreground">
              At Exotic Escapes, we curate once-in-a-lifetime journeys to the world's most breathtaking destinations. Each package is crafted with an unwavering commitment to luxury, comfort, and unforgettable experiences.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/destinations">
                Explore All Destinations <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-card">
         <div className="container mx-auto px-4">
            <Card className="bg-background border-none shadow-none md:shadow-lg md:border">
               <div className="grid md:grid-cols-2 items-center">
                  <div className="p-8 md:p-12">
                     <h3 className="font-headline text-3xl md:text-4xl font-bold mb-4">Personalized Itinerary, Crafted by AI</h3>
                     <p className="text-muted-foreground mb-6">
                        Let our intelligent travel assistant craft a bespoke itinerary tailored to your unique tastes and desires. Answer a few simple questions and receive a personalized travel plan in moments.
                     </p>
                     <Button asChild size="lg" variant="secondary">
                        <Link href="/recommendations">
                           Get Your AI Recommendation <ArrowRight className="ml-2" />
                        </Link>
                     </Button>
                  </div>
                  <div className="hidden md:block h-full">
                     <div className="bg-primary/10 h-full w-full flex items-center justify-center p-8 rounded-r-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-50"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M18 16.5h.01"/><path d="m22 13-1.4-1.4"/><path d="M15.5 5.5 17 4"/><path d="m3 3 3 3"/><path d="M12 22v-3"/><path d="M4 12H1"/></svg>
                     </div>
                  </div>
               </div>
            </Card>
         </div>
      </section>
    </div>
  );
}
