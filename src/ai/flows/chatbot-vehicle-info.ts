'use server';

/**
 * @fileOverview A chatbot flow that provides information about Volkswagen vehicles.
 *
 * - chatbotVehicleInfo - A function that handles the chatbot interaction to provide vehicle information.
 * - ChatbotVehicleInfoInput - The input type for the chatbotVehicleInfo function.
 * - ChatbotVehicleInfoOutput - The return type for the chatbotVehicleInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotVehicleInfoInputSchema = z.object({
  query: z.string().describe('The user query about Volkswagen vehicles.'),
});
export type ChatbotVehicleInfoInput = z.infer<typeof ChatbotVehicleInfoInputSchema>;

const ChatbotVehicleInfoOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type ChatbotVehicleInfoOutput = z.infer<typeof ChatbotVehicleInfoOutputSchema>;

export async function chatbotVehicleInfo(input: ChatbotVehicleInfoInput): Promise<ChatbotVehicleInfoOutput> {
  return chatbotVehicleInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotVehicleInfoPrompt',
  input: {schema: ChatbotVehicleInfoInputSchema},
  output: {schema: ChatbotVehicleInfoOutputSchema},
  prompt: `You are a chatbot providing information about Volkswagen vehicles.

  Respond to the following user query with helpful and accurate information.
  Keep the response concise and easy to understand.

  Query: {{{query}}}`,
});

const chatbotVehicleInfoFlow = ai.defineFlow(
  {
    name: 'chatbotVehicleInfoFlow',
    inputSchema: ChatbotVehicleInfoInputSchema,
    outputSchema: ChatbotVehicleInfoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
