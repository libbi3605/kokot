import { TravelStyleQuiz } from '@/components/travel-style-quiz';
import { Card } from '@/components/ui/card';

export default function TravelStyleQuizPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Find Your Perfect Escape</h1>
          <p className="text-lg text-foreground/70 mt-4">
            Answer a few questions and let our AI Travel Stylist curate a list of destinations tailored just for you, complete with a special discount.
          </p>
        </div>
        <Card className="p-6 md:p-12 border-primary/20">
          <TravelStyleQuiz />
        </Card>
      </div>
    </div>
  );
}
