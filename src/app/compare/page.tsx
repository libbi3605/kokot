'use client';

import { PackageSearch, XCircle, ArrowRight } from 'lucide-react';
import { useComparison } from '@/context/comparison-context';
import { getDestinationsByIds, type Destination } from '@/lib/destinations';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { DestinationCard } from '@/components/destination-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

function ComparisonPlaceholder() {
  return (
    <div className="border-2 border-dashed rounded-lg h-96 flex flex-col items-center justify-center p-6 text-center">
      <PackageSearch className="h-12 w-12 text-muted-foreground mb-4" />
      <h3 className="font-bold text-lg">Select a Package</h3>
      <p className="text-muted-foreground text-sm">Add a travel package from our destinations page to start comparing.</p>
      <Button asChild variant="link" className="mt-2">
        <Link href="/destinations">Explore Destinations <ArrowRight className="w-4 h-4 ml-2" /></Link>
      </Button>
    </div>
  );
}

function ComparisonCard({ destination }: { destination: Destination }) {
  const { removeFromCompare } = useComparison();
  const economyFlight = destination.flightOptions.find(f => f.class === 'Economy')!;
  const businessFlight = destination.flightOptions.find(f => f.class === 'Business')!;
  const totalPrice = destination.price + economyFlight.price;
  
  return (
    <Card className="flex flex-col relative overflow-hidden">
      <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white" onClick={() => removeFromCompare(destination.id)}>
        <XCircle className="w-5 h-5" />
      </Button>
      <div className="relative h-48 w-full">
         {destination.image && (
            <Image
              src={destination.image.imageUrl}
              alt={destination.image.description}
              fill
              className="object-cover"
            />
          )}
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">{destination.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{destination.location}</p>
      </CardHeader>
      <CardContent className="flex-grow grid gap-4 text-sm">
        <div>
          <h4 className="font-semibold">Base Price</h4>
          <p className="text-lg font-bold text-primary">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(totalPrice)}</p>
        </div>
        <div>
          <h4 className="font-semibold">Hotel</h4>
          <p>{destination.hotel.name}</p>
          <p className="text-xs text-muted-foreground">{destination.hotel.description}</p>
        </div>
        <div>
          <h4 className="font-semibold">Duration</h4>
          <p>{destination.itinerary.length} days / {destination.itinerary.length - 1} nights</p>
        </div>
        <div>
          <h4 className="font-semibold">Room Options</h4>
          <p>{destination.roomOptions.length} available</p>
        </div>
        <div>
          <h4 className="font-semibold">Flight Prices</h4>
          <p>Economy: {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(economyFlight.price)}</p>
          <p>Business: {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(businessFlight.price)}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ComparePage() {
  const { comparisonList } = useComparison();
  const [selectedDestinations, setSelectedDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    const destinations = getDestinationsByIds(comparisonList);
    setSelectedDestinations(destinations);
  }, [comparisonList]);

  const placeholders = Array.from({ length: 3 - selectedDestinations.length });

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <PackageSearch className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Compare Travel Packages</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Select up to three packages from our destinations to compare them side-by-side.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {selectedDestinations.map(dest => (
          <ComparisonCard key={dest.id} destination={dest} />
        ))}
        {placeholders.map((_, index) => (
          <ComparisonPlaceholder key={index} />
        ))}
      </div>
    </div>
  );
}
