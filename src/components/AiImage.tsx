"use client";

import { generateImage } from "@/ai/flows/generate-image-flow";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";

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
    const width = typeof props.width === 'number' ? props.width : '100%';
    const height = typeof props.height === 'number' ? props.height : '100%';
    return <Skeleton className="w-full h-full" style={{width: width, height: height}} />;
  }

  // Using a standard img tag to better handle dynamically generated src
  return <img src={imageUrl} alt={alt} {...props} />;
}
