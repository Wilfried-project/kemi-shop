interface ProductVisual {
  emoji: string;
  gradient: string;
  shadowColor: string;
}

const PRODUCT_MAP: Record<string, ProductVisual> = {
  'persil-detox': { emoji: '🥬', gradient: 'linear-gradient(135deg, #6ee7b7, #059669)', shadowColor: 'rgba(5,150,105,0.3)' },
  'red-juice': { emoji: '🍹', gradient: 'linear-gradient(135deg, #fda4af, #e11d48)', shadowColor: 'rgba(225,29,72,0.3)' },
  'brule-graisse': { emoji: '🔥', gradient: 'linear-gradient(135deg, #fcd34d, #ea580c)', shadowColor: 'rgba(234,88,12,0.3)' },
  'booster': { emoji: '🥕', gradient: 'linear-gradient(135deg, #fdba74, #c2410c)', shadowColor: 'rgba(194,65,12,0.3)' },
  'ginger-shot': { emoji: '⚡', gradient: 'linear-gradient(135deg, #fde68a, #d97706)', shadowColor: 'rgba(217,119,6,0.3)' },
  'elixir-shot': { emoji: '✨', gradient: 'linear-gradient(135deg, #fcd34d, #b45309)', shadowColor: 'rgba(180,83,9,0.3)' },
  'reveil-cobra-shot': { emoji: '🐍', gradient: 'linear-gradient(135deg, #bef264, #15803d)', shadowColor: 'rgba(21,128,61,0.3)' },
  'jus-orange-frais': { emoji: '🍊', gradient: 'linear-gradient(135deg, #fed7aa, #ea580c)', shadowColor: 'rgba(234,88,12,0.3)' },
  'jus-ananas-frais': { emoji: '🍍', gradient: 'linear-gradient(135deg, #fef08a, #ca8a04)', shadowColor: 'rgba(202,138,4,0.3)' },
  'jus-pasteque-frais': { emoji: '🍉', gradient: 'linear-gradient(135deg, #86efac, #f43f5e)', shadowColor: 'rgba(244,63,94,0.3)' },
  'gobelet-de-fruits': { emoji: '🥤', gradient: 'linear-gradient(135deg, #c4b5fd, #7c3aed)', shadowColor: 'rgba(124,58,237,0.3)' },
  'salade-fruits-fraicheurs': { emoji: '🥗', gradient: 'linear-gradient(135deg, #6ee7b7, #0d9488)', shadowColor: 'rgba(13,148,136,0.3)' },
  'barquette-de-fruits': { emoji: '🍓', gradient: 'linear-gradient(135deg, #fda4af, #be123c)', shadowColor: 'rgba(190,18,60,0.3)' },
  'petit-pot-de-fruits': { emoji: '🫐', gradient: 'linear-gradient(135deg, #a5b4fc, #4f46e5)', shadowColor: 'rgba(79,70,229,0.3)' },
  'verrine-de-fruits': { emoji: '🍇', gradient: 'linear-gradient(135deg, #f0abfc, #a21caf)', shadowColor: 'rgba(162,28,175,0.3)' },
  'pack-10-bouteilles': { emoji: '📦', gradient: 'linear-gradient(135deg, #6ee7b7, #047857)', shadowColor: 'rgba(4,120,87,0.3)' },
  'pack-10-mini-shots': { emoji: '💪', gradient: 'linear-gradient(135deg, #fbbf24, #dc2626)', shadowColor: 'rgba(220,38,38,0.3)' },
  'pack-immunite-complet': { emoji: '🛡️', gradient: 'linear-gradient(135deg, #93c5fd, #7c3aed)', shadowColor: 'rgba(124,58,237,0.3)' },
  'pack-special-bien-etre': { emoji: '🧘', gradient: 'linear-gradient(135deg, #5eead4, #0284c7)', shadowColor: 'rgba(2,132,199,0.3)' },
  'box-surprise': { emoji: '🎁', gradient: 'linear-gradient(135deg, #f9a8d4, #dc2626)', shadowColor: 'rgba(220,38,38,0.3)' },
  'brochettes-de-fruits': { emoji: '🍢', gradient: 'linear-gradient(135deg, #c4b5fd, #9333ea)', shadowColor: 'rgba(147,51,234,0.3)' },
  'plateau-de-fruits': { emoji: '🍽️', gradient: 'linear-gradient(135deg, #fde68a, #b45309)', shadowColor: 'rgba(180,83,9,0.3)' },
  'buffet-fruits-evenement': { emoji: '🎪', gradient: 'linear-gradient(135deg, #f0abfc, #be185d)', shadowColor: 'rgba(190,24,93,0.3)' },
  'coffret-fraises-chocolat': { emoji: '🍫', gradient: 'linear-gradient(135deg, #d4a373, #78350f)', shadowColor: 'rgba(120,53,15,0.3)' },
  'bouquet-fraises-chocolat': { emoji: '💐', gradient: 'linear-gradient(135deg, #fda4af, #9f1239)', shadowColor: 'rgba(159,18,57,0.3)' },
};

const CATEGORY_MAP: Record<string, ProductVisual> = {
  'nos-jus': { emoji: '🥤', gradient: 'linear-gradient(135deg, #6ee7b7, #059669)', shadowColor: 'rgba(5,150,105,0.3)' },
  'mini-shots': { emoji: '💪', gradient: 'linear-gradient(135deg, #fde68a, #d97706)', shadowColor: 'rgba(217,119,6,0.3)' },
  'jus-signature': { emoji: '🍊', gradient: 'linear-gradient(135deg, #fed7aa, #ea580c)', shadowColor: 'rgba(234,88,12,0.3)' },
  'salades-de-fruits': { emoji: '🥗', gradient: 'linear-gradient(135deg, #c4b5fd, #7c3aed)', shadowColor: 'rgba(124,58,237,0.3)' },
  'packs-et-offres': { emoji: '📦', gradient: 'linear-gradient(135deg, #fcd34d, #c9a44c)', shadowColor: 'rgba(201,164,76,0.3)' },
  'evenements': { emoji: '🎉', gradient: 'linear-gradient(135deg, #f0abfc, #9333ea)', shadowColor: 'rgba(147,51,234,0.3)' },
  'fraises-au-chocolat': { emoji: '🍫', gradient: 'linear-gradient(135deg, #d4a373, #78350f)', shadowColor: 'rgba(120,53,15,0.3)' },
};

const DEFAULT_VISUAL: ProductVisual = {
  emoji: '🍏',
  gradient: 'linear-gradient(135deg, #6ee7b7, #059669)',
  shadowColor: 'rgba(5,150,105,0.3)',
};

export function getProductVisual(slug: string, categorySlug?: string): ProductVisual {
  if (PRODUCT_MAP[slug]) return PRODUCT_MAP[slug];
  if (categorySlug && CATEGORY_MAP[categorySlug]) return CATEGORY_MAP[categorySlug];
  return DEFAULT_VISUAL;
}

export function getCategoryVisual(slug: string): ProductVisual {
  return CATEGORY_MAP[slug] || DEFAULT_VISUAL;
}
