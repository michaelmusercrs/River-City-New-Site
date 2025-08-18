
"use client";

import { generateImage } from "@/ai/flows/generate-image-flow";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface AiImageProps {
  'data-ai-hint': string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  [key: string]: any;
}

export default function AiImage({ 'data-ai-hint': dataAiHint, alt, width, height, className, ...props }: AiImageProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const generate = async () => {
      try {
        setLoading(true);
        const url = await generateImage(dataAiHint);
        if (isMounted) {
          setImageUrl(url);
        }
      } catch (e) {
        console.error('Failed to generate image', e);
        // Fallback to placeholder if generation fails.
        if (isMounted) {
          setImageUrl(`https://placehold.co/${width}x${height}.png`);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    generate();
    return () => {
      isMounted = false;
    };
  }, [dataAiHint, width, height]);

  if (loading || !imageUrl) {
    const style: React.CSSProperties = {
      width: `${width}px`,
      height: `${height}px`,
    };
    return <Skeleton className={cn("w-full h-full", className)} style={style} />;
  }

  return <Image src={imageUrl} alt={alt} width={width} height={height} className={className} {...props} />;
}
