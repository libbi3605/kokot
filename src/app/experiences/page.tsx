
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { getExperiences } from '@/lib/experiences';
import { ArrowRight, Star } from 'lucide-react';

export default function ExperiencesPage() {
  const experiences = getExperiences();
  
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] w-full flex flex-col items-center justify-center text-white bg-primary/90">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 text-center p-4">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold mb-4 drop-shadow-2xl">
          Signature Experiences
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/90 mb-8 drop-shadow-lg">
          Beyond destinations, we craft moments that last a lifetime.
        </p>
        <Button asChild size="lg" className="font-bold tracking-wider text-lg bg-background text-foreground hover:bg-background/90">
          <Link href="/destinations">Explore Destinations</Link>
        </Button>
      </div>
    </section>

      <main>
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary tracking-wide">Unforgettable Moments</h2>
              <p className="text-lg text-foreground/70">
                These are not just activities; they are immersive chapters of your personal travel story, designed to create memories you'll cherish forever.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {experiences.map((experience) => (
                <Card key={experience.id} className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-2">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl text-primary">
                       <Link href={`/destinations/${experience.destinationSlug}`}>{experience.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-foreground/70">{experience.description}</p>
                  </CardContent>
                  <CardFooter className='bg-card'>
                     <Button asChild variant="link" className="p-0 text-primary">
                        <Link href={`/destinations/${experience.destinationSlug}`}>
                            View Package Details <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                     </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
