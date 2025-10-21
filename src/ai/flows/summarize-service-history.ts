'use server';

/**
 * @fileOverview Summarizes a vehicle's service history for technicians.
 *
 * - summarizeServiceHistory - A function that summarizes the service history.
 * - SummarizeServiceHistoryInput - The input type for the summarizeServiceHistory function.
 * - SummarizeServiceHistoryOutput - The return type for the summarizeServiceHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeServiceHistoryInputSchema = z.object({
  vehicleServiceHistory: z.string().describe('The full service history of the vehicle.'),
});
export type SummarizeServiceHistoryInput = z.infer<typeof SummarizeServiceHistoryInputSchema>;

const SummarizeServiceHistoryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the vehicle service history.'),
});
export type SummarizeServiceHistoryOutput = z.infer<typeof SummarizeServiceHistoryOutputSchema>;

export async function summarizeServiceHistory(input: SummarizeServiceHistoryInput): Promise<SummarizeServiceHistoryOutput> {
  return summarizeServiceHistoryFlow(input);
}

const summarizeServiceHistoryPrompt = ai.definePrompt({
  name: 'summarizeServiceHistoryPrompt',
  input: {schema: SummarizeServiceHistoryInputSchema},
  output: {schema: SummarizeServiceHistoryOutputSchema},
  prompt: `You are a service technician reviewing a vehicle's service history.

  Please provide a concise summary of the following service history, highlighting any recurring issues or potential problems:

  Service History:
  {{vehicleServiceHistory}}`,
});

const summarizeServiceHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeServiceHistoryFlow',
    inputSchema: SummarizeServiceHistoryInputSchema,
    outputSchema: SummarizeServiceHistoryOutputSchema,
  },
  async input => {
    const {output} = await summarizeServiceHistoryPrompt(input);
    return output!;
  }
);
