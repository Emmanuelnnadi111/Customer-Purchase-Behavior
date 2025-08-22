import {z} from 'genkit';

export const GenerateRecommendationsInputSchema = z.object({
  documentation: z
    .string()
    .describe("Retailer's sales documentation for analysis."),
  customerPreferences: z
    .string()
    .describe('Description of customer preferences.'),
});
export type GenerateRecommendationsInput = z.infer<
  typeof GenerateRecommendationsInputSchema
>;

export const GenerateRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('Personalized product recommendations for the customer.'),
});
export type GenerateRecommendationsOutput = z.infer<
  typeof GenerateRecommendationsOutputSchema
>;
