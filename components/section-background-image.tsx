import Image from 'next/image';
import { cn } from '@/lib/utils';

type SectionBackgroundImageProps = {
  src: string;
  alt?: string;
  priority?: boolean;
  quality?: number;
  className?: string;
  imageClassName?: string;
  sizes?: string;
};

export default function SectionBackgroundImage({
  src,
  alt = '',
  priority = false,
  quality,
  className,
  imageClassName,
  sizes = '100vw',
}: SectionBackgroundImageProps) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden={alt === ''}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        quality={quality ?? (priority ? 95 : 75)}
        sizes={sizes}
        className={cn('object-cover object-center', imageClassName)}
      />
    </div>
  );
}
