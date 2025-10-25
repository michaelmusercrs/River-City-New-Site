
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';

const configDir = path.join(process.cwd(), 'src', 'data');
const configPath = path.join(configDir, 'feature-flags.json');

interface FeatureFlags {
  isGoatFeatureEnabled: boolean;
  isChatbotEnabled: boolean;
}

async function readFeatureFlags(): Promise<FeatureFlags> {
    try {
        await fs.mkdir(configDir, { recursive: true });
        const fileContents = await fs.readFile(configPath, 'utf-8');
        return JSON.parse(fileContents);
    } catch (error) {
        // If file doesn't exist or is invalid, return default state
        return { isGoatFeatureEnabled: false, isChatbotEnabled: false };
    }
}

async function writeFeatureFlags(flags: FeatureFlags) {
    await fs.writeFile(configPath, JSON.stringify(flags, null, 2), 'utf-8');
}

export async function getGoatFeatureState(): Promise<{ isEnabled: boolean }> {
    const flags = await readFeatureFlags();
    return { isEnabled: flags.isGoatFeatureEnabled };
}

export async function setGoatFeatureState(isEnabled: boolean) {
    try {
        const flags = await readFeatureFlags();
        flags.isGoatFeatureEnabled = isEnabled;
        await writeFeatureFlags(flags);

        // Revalidate the header and goat pages
        revalidatePath('/', 'layout');
        revalidatePath('/admin/goat');
        revalidatePath('/goat');

        return { success: true, message: `Goat feature ${isEnabled ? 'enabled' : 'disabled'}.` };
    } catch (error) {
        console.error('Failed to set Goat feature state:', error);
        return { success: false, message: 'Failed to update settings.' };
    }
}

export async function getChatbotFeatureState(): Promise<{ isEnabled: boolean }> {
    const flags = await readFeatureFlags();
    return { isEnabled: flags.isChatbotEnabled };
}

export async function setChatbotFeatureState(isEnabled: boolean) {
    try {
        const flags = await readFeatureFlags();
        flags.isChatbotEnabled = isEnabled;
        await writeFeatureFlags(flags);

        // Revalidate the root layout to show/hide chatbot
        revalidatePath('/', 'layout');
        revalidatePath('/admin/chatbot');

        return { success: true, message: `Chatbot feature ${isEnabled ? 'enabled' : 'disabled'}.` };
    } catch (error) {
        console.error('Failed to set Chatbot feature state:', error);
        return { success: false, message: 'Failed to update settings.' };
    }
}
