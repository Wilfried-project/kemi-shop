'use client';

import { useState, useEffect } from 'react';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  order: number;
  active: boolean;
  _count: { products: number };
}

const emptyCategory = {
  name: '', slug: '', description: '', image: '', order: '0', active: true,
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [editing, setEditing] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const loadData = () => {
    fetch('/api/admin/categories')
      .then(r => {
        if (r.status === 401) { window.location.href = '/admin/login'; return null; }
        return r.json();
      })
      .then(data => { if (data) setCategories(data.categories); });
  };

  useEffect(() => { loadData(); }, []);

  const slugify = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleSave = async () => {
    setError('');
    const method = editing.id ? 'PUT' : 'POST';
    const res = await fetch('/api/admin/categories', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...editing, slug: editing.slug || slugify(editing.name) }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Erreur');
      return;
    }
    setShowForm(false);
    setEditing(null);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer cette categorie ?')) return;
    const res = await fetch('/api/admin/categories', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) {
      const data = await res.json();
      alert(data.error || 'Erreur');
      return;
    }
    loadData();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-serif text-2xl font-bold text-kemi-green">Categories ({categories.length})</h1>
        <button
          onClick={() => { setEditing({ ...emptyCategory }); setShowForm(true); setError(''); }}
          className="bg-kemi-green hover:bg-kemi-green-light text-white font-semibold px-4 py-2 rounded-xl transition text-sm"
        >
          + Nouvelle categorie
        </button>
      </div>

      <div className="space-y-3">
        {categories.map(cat => (
          <div key={cat.id} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 bg-kemi-beige rounded-lg overflow-hidden flex-shrink-0">
              {cat.image ? (
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xl">📂</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold truncate">{cat.name}</h3>
                {!cat.active && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">Inactif</span>}
              </div>
              <p className="text-sm text-gray-500">{cat._count.products} produit(s) &middot; Ordre: {cat.order}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditing({
                    ...cat,
                    description: cat.description || '',
                    image: cat.image || '',
                    order: cat.order.toString(),
                  });
                  setShowForm(true);
                  setError('');
                }}
                className="text-blue-500 hover:text-blue-700 text-sm"
              >
                Modifier
              </button>
              <button onClick={() => handleDelete(cat.id)} className="text-red-400 hover:text-red-600 text-sm">
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h2 className="font-serif text-xl font-bold text-kemi-green mb-4">
              {editing.id ? 'Modifier la categorie' : 'Nouvelle categorie'}
            </h2>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">{error}</div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                <input type="text" value={editing.name}
                  onChange={e => setEditing({ ...editing, name: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })}
                  className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kemi-green" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                <input type="text" value={editing.slug}
                  onChange={e => setEditing({ ...editing, slug: e.target.value })}
                  className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kemi-green text-gray-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={editing.description}
                  onChange={e => setEditing({ ...editing, description: e.target.value })}
                  className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kemi-green" rows={3} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <div className="flex gap-2">
                  <input type="text" value={editing.image}
                    onChange={e => setEditing({ ...editing, image: e.target.value })}
                    className="flex-1 border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kemi-green" placeholder="/images/categorie.jpg" />
                  <label className="bg-kemi-beige hover:bg-kemi-beige/80 text-kemi-green text-sm px-3 py-2 rounded-xl cursor-pointer transition flex-shrink-0">
                    Uploader
                    <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const fd = new FormData();
                      fd.append('file', file);
                      const res = await fetch('/api/upload', { method: 'POST', body: fd });
                      const data = await res.json();
                      if (data.url) setEditing({ ...editing, image: data.url });
                    }} />
                  </label>
                </div>
                {editing.image && (
                  <img src={editing.image} alt="Preview" className="mt-2 w-20 h-20 rounded-lg object-cover" />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ordre d&apos;affichage</label>
                <input type="number" value={editing.order}
                  onChange={e => setEditing({ ...editing, order: e.target.value })}
                  className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kemi-green" />
              </div>

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={editing.active}
                  onChange={e => setEditing({ ...editing, active: e.target.checked })} className="accent-kemi-green" />
                <span className="text-sm">Categorie active</span>
              </label>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 py-2 rounded-xl text-sm hover:bg-gray-50">Annuler</button>
              <button onClick={handleSave} className="flex-1 bg-kemi-green text-white py-2 rounded-xl text-sm hover:bg-kemi-green-light">Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
