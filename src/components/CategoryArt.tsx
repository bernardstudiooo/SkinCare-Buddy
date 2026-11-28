import React from 'react';
import { ProductCategory } from '../types/skincare';

interface CategoryArtProps {
  category: ProductCategory;
  className?: string;
}

const CATEGORY_THEMES: Record<
  ProductCategory,
  { bg: string; accent: string; bottle: string; cap: string }
> = {
  Cleanser: {
    bg: 'from-pink-50 to-rose-100/70',
    accent: '#F472B6',
    bottle: '#FFFFFF',
    cap: '#FBCFE8',
  },
  Toner: {
    bg: 'from-rose-50 to-pink-100/80',
    accent: '#EC4899',
    bottle: '#FFF1F5',
    cap: '#F9A8D4',
  },
  Serum: {
    bg: 'from-fuchsia-50/70 to-pink-100/70',
    accent: '#DB2777',
    bottle: '#FCE7F3',
    cap: '#BE185D',
  },
  Moisturiser: {
    bg: 'from-pink-50 to-amber-50/60',
    accent: '#EC4899',
    bottle: '#FFFFFF',
    cap: '#FBCFE8',
  },
  Sunscreen: {
    bg: 'from-amber-50/70 to-pink-100/60',
    accent: '#F59E0B',
    bottle: '#FFFBEB',
    cap: '#F472B6',
  },
  Treatment: {
    bg: 'from-rose-50 to-fuchsia-100/60',
    accent: '#BE185D',
    bottle: '#FFFFFF',
    cap: '#F43F5E',
  },
};

/**
 * Clean custom SVG product illustration matched to each skincare category.
 * Guarantees crisp rendering offline with zero broken external image links.
 */
export const CategoryArt: React.FC<CategoryArtProps> = ({ category, className = '' }) => {
  const theme = CATEGORY_THEMES[category];

  return (
    <div
      className={`relative flex items-center justify-center bg-gradient-to-br ${theme.bg} overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/50" />
      <div className="absolute -left-5 -bottom-5 w-20 h-20 rounded-full bg-pink-200/30" />

      {category === 'Cleanser' && (
        <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-sm">
          <rect x="24" y="14" width="32" height="44" rx="7" fill={theme.bottle} stroke="#F9A8D4" strokeWidth="1.5" />
          <path d="M29 58 L51 58 L48 68 L32 68 Z" fill={theme.cap} stroke="#F472B6" strokeWidth="1.5" />
          <rect x="30" y="25" width="20" height="16" rx="3" fill="#FDF2F8" />
          <line x1="34" y1="31" x2="46" y2="31" stroke={theme.accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="36" x2="44" y2="36" stroke="#F9A8D4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      {category === 'Toner' && (
        <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-sm">
          <rect x="33" y="10" width="14" height="10" rx="2.5" fill={theme.cap} stroke="#EC4899" strokeWidth="1.5" />
          <rect x="25" y="20" width="30" height="48" rx="9" fill={theme.bottle} stroke="#F472B6" strokeWidth="1.5" />
          <rect x="30" y="32" width="20" height="20" rx="4" fill="#FFFFFF" />
          <circle cx="40" cy="42" r="4.5" fill={theme.accent} opacity="0.25" />
          <circle cx="40" cy="42" r="2" fill={theme.accent} />
        </svg>
      )}

      {category === 'Serum' && (
        <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-sm">
          <path d="M36 10 C36 7 44 7 44 10 L45 19 L35 19 Z" fill={theme.cap} />
          <rect x="33" y="19" width="14" height="7" rx="2" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.5" />
          <rect x="26" y="26" width="28" height="42" rx="7" fill={theme.bottle} stroke="#DB2777" strokeWidth="1.5" />
          <rect x="31" y="36" width="18" height="20" rx="3" fill="#FFFFFF" />
          <path d="M40 41 C40 41 44 45.5 44 48 C44 50.2 42.2 52 40 52 C37.8 52 36 50.2 36 48 C36 45.5 40 41 40 41 Z" fill={theme.accent} />
        </svg>
      )}

      {category === 'Moisturiser' && (
        <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-sm">
          <rect x="20" y="24" width="40" height="10" rx="4" fill={theme.cap} stroke="#EC4899" strokeWidth="1.5" />
          <rect x="18" y="34" width="44" height="30" rx="9" fill={theme.bottle} stroke="#F472B6" strokeWidth="1.5" />
          <rect x="26" y="42" width="28" height="14" rx="4" fill="#FDF2F8" />
          <line x1="32" y1="49" x2="48" y2="49" stroke={theme.accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )}

      {category === 'Sunscreen' && (
        <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-sm">
          <rect x="33" y="10" width="14" height="9" rx="2.5" fill={theme.cap} />
          <path d="M23 19 L57 19 L52 66 C52 68 49 69 40 69 C31 69 28 68 28 66 Z" fill={theme.bottle} stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="7" fill="#FDE68A" />
          <circle cx="40" cy="40" r="4" fill="#F59E0B" />
        </svg>
      )}

      {category === 'Treatment' && (
        <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-sm">
          <path d="M37 11 L43 11 L45 21 L35 21 Z" fill={theme.cap} />
          <path d="M27 21 L53 21 L50 66 L30 66 Z" fill={theme.bottle} stroke="#BE185D" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="33" y="33" width="14" height="18" rx="3" fill="#FDF2F8" />
          <path d="M40 38 V46 M36 42 H44" stroke={theme.accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};
