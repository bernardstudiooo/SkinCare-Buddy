import { INGREDIENTS_DB } from '../data/ingredients';
import {
  IngredientAnalysisSummary,
  IngredientInfo,
  ParsedIngredientItem,
  Product,
  SkinType,
} from '../types/skincare';

/**
 * Normalizes raw ingredient text for reliable case-insensitive matching.
 * Strips percentages (e.g. "2%"), parenthetical notes, and extra whitespace.
 */
function normalizeToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\d+(\.\d+)?\s*%/g, ' ')
    .replace(/[*•·]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Finds a matching ingredient in INGREDIENTS_DB by exact name, alias, or safe substring match.
 */
export function findIngredientMatch(rawInput: string): IngredientInfo | null {
  const cleaned = normalizeToken(rawInput);
  if (!cleaned) return null;

  // 1. Exact match on name or alias
  for (const item of INGREDIENTS_DB) {
    if (normalizeToken(item.name) === cleaned) return item;
    if (item.aliases.some((alias) => normalizeToken(alias) === cleaned)) {
      return item;
    }
  }

  // 2. Partial match when a label adds prefix/suffix descriptors (e.g., "Organic Shea Butter")
  for (const item of INGREDIENTS_DB) {
    const names = [item.name, ...item.aliases].map(normalizeToken);
    for (const candidate of names) {
      if (candidate.length >= 4 && (cleaned.includes(candidate) || candidate.includes(cleaned))) {
        return item;
      }
    }
  }

  return null;
}

/**
 * Parses a comma-, semicolon-, or newline-separated ingredient string and scores it
 * specifically for the user's saved SkinType.
 */
export function analyzeIngredientList(
  rawText: string,
  skinType: SkinType
): IngredientAnalysisSummary {
  const rawTokens = rawText
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (rawTokens.length === 0) {
    return {
      score: 0,
      headline: 'Ready to check your ingredients',
      subtext: 'Paste an ingredient list or pick ingredients from our library to see how they fit your skin.',
      overallTier: 'empty',
      counts: { good: 0, caution: 0, avoid: 0, unknown: 0, total: 0 },
      items: [],
    };
  }

  // Deduplicate identical cleaned tokens while preserving order
  const seen = new Set<string>();
  const uniqueTokens: string[] = [];
  for (const token of rawTokens) {
    const key = normalizeToken(token);
    if (key && !seen.has(key)) {
      seen.add(key);
      uniqueTokens.push(token);
    }
  }

  let good = 0;
  let caution = 0;
  let avoid = 0;
  let unknown = 0;

  const items: ParsedIngredientItem[] = uniqueTokens.map((rawInput) => {
    const matched = findIngredientMatch(rawInput);
    if (!matched) {
      unknown += 1;
      return {
        rawInput,
        matchedIngredient: null,
        verdict: 'unknown',
        reason: 'Not in our database yet—check if it is a basic thickener or plant extract.',
        role: 'Unlisted',
      };
    }

    const detail = matched.verdicts[skinType];
    if (detail.verdict === 'good') good += 1;
    else if (detail.verdict === 'caution') caution += 1;
    else avoid += 1;

    return {
      rawInput,
      matchedIngredient: matched,
      verdict: detail.verdict,
      reason: detail.reason,
      role: matched.role,
    };
  });

  const knownCount = good + caution + avoid;
  let score = 75;

  if (knownCount > 0) {
    // Weighted score out of 100: good = 100, caution = 58, avoid = 10
    const rawScore = (good * 100 + caution * 58 + avoid * 10) / knownCount;
    // Extra penalty for multiple avoid flags so harsh formulas clearly stand out
    const avoidPenalty = avoid * 8;
    score = Math.max(8, Math.min(99, Math.round(rawScore - avoidPenalty)));
  } else {
    score = 50;
  }

  const skinLabel =
    skinType === 'dry' ? 'Dry' : skinType === 'oily' ? 'Oily' : 'Combination';

  let overallTier: IngredientAnalysisSummary['overallTier'] = 'okay';
  let headline = '';
  let subtext = '';

  if (knownCount === 0) {
    overallTier = 'okay';
    headline = 'No recognized ingredients found';
    subtext =
      'None of these names matched our 48-ingredient library. Try pasting a standard INCI list or pick from the search bar.';
  } else if (avoid === 0 && score >= 80) {
    overallTier = 'great';
    headline = `Great match for ${skinLabel} skin`;
    subtext = `Packed with ${good} skin-friendly ingredient${good === 1 ? '' : 's'} and zero red flags.`;
  } else if (avoid >= 2 || score < 55) {
    overallTier = 'not_recommended';
    headline = `Not recommended for ${skinLabel} skin`;
    subtext = `Contains ${avoid} ingredient${avoid === 1 ? '' : 's'} to avoid that may irritate or unbalance ${skinLabel.toLowerCase()} skin.`;
  } else {
    overallTier = 'okay';
    headline = `Okay match for ${skinLabel} skin`;
    subtext =
      avoid > 0
        ? `Mostly gentle, though ${avoid} ingredient should be watched closely on ${skinLabel.toLowerCase()} skin.`
        : `Safe overall—just note ${caution} ingredient${caution === 1 ? '' : 's'} marked "Use with caution".`;
  }

  return {
    score,
    headline,
    subtext,
    overallTier,
    counts: {
      good,
      caution,
      avoid,
      unknown,
      total: items.length,
    },
    items,
  };
}

/**
 * Computes a live match score (0–100) for a pharmacy product based on:
 * - Explicit suitability tag for the active skin type
 * - Real ingredient analysis of its INCI list
 */
export function computeProductMatchScore(product: Product, skinType: SkinType): number {
  const analysis = analyzeIngredientList(product.fullIngredients, skinType);
  const isTaggedSuitable = product.suitableFor.includes(skinType);

  if (isTaggedSuitable) {
    return Math.min(98, Math.max(76, Math.round(analysis.score * 0.65 + 34)));
  }

  return Math.min(69, Math.max(32, Math.round(analysis.score * 0.72)));
}
