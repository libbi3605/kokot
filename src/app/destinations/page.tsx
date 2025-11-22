import { getDestinations } from '@/lib/destinations';
import { DestinationCard } from '@/components/destination-card';

export default function DestinationsPage() {
  const destinations = getDestinations();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Our All-Inclusive Packages</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
          From tranquil beaches to vibrant jungles, each package includes flights, luxury stays, and curated experiences for a seamless journey from Europe. Book in advance to secure the best deals.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {destinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </div>
  );
}
