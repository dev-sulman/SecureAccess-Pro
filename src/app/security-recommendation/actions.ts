'use server';

import {
  getSecurityRecommendations,
  type SecurityRecommendationInput,
} from '@/ai/flows/security-recommendation-tool';
import { z } from 'zod';

const SecurityRecommendationInputSchema = z.object({
  propertyType: z.enum(['residential', 'commercial']),
  location: z.string(),
  existingSecurityMeasures: z.string(),
});

type ActionResponse = {
  success: boolean;
  data?: {
    recommendations: string;
  };
  error?: string;
};

export async function getSecurityRecommendationAction(
  input: SecurityRecommendationInput
): Promise<ActionResponse> {
  const validation = SecurityRecommendationInputSchema.safeParse(input);

  if (!validation.success) {
    return {
      success: false,
      error: 'Invalid input.',
    };
  }

  try {
    const result = await getSecurityRecommendations(validation.data);
    return { success: true, data: result };
  } catch (e: any) {
    console.error(e);
    return {
      success: false,
      error: e.message || 'Failed to get recommendations from the AI service.',
    };
  }
}
