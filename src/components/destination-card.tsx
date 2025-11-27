
import Image from 'next/image';
import Link from 'next/link';
import type { Destination } from '@/lib/destinations';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination & { image?: { imageUrl: string; description: string; imageHint: string } };
}

// Hardcoded map for broken images as per user instruction
const imageFixMap: { [key: string]: string } = {
  'banana-island-resort-doha-by-anantara': 'https://images.unsplash.com/photo-1601777497148-de65780645c1?w=600&h=400&fit=crop',
  'anantara-maia-seychelles-villas': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop',
  'al-baleed-resort-salalah-by-anantara': 'https://images.unsplash.com/photo-1542314503-37ab922358d8?w=600&h=400&fit=crop',
  'anantara-medjumbe-island-resort': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
  'anantara-veli-maldives-resort': 'https://images.unsplash.com/photo-1517431969055-62127e77a29e?w=600&h=400&fit=crop',
  'anantara-quy-nhon-villas': '/images/anantara-quy-nhon-villas.jpg',
  'anantara-layan-phuket-resort': 'https://images.unsplash.com/photo-1549294413-55931c3c54a9?w=600&h=400&fit=crop',
  'anantara-desaru-coast-resort-villas': '/images/anantara-desaru-coast-resort-villas.jpg'
};


export function DestinationCard({ destination }: DestinationCardProps) {
  // If a price is passed in via the destination prop (e.g., from the quiz), use it. Otherwise calculate.
  const economyFlight = destination.flightOptions.find(f => f.class === 'Economy')!;
  const totalPrice = destination.price + economyFlight.price;
  const totalOriginalPrice = destination.originalPrice + economyFlight.originalPrice;
  const totalSavings = totalOriginalPrice - totalPrice;
  const totalDiscount = Math.round((totalSavings / totalOriginalPrice) * 100);

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(totalPrice);

  const formattedOriginalPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(totalOriginalPrice);

  const formattedSavings = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(totalSavings);
  
  const imageUrl = imageFixMap[destination.slug] || destination.image?.imageUrl;


  return (
    <Card className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-2">
      <CardHeader className="p-0 relative">
        <div className="relative h-64 w-full">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={destination.image?.description || destination.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={destination.image?.imageHint || ''}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
           <Badge variant="destructive" className="absolute top-4 right-4 text-base font-bold py-2 px-4 bg-primary text-primary-foreground border-2 border-background/50">
            SAVE {totalDiscount}%
          </Badge>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black/80 to-transparent"></div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 z-10 bg-card">
        <h3 className="font-headline text-2xl mb-2 text-primary">{destination.name}</h3>
        <div className="flex items-center text-foreground/60 mb-4">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{destination.location}</span>
        </div>
        <p className="text-sm text-foreground/70 line-clamp-3">{destination.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-4 flex-wrap justify-between items-center bg-card border-t border-primary/10">
        <div className='mb-4 md:mb-0'>
          <p className='text-sm text-foreground/60'>All-inclusive from</p>
          <div className="flex items-baseline gap-2">
            <p className="font-bold text-3xl text-primary">{formattedPrice}</p>
            <p className="text-sm text-foreground/50 line-through">{formattedOriginalPrice}</p>
          </div>
          <p className="text-sm text-primary/80 font-bold">You save {formattedSavings}!</p>
        </div>
        <Button asChild className='font-bold w-full md:w-auto'>
          <Link href={`/destinations/${destination.slug}?price=${totalPrice}`}>View Package</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
