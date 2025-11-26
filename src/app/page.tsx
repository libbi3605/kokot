import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, Gift, Plane, Sparkles, Handshake, Search, Star } from 'lucide-react';

import { getDestinations } from '@/lib/destinations';
import { Hero } from '@/components/hero';
import { DestinationCard } from '@/components/destination-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import placeholderData from '@/lib/placeholder-images.json';

export default function Home() {
  const destinations = getDestinations();
  const featuredDestinations = destinations.slice(0, 3);
  const quizImage = placeholderData.placeholderImages.find(p => p.id === 'ai-quiz-background');

  const whyUsFeatures = [
    {
      icon: <Star className="w-8 h-8 text-primary" />,
      title: 'Handpicked Resorts & Villas',
      description: 'We don\'t offer everything; we offer the best. Every property is personally vetted to guarantee unparalleled luxury and service.'
    },
    {
      icon: <Handshake className="w-8 h-8 text-primary" />,
      title: '24/7 Concierge Service',
      description: 'From the moment you book, your personal travel concierge is available around the clock to handle every request, big or small.'
    },
    {
      icon: <Plane className="w-8 h-8 text-primary" />,
      title: 'Seamless Travel Arrangements',
      description: 'We manage all flight logistics, including private jet arrangements, ensuring your journey from Germany is as luxurious as your stay.'
    },
    {
      icon: <Search className="w-8 h-8 text-primary" />,
      title: '100% Transparent Pricing',
      description: 'The price you see is the price you pay. Our all-inclusive packages have no hidden fees, covering everything from flights to local experiences.'
    }
  ];

  return (
    <div className="flex flex-col">
      <Hero />
      
      <section className="py-12 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">Featured Early-Bird Deals</h2>
            <p className="text-lg text-muted-foreground">
             Secure your spot in paradise and save. Here's a glimpse of our hand-picked luxury packages available at a special price for a limited time.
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
                Explore All Packages <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-card">
        <div className="container mx-auto px-4">
            <Card className="overflow-hidden bg-background md:shadow-lg">
               <div className="grid md:grid-cols-2 items-center">
                  <div className="p-8 md:p-12 text-center md:text-left">
                     <h3 className="font-headline text-3xl md:text-4xl font-bold mb-4">Don't Know Where to Go?</h3>
                     <p className="text-muted-foreground mb-6 text-lg">
                        Let our AI Travel Stylist design your perfect holiday. Take our quick quiz to discover your ideal destination and unlock an exclusive, personalized discount on your dream package.
                     </p>
                     <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Link href="/travel-style-quiz">
                           Take the AI Travel Style Quiz <ArrowRight className="ml-2" />
                        </Link>
                     </Button>
                  </div>
                  <div className="hidden md:block h-64 md:h-full relative">
                    {quizImage && (
                        <Image
                            src={quizImage.imageUrl}
                            alt={quizImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={quizImage.imageHint}
                        />
                    )}
                     <div className="absolute inset-0 bg-black/20"></div>
                  </div>
               </div>
            </Card>
         </div>
      </section>

      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">The Exotic Escapes Difference</h2>
            <p className="text-lg text-muted-foreground">
              We believe true luxury is found in the details. It's more than just a trip; it's a perfectly crafted experience designed just for you. From effortless planning to exclusive access, here's what sets us apart.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUsFeatures.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
              <Button variant="outline" asChild size="lg">
                  <Link href="/why-choose-us">
                      Learn More About Our Promise
                  </Link>
              </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
