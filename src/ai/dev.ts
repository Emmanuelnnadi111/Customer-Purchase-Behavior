import { config } from 'dotenv';
config();

import '@/ai/flows/generate-recommendations.ts';
import '@/ai/flows/analyze-purchase-behavior.ts';
import '@/ai/flows/analyze-sales-trends.ts';
