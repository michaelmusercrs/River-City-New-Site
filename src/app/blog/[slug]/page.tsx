import { blogPosts, BlogPost } from '@/lib/blog-data';
import { notFound, useRouter } from 'next/navigation';
import { Calendar, User, Upload } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useEditMode } from '@/hooks/use-edit-mode';
import { useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { uploadFile } from '@/app/admin/uploads/actions';


function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

function BlogHeroImage({ post }: { post: BlogPost }) {
    const { isEditMode } = useEditMode();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();
    const router = useRouter();
    const [isUploading, setIsUploading] = useState(false);

    const handleImageChangeClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('imageSlot', `blog-${post.slug}`);

        try {
            const result = await uploadFile(formData);
            if (result.success) {
                toast({ title: 'Success', description: 'Image updated successfully. Refreshing...' });
                // force a hard refresh to get new image
                window.location.reload();
            } else {
                toast({ variant: 'destructive', title: 'Error', description: result.message });
            }
        } catch (e) {
            toast({ variant: 'destructive', title: 'Error', description: 'An unexpected error occurred.' });
        } finally {
            setIsUploading(false);
        }
    };
    
    return (
        <div className="relative h-[50vh] w-full flex items-center justify-center text-center text-white group">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <Image
              src={`${post.image || `https://picsum.photos/seed/${post.slug}/1920/600`}`}
              alt={post.title}
              fill
              className="absolute inset-0 z-0 w-full h-full object-cover"
              key={post.image}
              priority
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
          {isEditMode && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                <Button onClick={handleImageChangeClick} disabled={isUploading}>
                    <Upload className="mr-2 h-4 w-4" />
                    {isUploading ? 'Uploading...' : 'Change Image'}
                </Button>
            </div>
          )}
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
      <BlogHeroImage post={post}/>
      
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
