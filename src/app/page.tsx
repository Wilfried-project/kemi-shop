import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let categories: any[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let featuredProducts: any[] = [];
  try {
    categories = await prisma.category.findMany({
      where: { active: true },
      orderBy: { order: 'asc' },
    });
    featuredProducts = await prisma.product.findMany({
      where: { active: true, featured: true },
      include: { category: true },
      take: 8,
    });
  } catch {
    // DB not ready yet
  }

  const isEmpty = categories.length === 0 && featuredProducts.length === 0;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-kemi-green via-kemi-green to-[#0d3520] min-h-[85vh] md:min-h-[90vh] flex items-center grain">
        {/* Decorative organic shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-kemi-gold/[0.06] rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-48 -left-32 w-[600px] h-[600px] bg-kemi-green-light/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/3 right-1/4 w-[200px] h-[200px] bg-kemi-gold/[0.04] rounded-full blur-2xl" />
          <svg className="absolute top-20 right-10 w-48 h-48 text-white/[0.03]" viewBox="0 0 200 200" fill="currentColor">
            <path d="M100 0C60 40 20 80 20 120s40 60 80 80c40-20 80-40 80-80S140 40 100 0z"/>
          </svg>
          <svg className="absolute bottom-20 left-10 w-32 h-32 text-white/[0.03] rotate-45" viewBox="0 0 200 200" fill="currentColor">
            <path d="M100 0C60 40 20 80 20 120s40 60 80 80c40-20 80-40 80-80S140 40 100 0z"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 relative z-10 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 bg-white/[0.08] border border-white/[0.12] text-kemi-gold px-5 py-2.5 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
              <span>100% Naturel &middot; Fait avec amour a Abidjan</span>
            </div>

            <h1 className="font-serif text-[2.75rem] sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6">
              Les Fruits<br />
              et Legumes<br />
              de <span className="text-kemi-gold italic">KEMI</span>
            </h1>

            <p className="text-lg md:text-xl text-white/50 font-serif italic mb-3">
              &laquo; La fraicheur made in KEMI &raquo;
            </p>

            <p className="text-base md:text-[17px] text-white/60 max-w-lg mb-10 leading-relaxed">
              Jus naturels 100% pur, salades de fruits frais, shots sante et prestations evenementielles. Livraison rapide sur Abidjan.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/boutique"
                className="inline-flex items-center justify-center gap-2.5 bg-kemi-gold hover:bg-[#d4af5a] text-kemi-green font-semibold py-4 px-8 rounded-xl text-[15px] transition-all duration-300 shadow-lg shadow-kemi-gold/20 hover:shadow-xl hover:shadow-kemi-gold/25 active:scale-[0.98]"
              >
                Decouvrir nos produits
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a
                href="https://wa.me/2250757568828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.15] text-white font-semibold py-4 px-8 rounded-xl text-[15px] transition-all duration-300 backdrop-blur-sm active:scale-[0.98]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Commander sur WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-20" />
      </section>

      {/* Trust Badges */}
      <section className="relative z-30 -mt-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] border border-gray-100/80 p-6 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { title: '100% Naturel', desc: 'Sans conservateurs ni additifs', d: 'M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z' },
                { title: 'Livraison rapide', desc: 'Partout a Abidjan', d: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12' },
                { title: 'Qualite premium', desc: 'Fruits frais selectionnes', d: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
                { title: 'Service client', desc: 'WhatsApp disponible', d: 'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155' },
              ].map((badge) => (
                <div key={badge.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-kemi-green/[0.07] flex items-center justify-center flex-shrink-0 text-kemi-green">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={badge.d} /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{badge.title}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isEmpty && (
        <section className="py-20 text-center">
          <div className="max-w-md mx-auto px-4">
            <div className="w-16 h-16 bg-kemi-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-kemi-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72l1.189-1.19A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72M6.75 18h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .414.336.75.75.75z" />
              </svg>
            </div>
            <h2 className="font-serif text-2xl font-bold text-kemi-green mb-3">Boutique en cours de preparation</h2>
            <p className="text-gray-500 mb-8">Nos produits arrivent bientot ! En attendant, contactez-nous sur WhatsApp.</p>
            <a href="https://wa.me/2250757568828" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-kemi-green hover:bg-kemi-green-light text-white font-semibold py-3 px-6 rounded-xl transition">
              Commander sur WhatsApp
            </a>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <p className="text-kemi-gold font-medium text-sm tracking-widest uppercase mb-2">Explorez</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">Nos Categories</h2>
              </div>
              <Link href="/boutique" className="text-kemi-green hover:text-kemi-green-light text-sm font-medium flex items-center gap-1.5 transition-colors">
                Voir tout
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {categories.map(cat => (
                <Link
                  key={cat.id}
                  href={`/boutique?categorie=${cat.slug}`}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] card-hover"
                >
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-kemi-green to-kemi-green-light" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="relative h-full flex flex-col justify-end p-5">
                    <h3 className="font-serif text-white font-bold text-base md:text-lg leading-tight">{cat.name}</h3>
                    <div className="flex items-center gap-1 mt-1.5 text-white/70 text-xs font-medium group-hover:text-kemi-gold transition-colors">
                      <span>Explorer</span>
                      <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20 md:py-28 bg-gray-50/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <p className="text-kemi-gold font-medium text-sm tracking-widest uppercase mb-2">Selection</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">Produits Vedettes</h2>
                <p className="text-gray-500 mt-2 text-sm">Les favoris de nos clients</p>
              </div>
              <Link href="/boutique" className="text-kemi-green hover:text-kemi-green-light text-sm font-medium flex items-center gap-1.5 transition-colors">
                Tous les produits
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {featuredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  slug={product.slug}
                  price={product.price}
                  promoPrice={product.promoPrice}
                  image={product.image}
                  category={product.category.name}
                  categorySlug={product.category.slug}
                  unit={product.unit}
                  minOrder={product.minOrder}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WhatsApp CTA */}
      <section className="relative overflow-hidden bg-kemi-green py-20 md:py-28 grain">
        <div className="absolute inset-0">
          <div className="absolute -top-32 right-0 w-96 h-96 bg-kemi-gold/[0.06] rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-kemi-green-light/20 rounded-full blur-3xl" />
        </div>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="w-14 h-14 bg-white/[0.08] border border-white/[0.12] rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-7 h-7 text-kemi-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
            </svg>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Une question ?<br />Une commande ?
          </h2>
          <p className="text-white/50 mb-10 max-w-md mx-auto leading-relaxed">
            Contactez-nous directement sur WhatsApp pour commander ou pour toute demande speciale.
          </p>
          <a
            href="https://wa.me/2250757568828"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold py-4 px-10 rounded-xl text-[15px] transition-all duration-300 shadow-lg shadow-[#25D366]/20 active:scale-[0.98]"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Ecrire sur WhatsApp
          </a>
          <p className="text-white/30 text-sm mt-5">07 57 56 88 28 &middot; Reponse rapide garantie</p>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-10 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs text-gray-400 mb-5 font-medium uppercase tracking-widest">Moyens de paiement acceptes</p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {[
              { name: 'Cash', color: 'bg-gray-200' },
              { name: 'Wave', color: 'bg-blue-300' },
              { name: 'Orange Money', color: 'bg-orange-300' },
              { name: 'MTN Money', color: 'bg-yellow-300' },
              { name: 'Moov Money', color: 'bg-cyan-300' },
            ].map(m => (
              <div key={m.name} className="flex items-center gap-2.5 text-gray-500">
                <div className={`w-2 h-2 rounded-full ${m.color}`} />
                <span className="text-sm font-medium">{m.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
