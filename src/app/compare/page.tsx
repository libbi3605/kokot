import { PackageSearch } from 'lucide-react';

export default function ComparePage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <PackageSearch className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Compare Travel Packages</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Select up to three packages from our destinations to compare them side-by-side. This feature is coming soon!
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border-2 border-dashed rounded-lg h-96 flex items-center justify-center">
            <p className="text-muted-foreground">Select a package to compare</p>
        </div>
        <div className="border-2 border-dashed rounded-lg h-96 flex items-center justify-center">
            <p className="text-muted-foreground">Select a package to compare</p>
        </div>
        <div className="border-2 border-dashed rounded-lg h-96 flex items-center justify-center">
            <p className="text-muted-foreground">Select a package to compare</p>
        </div>
      </div>
    </div>
  );
}
