import {z} from 'genkit';

export const AnalyzePurchaseBehaviorInputSchema = z.object({
  documentationDataUri: z
    .string()
    .describe(
      "The retailer's sales documentation as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzePurchaseBehaviorInput = z.infer<
  typeof AnalyzePurchaseBehaviorInputSchema
>;

export const AnalyzePurchaseBehaviorOutputSchema = z.object({
  analysis: z
    .string()
    .describe('The analysis of purchase patterns and behaviors.'),
  suggestions: z
    .string()
    .describe('Suggestions for the retailer to drive revenue.'),
});
export type AnalyzePurchaseBehaviorOutput = z.infer<
  typeof AnalyzePurchaseBehaviorOutputSchema
>;
