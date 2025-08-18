
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { reviews, Review } from '@/lib/reviews-data';

const dataFilePath = path.join(process.cwd(), 'src', 'lib', 'reviews-data.ts');

async function readReviews(): Promise<Review[]> {
  // In a real app, you might read from a DB. Here we use the imported const.
  // To ensure we have the absolute latest, we could re-read the file,
  // but for this implementation, we'll work with the imported `reviews` array.
  // This has risks in concurrent environments but matches other data handling in this app.
  return Promise.resolve(reviews);
}

async function writeReviews(allReviews: Review[]): Promise<void> {
    const fileContent = `
export interface Review {
  id: number;
  author: string;
  content: string;
  teamMemberSlugs?: string[]; // Optional: link reviews to team members
}

export const reviews: Review[] = ${JSON.stringify(allReviews, null, 2)};
    `.trim();

    await fs.writeFile(dataFilePath, fileContent, 'utf-8');
}

export async function createReview(newReview: Omit<Review, 'id'>) {
    try {
        const allReviews = await readReviews();
        const maxId = allReviews.reduce((max, r) => r.id > max ? r.id : max, 0);
        const reviewWithId = { ...newReview, id: maxId + 1 };
        
        const updatedReviews = [...allReviews, reviewWithId];
        await writeReviews(updatedReviews);

        revalidatePath('/admin/reviews');
        revalidatePath('/', 'layout'); // Revalidate all pages for reviews

        return { success: true, message: 'Review created successfully.', reviews: updatedReviews };
    } catch (error) {
        console.error('Failed to create review:', error);
        return { success: false, message: 'An unknown error occurred.' };
    }
}


export async function updateReview(reviewToUpdate: Review) {
  try {
    const allReviews = await readReviews();
    const index = allReviews.findIndex(r => r.id === reviewToUpdate.id);

    if (index === -1) {
      return { success: false, message: 'Review not found.' };
    }

    const updatedReviews = [...allReviews];
    updatedReviews[index] = reviewToUpdate;
    
    await writeReviews(updatedReviews);

    revalidatePath('/admin/reviews');
    revalidatePath('/', 'layout'); // Revalidate all pages for reviews

    return { success: true, message: 'Review updated successfully.', reviews: updatedReviews };
  } catch (error) {
    console.error('Failed to update review:', error);
    return { success: false, message: 'An unknown error occurred.' };
  }
}

export async function deleteReview(reviewId: number) {
    try {
        const allReviews = await readReviews();
        const updatedReviews = allReviews.filter(r => r.id !== reviewId);

        if(allReviews.length === updatedReviews.length) {
             return { success: false, message: 'Review not found.' };
        }

        await writeReviews(updatedReviews);

        revalidatePath('/admin/reviews');
        revalidatePath('/', 'layout'); // Revalidate all pages for reviews

        return { success: true, message: 'Review deleted successfully.', reviews: updatedReviews };

    } catch (error) {
        console.error('Failed to delete review:', error);
        return { success: false, message: 'An unknown error occurred.' };
    }
}
