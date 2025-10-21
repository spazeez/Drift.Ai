import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-maintenance-schedule.ts';
import '@/ai/flows/chatbot-vehicle-info.ts';
import '@/ai/flows/summarize-document.ts';
import '@/ai/flows/summarize-service-history.ts';