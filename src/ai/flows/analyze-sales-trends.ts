'use server';
/**
 * @fileOverview An AI agent that analyzes sales trends from transaction data.
 *
 * - analyzeSalesTrends - A function that handles the analysis of sales trends.
 * - SalesTrendsInput - The input type for the analyzeSalesTrends function.
 * - SalesTrendsOutput - The return type for the analyzeSalesTrends function.
 */

import {ai} from '@/ai/genkit';
import {
  SalesTrendsInputSchema,
  SalesTrendsOutputSchema,
  type SalesTrendsInput,
  type SalesTrendsOutput,
} from '@/ai/schemas/analyze-sales-trends';

export async function analyzeSalesTrends(
  input: SalesTrendsInput
): Promise<SalesTrendsOutput> {
  return analyzeSalesTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSalesTrendsPrompt',
  input: {schema: SalesTrendsInputSchema},
  output: {schema: SalesTrendsOutputSchema},
  prompt: `You are an expert data analyst. Analyze the provided sales data (in CSV format) to identify sales trends over time.

  The data contains columns for date and amount. You must process this data and output a list of daily total sales figures.
  Aggregate all sales for each day. The date should be in a consistent format (e.g., YYYY-MM-DD).

  In addition to the structured trend data, provide a brief textual analysis of the sales patterns.
  Mention any notable peaks, troughs, or general trends you observe in the data.

  Sales Data:
  {{{salesData}}}`,
});

const analyzeSalesTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeSalesTrendsFlow',
    inputSchema: SalesTrendsInputSchema,
    outputSchema: SalesTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
