const VISUALS = {
  '타이어/휠': { className: 'cat-tires', icon: '\u{1F6DE}' },
  '엔진오일/소모품': { className: 'cat-parts', icon: '\u{1F6E2}\u{FE0F}' },
  '카오디오/전자장비': { className: 'cat-electronics', icon: '\u{1F39B}\u{FE0F}' },
  '차량용품/액세서리': { className: 'cat-accessories', icon: '\u{1F9F0}' },
};

const DEFAULT_VISUAL = { className: 'cat-default', icon: '\u{1F4E6}' };

export function getCategoryVisual(categoryName) {
  return VISUALS[categoryName] || DEFAULT_VISUAL;
}
