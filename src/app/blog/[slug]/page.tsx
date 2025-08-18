
import { blogPosts, BlogPost } from '@/lib/blog-data';
import { notFound } from 'next/navigation';
import { Calendar, User } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter(p => p.slug !== post.slug).slice(0, 2);

  return (
    <article>
      <div className="relative h-[50vh] w-full flex items-center justify-center text-center text-white">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <Image
              src={post.image || 'https://placehold.co/1920x600.png'}
              alt={post.title}
              width={1920}
              height={600}
              className="absolute inset-0 z-0 w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/1920x600.png'; }}
          />
          <div className="z-20 container mx-auto px-4">
              <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                  {post.title}
              </h1>
              <div className="flex justify-center items-center space-x-4 text-lg">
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
      </div>
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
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
                        src={related.image || `https://placehold.co/400x200.png`} 
                        alt={related.title} 
                        width={400} 
                        height={200} 
                        className="w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.src = `https://placehold.co/400x200.png`; }}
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
