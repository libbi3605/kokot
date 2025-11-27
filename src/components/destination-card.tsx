
'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Destination } from '@/lib/destinations';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Plus, Check, BadgeCheck } from 'lucide-react';
import { useComparison } from '@/context/comparison-context';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface DestinationCardProps {
  destination: Destination & { image?: { imageUrl: string; description: string; imageHint: string } };
}

const imageFixMap: { [key: string]: string } = {};


export function DestinationCard({ destination }: DestinationCardProps) {
  const { comparisonList, addToCompare, removeFromCompare } = useComparison();
  const { toast } = useToast();
  
  const isCompared = comparisonList.includes(destination.id);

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

  const handleCompareClick = () => {
    if (isCompared) {
      removeFromCompare(destination.id);
      toast({ title: "Removed from Compare", description: `${destination.name} has been removed from your comparison list.` });
    } else {
      try {
        addToCompare(destination.id);
        toast({ title: "Added to Compare", description: `${destination.name} has been added to your comparison list.` });
      } catch (error: any) {
        toast({ variant: "destructive", title: "Comparison Limit Reached", description: error.message });
      }
    }
  };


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
        <div className="flex items-center text-foreground/60 mb-2">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{destination.location}</span>
        </div>
        <div className="flex items-center text-accent-foreground/80 mb-4 text-sm font-semibold">
          <BadgeCheck className="w-4 h-4 mr-2 text-primary" />
          <span>Verified Stay</span>
        </div>
        <p className="text-sm text-foreground/70 line-clamp-3">{destination.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-4 flex-col items-start bg-card border-t border-primary/10">
        <div className='w-full'>
          <p className='text-sm text-foreground/60'>All-inclusive from</p>
          <div className="flex items-baseline gap-2">
            <p className="font-bold text-3xl text-primary">{formattedPrice}</p>
            <p className="text-sm text-foreground/50 line-through">{formattedOriginalPrice}</p>
          </div>
          <p className="text-sm text-primary/80 font-bold">You save {formattedSavings}!</p>
        </div>
        <div className="flex w-full gap-2 mt-4">
            <Button asChild className='font-bold flex-grow'>
              <Link href={`/destinations/${destination.slug}?price=${totalPrice}`}>View Package</Link>
            </Button>
            <Button
                variant="outline"
                size="icon"
                onClick={handleCompareClick}
                className={cn("border-primary/50 text-primary hover:bg-primary/10", isCompared && "bg-primary text-primary-foreground hover:bg-primary/90")}
                aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
            >
                {isCompared ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
