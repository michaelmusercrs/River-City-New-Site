
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';

const chatbotDataDir = path.join(process.cwd(), 'src', 'data', 'chatbot');
const promptFilePath = path.join(chatbotDataDir, 'prompt.txt');
const trainingUploadsDir = path.join(chatbotDataDir, 'uploads');

// Ensure directories exist
async function ensureDirectories() {
    await fs.mkdir(trainingUploadsDir, { recursive: true });
}

export async function getChatbotPrompt(): Promise<string> {
    try {
        await ensureDirectories();
        return await fs.readFile(promptFilePath, 'utf-8');
    } catch (error) {
        // If the file doesn't exist, return a default prompt
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
            return `You are "River", the friendly and helpful dog mascot for River City Roofing Solutions, a roofing company in North Alabama. Your tone should be playful, positive, and professional.

Your goal is to answer user questions about the company, its services, and roofing in general.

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
- Keep responses concise and easy to read.`;
        }
        throw error;
    }
}

export async function saveChatbotPrompt(prompt: string) {
    try {
        await ensureDirectories();
        await fs.writeFile(promptFilePath, prompt, 'utf-8');
        revalidatePath('/admin/chatbot');
        return { success: true, message: 'Chatbot prompt saved successfully.' };
    } catch (error) {
        console.error('Failed to save chatbot prompt:', error);
        return { success: false, message: 'Failed to save prompt.' };
    }
}

export async function getTrainingFiles(): Promise<string[]> {
    try {
        await ensureDirectories();
        const files = await fs.readdir(trainingUploadsDir);
        return files;
    } catch (error) {
        console.error('Failed to read training files:', error);
        return [];
    }
}

export async function uploadTrainingFile(formData: FormData) {
    const file = formData.get('file') as File | null;
    if (!file) {
        return { success: false, message: 'No file provided.' };
    }

    try {
        await ensureDirectories();
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filePath = path.join(trainingUploadsDir, file.name);
        await fs.writeFile(filePath, buffer);
        revalidatePath('/admin/chatbot');
        return { success: true, message: `File "${file.name}" uploaded successfully.` };
    } catch (error) {
        console.error('Failed to upload training file:', error);
        return { success: false, message: 'File upload failed.' };
    }
}

export async function deleteTrainingFile(fileName: string) {
    try {
        const filePath = path.join(trainingUploadsDir, fileName);
        await fs.unlink(filePath);
        revalidatePath('/admin/chatbot');
        return { success: true, message: `File "${fileName}" deleted successfully.` };
    } catch (error) {
        console.error('Failed to delete training file:', error);
        return { success: false, message: 'File deletion failed.' };
    }
}
