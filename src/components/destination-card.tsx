import Image from 'next/image';
import Link from 'next/link';
import type { Destination } from '@/lib/destinations';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination & { image?: { imageUrl: string; description: string; imageHint: string } };
}

export function DestinationCard({ destination }: DestinationCardProps) {
  // Total price includes the hotel package and the cheapest flight option (Economy)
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


  return (
    <Card className="flex flex-col overflow-hidden group transition-all hover:shadow-xl">
      <CardHeader className="p-0 relative">
        <div className="relative h-60 w-full">
          {destination.image && (
            <Image
              src={destination.image.imageUrl}
              alt={destination.image.description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={destination.image.imageHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
           <Badge variant="destructive" className="absolute top-4 right-4 text-base font-bold py-1 px-3">
            SAVE {totalDiscount}%
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6">
        <CardTitle className="font-headline text-2xl mb-2">{destination.name}</CardTitle>
        <div className="flex items-center text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{destination.location}</span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">{destination.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center bg-card">
        <div>
          <p className='text-sm text-muted-foreground'>Package from</p>
          <div className="flex items-baseline gap-2">
            <p className="font-bold text-2xl text-primary">{formattedPrice}</p>
            <p className="text-sm text-muted-foreground line-through">{formattedOriginalPrice}</p>
          </div>
          <p className="text-sm text-destructive font-bold animate-pulse">You save {formattedSavings}!</p>
        </div>
        <Button asChild>
          <Link href={`/destinations/${destination.slug}`}>View Package</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
