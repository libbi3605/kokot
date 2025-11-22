'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getPersonalizedRecommendations, PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-recommendations';
import { getDestinationsByIds, type Destination } from '@/lib/destinations';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Loader2, Wand2 } from 'lucide-react';
import { DestinationCard } from './destination-card';
import { useEffect, useState } from 'react';

type State = {
  recommendationIds: string[] | null;
  error: string | null;
};

const initialState: State = {
  recommendationIds: null,
  error: null,
};

async function getRecommendationsAction(
  _prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const userPreferences = formData.get('userPreferences') as string;
    const browsingHistory = formData.get('browsingHistory') as string;

    if (!userPreferences) {
      return { recommendationIds: null, error: 'Please describe your travel preferences.' };
    }

    const result = await getPersonalizedRecommendations({
      userPreferences,
      browsingHistory: browsingHistory || 'None',
    });

    if (!result || !result.recommendations || result.recommendations.length === 0) {
        throw new Error("Could not generate recommendations based on your input. Please try being more specific.");
    }
    
    const recommendationIds = result.recommendations.map(r => r.destinationId);

    return { recommendationIds, error: null };
  } catch (error: any) {
    console.error(error);
    return { recommendationIds: null, error: error.message || 'An unexpected error occurred. Please try again.' };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2" />}
      {pending ? 'Generating...' : 'Get My Recommendations'}
    </Button>
  );
}

export function RecommendationsForm() {
  const [state, formAction] = useFormState(getRecommendationsAction, initialState);
  const [destinations, setDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    if (state.recommendationIds) {
      const recommendedDests = getDestinationsByIds(state.recommendationIds);
      setDestinations(recommendedDests);
    }
  }, [state.recommendationIds]);

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Tell Us What You Love</CardTitle>
          <CardDescription>Provide details about your ideal trip to get the best suggestions.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="userPreferences">Your Travel Preferences</Label>
              <Textarea
                id="userPreferences"
                name="userPreferences"
                placeholder="e.g., 'I'm looking for a relaxing beach vacation for two people. We love snorkeling, fine dining, and privacy. We prefer modern luxury over rustic charm.'"
                rows={5}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="browsingHistory">Recent Interests (optional)</Label>
              <Textarea
                id="browsingHistory"
                name="browsingHistory"
                placeholder="e.g., 'I've been looking at trips to the Maldives and Thailand.'"
                rows={2}
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {state.error && (
        <Alert variant="destructive" className="mt-6">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {destinations.length > 0 && (
        <div className="mt-12">
          <h2 className="font-headline text-3xl font-bold text-center mb-8">Your Personalized Escapes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
