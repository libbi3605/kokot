import { Wand2 } from 'lucide-react';
import { RecommendationsForm } from '@/components/recommendations-form';

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <Wand2 className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="font-headline text-4xl md:text-5xl font-bold">AI-Powered Recommendations</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Describe your dream vacation and let our intelligent travel expert curate a list of personalized luxury escapes just for you. The more detail you provide, the better the recommendations!
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <RecommendationsForm />
      </div>
    </div>
  );
}
