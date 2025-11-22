import Image from 'next/image';
import Link from 'next/link';
import type { Destination } from '@/lib/destinations';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination & { image?: { imageUrl: string; description: string; imageHint: string } };
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(destination.price);

  return (
    <Card className="flex flex-col overflow-hidden group transition-all hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative h-60 w-full">
          {destination.image && (
            <Image
              src={destination.image.imageUrl}
              alt={destination.image.description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={destination.image.imageHint}
            />
          )}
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
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <div>
          <span className="text-xs text-muted-foreground">From</span>
          <p className="font-bold text-xl text-primary">{formattedPrice}</p>
        </div>
        <Button asChild>
          <Link href={`/destinations/${destination.slug}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
