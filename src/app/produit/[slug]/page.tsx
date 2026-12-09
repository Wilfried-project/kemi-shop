'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { formatPrice } from '@/lib/utils';
import ProductImage from '@/components/ProductImage';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  promoPrice: number | null;
  image: string | null;
  unit: string;
  minOrder: number;
  tags: string | null;
  category: { name: string; slug: string };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    fetch(`/api/products/${params.slug}`)
      .then(r => r.json())
      .then(data => {
        setProduct(data);
        setQuantity(data.minOrder || 1);
      });
  }, [params.slug]);

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="aspect-square animate-shimmer rounded-2xl" />
          <div className="space-y-4 py-4">
            <div className="h-3 bg-gray-100 rounded w-24" />
            <div className="h-8 bg-gray-100 rounded w-3/4" />
            <div className="h-10 bg-gray-100 rounded w-1/3" />
            <div className="h-20 bg-gray-100 rounded-xl" />
            <div className="h-14 bg-gray-100 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      promoPrice: product.promoPrice,
      image: product.image,
      unit: product.unit,
      minOrder: product.minOrder,
    }, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const effectivePrice = product.promoPrice ?? product.price;
  const discount = product.promoPrice ? Math.round((1 - product.promoPrice / product.price) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-8 flex items-center flex-wrap gap-1.5">
        <Link href="/" className="hover:text-kemi-green transition-colors">Accueil</Link>
        <svg className="w-3 h-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <Link href="/boutique" className="hover:text-kemi-green transition-colors">Boutique</Link>
        <svg className="w-3 h-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <Link href={`/boutique?categorie=${product.category.slug}`} className="hover:text-kemi-green transition-colors">{product.category.name}</Link>
        <svg className="w-3 h-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <span className="text-gray-600 font-medium">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 md:gap-14">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 shadow-sm border border-gray-100">
          <ProductImage slug={product.slug} categorySlug={product.category.slug} image={product.image} name={product.name} size="lg" />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="text-xs text-kemi-gold font-semibold uppercase tracking-[0.15em] mb-2">{product.category.name}</span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-kemi-green mb-5">{product.name}</h1>

          <div className="flex items-baseline gap-3 mb-6">
            {product.promoPrice ? (
              <>
                <span className="text-3xl md:text-4xl font-bold text-red-500">{formatPrice(product.promoPrice)}</span>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
                <span className="bg-red-50 text-red-500 text-xs font-bold px-2.5 py-1 rounded-lg">-{discount}%</span>
              </>
            ) : (
              <span className="text-3xl md:text-4xl font-bold text-kemi-green">{formatPrice(product.price)}</span>
            )}
            {product.unit !== 'piece' && (
              <span className="text-gray-400 text-sm">/ {product.unit}</span>
            )}
          </div>

          {product.description && (
            <div className="bg-gray-50 rounded-xl p-5 mb-6 border border-gray-100">
              <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
            </div>
          )}

          {product.minOrder > 1 && (
            <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-100 text-amber-700 text-sm px-4 py-3 rounded-xl mb-6">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              Commande minimum : {product.minOrder} {product.unit}(s)
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-500">Quantite</span>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setQuantity(q => Math.max(product.minOrder, q - 1))}
                className="px-4 py-3 hover:bg-gray-50 transition text-gray-500 active:bg-gray-100"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>
              </button>
              <span className="px-5 py-3 font-semibold min-w-[56px] text-center text-kemi-green border-x border-gray-200 text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="px-4 py-3 hover:bg-gray-50 transition text-gray-500 active:bg-gray-100"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              </button>
            </div>
            <span className="text-kemi-green font-semibold text-sm">{formatPrice(effectivePrice * quantity)}</span>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAdd}
            className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-300 active:scale-[0.98] ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-kemi-green hover:bg-kemi-green-light text-white shadow-sm'
            }`}
          >
            {added ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                Ajoute au panier
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                Ajouter au panier
              </span>
            )}
          </button>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/2250757568828?text=${encodeURIComponent(`Bonjour KEMI ! Je suis interesse(e) par ${product.name}. Pouvez-vous me donner plus d'informations ?`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-3 py-3.5 rounded-xl font-medium text-sm transition-all duration-300 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 text-center flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Demander sur WhatsApp
          </a>

          {/* Tags */}
          {product.tags && (
            <div className="flex flex-wrap gap-2 mt-6">
              {product.tags.split(',').map(tag => (
                <span key={tag} className="bg-gray-50 text-gray-500 text-xs px-3 py-1.5 rounded-lg font-medium border border-gray-100">
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-100">
            {[
              { text: '100% Naturel', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
              { text: 'Livraison rapide', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg> },
              { text: 'Qualite premium', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg> },
            ].map(b => (
              <div key={b.text} className="text-center">
                <div className="text-kemi-green/60 flex justify-center mb-1.5">{b.icon}</div>
                <span className="text-xs text-gray-500 font-medium">{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
