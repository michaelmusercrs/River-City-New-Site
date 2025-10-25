
'use server';
/**
 * @fileOverview A friendly AI chatbot for the company website.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { promises as fs } from 'fs';
import path from 'path';
import { Part } from 'genkit';

const ChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('The conversation history.'),
  message: z.string().describe('The latest user message.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export type ChatOutput = string;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatbotDataDir = path.join(process.cwd(), 'src', 'data', 'chatbot');
const promptFilePath = path.join(chatbotDataDir, 'prompt.txt');
const trainingUploadsDir = path.join(chatbotDataDir, 'uploads');

async function getTrainingContext(): Promise<{ systemPrompt: string, contextParts: Part[] }> {
    let systemPrompt: string;
    try {
        systemPrompt = await fs.readFile(promptFilePath, 'utf-8');
    } catch (e) {
        console.warn("Could not read prompt.txt, using default prompt.");
        systemPrompt = "You are a helpful AI assistant."; // Fallback
    }

    const contextParts: Part[] = [];
    try {
        const files = await fs.readdir(trainingUploadsDir);
        for (const file of files) {
            const filePath = path.join(trainingUploadsDir, file);
            const extension = path.extname(file).toLowerCase();
            const buffer = await fs.readFile(filePath);

            if (['.txt', '.html', '.xml', '.md'].includes(extension)) {
                contextParts.push({ text: buffer.toString('utf-8') });
            } else if (['.png', '.jpeg', '.jpg', '.webp'].includes(extension)) {
                 const mimeType = `image/${extension.substring(1)}`;
                 contextParts.push({ media: { url: `data:${mimeType};base64,${buffer.toString('base64')}` } });
            }
             // Note: PDF processing would require a library like pdf-parse
        }
    } catch (e) {
        console.error("Error reading training files:", e);
    }
    
    return { systemPrompt, contextParts };
}


const chatFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const {history, message} = input;
    const { systemPrompt, contextParts } = await getTrainingContext();
    
    const parts = [
      { text: systemPrompt },
      ...history.map(({ content, role }) => ({ text: `${role}: ${content}` })),
      ...contextParts,
      { text: message },
    ];

    const { output } = await ai.generate(parts);

    return output?.text ?? "I'm sorry, I'm having trouble thinking of a response right now. Please try asking in a different way.";
  }
);
