
'use client';

import Image from 'next/image';
import imageData from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

type ImageKeys = keyof typeof imageData;

interface StaticImageProps extends Omit<ComponentProps<typeof Image>, 'src' | 'alt'> {
  imageSlot: ImageKeys;
  alt: string;
}

export default function StaticImage({ imageSlot, alt, className, ...props }: StaticImageProps) {
  const imageInfo = imageData[imageSlot];
  
  // Use the src from the JSON file, or a fallback if it's missing.
  const src = imageInfo?.src ?? `https://picsum.photos/seed/${imageSlot}/600/400`;

  return (
    <Image
      src={src}
      alt={alt}
      className={cn(className)}
      {...props}
    />
  );
}
