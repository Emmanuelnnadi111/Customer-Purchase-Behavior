'use server';

/**
 * @fileOverview A flow for generating personalized product recommendations based on retailer's sales documentation.
 *
 * - generateRecommendations - A function that generates personalized product recommendations.
 * - GenerateRecommendationsInput - The input type for the generateRecommendations function.
 * - GenerateRecommendationsOutput - The return type for the generateRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {
  GenerateRecommendationsInputSchema,
  GenerateRecommendationsOutputSchema,
  type GenerateRecommendationsInput,
  type GenerateRecommendationsOutput,
} from '@/ai/schemas/generate-recommendations';


export async function generateRecommendations(input: GenerateRecommendationsInput): Promise<GenerateRecommendationsOutput> {
  return generateRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecommendationsPrompt',
  input: {schema: GenerateRecommendationsInputSchema},
  output: {schema: GenerateRecommendationsOutputSchema},
  prompt: `You are an expert retail sales analyst.

  Based on the retailer's sales documentation and customer preferences, generate personalized product recommendations.

  Retailer Documentation: {{{documentation}}}
  Customer Preferences: {{{customerPreferences}}}

  Recommendations:`,
});

const generateRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRecommendationsFlow',
    inputSchema: GenerateRecommendationsInputSchema,
    outputSchema: GenerateRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
