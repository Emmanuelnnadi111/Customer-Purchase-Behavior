'use server';

import { analyzePurchaseBehavior } from '@/ai/flows/analyze-purchase-behavior';
import { generateRecommendations } from '@/ai/flows/generate-recommendations';
import { analyzeSalesTrends } from '@/ai/flows/analyze-sales-trends';

export async function runAnalysis(dataUri: string) {
  try {
    const result = await analyzePurchaseBehavior({ documentationDataUri: dataUri });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error running analysis:', error);
    return { success: false, error: 'Failed to analyze the document. Please check the document format and try again.' };
  }
}

export async function runRecommendations(documentation: string, customerPreferences: string) {
  try {
    const result = await generateRecommendations({ documentation, customerPreferences });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating recommendations:', error);
    return { success: false, error: 'Failed to generate recommendations. Please try again later.' };
  }
}

export async function runSalesTrendsAnalysis(salesData: string) {
    try {
      const result = await analyzeSalesTrends({ salesData });
      return { success: true, data: result };
    } catch (error) {
      console.error('Error running sales trends analysis:', error);
      return { success: false, error: 'Failed to analyze sales trends. Please try again later.' };
    }
  }
