
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search, Handshake, Plane, Star, Award, Gift, Quote } from 'lucide-react';

import { getDestinations } from '@/lib/destinations';
import { Hero } from '@/components/hero';
import { DestinationCard } from '@/components/destination-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import placeholderData from '@/lib/placeholder-images.json';
import { getExperiences } from '@/lib/experiences';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export default function Home() {
  const destinations = getDestinations();
  const featuredDestinations = destinations.filter(d => ['16', '46', '44'].includes(d.id));
  const quizImage = placeholderData.placeholderImages.find(p => p.id === 'ai-quiz-background');
  const experiences = getExperiences();
  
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

  const testimonials = [
    {
      quote: "Exotic Escapes handled everything for our trip to the Maldives flawlessly. The direct flight from Frankfurt was so convenient, and the resort was paradise on Earth. The attention to detail was impeccable.",
      name: "Hans & Ingrid",
      location: "Munich, Germany",
      avatar: "https://i.pravatar.cc/150?img=1"
    },
    {
      quote: "As a seasoned traveler, I'm usually skeptical of package deals. But Exotic Escapes exceeded all expectations. Our trip to Zambia was perfectly curated, combining luxury with authentic adventure. Truly a five-star experience from Vienna.",
      name: "Valerie Dubois",
      location: "Vienna, Austria",
      avatar: "https://i.pravatar.cc/150?img=2"
    },
    {
      quote: "We used the AI Travel Quiz and it recommended a desert resort in Abu Dhabi. It was a perfect match! We would have never picked it ourselves. The entire process, from booking in Zurich to the experience itself, was seamless.",
      name: "Lars Meier",
      location: "Zurich, Switzerland",
      avatar: "https://i.pravatar.cc/150?img=3"
    },
    {
      quote: "Our family trip to Thailand was a dream come true, thanks to Exotic Escapes. They found the perfect resort with activities for the kids and relaxation for us. A truly unforgettable experience, all arranged from Amsterdam.",
      name: "The Janssen Family",
      location: "Amsterdam, Netherlands",
      avatar: "https://i.pravatar.cc/150?img=4"
    },
    {
      quote: "I booked a solo trip to Sri Lanka through Exotic Escapes. The itinerary was a perfect blend of culture, wellness, and beach time. I felt safe, supported, and completely pampered. Highly recommend for solo female travelers.",
      name: "Sofia Rossi",
      location: "Rome, Italy",
      avatar: "https://i.pravatar.cc/150?img=5"
    },
    {
      quote: "The Royal Livingstone in Zambia was pure magic. Waking up to giraffes grazing outside our window was surreal. Exotic Escapes organized everything, including our direct flights from Berlin. Worth every penny.",
      name: "Jakob Schmidt",
      location: "Berlin, Germany",
      avatar: "https://i.pravatar.cc/150?img=6"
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
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary tracking-wide">Journeys Our Travelers Love</h2>
               <p className="text-lg text-foreground/70">
                Hear from our clients across Europe about their seamless, luxury travel experiences.
              </p>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.name} className="flex flex-col justify-between">
                    <CardHeader className="flex-row gap-4 items-center">
                        <Quote className="w-12 h-12 text-primary/30" />
                        <p className="text-foreground/80 flex-1">"{testimonial.quote}"</p>
                    </CardHeader>
                    <CardContent>
                       <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-bold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                          </div>
                        </div>
                    </CardContent>
                  </Card>
                ))}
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

        <section id="why-us" className="py-20 md:py-32">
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
