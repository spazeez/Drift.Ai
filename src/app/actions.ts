'use server';

import { chatbotVehicleInfo } from '@/ai/flows/chatbot-vehicle-info';
import { suggestMaintenanceSchedule } from '@/ai/flows/suggest-maintenance-schedule';
import { summarizeDocument } from '@/ai/flows/summarize-document';

export async function handleChat(query: string) {
  try {
    const result = await chatbotVehicleInfo({ query });
    return result.response;
  } catch (e) {
    console.error(e);
    return 'An error occurred while processing your request.';
  }
}

export async function suggestMaintenance(vehicleId: string, telematicsData: string, historicalServiceData: string) {
  try {
    const result = await suggestMaintenanceSchedule({
      vehicleId,
      telematicsData,
      historicalServiceData,
    });
    return result;
  } catch (e) {
    console.error(e);
    return { error: 'An error occurred while generating the maintenance schedule.' };
  }
}

export async function processDocument(documentDataUri: string) {
  try {
    const result = await summarizeDocument({ documentDataUri });
    return result;
  } catch (e) {
    console.error(e);
    return { error: 'An error occurred while processing the document.' };
  }
}
