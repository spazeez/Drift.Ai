'use server';

/**
 * @fileOverview A flow for suggesting a maintenance schedule based on telematics data.
 *
 * - suggestMaintenanceSchedule - A function that suggests a maintenance schedule.
 * - SuggestMaintenanceScheduleInput - The input type for the suggestMaintenanceSchedule function.
 * - SuggestMaintenanceScheduleOutput - The return type for the suggestMaintenanceSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMaintenanceScheduleInputSchema = z.object({
  vehicleId: z.string().describe('The ID of the vehicle.'),
  telematicsData: z.string().describe('The telematics data for the vehicle as a JSON string.'),
  historicalServiceData: z.string().describe('The historical service data for the vehicle as a JSON string.'),
});

export type SuggestMaintenanceScheduleInput = z.infer<typeof SuggestMaintenanceScheduleInputSchema>;

const SuggestMaintenanceScheduleOutputSchema = z.object({
  maintenanceSchedule: z.string().describe('The suggested maintenance schedule for the vehicle as a JSON string.'),
  reasoning: z.string().describe('The reasoning behind the suggested maintenance schedule.'),
});

export type SuggestMaintenanceScheduleOutput = z.infer<typeof SuggestMaintenanceScheduleOutputSchema>;

export async function suggestMaintenanceSchedule(
  input: SuggestMaintenanceScheduleInput
): Promise<SuggestMaintenanceScheduleOutput> {
  return suggestMaintenanceScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMaintenanceSchedulePrompt',
  input: {schema: SuggestMaintenanceScheduleInputSchema},
  output: {schema: SuggestMaintenanceScheduleOutputSchema},
  prompt: `You are an AI assistant that suggests maintenance schedules for vehicles based on their telematics data and historical service data.

  Vehicle ID: {{{vehicleId}}}
  Telematics Data: {{{telematicsData}}}
  Historical Service Data: {{{historicalServiceData}}}

  Please provide a maintenance schedule as a JSON string and reasoning for the suggested schedule.
  The JSON string should include an array of maintenance items with their descriptions and due dates.`,
});

const suggestMaintenanceScheduleFlow = ai.defineFlow(
  {
    name: 'suggestMaintenanceScheduleFlow',
    inputSchema: SuggestMaintenanceScheduleInputSchema,
    outputSchema: SuggestMaintenanceScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
