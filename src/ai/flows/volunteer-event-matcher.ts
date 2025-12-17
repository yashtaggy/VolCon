'use server';

/**
 * @fileOverview A volunteer-event matching AI agent.
 *
 * - volunteerEventMatcher - A function that handles the volunteer event matching process.
 * - VolunteerEventMatcherInput - The input type for the volunteerEventMatcher function.
 * - VolunteerEventMatcherOutput - The return type for the volunteerEventMatcher function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VolunteerEventMatcherInputSchema = z.object({
  volunteerInterests: z
    .string()
    .describe('A comma separated list of the volunteer user interests.'),
  volunteerAvailability: z
    .string()
    .describe('The availability of the volunteer.'),
  eventDetails: z.string().describe('Details of the NGO events.'),
});
export type VolunteerEventMatcherInput = z.infer<
  typeof VolunteerEventMatcherInputSchema
>;

const VolunteerEventMatcherOutputSchema = z.object({
  matchedEvents: z
    .string()
    .describe(
      'The events that closely matches the volunteers interest and availability.'
    ),
});
export type VolunteerEventMatcherOutput = z.infer<
  typeof VolunteerEventMatcherOutputSchema
>;

export async function volunteerEventMatcher(
  input: VolunteerEventMatcherInput
): Promise<VolunteerEventMatcherOutput> {
  return volunteerEventMatcherFlow(input);
}

const prompt = ai.definePrompt({
  name: 'volunteerEventMatcherPrompt',
  input: {schema: VolunteerEventMatcherInputSchema},
  output: {schema: VolunteerEventMatcherOutputSchema},
  prompt: `You are an AI assistant helping match volunteers with suitable NGO events.

  Based on the volunteer's interests: {{{volunteerInterests}}},
  their availability: {{{volunteerAvailability}}},
  and the following event details: {{{eventDetails}}},

  Determine and list the events that closely align with the volunteer's preferences and schedule.
  `,
});

const volunteerEventMatcherFlow = ai.defineFlow(
  {
    name: 'volunteerEventMatcherFlow',
    inputSchema: VolunteerEventMatcherInputSchema,
    outputSchema: VolunteerEventMatcherOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
