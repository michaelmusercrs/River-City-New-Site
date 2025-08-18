
'use server';
/**
 * @fileOverview An image classification AI agent.
 *
 * - classifyImage - A function that handles image classification.
 * - ClassifyImageInput - The input type for the classifyImage function.
 * - ClassifyImageOutput - The return type for the classifyImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { teamMembers } from '@/lib/team-data-client';

const ClassifyImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to classify, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
   teamMemberNames: z.array(z.string()).describe("A list of team member names to check against if the image is a team profile photo."),
   prompt: z.string().optional().describe("An optional user-provided prompt for additional context.")
});
export type ClassifyImageInput = z.infer<typeof ClassifyImageInputSchema>;

const ClassifyImageOutputSchema = z.object({
  imageType: z.enum(['logo', 'team-profile', 'qr-code', 'general']).describe("The classified type of the image."),
  teamMemberName: z.string().optional().describe("If the image type is 'team-profile', you MUST return the name of the team member identified from the provided list. Do not guess. If you cannot match a name, classify as 'general'."),
});
export type ClassifyImageOutput = z.infer<typeof ClassifyImageOutputSchema>;

export async function classifyImage(input: Omit<ClassifyImageInput, 'teamMemberNames'>): Promise<ClassifyImageOutput> {
  const allMembers = teamMembers; // Use client-safe data
  const fullInput: ClassifyImageInput = {
    ...input,
    teamMemberNames: allMembers.map(m => m.name),
  };
  return classifyImageFlow(fullInput);
}

const prompt = ai.definePrompt({
  name: 'classifyImagePrompt',
  input: {schema: ClassifyImageInputSchema},
  output: {schema: ClassifyImageOutputSchema},
  prompt: `You are an expert at analyzing and classifying images for a website. 
  Your goal is to determine the type of image provided. The possible types are: 'logo', 'team-profile', 'qr-code', or 'general'.

  - 'logo': The image is a company logo. It might contain text or graphics, but it's not a photograph of a person or a scene.
  - 'team-profile': The image is a headshot or portrait of a person. It is clearly a profile picture. If you classify it as 'team-profile', you MUST identify which team member from the list it is and return their name in the 'teamMemberName' field. If it looks like a person but you cannot confidently match the person to a name in the list, you MUST classify it as 'general'.
  - 'qr-code': The image is a QR code, which is a square matrix of black and white pixels.
  - 'general': The image is a photograph of a scene, object, or project, like a house, a roof, or construction work. It is not a logo or a QR code. This is also the fallback if a profile photo cannot be matched to a name.

  Use the user's prompt for additional context if provided.
  User's prompt: {{{prompt}}}

  Here are the names of the team members:
  {{#each teamMemberNames}}- {{this}}{{/each}}

  Analyze the following image and classify it. Remember the rules for 'team-profile' classification.

  Image: {{media url=photoDataUri}}`,
});

const classifyImageFlow = ai.defineFlow(
  {
    name: 'classifyImageFlow',
    inputSchema: ClassifyImageInputSchema,
    outputSchema: ClassifyImageOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("Image classification failed to produce an output.");
    }
    // If AI hallucinates a name not on the list, correct it.
    if (output.imageType === 'team-profile' && output.teamMemberName && !input.teamMemberNames.includes(output.teamMemberName)) {
        output.teamMemberName = undefined;
        output.imageType = 'general';
    }
    return output;
  }
);
