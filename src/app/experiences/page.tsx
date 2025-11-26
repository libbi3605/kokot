'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import placeholderData from '@/lib/placeholder-images.json';
import { AppHeader } from '@/components/layout/header';
import { AppFooter } from '@/components/layout/footer';

export default function ExperiencesPage() {
  const heroImage = placeholderData.placeholderImages.find(p => p.id === 'hero-background');
  const experiences = [
    {
      id: 'experience-1',
      title: 'Sailing with Dolphins in the Maldives',
      description: 'Charter a private yacht and glide alongside playful dolphins as the sun sets over the Indian Ocean. A magical encounter in a breathtaking setting.',
      imageId: 'maldives-dolphins',
    },
    {
      id: 'experience-2',
      title: 'Jungle Bubble Dome Escape in Thailand',
      description: 'Spend a night under the stars in a transparent Jungle Bubble Dome, observing rescued elephants in their natural habitat from the comfort of your luxury suite.',
      imageId: 'thailand-bubble-dome',
    },
    {
      id: 'experience-3',
      title: 'Desert Dining Under the Stars in Abu Dhabi',
      description: 'Journey into the vast Empty Quarter desert for a private, torch-lit dinner. Experience authentic Bedouin hospitality and cuisine in a truly unforgettable location.',
      imageId: 'uae-desert-dining',
    },
    {
      id: 'experience-4',
      title: 'Zambezi River Royal Livingstone Express',
      description: 'Step aboard a restored steam train for a journey of vintage elegance. Enjoy fine dining as you travel along the Zambezi River, with views of the spray from Victoria Falls.',
      imageId: 'zambia-train',
    }
  ];
  return (
    <div className="flex flex-col">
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
          Signature Experiences
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 mb-8 drop-shadow-lg">
          Beyond destinations, we craft moments that last a lifetime.
        </p>
        <Button asChild size="lg" className="font-bold tracking-wider text-lg">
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
              {experiences.map((exp) => {
                const image = placeholderData.placeholderImages.find(p => p.id === exp.imageId);
                return (
                  <Card key={exp.id} className="group overflow-hidden relative">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="relative flex flex-col justify-end h-96 p-8 text-white">
                      <h3 className="font-headline text-3xl font-bold mb-2">{exp.title}</h3>
                      <p className="text-foreground/80">{exp.description}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
