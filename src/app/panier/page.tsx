'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { formatPrice } from '@/lib/utils';
import { getProductVisual } from '@/lib/product-visuals';

export default function PanierPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <span className="text-7xl mb-6 block">🛒</span>
        <h1 className="font-serif text-3xl font-bold text-kemi-green mb-4">Votre panier est vide</h1>
        <p className="text-gray-500 mb-8">Decouvrez nos produits frais et naturels</p>
        <Link href="/boutique" className="inline-flex items-center gap-2 bg-kemi-green hover:bg-kemi-green-light text-white font-semibold py-3.5 px-8 rounded-2xl transition-all duration-300 active:scale-95">
          Voir la boutique
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl font-bold text-kemi-green">Votre Panier</h1>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{items.length} article{items.length > 1 ? 's' : ''}</span>
      </div>

      <div className="space-y-3 mb-8">
        {items.map(item => {
          const price = item.promoPrice ?? item.price;
          const visual = getProductVisual(item.id);
          return (
            <div key={item.id} className="bg-white rounded-2xl p-4 border border-gray-100 card-hover">
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center shadow-sm"
                  style={{ background: item.image ? undefined : visual.gradient }}
                >
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl select-none">{visual.emoji}</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-sm md:text-base leading-tight">{item.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{formatPrice(price)} / {item.unit}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 hover:bg-gray-100 text-sm font-bold text-gray-500 active:bg-gray-200">-</button>
                      <span className="px-3 py-1.5 text-sm font-semibold text-kemi-green">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 hover:bg-gray-100 text-sm font-bold text-gray-500 active:bg-gray-200">+</button>
                    </div>
                    <p className="font-bold text-kemi-green text-sm md:text-base">{formatPrice(price * item.quantity)}</p>
                  </div>
                </div>

                <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 p-1 flex-shrink-0 transition">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-br from-kemi-beige/50 to-kemi-beige/30 rounded-2xl p-6 border border-kemi-beige">
        <div className="flex justify-between items-center text-lg mb-2">
          <span className="text-gray-600">Sous-total</span>
          <span className="font-bold text-kemi-green text-xl">{formatPrice(subtotal)}</span>
        </div>
        <p className="text-sm text-gray-400 mb-6">Frais de livraison calcules a la commande</p>
        <Link href="/commande" className="block w-full bg-kemi-gold hover:bg-kemi-gold/90 text-kemi-green font-bold py-4 px-8 rounded-2xl text-center text-lg transition-all duration-300 shadow-lg shadow-kemi-gold/20 active:scale-[0.98]">
          Passer la commande
        </Link>
        <Link href="/boutique" className="block w-full text-center text-kemi-green font-medium text-sm mt-3 py-2 hover:underline">
          Continuer les achats
        </Link>
      </div>
    </div>
  );
}
