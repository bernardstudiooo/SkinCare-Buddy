export type SkinType = 'dry' | 'oily' | 'combination';

export type IngredientVerdict = 'good' | 'caution' | 'avoid';

export interface SkinVerdictDetail {
  verdict: IngredientVerdict;
  reason: string;
}

export interface IngredientInfo {
  id: string;
  name: string;
  aliases: string[];
  role: string;
  verdicts: Record<SkinType, SkinVerdictDetail>;
}

export interface ParsedIngredientItem {
  rawInput: string;
  matchedIngredient: IngredientInfo | null;
  verdict: IngredientVerdict | 'unknown';
  reason: string;
  role: string;
}

export interface IngredientAnalysisSummary {
  score: number;
  headline: string;
  subtext: string;
  overallTier: 'great' | 'okay' | 'not_recommended' | 'empty';
  counts: {
    good: number;
    caution: number;
    avoid: number;
    unknown: number;
    total: number;
  };
  items: ParsedIngredientItem[];
}

export type ProductCategory =
  | 'Cleanser'
  | 'Moisturiser'
  | 'Sunscreen'
  | 'Serum'
  | 'Toner'
  | 'Treatment';

export type StoreName = 'Watsons' | 'Guardian';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  priceRM: number;
  sizeLabel: string;
  stores: StoreName[];
  suitableFor: SkinType[];
  keyIngredients: string[];
  fullIngredients: string;
  whyItSuits: Record<SkinType, string>;
}

export type AppView =
  | 'home'
  | 'checker'
  | 'shop'
  | 'tips'
  | 'wishlist'
  | 'settings';
