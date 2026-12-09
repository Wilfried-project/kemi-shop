'use client';

import { getProductVisual } from '@/lib/product-visuals';

interface ProductImageProps {
  slug: string;
  categorySlug?: string;
  image?: string | null;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProductImage({ slug, categorySlug, image, name, size = 'md' }: ProductImageProps) {
  if (image) {
    return <img src={image} alt={name} className="w-full h-full object-cover" />;
  }

  const visual = getProductVisual(slug, categorySlug);
  const emojiSize = size === 'sm' ? 'text-5xl' : size === 'md' ? 'text-7xl' : 'text-8xl';

  return (
    <div
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      style={{ background: visual.gradient }}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 left-3 text-2xl rotate-12 select-none">
          {visual.emoji}
        </div>
        <div className="absolute bottom-4 right-2 text-3xl -rotate-12 select-none">
          {visual.emoji}
        </div>
        <div className="absolute top-1/3 right-1/4 text-xl rotate-45 select-none">
          {visual.emoji}
        </div>
      </div>
      <span className={`${emojiSize} select-none drop-shadow-lg relative z-10`} role="img" aria-label={name}>
        {visual.emoji}
      </span>
    </div>
  );
}
