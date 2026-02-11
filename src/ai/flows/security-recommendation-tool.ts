'use server';
/**
 * @fileOverview Generates tailored security upgrade recommendations based on property type, location, and existing security measures.
 *
 * - getSecurityRecommendations - A function that generates security recommendations.
 * - SecurityRecommendationInput - The input type for the getSecurityRecommendations function.
 * - SecurityRecommendationOutput - The return type for the getSecurityRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SecurityRecommendationInputSchema = z.object({
  propertyType: z
    .enum(['residential', 'commercial'])
    .describe('The type of the property (residential or commercial).'),
  location: z.string().describe('The location of the property.'),
  existingSecurityMeasures: z
    .string()
    .describe('Details about the existing security measures in place.'),
});
export type SecurityRecommendationInput = z.infer<typeof SecurityRecommendationInputSchema>;

const SecurityRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('Personalized security upgrade recommendations for the property.'),
});
export type SecurityRecommendationOutput = z.infer<typeof SecurityRecommendationOutputSchema>;

export async function getSecurityRecommendations(
  input: SecurityRecommendationInput
): Promise<SecurityRecommendationOutput> {
  return securityRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'securityRecommendationPrompt',
  input: {schema: SecurityRecommendationInputSchema},
  output: {schema: SecurityRecommendationOutputSchema},
  prompt: `You are a security expert providing recommendations to improve property security.

  Based on the property type, location, and existing security measures, provide tailored upgrade recommendations.
  Incorporate publicly available data on current security landscape and threats.

  Property Type: {{{propertyType}}}
  Location: {{{location}}}
  Existing Security Measures: {{{existingSecurityMeasures}}}

  Provide clear and actionable recommendations to enhance security effectively.
  `,
});

const securityRecommendationFlow = ai.defineFlow(
  {
    name: 'securityRecommendationFlow',
    inputSchema: SecurityRecommendationInputSchema,
    outputSchema: SecurityRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
