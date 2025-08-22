'use server';
/**
 * @fileOverview An AI agent that analyzes purchase behavior from documentation.
 *
 * - analyzePurchaseBehavior - A function that handles the analysis of purchase behavior.
 * - AnalyzePurchaseBehaviorInput - The input type for the analyzePurchaseBehavior function.
 * - AnalyzePurchaseBehaviorOutput - The return type for the analyzePurchaseBehavior function.
 */

import {ai} from '@/ai/genkit';
import {
  AnalyzePurchaseBehaviorInputSchema,
  AnalyzePurchaseBehaviorOutputSchema,
  type AnalyzePurchaseBehaviorInput,
  type AnalyzePurchaseBehaviorOutput,
} from '@/ai/schemas/analyze-purchase-behavior';

export async function analyzePurchaseBehavior(
  input: AnalyzePurchaseBehaviorInput
): Promise<AnalyzePurchaseBehaviorOutput> {
  return analyzePurchaseBehaviorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePurchaseBehaviorPrompt',
  input: {schema: AnalyzePurchaseBehaviorInputSchema},
  output: {schema: AnalyzePurchaseBehaviorOutputSchema},
  prompt: `You are an expert retail analyst. Analyze the retailer's sales documentation to identify relevant purchase patterns and behaviors.

  Based on your analysis, suggest strategies for the retailer to drive revenue.

  Documentation:
  {{media url=documentationDataUri}}`,
});

const analyzePurchaseBehaviorFlow = ai.defineFlow(
  {
    name: 'analyzePurchaseBehaviorFlow',
    inputSchema: AnalyzePurchaseBehaviorInputSchema,
    outputSchema: AnalyzePurchaseBehaviorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
