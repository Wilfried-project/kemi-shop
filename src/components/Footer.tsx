import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-kemi-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-kemi-gold/20 border border-kemi-gold/30 rounded-xl flex items-center justify-center">
                <span className="text-kemi-gold font-serif font-bold text-xl">K</span>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold">KEMI</h3>
                <p className="text-kemi-gold/80 text-[10px] tracking-[0.2em] uppercase font-medium">Fruits & Legumes</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
              Jus naturels 100% purs, salades de fruits frais, shots sante et prestations evenementielles. Livraison rapide sur Abidjan.
            </p>
            <a
              href="https://wa.me/2250757568828"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white px-5 py-2.5 rounded-xl transition-all duration-300 text-sm font-medium"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Ecrire sur WhatsApp
            </a>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-kemi-gold mb-5">Navigation</h4>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-white/60 hover:text-white transition-colors text-sm">Accueil</Link>
              <Link href="/boutique" className="text-white/60 hover:text-white transition-colors text-sm">Boutique</Link>
              <Link href="/panier" className="text-white/60 hover:text-white transition-colors text-sm">Panier</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-kemi-gold mb-5">Contact</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-kemi-gold/70 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <span className="text-white/60 text-sm">07 57 56 88 28</span>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-kemi-gold/70 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span className="text-white/60 text-sm">Abidjan, Cote d&apos;Ivoire</span>
              </div>
            </div>

            {/* Payment methods */}
            <div className="mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-kemi-gold mb-4">Paiements acceptes</h4>
              <div className="flex flex-wrap gap-2">
                {['Cash', 'Wave', 'Orange Money', 'MTN Money', 'Moov Money'].map(m => (
                  <span key={m} className="bg-white/10 text-white/70 text-xs px-3 py-1.5 rounded-lg font-medium">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">&copy; {new Date().getFullYear()} Les Fruits et Legumes de KEMI</p>
          <div className="flex items-center gap-6 text-white/40 text-sm">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-kemi-gold/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              100% Naturel
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-kemi-gold/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
              Livraison Abidjan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
