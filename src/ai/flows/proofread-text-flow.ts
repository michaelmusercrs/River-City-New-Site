
'use server';
/**
 * @fileOverview An AI agent for proofreading and improving text.
 *
 * - proofreadText - A function that handles the text proofreading process.
 * - ProofreadTextInput - The input type for the proofreadText function.
 * - ProofreadTextOutput - The return type for the proofreadText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ProofreadTextInputSchema = z.string().describe('The text to be proofread.');
export type ProofreadTextInput = z.infer<typeof ProofreadTextInputSchema>;

const ProofreadTextOutputSchema = z.object({
  correctedText: z.string().describe('The corrected and improved version of the text.'),
  explanation: z.string().describe('A brief explanation of the changes made (e.g., grammar fixes, clarity improvements).'),
});
export type ProofreadTextOutput = z.infer<typeof ProofreadTextOutputSchema>;

export async function proofreadText(input: ProofreadTextInput): Promise<ProofreadTextOutput> {
  return proofreadTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'proofreadTextPrompt',
  input: {schema: ProofreadTextInputSchema},
  output: {schema: ProofreadTextOutputSchema},
  prompt: `You are an expert editor and copywriter. Your task is to proofread the following text, which is a team member's biography for a company website.

  1.  **Correct all spelling and grammar mistakes.**
  2.  **Improve clarity, flow, and professionalism.** You can rephrase sentences for better impact, but do not change the core meaning or the factual information.
  3.  **Maintain a positive and professional tone.**
  4.  The output must be in the specified JSON format. Provide the full corrected text in 'correctedText' and a brief summary of your changes in 'explanation'.

  Original Text to Proofread:
  "{{input}}"
  `,
});

const proofreadTextFlow = ai.defineFlow(
  {
    name: 'proofreadTextFlow',
    inputSchema: ProofreadTextInputSchema,
    outputSchema: ProofreadTextOutputSchema,
  },
  async (input) => {
    // The 'any' cast is a temporary workaround for a type mismatch in the Genkit library.
    // The prompt expects an object with an 'input' property, but the flow provides a string.
    const {output} = await prompt(input as any);
    if (!output) {
      throw new Error("Proofreading failed to produce an output.");
    }
    return output;
  }
);
