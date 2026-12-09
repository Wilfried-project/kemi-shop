'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { formatPrice } from '@/lib/utils';
import { getProductVisual } from '@/lib/product-visuals';

export default function PanierPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
        </div>
        <h1 className="font-serif text-2xl font-bold text-kemi-green mb-3">Votre panier est vide</h1>
        <p className="text-gray-400 mb-8 text-sm">Decouvrez nos produits frais et naturels</p>
        <Link href="/boutique" className="inline-flex items-center gap-2 bg-kemi-green hover:bg-kemi-green-light text-white font-medium py-3 px-8 rounded-xl transition-all duration-300 text-sm active:scale-[0.98]">
          Voir la boutique
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-2xl md:text-3xl font-bold text-kemi-green">Votre Panier</h1>
        <span className="text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg font-medium border border-gray-100">{items.length} article{items.length > 1 ? 's' : ''}</span>
      </div>

      <div className="space-y-3 mb-8">
        {items.map(item => {
          const price = item.promoPrice ?? item.price;
          const visual = getProductVisual(item.id);
          return (
            <div key={item.id} className="bg-white rounded-xl p-4 border border-gray-100 hover:border-gray-200 transition-colors">
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center bg-gray-50"
                  style={{ background: item.image ? undefined : visual.gradient }}
                >
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl select-none">{visual.emoji}</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-800 text-sm md:text-base leading-tight">{item.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{formatPrice(price)} / {item.unit}</p>
                  <div className="flex items-center gap-3 mt-2.5">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 hover:bg-gray-50 text-gray-400 active:bg-gray-100 transition">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>
                      </button>
                      <span className="px-3 py-1.5 text-sm font-semibold text-kemi-green min-w-[36px] text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 hover:bg-gray-50 text-gray-400 active:bg-gray-100 transition">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                      </button>
                    </div>
                    <p className="font-bold text-kemi-green text-sm">{formatPrice(price * item.quantity)}</p>
                  </div>
                </div>

                <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-400 p-1.5 flex-shrink-0 transition-colors rounded-lg hover:bg-red-50">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-500 text-sm">Sous-total</span>
          <span className="font-bold text-kemi-green text-xl">{formatPrice(subtotal)}</span>
        </div>
        <p className="text-xs text-gray-400 mb-6">Frais de livraison calcules a la commande</p>
        <Link href="/commande" className="block w-full bg-kemi-green hover:bg-kemi-green-light text-white font-bold py-4 px-8 rounded-xl text-center transition-all duration-300 active:scale-[0.98]">
          Passer la commande
        </Link>
        <Link href="/boutique" className="block w-full text-center text-gray-500 hover:text-kemi-green font-medium text-sm mt-3 py-2 transition-colors">
          Continuer les achats
        </Link>
      </div>
    </div>
  );
}
