
'use client';

import Image from 'next/image';
import { useState } from 'react';
import imageData from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';

type ImageKeys = keyof typeof imageData;

interface StaticImageProps {
  imageSlot: ImageKeys;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  [key: string]: any;
}

const placeholderImage = 'https://placehold.co/600x400.png';

export default function StaticImage({ imageSlot, alt, width, height, fill = false, className, ...props }: StaticImageProps) {
  const [imgSrc, setImgSrc] = useState(imageData[imageSlot]?.src || placeholderImage);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fill={fill}
      className={cn(className)}
      onError={() => {
        setImgSrc(placeholderImage);
      }}
      {...props}
    />
  );
}
