'use client';

import type { RoomOption } from "@/lib/destinations";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { CheckCircle2, BedDouble } from "lucide-react";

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
          return (
            <div
              key={option.type}
              onClick={() => onSelect(option)}
              className={cn(
                "rounded-lg border-2 p-6 cursor-pointer transition-all duration-300 relative group bg-card",
                isSelected ? "border-primary shadow-2xl shadow-primary/20" : "border-primary/20 hover:border-primary hover:shadow-lg"
              )}
            >
              {isSelected && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full h-7 w-7 flex items-center justify-center border-2 border-background">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              )}
              <div className="flex items-center gap-4 mb-4">
                 <BedDouble className="w-8 h-8 text-primary"/>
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
          );
        })}
      </div>
    </div>
  );
}
