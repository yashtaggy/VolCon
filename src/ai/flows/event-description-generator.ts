'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating event descriptions from a title and category.
 *
 * The flow uses a prompt to instruct the LLM to create an engaging event description based on the provided title and category.
 *
 * @interface EventDescriptionInput - Defines the input schema for the event description generator.
 * @interface EventDescriptionOutput - Defines the output schema for the event description generator.
 * @function generateEventDescription - The main function to trigger the event description generation flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EventDescriptionInputSchema = z.object({
  title: z.string().describe('The title of the event.'),
  category: z.string().describe('The category of the event (e.g., "Environment", "Community", "Health").'),
});

export type EventDescriptionInput = z.infer<typeof EventDescriptionInputSchema>;

const EventDescriptionOutputSchema = z.object({
  description: z.string().describe('A detailed and engaging description of the event.'),
});

export type EventDescriptionOutput = z.infer<typeof EventDescriptionOutputSchema>;

export async function generateEventDescription(
  input: EventDescriptionInput
): Promise<EventDescriptionOutput> {
  return eventDescriptionFlow(input);
}

const eventDescriptionPrompt = ai.definePrompt({
  name: 'eventDescriptionPrompt',
  input: {schema: EventDescriptionInputSchema},
  output: {schema: EventDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating engaging event descriptions for non-profit organizations.

  Based on the event title and category, generate a compelling and detailed description that will attract volunteers.

  Title: {{{title}}}
  Category: {{{category}}}

  Description:`,
});

const eventDescriptionFlow = ai.defineFlow(
  {
    name: 'eventDescriptionFlow',
    inputSchema: EventDescriptionInputSchema,
    outputSchema: EventDescriptionOutputSchema,
  },
  async input => {
    const {output} = await eventDescriptionPrompt(input);
    return output!;
  }
);
