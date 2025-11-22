'use client';

import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { getDestinationBySlug, type Destination } from '@/lib/destinations';
import { BookingForm } from '@/components/booking-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface BookingPageProps {
  params: {
    slug: string;
  };
}

function BookingPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-12 w-3/4 mx-auto mb-8" />
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Card>
              <Skeleton className="h-48 w-full rounded-t-lg" />
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-5 w-1/2" />
                <Separator />
                <div className="flex justify-between items-center">
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-8 w-1/3" />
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


export default function BookingPage({ params }: BookingPageProps) {
  const router = useRouter();
  const [destination, setDestination] = useState<Destination | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dest = getDestinationBySlug(params.slug);
    setDestination(dest);
    setLoading(false);
  }, [params.slug]);

  const handleBookingSubmit = () => {
    // This is a client-side function for demonstration.
    // In a real app, you would handle form data and API calls here.
    console.log('Booking submitted for:', destination?.name);
    router.push(`/destinations/${params.slug}/book/confirmation`);
  };
  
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
  }).format(destination.price);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-center mb-8">
          Secure Your All-Inclusive German Escape
        </h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardHeader className="p-0">
                {destination.image && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={destination.image.imageUrl}
                      alt={destination.image.description}
                      fill
                      className="object-cover rounded-t-lg"
                      data-ai-hint={destination.image.imageHint}
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-6">
                <h2 className="font-headline text-2xl font-bold">{destination.name}</h2>
                <p className="text-muted-foreground">{destination.location}</p>
                <Separator className="my-4" />
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Price (per person)</span>
                  <span className="font-bold text-2xl text-primary">{formattedPrice}</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
                <CardDescription>
                  Your all-inclusive package includes round-trip airfare from Germany. Complete your details below to finalize your booking.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BookingForm onFormSubmit={handleBookingSubmit} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
