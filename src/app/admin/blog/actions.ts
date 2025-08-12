
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { blogPosts, BlogPost } from '@/lib/blog-data';

export async function updateBlogPost(formData: FormData) {
  const slug = formData.get('slug') as string;
  const title = formData.get('title') as string;
  const author = formData.get('author') as string;
  const date = formData.get('date') as string;
  const excerpt = formData.get('excerpt') as string;
  const content = formData.get('content') as string;

  if (!slug || !title || !author || !date || !excerpt || !content) {
    return { success: false, message: 'All fields are required.' };
  }

  try {
    const filePath = path.join(process.cwd(), 'src', 'lib', 'blog-data.ts');
    
    const postIndex = blogPosts.findIndex(p => p.slug === slug);
    if (postIndex === -1) {
      return { success: false, message: 'Blog post not found.' };
    }

    const updatedBlogPosts = [...blogPosts];
    updatedBlogPosts[postIndex] = {
      ...updatedBlogPosts[postIndex],
      title,
      author,
      date,
      excerpt,
      content,
    };

    // WARNING: This approach is not safe for concurrent writes.
    // It reconstructs the file content from the updated array.
    const fileContent = `
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  image: string;
  data_ai_hint: string;
  content: string;
  excerpt: string;
}

export const blogPosts: BlogPost[] = ${JSON.stringify(updatedBlogPosts, null, 2)};
    `.trim();

    await fs.writeFile(filePath, fileContent, 'utf-8');

    revalidatePath('/admin/blog');
    revalidatePath('/blog');
    revalidatePath(`/blog/${slug}`);

    return { success: true, message: 'Blog post updated successfully.' };

  } catch (error) {
    console.error('Failed to update blog post:', error);
    if (error instanceof Error) {
        return { success: false, message: `Update failed: ${error.message}` };
    }
    return { success: false, message: 'An unknown error occurred.' };
  }
}
