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
      <h2 className="font-headline text-3xl font-bold mb-4">Choose Your Flight Class</h2>
      <p className="text-muted-foreground mb-6">
        All our packages include round-trip flights from Germany. Upgrade your experience for more comfort and luxury.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option) => {
          const isSelected = selected.class === option.class;
          const savings = option.originalPrice - option.price;
          return (
            <div
              key={option.class}
              onClick={() => onSelect(option)}
              className={cn(
                "rounded-lg border-2 p-6 cursor-pointer transition-all relative",
                isSelected ? "border-primary bg-primary/5 shadow-lg" : "border-border hover:border-primary/50"
              )}
            >
              {isSelected && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
              )}
              <div className="flex items-center gap-3 mb-3">
                 <Plane className="w-6 h-6 text-primary"/>
                 <h3 className="font-bold text-xl">{option.class} Class</h3>
              </div>
             
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-2xl font-bold text-primary">{formatPrice(option.price)}</span>
                <span className="text-muted-foreground line-through">{formatPrice(option.originalPrice)}</span>
              </div>
              
              <Badge variant="destructive" className="mb-4">Save {formatPrice(savings)}</Badge>
              
              <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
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
