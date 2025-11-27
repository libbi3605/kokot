
'use client';

import { notFound, useParams, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { getDestinationBySlug, type Destination, type FlightOption, type RoomOption } from '@/lib/destinations';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MapPin, Hotel, CalendarDays, BadgePercent, Plane, Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { FlightOptions } from '@/components/flight-options';
import { useEffect, useState, useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { RoomOptions } from '@/components/room-options';
import { Button } from '@/components/ui/button';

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

function DestinationPageSkeleton() {
  return (
    <div>
      <Skeleton className="h-[60vh] w-full" />
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-8">
            <Skeleton className="h-12 w-3/4" />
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
  const searchParams = useSearchParams();
  const slug = params.slug as string;
  const specialPrice = searchParams.get('price');

  const [destination, setDestination] = useState<Destination | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  
  const [selectedFlight, setSelectedFlight] = useState<FlightOption | undefined>();
  const [selectedRoom, setSelectedRoom] = useState<RoomOption | undefined>();
  const [duration, setDuration] = useState(0);


  useEffect(() => {
    if (slug) {
      const dest = getDestinationBySlug(slug);
      setDestination(dest);
      if (dest) {
        setSelectedFlight(dest.flightOptions.find(f => f.class === 'Economy'));
        setSelectedRoom(dest.roomOptions[0]);
        setDuration(dest.itinerary.length - 1);
      }
    }
    setLoading(false);
  }, [slug]);

  const basePackagePrice = useMemo(() => {
    if (!destination) return 0;
    const nights = destination.itinerary.length - 1;
    if (nights <= 0) return destination.price;

    const economyFlight = destination.flightOptions.find(f => f.class === 'Economy');
    const basePrice = specialPrice ? (Number(specialPrice) - (economyFlight?.price || 0)) : destination.price;
    
    return basePrice / nights;
  }, [destination, specialPrice]);

  const totalPrice = useMemo(() => {
    if (!destination || !selectedFlight || !selectedRoom) return 0;
    const hotelPricePerNight = basePackagePrice + (selectedRoom.priceModifier || 0);
    const totalHotelPrice = hotelPricePerNight * duration;
    return totalHotelPrice + (selectedFlight?.price || 0);
  }, [destination, selectedFlight, selectedRoom, duration, basePackagePrice]);
  
  const totalOriginalPrice = useMemo(() => {
    if (!destination || !selectedFlight || !selectedRoom) return 0;
    const originalHotelPricePerNight = (destination.originalPrice / (destination.itinerary.length - 1)) + (selectedRoom.priceModifier || 0);
    const totalOriginalHotelPrice = originalHotelPricePerNight * duration;
    return totalOriginalHotelPrice + (selectedFlight?.originalPrice || 0);
  }, [destination, selectedFlight, selectedRoom, duration]);


  if (loading) {
    return <DestinationPageSkeleton />;
  }

  if (!destination) {
    notFound();
  }
  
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

  const imageUrl = imageFixMap[destination.slug] || destination.image?.imageUrl;

  return (
    <div>
      <div className="relative h-[60vh] w-full">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={destination.image?.description || destination.name}
            fill
            className="object-cover"
            priority
            data-ai-hint={destination.image?.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-black/30 flex items-end">
          <div className="container mx-auto px-4 py-12 text-white">
            <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-lg">{destination.name}</h1>
            <div className="flex items-center text-xl mt-2 drop-shadow-md">
              <MapPin className="w-6 h-6 mr-2 text-primary" />
              <span>{destination.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
          <div className="lg:col-span-2">
            <h2 className="font-headline text-4xl font-bold mb-4 text-primary/90">About This All-Inclusive Trip</h2>
            <p className="text-foreground/70 text-lg mb-12">{destination.description}</p>
            
            <Separator className="my-12 border-primary/20" />
            
            {selectedRoom && (
              <RoomOptions 
                options={destination.roomOptions}
                selected={selectedRoom}
                onSelect={setSelectedRoom}
                basePrice={basePackagePrice}
              />
            )}
            
            <Separator className="my-12 border-primary/20" />

            {selectedFlight && (
              <FlightOptions 
                options={destination.flightOptions}
                selected={selectedFlight}
                onSelect={setSelectedFlight}
              />
            )}
            
            <Separator className="my-12 border-primary/20" />

            <h2 className="font-headline text-4xl font-bold mb-8 text-primary/90">Daily Itinerary</h2>
            <div className="space-y-8 border-l-2 border-primary/30 pl-8">
              {destination.itinerary.map((item) => (
                <div key={item.day} className="relative">
                   <div className="absolute -left-[3.2rem] top-1 flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg border-4 border-background">
                      {item.day}
                    </div>
                  <div>
                    <h3 className="font-bold text-2xl mb-1">{item.title}</h3>
                    <p className="text-foreground/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24 shadow-2xl border-primary/30">
              <CardHeader className='bg-card'>
                <CardTitle className="font-headline text-3xl text-primary">Your All-Inclusive Package</CardTitle>
                 {specialPrice && <Badge className="w-fit mt-2">AI Quiz Special Price</Badge>}
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div className="flex items-start">
                  <Hotel className="w-5 h-5 mr-4 mt-1 text-primary" />
                  <div>
                    <h4 className="font-semibold">{destination.hotel.name}</h4>
                    <p className="text-sm text-foreground/60">{destination.hotel.description}</p>
                    <p className="text-sm font-bold text-primary/80 mt-1">{selectedRoom?.type}</p>
                  </div>
                </div>
                <Separator className="border-primary/10"/>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <CalendarDays className="w-5 h-5 mr-4 text-primary" />
                    <p className="font-semibold">{duration + 1} Days / {duration} Nights</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setDuration(d => Math.max(1, d - 1))}><Minus className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setDuration(d => d + 1)}><Plus className="h-4 w-4" /></Button>
                  </div>
                </div>
                <Separator className="border-primary/10"/>
                 <div className="flex items-center">
                  <Plane className="w-5 h-5 mr-4 text-primary" />
                  <p className="font-semibold">Round-trip {selectedFlight?.class} flights from Germany</p>
                </div>
                <Separator className="border-primary/10"/>
                <div className="space-y-4 rounded-lg bg-primary/5 p-4 border border-primary/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-foreground/60">Original Price</p>
                            <p className="font-semibold text-lg line-through text-foreground/70">{formattedTotalOriginalPrice}</p>
                        </div>
                         {totalSavings > 0 && totalOriginalPrice > 0 && (
                          <Badge variant="destructive" className="text-lg font-bold py-1 px-3 bg-primary text-primary-foreground border border-background/50">
                            {Math.round((totalSavings / totalOriginalPrice) * 100)}% OFF
                          </Badge>
                         )}
                    </div>
                     <div className="border-t border-primary/20 pt-3">
                        <p className="text-sm text-foreground/60">Your Special Price</p>
                        <p className="font-bold text-4xl text-primary">{formattedTotalPrice}</p>
                        <p className="text-sm text-primary/80 font-bold animate-pulse mt-1">You save {formattedTotalSavings} on this deal!</p>
                     </div>
                </div>
                <a 
                  href={`/destinations/${destination.slug}/book`}
                  className={cn(buttonVariants({ size: 'lg' }), "w-full mt-4 text-lg font-bold tracking-wider")}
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
