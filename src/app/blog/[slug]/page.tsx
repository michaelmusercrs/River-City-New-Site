import { blogPosts, BlogPost } from '@/lib/blog-data';
import { notFound } from 'next/navigation';
import { Calendar, User } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import BlogPostClient from "@/components/blog/BlogPostClient";

function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

// This is now a pure Server Component.
function BlogHeroHeader({ post }: { post: BlogPost }) {
    return (
        <div className="z-20 container mx-auto px-4">
            {/* Title is now rendered by the client component */}
            <div className="flex justify-center items-center space-x-4 text-lg text-white">
                <div className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    <span>{post.date}</span>
                </div>
            </div>
        </div>
    )
}

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter(p => p.slug !== post.slug).slice(0, 2);

  return (
    <article>
      {/* The BlogPostClient component handles all client-side interactivity */}
      <BlogPostClient post={post} />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
           <div className="relative z-20 -mt-40 mb-12">
               <BlogHeroHeader post={post} />
           </div>
          <div className="prose prose-lg dark:prose-invert prose-p:text-muted-foreground prose-headings:font-headline prose-headings:text-foreground">
            <p className="lead text-xl text-muted-foreground mb-8">{post.excerpt}</p>
            <p>{post.content}</p>
          </div>

          <div className="mt-16 border-t pt-8">
            <h2 className="font-headline text-2xl font-bold mb-4">Related Articles</h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {relatedPosts.map(related => (
                <Link key={related.slug} href={`/blog/${related.slug}`} className="group">
                  <div className="border rounded-lg overflow-hidden h-full transition-all duration-300 hover:border-primary/50 transform hover:-translate-y-1">
                    <div className="w-full h-40 relative">
                       <Image 
                        src={related.image || `https://picsum.photos/seed/${related.slug}/400/200`} 
                        alt={related.title} 
                        fill
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-headline text-lg font-semibold group-hover:text-primary transition-colors">{related.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{related.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}