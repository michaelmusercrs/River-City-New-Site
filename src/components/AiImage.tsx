"use client";

import { generateImage } from "@/ai/flows/generate-image-flow";
import Image, { ImageProps } from "next/image";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";

interface AiImageProps extends Omit<ImageProps, 'src' | 'alt'> {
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
          setImageUrl(`https://placehold.co/${props.width}x${props.height}.png`);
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
    return <Skeleton className="w-full h-full" style={{width: props.width, height: props.height}} />;
  }

  return <Image src={imageUrl} alt={alt} {...props} />;
}
