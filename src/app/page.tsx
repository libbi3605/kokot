
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search, Handshake, Plane, Star, Award, Gift } from 'lucide-react';

import { getDestinations } from '@/lib/destinations';
import { Hero } from '@/components/hero';
import { DestinationCard } from '@/components/destination-card';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import placeholderData from '@/lib/placeholder-images.json';
import { getExperiences } from '@/lib/experiences';


export default function Home() {
  const destinations = getDestinations();
  const featuredDestinations = destinations.slice(0, 3);
  const quizImage = placeholderData.placeholderImages.find(p => p.id === 'ai-quiz-background');
  
  const countries = [
    "Thailand", "Maldives", "Vietnam", "Cambodia",
    "Sri Lanka", "Indonesia", "Malaysia", "UAE",
    "Qatar", "Oman", "Seychelles", "Mauritius",
    "Mozambique", "Zambia", "China", "India"
  ];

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
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: 'Loyalty Rewards',
      description: 'Our loyalty program grants you access to exclusive offers, upgrades, and unique member-only experiences across our global portfolio.'
    },
    {
      icon: <Gift className="w-8 h-8 text-primary" />,
      title: 'Exclusive Partnerships',
      description: 'We leverage our global partnerships to provide you with privileged access to private events, exclusive tours, and bespoke activities.'
    }
  ];


  return (
    <div className="flex flex-col">
      <Hero />
      
      <main>
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary tracking-wide">Featured Early-Bird Deals</h2>
              <p className="text-lg text-foreground/70">
              Secure your spot in paradise and save. Here's a glimpse of our hand-picked luxury packages available at a special price for a limited time.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredDestinations.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
            <div className="text-center mt-16">
              <Button asChild size="lg" className="font-bold tracking-wider">
                <Link href="/destinations">
                  Explore All Packages <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24 bg-card/50">
          <div className="container mx-auto px-4">
              <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary tracking-wide">Begin Your Journey</h2>
                  <p className="text-lg text-foreground/70">
                      Select a country to discover our exclusive, all-inclusive packages and start planning your next unforgettable escape.
                  </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {countries.sort().map(country => (
                      <Button key={country} variant="outline" asChild className="text-center justify-center border-primary/30 h-16 text-base hover:bg-primary/10">
                          <Link href={`/destinations#${country.toLowerCase().replace(/\s+/g, '-')}`}>
                              {country}
                          </Link>
                      </Button>
                  ))}
              </div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary tracking-wide">Signature Experiences</h2>
              <p className="text-lg text-foreground/70">
                Beyond destinations, we craft moments that last a lifetime. These are a few of the unique experiences that await you.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="group overflow-hidden relative">
                  <img src='https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop' alt='Sailing with Dolphins in the Maldives' style={{width: '100%', height: '384px', objectFit: 'cover'}} className="transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="relative flex flex-col justify-end h-96 p-8 text-white">
                    <h3 className="font-headline text-3xl font-bold mb-2">Sailing with Dolphins in the Maldives</h3>
                    <p className="text-foreground/80">Charter a private yacht and glide alongside playful dolphins as the sun sets over the Indian Ocean. A magical encounter in a breathtaking setting.</p>
                  </div>
                </Card>
                <Card className="group overflow-hidden relative">
                  <img src='https://images.unsplash.com/photo-1601362840424-6993d7a8cb43?w=800&h=600&fit=crop' alt='Jungle Bubble Dome Escape in Thailand' style={{width: '100%', height: '384px', objectFit: 'cover'}} className="transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="relative flex flex-col justify-end h-96 p-8 text-white">
                    <h3 className="font-headline text-3xl font-bold mb-2">Jungle Bubble Dome Escape in Thailand</h3>
                    <p className="text-foreground/80">Spend a night under the stars in a transparent Jungle Bubble Dome, observing rescued elephants in their natural habitat from the comfort of your luxury suite.</p>
                  </div>
                </Card>
                <Card className="group overflow-hidden relative">
                  <img src='https://images.unsplash.com/photo-1596205282570-a73b52453655?w=800&h=600&fit=crop' alt='Desert Dining Under the Stars in Abu Dhabi' style={{width: '100%', height: '384px', objectFit: 'cover'}} className="transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="relative flex flex-col justify-end h-96 p-8 text-white">
                    <h3 className="font-headline text-3xl font-bold mb-2">Desert Dining Under the Stars in Abu Dhabi</h3>
                    <p className="text-foreground/80">Journey into the vast Empty Quarter desert for a private, torch-lit dinner. Experience authentic Bedouin hospitality and cuisine in a truly unforgettable location.</p>
                  </div>
                </Card>
                <Card className="group overflow-hidden relative">
                  <img src='https://images.unsplash.com/photo-1596706240212-03bf4755109b?w=800&h=600&fit=crop' alt='Zambezi River Royal Livingstone Express' style={{width: '100%', height: '384px', objectFit: 'cover'}} className="transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="relative flex flex-col justify-end h-96 p-8 text-white">
                    <h3 className="font-headline text-3xl font-bold mb-2">Zambezi River Royal Livingstone Express</h3>
                    <p className="text-foreground/80">Step aboard a restored steam train for a journey of vintage elegance. Enjoy fine dining as you travel along the Zambezi River, with views of the spray from Victoria Falls.</p>
                  </div>
                </Card>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-card/50">
          <div className="container mx-auto px-4">
              <Card className="overflow-hidden bg-card md:shadow-2xl border-primary/20">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="p-8 md:p-16 text-center md:text-left">
                      <h3 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-primary">Don't Know Where to Go?</h3>
                      <p className="text-foreground/70 mb-8 text-lg">
                          Let our AI Travel Stylist design your perfect holiday. Take our quick quiz to discover your ideal destination and unlock an exclusive, personalized discount on your dream package.
                      </p>
                      <Button asChild size="lg" className="font-bold tracking-wider">
                          <Link href="/travel-style-quiz">
                            Take the AI Travel Style Quiz <ArrowRight className="ml-2" />
                          </Link>
                      </Button>
                    </div>
                    <div className="hidden md:block h-80 md:h-full relative">
                      {quizImage && (
                          <Image
                              src={quizImage.imageUrl}
                              alt={quizImage.description}
                              fill
                              className="object-cover"
                              data-ai-hint={quizImage.imageHint}
                          />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent md:bg-gradient-to-l"></div>
                    </div>
                </div>
              </Card>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary tracking-wide">The Exotic Escapes Difference</h2>
              <p className="text-lg text-foreground/70">
                We believe true luxury is found in the details. It's more than just a trip; it's a perfectly crafted experience designed just for you. From effortless planning to exclusive access, here's what sets us apart.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {whyUsFeatures.map((feature) => (
                <div key={feature.title} className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="font-headline text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
