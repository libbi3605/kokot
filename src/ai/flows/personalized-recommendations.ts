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
import { getDestinations } from '@/lib/destinations';

const PersonalizedRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the users travel preferences, gathered from a quiz.'),
  browsingHistory: z
    .string()
    .describe('A description of the users past browsing history (optional).'),
});
export type PersonalizedRecommendationsInput =
  z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      destinationId: z.string().describe('The unique ID of the recommended destination.'),
      reason: z.string().describe('A short, compelling reason why this package is a great match for the user.'),
    })
  ).describe('A list of exactly 3 personalized travel package recommendations.'),
});
export type PersonalizedRecommendationsOutput =
  z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}


function getDestinationContext() {
    const destinations = getDestinations();
    // Simplify the context to be a string for the prompt
    return destinations.map(d => 
      `ID: ${d.id}, Name: ${d.name}, Location: ${d.location}, Description: ${d.description}, Tags: ${[d.hotel.description, d.location.split(',')[0]].join(', ')}`
    ).join('\n');
}


const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema.extend({ availableDestinations: z.string() })},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an expert travel consultant for "Exotic Escapes," a luxury travel agency specializing in all-inclusive packages from Europe.
Your goal is to recommend EXACTLY THREE ideal travel packages from the provided list based on a user's quiz answers.

Analyze the user's preferences carefully. Match their desires for vacation pace, scenery, company, and priorities with the descriptions of the destinations.

For each of the three recommendations, provide a short, exciting, one-sentence reason explaining WHY it's the perfect match for them. Be specific and tie it to their answers.

User Preferences from Quiz:
{{{userPreferences}}}

Available Destinations (ID, Name, Description, Tags):
{{{availableDestinations}}}

Generate your response in the specified JSON format, containing only the destinationId and the personalized reason.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const availableDestinations = getDestinationContext();
    const {output} = await prompt({...input, availableDestinations });
    return output!;
  }
);
