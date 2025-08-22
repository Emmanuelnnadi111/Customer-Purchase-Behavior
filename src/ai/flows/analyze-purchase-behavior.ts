'use server';
/**
 * @fileOverview An AI agent that analyzes purchase behavior from documentation.
 *
 * - analyzePurchaseBehavior - A function that handles the analysis of purchase behavior.
 * - AnalyzePurchaseBehaviorInput - The input type for the analyzePurchaseBehavior function.
 * - AnalyzePurchaseBehaviorOutput - The return type for the analyzePurchaseBehavior function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePurchaseBehaviorInputSchema = z.object({
  documentationDataUri: z
    .string()
    .describe(
      "The retailer's sales documentation as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzePurchaseBehaviorInput = z.infer<typeof AnalyzePurchaseBehaviorInputSchema>;

const AnalyzePurchaseBehaviorOutputSchema = z.object({
  analysis: z.string().describe('The analysis of purchase patterns and behaviors.'),
  suggestions: z.string().describe('Suggestions for the retailer to drive revenue.'),
});
export type AnalyzePurchaseBehaviorOutput = z.infer<typeof AnalyzePurchaseBehaviorOutputSchema>;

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
