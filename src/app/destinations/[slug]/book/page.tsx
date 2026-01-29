'use client';

import { notFound, useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { getDestinationBySlug, type Destination, type FlightOption, type RoomOption } from '@/lib/destinations';
import { BookingForm } from '@/components/booking-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState, useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

function BookingPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-5xl mx-auto">
        <Skeleton className="h-16 w-3/4 mx-auto mb-12" />
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Card>
              <Skeleton className="h-56 w-full rounded-t-lg" />
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-5 w-1/2" />
                <Separator />
                <div className="flex justify-between items-center">
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-10 w-1/3" />
                </div>
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-full mt-2" />
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-10 w-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function BookingPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const [destination, setDestination] = useState<Destination | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  
  // NOTE: In a real app, these would come from query params or state management
  const [duration, setDuration] = useState(0); 
  const [selectedFlight, setSelectedFlight] = useState<FlightOption | undefined>();
  const [selectedRoom, setSelectedRoom] = useState<RoomOption | undefined>();

  useEffect(() => {
    if (slug) {
      const dest = getDestinationBySlug(slug);
      setDestination(dest);
      if (dest) {
        setDuration(dest.itinerary.length - 1);
        setSelectedFlight(dest.flightOptions.find(f => f.class === 'Economy'));
        setSelectedRoom(dest.roomOptions[0]);
      }
    }
    setLoading(false);
  }, [slug]);

  const handleBookingSubmit = () => {
    // This is a client-side function for demonstration.
    // In a real app, you would handle form data and API calls here.
    console.log('Booking submitted for:', destination?.name);
    router.push(`/destinations/${slug}/book/confirmation`);
  };
  
  const basePackagePrice = useMemo(() => {
    if (!destination) return 0;
    const nights = destination.itinerary.length - 1;
    if (nights <= 0) return destination.price;
    return destination.price / nights;
  }, [destination]);

  const totalPrice = useMemo(() => {
    if (!destination || !selectedFlight || !selectedRoom) return 0;
    const hotelPricePerNight = basePackagePrice + (selectedRoom.priceModifier || 0);
    const totalHotelPrice = hotelPricePerNight * duration;
    return totalHotelPrice + (selectedFlight?.price || 0);
  }, [destination, selectedFlight, selectedRoom, duration, basePackagePrice]);
  
  if (loading) {
    return <BookingPageSkeleton />;
  }

  if (!destination) {
    return notFound();
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(totalPrice);

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl text-center mb-4 text-primary font-light">
          Secure Your All-Inclusive German Escape
        </h1>
        <p className="text-center text-lg text-foreground/70 mb-12">Finalize your details to lock in your exclusive rate for this extraordinary journey.</p>
        <div className="grid md:grid-cols-5 gap-8">
          <div className='md:col-span-2'>
            <Card className='shadow-lg'>
              <CardHeader className="p-0">
                {destination.image && (
                  <div className="relative h-56 w-full overflow-hidden rounded-t-lg">
                    <Image
                      src={destination.image.imageUrl}
                      alt={destination.image.description}
                      fill
                      className="object-cover animate-kenburns"
                      data-ai-hint={destination.image.imageHint}
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-6">
                <h2 className="font-headline text-2xl font-bold text-primary">{destination.name}</h2>
                <p className="text-foreground/70">{destination.location}</p>
                <Separator className="my-4 border-primary/20" />
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Price (per person)</span>
                  <span className="font-bold text-3xl text-primary">{formattedPrice}</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className='md:col-span-3'>
            <Card className='shadow-lg'>
              <CardHeader>
                <CardTitle className='text-primary/90'>Your Information</CardTitle>
                <CardDescription>
                  Your all-inclusive package includes round-trip airfare from Germany. Complete your details below to finalize your booking.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Elements stripe={stripePromise} options={{
                    // You can pass options here, e.g., to customize appearance
                  }}>
                  <BookingForm onFormSubmit={handleBookingSubmit} totalPrice={totalPrice} />
                </Elements>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
