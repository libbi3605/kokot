
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getExperiences } from '@/lib/experiences';

export default function ExperiencesPage() {
  const experiences = getExperiences();
  const experienceImages: { [key: string]: string } = {
    'experience-1': "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
    'experience-2': "https://images.unsplash.com/photo-1542401886-65d27afda266?w=800&h=600&fit=crop",
    'experience-3': "https://images.unsplash.com/photo-1504674944938-7b39bad00d2a?w=800&h=600&fit=crop",
    'experience-4': "https://images.unsplash.com/photo-1590080874186-cdaa01e78b09?w=800&h=600&fit=crop",
  };
  const heroImage = "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop";
  
  return (
    <div className="flex flex-col">
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center text-white">
      {heroImage && (
        <img
          src={heroImage}
          alt="Sailing with Dolphins in the Maldives"
          style={{width: '100%', height: '100vh', objectFit: 'cover', position: 'absolute', top: 0, left: 0}}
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
      </main>
    </div>
  );
}
