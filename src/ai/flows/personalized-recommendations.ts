'use server';

/**
 * @fileOverview Provides personalized travel package recommendations based on user preferences and browsing history.
 *
 * - getPersonalizedRecommendations - A function that returns personalized travel package recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the users travel preferences.'),
  browsingHistory: z
    .string()
    .describe('A description of the users past browsing history.'),
});
export type PersonalizedRecommendationsInput =
  z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      destination: z.string().describe('The recommended destination.'),
      packageDescription: z
        .string()
        .describe('A description of the travel package.'),
      hotel: z.string().describe('The recommended hotel.'),
      reason: z.string().describe('Why this package is recommended.'),
    })
  ).describe('A list of personalized travel package recommendations.'),
});
export type PersonalizedRecommendationsOutput =
  z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a travel expert providing personalized travel package recommendations.

  Based on the user's preferences and browsing history, provide a list of travel package recommendations. Each recommendation should include the destination, a brief description of the travel package, and a brief description of the hotel.
  Each recommendation also includes the reason why the package is recommended.

  User Preferences: {{{userPreferences}}}
  Browsing History: {{{browsingHistory}}}
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
