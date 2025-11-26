'use client';

import { useState } from 'react';
import { getDestinations } from '@/lib/destinations';
import { DestinationCard } from '@/components/destination-card';
import type { Destination } from '@/lib/destinations';
import { Button } from '@/components/ui/button';

export default function DestinationsPage() {
  const destinations = getDestinations();

  // Group destinations by country
  const destinationsByCountry: { [country: string]: Destination[] } = destinations.reduce((acc, dest) => {
    const country = dest.location.split(', ').pop() || 'Unknown';
    if (!acc[country]) {
      acc[country] = [];
    }
    acc[country].push(dest);
    return acc;
  }, {} as { [country: string]: Destination[] });

  const [expandedCountries, setExpandedCountries] = useState<{ [country: string]: boolean }>({});

  const toggleCountry = (country: string) => {
    setExpandedCountries(prev => ({
      ...prev,
      [country]: !prev[country]
    }));
  };

  const sortedCountries = Object.keys(destinationsByCountry).sort();

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Our All-Inclusive Packages</h1>
        <p className="text-lg text-foreground/70 mt-4 max-w-3xl mx-auto">
          From tranquil beaches to vibrant jungles, each package includes flights from Germany, luxury stays, and curated experiences for a seamless journey. Book in advance to secure the best deals.
        </p>
      </div>
      
      <div className="space-y-24">
        {sortedCountries.map(country => {
          const countryDests = destinationsByCountry[country];
          const isExpanded = expandedCountries[country] ?? true; // Default to expanded
          const visibleDests = isExpanded ? countryDests : countryDests.slice(0, 3);

          return (
            <div key={country} id={country.toLowerCase().replace(/\s+/g, '-')}>
              <h2 className="font-headline text-4xl font-bold mb-8 border-b-2 border-primary/20 pb-4 text-primary/90">{country}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visibleDests.map((destination) => (
                  <DestinationCard key={destination.id} destination={destination} />
                ))}
              </div>
              {countryDests.length > 3 && (
                <div className="text-center mt-12">
                  <Button variant="outline" onClick={() => toggleCountry(country)} className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground">
                    {isExpanded ? 'See Less Packages' : `See All ${countryDests.length} Packages in ${country}`}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
