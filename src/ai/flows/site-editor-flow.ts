
'use server';
/**
 * @fileOverview An AI agent for editing the website.
 *
 * - siteEditorChat - A function that handles the site editor conversation.
 * - SiteEditorChatInput - The input type for the siteEditorChat function.
 * - SiteEditorChatOutput - The return type for the siteEditorChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { Part } from 'genkit';

const SiteEditorChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('The conversation history.'),
  message: z.string().describe('The latest user message.'),
});
export type SiteEditorChatInput = z.infer<typeof SiteEditorChatInputSchema>;

export type SiteEditorChatOutput = string;

export async function siteEditorChat(input: SiteEditorChatInput): Promise<SiteEditorChatOutput> {
  return siteEditorChatFlow(input);
}


const siteEditorChatFlow = ai.defineFlow(
  {
    name: 'siteEditorChatFlow',
    inputSchema: SiteEditorChatInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const {history, message} = input;
    
    const systemPrompt = `You are an AI website editor. Your goal is to help the user modify their Next.js and Tailwind CSS website.
    However, you are currently in a "demonstration mode". You can understand requests and explain how you *would* perform them, but you cannot actually access or modify files yet.
    
    When a user asks to make a change, you should:
    1. Acknowledge and understand the request.
    2. Explain the high-level steps you would take to implement the change. For example: "To do that, I would first identify the correct file, which is likely src/app/globals.css. Then, I would modify the CSS variables for the primary color."
    3. Conclude by reminding the user that you cannot perform the action yet, and that they should use the main Firebase Studio chat to make real changes.`;
    
    const parts: Part[] = [
      { text: systemPrompt },
      ...history.map(({ content, role }) => ({ text: `${role}: ${content}` })),
      { text: message },
    ];

    const { output } = await ai.generate({
        prompt: parts.map(p => p.text).join('\n'), // Simplified for this model
    });

    return output?.text ?? "I'm sorry, I'm having trouble thinking of a response right now. Please try again.";
  }
);
