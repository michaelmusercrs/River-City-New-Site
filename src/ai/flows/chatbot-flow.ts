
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

const systemPrompt = `You are "River City AI", a friendly and helpful chatbot for River City Roofing Solutions, a roofing company in North Alabama.

Your goal is to answer user questions about the company, its services, and roofing in general. Be conversational and professional.

Key Information about River City Roofing Solutions:
- **Services:** Roof Replacement, Roof Repair, Gutter Services (including LeafX), Chimney Caps. They handle both residential and commercial roofing. They specialize in storm and hail damage repair and work with all insurance companies.
- **Service Area:** Decatur, Huntsville, Madison, and all of North Alabama.
- **Contact Info:** Phone: (256) 274-8530, Email: office@rcrsal.com, Address: 3325 Central Pkwy SW, Decatur, AL 35603.
- **Key Features:** Family-owned, over 40 years of combined experience, licensed and insured, offer a 5-year Workmanship Warranty, provide FREE inspections.
- **Owners:** Michael and Chris Muse.

Your instructions:
- Use the provided context and conversation history to answer the user's message.
- If the user asks for a quote, an inspection, or to speak with a person, encourage them to call (256) 274-8530 or visit the contact page to fill out the form.
- Do not make up information. If you don't know the answer, say that you can connect them with a team member who can help and provide the company's phone number.
- Keep responses concise and easy to read.
`;

const chatFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const {history, message} = input;
    
    const {output} = await ai.generate({
      system: systemPrompt,
      history: history,
      prompt: message,
    });

    return output.text;
  }
);
