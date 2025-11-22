'use client';

import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { getDestinationBySlug, type Destination } from '@/lib/destinations';
import { BookingForm } from '@/components/booking-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';

interface BookingPageProps {
  params: {
    slug: string;
  };
}

export default function BookingPage({ params }: BookingPageProps) {
  const router = useRouter();
  const [destination, setDestination] = useState<Destination | undefined>(undefined);

  useEffect(() => {
    const dest = getDestinationBySlug(params.slug);
    if (!dest) {
      notFound();
    }
    setDestination(dest);
  }, [params.slug]);

  async function handleBooking(formData: FormData) {
    // This is a client-side function now.
    // For this app, we'll just log the data and redirect.
    console.log('New Booking Submitted:');
    console.log({
      destination: destination?.name,
      name: formData.get('name'),
      email: formData.get('email'),
      travelers: formData.get('travelers'),
      date: formData.get('date'),
    });
    router.push(`/destinations/${params.slug}/book/confirmation`);
  }
  
  if (!destination) {
    // You can add a loading skeleton here if you want
    return <div>Loading...</div>;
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
          Reserve Your Escape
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
                  Complete the form below to finalize your booking. No payment is required at this time.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form action={handleBooking}>
                  <BookingForm />
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
