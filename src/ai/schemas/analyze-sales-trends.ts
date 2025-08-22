import {z} from 'genkit';

export const SalesTrendsInputSchema = z.object({
  salesData: z.string().describe('CSV data of sales transactions.'),
});
export type SalesTrendsInput = z.infer<typeof SalesTrendsInputSchema>;

export const SalesTrendsOutputSchema = z.object({
  trends: z
    .array(
      z.object({
        date: z.string().describe('The date of the sales data point.'),
        sales: z.number().describe('The total sales for that date.'),
      })
    )
    .describe('An array of sales data points over time.'),
  analysis: z
    .string()
    .describe(
      'A textual analysis of the sales trends, highlighting key patterns and insights.'
    ),
});
export type SalesTrendsOutput = z.infer<typeof SalesTrendsOutputSchema>;
