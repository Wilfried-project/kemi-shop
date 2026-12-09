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
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 animate-pulse">
          <div className="aspect-square bg-gray-200 rounded-2xl" />
          <div className="space-y-4 py-4">
            <div className="h-4 bg-gray-200 rounded w-24" />
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-10 bg-gray-200 rounded w-1/3" />
            <div className="h-20 bg-gray-200 rounded" />
            <div className="h-14 bg-gray-200 rounded-xl" />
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
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10">
      <nav className="text-sm text-gray-400 mb-6 flex items-center flex-wrap gap-1">
        <Link href="/" className="hover:text-kemi-green transition">Accueil</Link>
        <svg className="w-3 h-3 mx-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <Link href="/boutique" className="hover:text-kemi-green transition">Boutique</Link>
        <svg className="w-3 h-3 mx-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <Link href={`/boutique?categorie=${product.category.slug}`} className="hover:text-kemi-green transition">{product.category.name}</Link>
        <svg className="w-3 h-3 mx-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <span className="text-gray-600 font-medium">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Image */}
        <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
          <ProductImage slug={product.slug} categorySlug={product.category.slug} image={product.image} name={product.name} size="lg" />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="inline-flex items-center gap-2 bg-kemi-beige text-kemi-green text-sm font-medium px-4 py-1.5 rounded-full w-fit mb-3">
            {product.category.name}
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-kemi-green mb-4">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            {product.promoPrice ? (
              <>
                <span className="text-3xl md:text-4xl font-bold text-red-500">{formatPrice(product.promoPrice)}</span>
                <span className="text-xl text-gray-400 line-through">{formatPrice(product.price)}</span>
                <span className="bg-red-100 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full">-{discount}%</span>
              </>
            ) : (
              <span className="text-3xl md:text-4xl font-bold text-kemi-green">{formatPrice(product.price)}</span>
            )}
            {product.unit !== 'piece' && (
              <span className="text-gray-500">/ {product.unit}</span>
            )}
          </div>

          <div className="bg-gray-50 rounded-2xl p-5 mb-6">
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {product.minOrder > 1 && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-sm px-4 py-3 rounded-xl mb-6">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Commande minimum : {product.minOrder} {product.unit}(s)
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-600">Quantite :</span>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
              <button
                onClick={() => setQuantity(q => Math.max(product.minOrder, q - 1))}
                className="px-4 py-3 hover:bg-gray-50 transition text-lg font-bold text-gray-500 active:bg-gray-100"
              >
                -
              </button>
              <span className="px-5 py-3 font-semibold min-w-[60px] text-center text-kemi-green border-x border-gray-200">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="px-4 py-3 hover:bg-gray-50 transition text-lg font-bold text-gray-500 active:bg-gray-100"
              >
                +
              </button>
            </div>
            <span className="text-kemi-green font-semibold">{formatPrice(effectivePrice * quantity)}</span>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAdd}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 active:scale-[0.98] shadow-lg ${
              added
                ? 'bg-green-500 text-white shadow-green-500/30'
                : 'bg-kemi-gold hover:bg-kemi-gold/90 text-kemi-green shadow-kemi-gold/30'
            }`}
          >
            {added ? '✓ Ajoute au panier !' : 'Ajouter au panier'}
          </button>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/2250757568828?text=${encodeURIComponent(`Bonjour KEMI ! Je suis interesse(e) par ${product.name}. Pouvez-vous me donner plus d'informations ?`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-3 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 text-center flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Demander sur WhatsApp
          </a>

          {/* Tags */}
          {product.tags && (
            <div className="flex flex-wrap gap-2 mt-6">
              {product.tags.split(',').map(tag => (
                <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium">
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-gray-100">
            {[
              { icon: '🍊', text: '100% Naturel' },
              { icon: '🚚', text: 'Livraison rapide' },
              { icon: '⭐', text: 'Qualite premium' },
            ].map(b => (
              <div key={b.text} className="text-center">
                <span className="text-xl block mb-1">{b.icon}</span>
                <span className="text-xs text-gray-500">{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
