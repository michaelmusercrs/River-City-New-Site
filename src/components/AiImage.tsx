"use client";

import { generateImage } from "@/ai/flows/generate-image-flow";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";
import { cn } from "@/lib/utils";

interface AiImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  'data-ai-hint': string;
  alt: string;
}

export default function AiImage({ 'data-ai-hint': dataAiHint, alt, ...props }: AiImageProps) {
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
          const width = typeof props.width === 'number' ? props.width : 600;
          const height = typeof props.height === 'number' ? props.height : 400;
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
  }, [dataAiHint, props.width, props.height]);

  if (loading || !imageUrl) {
    const { width, height, className } = props;
    const style: React.CSSProperties = {};
    if (typeof width === 'number') style.width = `${width}px`;
    if (typeof height === 'number') style.height = `${height}px`;

    // Only set width/height if they are not 100%
    if (typeof width === 'string' && width !== '100%') style.width = width;
    if (typeof height === 'string' && height !== '100%') style.height = height;

    return <Skeleton className={cn("w-full h-full", className)} style={style} />;
  }

  return <img src={imageUrl} alt={alt} {...props} />;
}
