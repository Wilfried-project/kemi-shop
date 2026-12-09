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
    <Link href={`/produit/${slug}`} className="group bg-white rounded-2xl overflow-hidden flex flex-col card-hover border border-gray-100">
      <div className="aspect-square relative overflow-hidden">
        <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
          <ProductImage slug={slug} categorySlug={categorySlug} image={image} name={name} size="md" />
        </div>
        {promoPrice && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-pulse">
            PROMO
          </div>
        )}
        {category && (
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-kemi-green text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
            {category}
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-800 group-hover:text-kemi-green transition line-clamp-2 mb-2 text-sm md:text-base">{name}</h3>

        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-3">
            {promoPrice ? (
              <>
                <span className="text-lg font-bold text-red-500">{formatPrice(promoPrice)}</span>
                <span className="text-xs text-gray-400 line-through">{formatPrice(price)}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-kemi-green">{formatPrice(price)}</span>
            )}
            {unit !== 'piece' && <span className="text-xs text-gray-400">/ {unit}</span>}
          </div>

          <button
            onClick={handleAdd}
            className="w-full bg-kemi-green hover:bg-kemi-green-light text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-300 text-sm active:scale-95"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </Link>
  );
}
