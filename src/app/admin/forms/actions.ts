
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';

// Using a simple JSON file as a persistent store for the endpoint URL.
// In a larger application, this could be a database.
const configPath = path.join(process.cwd(), 'src', 'data', 'form-config.json');

async function ensureConfigFile() {
    try {
        await fs.access(configPath);
    } catch {
        await fs.writeFile(configPath, JSON.stringify({}), 'utf-8');
    }
}

export async function saveFormEndpoint(url: string) {
    try {
        await ensureConfigFile();
        const config = { endpointUrl: url };
        await fs.writeFile(configPath, JSON.stringify(config, null, 2), 'utf-8');
        
        // Revalidate paths that use this endpoint
        revalidatePath('/contact');
        revalidatePath('/admin/forms');

        return { success: true, message: 'Endpoint URL saved successfully.' };
    } catch (error) {
        console.error('Failed to save form endpoint:', error);
        return { success: false, message: 'Failed to save the endpoint URL.' };
    }
}

export async function getFormEndpoint(): Promise<string | null> {
    try {
        await ensureConfigFile();
        const fileContents = await fs.readFile(configPath, 'utf-8');
        const config = JSON.parse(fileContents);
        return config.endpointUrl || null;
    } catch (error) {
        // If file doesn't exist or is invalid, return null
        console.error('Failed to get form endpoint:', error);
        return null;
    }
}
