"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { BlogPost } from "@/lib/blog-data";
import { useEditMode } from "@/hooks/use-edit-mode";
import { useToast } from "@/hooks/use-toast";
import { uploadFile } from "@/app/admin/uploads/actions";
import { Button } from "@/components/ui/button";
import { Upload, User, Calendar } from "lucide-react";
import Image from "next/image";

function BlogHeroHeader({ post }: { post: BlogPost }) {
    return (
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
    )
}

// This component now contains all the client-side logic that was in the page.
function BlogHeroImage({ post }: { post: BlogPost }) {
    const { isEditMode } = useEditMode();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();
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
              <BlogHeroHeader post={post} />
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


export default function BlogPostClient({ post }: { post: BlogPost }) {
  // All client-side logic is now contained here.
  // The main BlogHeroImage component needs the hooks, so we render it here.
  return <BlogHeroImage post={post} />;
}
