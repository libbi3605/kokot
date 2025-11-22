'use client';

import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { getDestinationBySlug, type Destination, type FlightOption } from '@/lib/destinations';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MapPin, Hotel, CalendarDays, BadgePercent, Plane } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { FlightOptions } from '@/components/flight-options';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function DestinationPageSkeleton() {
  return (
    <div>
      <Skeleton className="h-[50vh] w-full" />
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-8">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-24 w-full" />
            <Separator />
            <Skeleton className="h-10 w-1/2" />
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div className="space-y-2 flex-grow">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <Skeleton className="h-8 w-full" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-16 w-full" />
                <Separator />
                <Skeleton className="h-10 w-full" />
                <Separator />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-12 w-full mt-4" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DestinationPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [destination, setDestination] = useState<Destination | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  
  const defaultFlight = destination?.flightOptions.find(f => f.class === 'Economy');
  const [selectedFlight, setSelectedFlight] = useState<FlightOption | undefined>(defaultFlight);

  useEffect(() => {
    if (slug) {
      const dest = getDestinationBySlug(slug);
      setDestination(dest);
      if (dest) {
        setSelectedFlight(dest.flightOptions.find(f => f.class === 'Economy'));
      }
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return <DestinationPageSkeleton />;
  }

  if (!destination) {
    notFound();
  }
  
  const totalPrice = destination.price + (selectedFlight?.price || 0);
  const totalOriginalPrice = destination.originalPrice + (selectedFlight?.originalPrice || 0);
  const totalSavings = totalOriginalPrice - totalPrice;

  const formattedTotalPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(totalPrice);

  const formattedTotalOriginalPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(totalOriginalPrice);

  const formattedTotalSavings = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(totalSavings);

  return (
    <div>
      <div className="relative h-[50vh] w-full">
        {destination.image && (
          <Image
            src={destination.image.imageUrl}
            alt={destination.image.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={destination.image.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="container mx-auto px-4 py-8 text-white">
            <h1 className="font-headline text-4xl md:text-6xl font-bold drop-shadow-lg">{destination.name}</h1>
            <div className="flex items-center text-lg mt-2 drop-shadow-md">
              <MapPin className="w-5 h-5 mr-2" />
              <span>{destination.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-headline text-3xl font-bold mb-4">About This All-Inclusive Trip</h2>
            <p className="text-muted-foreground text-lg mb-8">{destination.description}</p>
            
            <Separator className="my-8" />
            
            <FlightOptions 
              options={destination.flightOptions}
              selected={selectedFlight!}
              onSelect={setSelectedFlight}
            />
            
            <Separator className="my-8" />

            <h2 className="font-headline text-3xl font-bold mb-6">Daily Itinerary</h2>
            <div className="space-y-6">
              {destination.itinerary.map((item) => (
                <div key={item.day} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg">
                      {item.day}
                    </div>
                    {item.day < destination.itinerary.length && <div className="w-px h-full bg-border" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Your All-Inclusive Package</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start">
                  <Hotel className="w-5 h-5 mr-3 mt-1 text-primary" />
                  <div>
                    <h4 className="font-semibold">{destination.hotel.name}</h4>
                    <p className="text-sm text-muted-foreground">{destination.hotel.description}</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center">
                  <CalendarDays className="w-5 h-5 mr-3 text-primary" />
                  <p className="font-semibold">{destination.itinerary.length} Days / {destination.itinerary.length - 1} Nights</p>
                </div>
                <Separator />
                 <div className="flex items-center">
                  <Plane className="w-5 h-5 mr-3 text-primary" />
                  <p className="font-semibold">Round-trip {selectedFlight?.class} flights from Germany</p>
                </div>
                <Separator />
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Original Price</p>
                            <p className="font-semibold text-lg line-through">{formattedTotalOriginalPrice}</p>
                        </div>
                         <Badge variant="destructive" className="text-lg font-bold py-1 px-3">
                            {Math.round((totalSavings / totalOriginalPrice) * 100)}% OFF
                        </Badge>
                    </div>
                     <div className="border-t pt-2">
                        <p className="text-sm text-muted-foreground">Your Special Price</p>
                        <p className="font-bold text-3xl text-primary">{formattedTotalPrice}</p>
                        <p className="text-sm text-destructive font-bold animate-pulse">You save {formattedTotalSavings} on this deal!</p>
                     </div>
                </div>
                <a 
                  href={`/destinations/${destination.slug}/book`}
                  className={cn(buttonVariants({ size: 'lg' }), "w-full mt-4 text-lg")}
                >
                  Book Now & Lock In Price
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
