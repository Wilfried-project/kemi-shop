'use client';

import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/lib/cart';
import ProductImage from './ProductImage';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  promoPrice?: number | null;
  image?: string | null;
  category?: string;
  categorySlug?: string;
  unit: string;
  minOrder: number;
}

export default function ProductCard({ id, name, slug, price, promoPrice, image, category, categorySlug, unit, minOrder }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, name, price, promoPrice, image, unit, minOrder });
  };

  return (
    <Link href={`/produit/${slug}`} className="group bg-white rounded-2xl overflow-hidden flex flex-col card-hover border border-gray-100/80">
      <div className="aspect-square relative overflow-hidden bg-gray-50">
        <div className="w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out">
          <ProductImage slug={slug} categorySlug={categorySlug} image={image} name={name} size="md" />
        </div>
        {promoPrice && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-lg uppercase tracking-wider">
            Promo
          </div>
        )}
        {category && (
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-gray-700 text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-sm">
            {category}
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-medium text-gray-900 group-hover:text-kemi-green transition-colors line-clamp-2 mb-3 text-sm leading-snug">{name}</h3>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            {promoPrice ? (
              <>
                <span className="text-lg font-bold text-red-500">{formatPrice(promoPrice)}</span>
                <span className="text-xs text-gray-400 line-through">{formatPrice(price)}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900">{formatPrice(price)}</span>
            )}
            {unit !== 'piece' && <span className="text-[11px] text-gray-400">/ {unit}</span>}
          </div>

          <button
            onClick={handleAdd}
            className="w-full bg-kemi-green hover:bg-kemi-green-light text-white font-medium py-2.5 px-4 rounded-xl transition-all duration-300 text-sm active:scale-[0.97]"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </Link>
  );
}
