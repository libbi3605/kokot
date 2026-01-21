
'use client';

import type { RoomOption } from "@/lib/destinations";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { CheckCircle2, BedDouble } from "lucide-react";
import placeholderData from '@/lib/placeholder-images.json';
import Image from "next/image";

interface RoomOptionsProps {
  options: RoomOption[];
  selected: RoomOption;
  onSelect: (option: RoomOption) => void;
  basePrice: number;
}

function formatPrice(price: number) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
    }).format(price);
}

export function RoomOptions({ options, selected, onSelect, basePrice }: RoomOptionsProps) {
  return (
    <div>
      <h2 className="font-headline text-4xl font-bold mb-4 text-primary/90">Choose Your Room Type</h2>
      <p className="text-foreground/70 text-lg mb-8">
        Select your preferred accommodation. Prices shown are per night and are added to the base package price.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {options.map((option) => {
          const isSelected = selected.type === option.type;
          const price = basePrice + option.priceModifier;
          const image = placeholderData.placeholderImages.find(p => p.id === option.imageId);
          
          return (
            <div
              key={option.type}
              onClick={() => onSelect(option)}
              className={cn(
                "rounded-lg border-2 p-0 cursor-pointer transition-all duration-300 relative group bg-card overflow-hidden",
                isSelected ? "border-primary shadow-2xl shadow-primary/20" : "border-primary/20 hover:border-primary hover:shadow-lg"
              )}
            >
              {isSelected && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full h-7 w-7 flex items-center justify-center border-2 border-background z-10">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              )}

              {image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300 animate-kenburns"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <BedDouble className="w-8 h-8 text-primary shrink-0"/>
                  <h3 className="font-bold text-2xl text-primary/90">{option.type}</h3>
                </div>
              
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-3xl font-bold text-primary">{formatPrice(price)}</span>
                  <span className="text-foreground/60 text-sm">/ night</span>
                </div>
                
                {option.priceModifier > 0 ? (
                  <Badge variant="outline" className="mb-4 text-primary border-primary/30">
                      + {formatPrice(option.priceModifier)} / night
                  </Badge>
                ) : (
                  <Badge variant="outline" className="mb-4">Included</Badge>
                )}
                
                <p className="text-sm text-foreground/70 mt-4">{option.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
