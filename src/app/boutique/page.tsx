'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { getCategoryVisual } from '@/lib/product-visuals';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  promoPrice: number | null;
  image: string | null;
  unit: string;
  minOrder: number;
  category: { name: string; slug: string };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function BoutiquePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('categorie') || '';
    setSelectedCategory(cat);
  }, []);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => {
        setProducts(data.products || []);
        setCategories(data.categories || []);
        setLoading(false);
      });
  }, []);

  const filtered = products.filter(p => {
    const matchCat = !selectedCategory || p.category.slug === selectedCategory;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const selectedCatVisual = selectedCategory ? getCategoryVisual(selectedCategory) : null;

  return (
    <div>
      {/* Header Banner */}
      <div
        className="py-12 md:py-16 relative overflow-hidden"
        style={{ background: selectedCatVisual ? selectedCatVisual.gradient : 'linear-gradient(135deg, #174D32, #367A43)' }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute text-[120px] -top-5 right-10 select-none">
            {selectedCatVisual ? selectedCatVisual.emoji : '🛒'}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <nav className="text-sm text-white/70 mb-4">
            <a href="/" className="hover:text-white transition">Accueil</a>
            <span className="mx-2">/</span>
            <span className="text-white">Boutique</span>
          </nav>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">
            {selectedCategory
              ? categories.find(c => c.slug === selectedCategory)?.name || 'Boutique'
              : 'Notre Boutique'}
          </h1>
          <p className="text-white/80 mt-2 text-sm md:text-base">
            {filtered.length} produit{filtered.length !== 1 ? 's' : ''} disponible{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Search + Filters */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-kemi-green/30 focus:border-kemi-green transition text-sm bg-white shadow-sm"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                !selectedCategory
                  ? 'bg-kemi-green text-white shadow-md shadow-kemi-green/20'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              Tout
            </button>
            {categories.map(cat => {
              const visual = getCategoryVisual(cat.slug);
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug === selectedCategory ? '' : cat.slug)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                    selectedCategory === cat.slug
                      ? 'bg-kemi-green text-white shadow-md shadow-kemi-green/20'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  <span className="text-base">{visual.emoji}</span>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="aspect-square bg-gray-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-5 bg-gray-200 rounded w-1/2" />
                  <div className="h-10 bg-gray-200 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="font-serif text-xl font-bold text-kemi-green mb-2">Aucun produit trouve</h3>
            <p className="text-gray-500 text-sm">Essayez une autre recherche ou categorie</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map(product => (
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
        )}
      </div>
    </div>
  );
}
