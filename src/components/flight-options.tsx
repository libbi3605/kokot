'use client';

import type { FlightOption } from "@/lib/destinations";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { CheckCircle2, Plane } from "lucide-react";

interface FlightOptionsProps {
  options: FlightOption[];
  selected: FlightOption;
  onSelect: (option: FlightOption) => void;
}

function formatPrice(price: number) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
    }).format(price);
}

export function FlightOptions({ options, selected, onSelect }: FlightOptionsProps) {
  return (
    <div>
      <h2 className="font-headline text-4xl font-bold mb-4 text-primary/90">Choose Your Flight Class</h2>
      <p className="text-foreground/70 text-lg mb-8">
        All our packages include round-trip flights from Germany. Upgrade your experience for more comfort and luxury.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {options.map((option) => {
          const isSelected = selected.class === option.class;
          const savings = option.originalPrice - option.price;
          return (
            <div
              key={option.class}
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
                 <Plane className="w-8 h-8 text-primary"/>
                 <h3 className="font-bold text-2xl text-primary/90">{option.class} Class</h3>
              </div>
             
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-3xl font-bold text-primary">{formatPrice(option.price)}</span>
                <span className="text-foreground/60 line-through">{formatPrice(option.originalPrice)}</span>
              </div>
              
              <Badge variant="destructive" className="mb-4 bg-primary/10 text-primary border border-primary/20">Save {formatPrice(savings)}</Badge>
              
              <ul className="space-y-2 text-sm text-foreground/70 list-disc list-inside mt-4">
                {option.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
