'use client';

import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { getPersonalizedRecommendations, PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-recommendations';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Loader2, Hotel, Compass, Lightbulb } from 'lucide-react';

const initialState: { recommendations: PersonalizedRecommendationsOutput | null; error: string | null } = {
  recommendations: null,
  error: null,
};

async function getRecommendationsAction(
  _prevState: typeof initialState,
  formData: FormData
): Promise<typeof initialState> {
  try {
    const userPreferences = formData.get('userPreferences') as string;
    const browsingHistory = formData.get('browsingHistory') as string;

    if (!userPreferences) {
      return { recommendations: null, error: 'Please describe your travel preferences.' };
    }

    const recommendations = await getPersonalizedRecommendations({
      userPreferences,
      browsingHistory: browsingHistory || 'None',
    });
    
    return { recommendations, error: null };
  } catch (error) {
    console.error(error);
    return { recommendations: null, error: 'An unexpected error occurred. Please try again.' };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? 'Generating...' : 'Get My Recommendations'}
    </Button>
  );
}

export function RecommendationsForm() {
  const [state, formAction] = useFormState(getRecommendationsAction, initialState);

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

      {state.recommendations && (
        <div className="mt-12">
          <h2 className="font-headline text-3xl font-bold text-center mb-8">Your Personalized Escapes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.recommendations.recommendations.map((rec, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-start gap-2">
                    <Compass className="w-6 h-6 mt-1 text-primary flex-shrink-0" />
                    {rec.destination}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 flex-grow">
                  <p className="text-muted-foreground">{rec.packageDescription}</p>
                  <div className="flex items-start gap-3 text-sm">
                    <Hotel className="w-4 h-4 mt-1 text-muted-foreground flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Featured Hotel:</span> {rec.hotel}
                    </div>
                  </div>
                   <div className="flex items-start gap-3 text-sm pt-2 border-t">
                    <Lightbulb className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-primary">Why you'll love it:</span> {rec.reason}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
