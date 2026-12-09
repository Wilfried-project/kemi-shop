import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import { getCategoryVisual } from '@/lib/product-visuals';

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
      <section className="relative overflow-hidden bg-kemi-green min-h-[600px] md:min-h-[700px] flex items-center">
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="absolute text-[200px] -top-10 -left-10 animate-float select-none">🍊</div>
          <div className="absolute text-[160px] top-20 right-10 animate-float-delayed select-none">🥤</div>
          <div className="absolute text-[120px] bottom-10 left-1/4 animate-float select-none">🍍</div>
          <div className="absolute text-[140px] -bottom-5 right-1/3 animate-float-delayed select-none">🍓</div>
          <div className="absolute text-[100px] top-1/3 left-1/2 animate-float select-none">🥬</div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-kemi-green/50" />

        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-kemi-gold/20 border border-kemi-gold/30 text-kemi-gold px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <span>🌿</span>
              <span>100% Naturel &middot; Fait avec amour a Abidjan</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Les Fruits et<br />
              Legumes de<br />
              <span className="text-kemi-gold">KEMI</span>
            </h1>
            <p className="text-xl md:text-2xl text-kemi-beige/90 mb-4 italic font-light">
              &laquo; La fraicheur made in KEMI &raquo;
            </p>
            <p className="text-base md:text-lg text-gray-300 max-w-xl mb-10 leading-relaxed">
              Jus naturels 100% pur, salades de fruits frais, shots sante et prestations evenementielles.
              Livraison rapide sur Abidjan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/boutique"
                className="inline-flex items-center justify-center gap-2 bg-kemi-gold hover:bg-kemi-gold/90 text-kemi-green font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 shadow-lg shadow-kemi-gold/25 hover:shadow-xl hover:shadow-kemi-gold/30 active:scale-95"
              >
                <span>Decouvrir nos produits</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href="https://wa.me/2250757568828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 active:scale-95"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Commander sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { icon: '🍊', title: '100% Naturel', desc: 'Sans conservateurs' },
              { icon: '🚚', title: 'Livraison rapide', desc: 'Partout a Abidjan' },
              { icon: '⭐', title: 'Qualite premium', desc: 'Fruits frais selectionnes' },
              { icon: '💬', title: 'Service client', desc: 'WhatsApp disponible' },
            ].map((badge) => (
              <div key={badge.title} className="flex items-center gap-3 py-2">
                <span className="text-2xl md:text-3xl">{badge.icon}</span>
                <div>
                  <p className="font-semibold text-kemi-green text-sm">{badge.title}</p>
                  <p className="text-gray-400 text-xs">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isEmpty && (
        <section className="py-16 text-center">
          <div className="max-w-md mx-auto px-4">
            <span className="text-6xl mb-4 block">🍊</span>
            <h2 className="font-serif text-2xl font-bold text-kemi-green mb-3">Boutique en cours de preparation</h2>
            <p className="text-gray-500 mb-6">Nos produits arrivent bientot ! En attendant, contactez-nous sur WhatsApp pour commander.</p>
            <a
              href="https://wa.me/2250757568828"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl transition"
            >
              Commander sur WhatsApp
            </a>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-kemi-gold font-medium text-sm uppercase tracking-wider">Explorez</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-kemi-green mt-2">Nos Categories</h2>
              <div className="w-16 h-1 bg-kemi-gold rounded-full mx-auto mt-4" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {categories.map(cat => {
                const visual = getCategoryVisual(cat.slug);
                return (
                  <Link
                    key={cat.id}
                    href={`/boutique?categorie=${cat.slug}`}
                    className="group relative rounded-2xl overflow-hidden aspect-[4/3] card-hover"
                  >
                    <div className="absolute inset-0" style={{ background: visual.gradient }} />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-all duration-300" />
                    <div className="relative h-full flex flex-col items-center justify-center p-4 text-white">
                      <span className="text-5xl md:text-6xl mb-3 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg select-none">
                        {visual.emoji}
                      </span>
                      <h3 className="font-semibold text-sm md:text-base text-center drop-shadow-md">{cat.name}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-kemi-gold font-medium text-sm uppercase tracking-wider">Selection</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-kemi-green mt-2">Nos Produits Vedettes</h2>
              <p className="text-gray-500 mt-3">Les favoris de nos clients</p>
              <div className="w-16 h-1 bg-kemi-gold rounded-full mx-auto mt-4" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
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
            <div className="text-center mt-12">
              <Link
                href="/boutique"
                className="inline-flex items-center gap-2 bg-kemi-green hover:bg-kemi-green-light text-white font-semibold py-3.5 px-8 rounded-2xl transition-all duration-300 active:scale-95"
              >
                Voir tous les produits
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* WhatsApp CTA */}
      <section className="relative overflow-hidden bg-kemi-green py-16 md:py-20">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute text-[180px] -top-10 -right-10 select-none">🍹</div>
          <div className="absolute text-[120px] bottom-0 left-10 select-none">🥗</div>
        </div>
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <span className="text-5xl mb-4 block">💬</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">Une question ? Une commande ?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto">
            Contactez-nous directement sur WhatsApp pour commander ou pour toute demande speciale.
          </p>
          <a
            href="https://wa.me/2250757568828"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold py-4 px-10 rounded-2xl text-lg transition-all duration-300 shadow-lg shadow-green-500/30 active:scale-95"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Ecrire sur WhatsApp
          </a>
          <p className="text-gray-400 text-sm mt-4">07 57 56 88 28 &middot; Reponse rapide garantie</p>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-10 bg-kemi-beige/30">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm text-gray-500 mb-4 font-medium">Moyens de paiement acceptes</p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {[
              { icon: '💵', name: 'Cash' },
              { icon: '🌊', name: 'Wave' },
              { icon: '🟠', name: 'Orange Money' },
              { icon: '🟡', name: 'MTN Money' },
              { icon: '🔵', name: 'Moov Money' },
            ].map(m => (
              <div key={m.name} className="flex items-center gap-2 text-gray-600">
                <span className="text-xl">{m.icon}</span>
                <span className="text-sm font-medium">{m.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
