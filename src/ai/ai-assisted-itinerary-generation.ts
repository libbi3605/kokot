'use server';

/**
 * @fileOverview AI-assisted itinerary generation flow.
 *
 * This file defines a Genkit flow that allows users to generate a personalized itinerary based on their selected travel package and interests.
 *
 * @exports generatePersonalizedItinerary - A function to generate a personalized itinerary.
 * @exports GeneratePersonalizedItineraryInput - The input type for the generatePersonalizedItinerary function.
 * @exports GeneratePersonalizedItineraryOutput - The output type for the generatePersonalizedItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedItineraryInputSchema = z.object({
  destination: z.string().describe('The destination for the travel package.'),
  interests: z
    .string()
    .describe('A description of the users interests and preferences.'),
  duration: z.string().describe('The duration of the trip in days.'),
});
export type GeneratePersonalizedItineraryInput = z.infer<
  typeof GeneratePersonalizedItineraryInputSchema
>;

const GeneratePersonalizedItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A personalized itinerary for the trip.'),
});
export type GeneratePersonalizedItineraryOutput = z.infer<
  typeof GeneratePersonalizedItineraryOutputSchema
>;

export async function generatePersonalizedItinerary(
  input: GeneratePersonalizedItineraryInput
): Promise<GeneratePersonalizedItineraryOutput> {
  return generatePersonalizedItineraryFlow(input);
}

const itineraryPrompt = ai.definePrompt({
  name: 'itineraryPrompt',
  input: {schema: GeneratePersonalizedItineraryInputSchema},
  output: {schema: GeneratePersonalizedItineraryOutputSchema},
  prompt: `You are a travel expert. Generate a personalized itinerary for a user
  based on their destination, interests, and the duration of their trip.

  Destination: {{destination}}
  Interests: {{interests}}
  Duration: {{duration}} days

  Itinerary:`,
});

const generatePersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedItineraryFlow',
    inputSchema: GeneratePersonalizedItineraryInputSchema,
    outputSchema: GeneratePersonalizedItineraryOutputSchema,
  },
  async input => {
    const {output} = await itineraryPrompt(input);
    return output!;
  }
);
