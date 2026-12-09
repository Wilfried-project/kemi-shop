import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-kemi-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-kemi-gold rounded-xl flex items-center justify-center">
                <span className="text-kemi-green font-serif font-bold text-lg">K</span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold leading-none">KEMI</h3>
                <p className="text-kemi-gold/70 text-[10px] tracking-[0.2em] mt-0.5">FRUITS & LEGUMES</p>
              </div>
            </div>
            <p className="text-white/40 font-serif italic text-sm mb-4">La fraicheur made in KEMI</p>
            <p className="text-white/30 text-sm leading-relaxed max-w-sm">
              Jus naturels 100% purs, salades de fruits frais, shots sante et prestations evenementielles. Livraison rapide sur Abidjan.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <h4 className="font-medium text-white/60 text-xs uppercase tracking-widest mb-5">Navigation</h4>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-white/40 hover:text-white transition text-sm">Accueil</Link>
              <Link href="/boutique" className="text-white/40 hover:text-white transition text-sm">Boutique</Link>
              <Link href="/panier" className="text-white/40 hover:text-white transition text-sm">Panier</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="font-medium text-white/60 text-xs uppercase tracking-widest mb-5">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-white/40 text-sm">
                <svg className="w-4 h-4 text-kemi-gold/50 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                07 57 56 88 28
              </div>
              <div className="flex items-center gap-2.5 text-white/40 text-sm">
                <svg className="w-4 h-4 text-kemi-gold/50 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                Abidjan, Cote d&apos;Ivoire
              </div>
              <a
                href="https://wa.me/2250757568828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366]/15 hover:bg-[#25D366]/20 text-white/80 hover:text-white px-4 py-2.5 rounded-xl transition w-fit mt-2 text-sm font-medium"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Ecrire sur WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/25">
          <p>&copy; {new Date().getFullYear()} Les Fruits et Legumes de KEMI. Tous droits reserves.</p>
          <div className="flex items-center gap-4">
            <span>100% Naturel</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>Livraison Abidjan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
