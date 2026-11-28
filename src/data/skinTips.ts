import { SkinType } from '../types/skincare';

export interface RoutineStep {
  step: string;
  productType: string;
  tip: string;
}

export interface SkinTypeProfile {
  type: SkinType;
  label: string;
  shortTag: string;
  summary: string;
  dailyTips: string[];
  morningRoutine: RoutineStep[];
  nightRoutine: RoutineStep[];
  dos: string[];
  donts: string[];
  lookFor: string[];
  watchOutFor: string[];
}

export const SKIN_PROFILES: Record<SkinType, SkinTypeProfile> = {
  dry: {
    type: 'dry',
    label: 'Dry',
    shortTag: 'Feels tight, flaky, or dull',
    summary:
      'Dry skin produces less natural sebum, so its moisture barrier loses water quickly. Focus on creamy cleansers, humectants, and barrier-sealing ceramides.',
    dailyTips: [
      'Apply hyaluronic acid serum onto slightly damp skin right after washing, then seal it immediately with a ceramide cream.',
      'Skip harsh foaming face washes in the morning—a gentle milky cleanser or lukewarm water rinse preserves precious natural oils.',
      'Use a hydrating sunscreen every morning; UV exposure weakens dry skin barriers even faster.',
    ],
    morningRoutine: [
      {
        step: '01. Gentle Cleanse',
        productType: 'Non-foaming Cream or Lotion Cleanser',
        tip: 'Use lukewarm water only—hot water strips natural lipids.',
      },
      {
        step: '02. Hydrating Layer',
        productType: 'Hyaluronic Acid Toner or Serum',
        tip: 'Pat onto damp skin so humectants pull water inward.',
      },
      {
        step: '03. Seal Moisture',
        productType: 'Ceramide or Squalane Moisturiser',
        tip: 'Lock hydration in while your face is still slightly dewy.',
      },
      {
        step: '04. Daily Shield',
        productType: 'Moisturising Broad-Spectrum SPF 50+',
        tip: 'Choose cream-based sunscreens without drying alcohol.',
      },
    ],
    nightRoutine: [
      {
        step: '01. Soft Cleanse',
        productType: 'Hydrating Milk / Gel Cleanser',
        tip: 'Remove sunscreen gently without leaving a squeaky-tight feel.',
      },
      {
        step: '02. Barrier Boost',
        productType: 'Panthenol or Snail Mucin Essence',
        tip: 'Calms overnight tightness and repairs micro-flaking.',
      },
      {
        step: '03. Rich Night Cream',
        productType: 'Shea Butter & Ceramide Cream',
        tip: 'Apply a slightly thicker layer on dry cheeks and around the mouth.',
      },
    ],
    dos: [
      'Choose fragrance-free, creamy or milky cleansers.',
      'Layer hydration: watery toner first, rich moisturiser second.',
      'Look for Ceramides, Glycerin, Hyaluronic Acid, Squalane, and Panthenol.',
      'Exfoliate gently with Lactic Acid at most once a week.',
    ],
    donts: [
      'Do not wash with hot water or harsh sulfate (SLS) foaming washes.',
      'Avoid Alcohol Denat. and high-fragrance toners that sting.',
      'Skip strong daily physical scrubs or clay masks that leave skin tight.',
      'Never apply hyaluronic acid on bone-dry skin in air-conditioned rooms without cream over it.',
    ],
    lookFor: ['Ceramides', 'Hyaluronic Acid', 'Glycerin', 'Squalane', 'Panthenol', 'Shea Butter'],
    watchOutFor: ['Alcohol Denat.', 'Sodium Lauryl Sulfate (SLS)', 'Witch Hazel', 'Benzoyl Peroxide'],
  },
  oily: {
    type: 'oily',
    label: 'Oily',
    shortTag: 'Shiny T-zone & cheeks, enlarged pores',
    summary:
      'Oily skin produces excess sebum, which can enlarge pores and trigger breakouts—especially in humid weather. The secret is gentle oil balance, never harsh stripping.',
    dailyTips: [
      'Never skip moisturiser! Dehydrated oily skin overcompensates by pumping out even more oil—pick an oil-free gel instead.',
      'Use Salicylic Acid (BHA) 2–3 nights a week to keep pores clear of blackheads without scrubbing.',
      'Blot midday shine gently with tissue or oil-blotting paper instead of washing your face three times a day.',
    ],
    morningRoutine: [
      {
        step: '01. Balanced Cleanse',
        productType: 'Gentle Gel or Low-pH Foaming Cleanser',
        tip: 'Wash for 30–45 seconds to clear overnight oil without stripping.',
      },
      {
        step: '02. Oil-Control Serum',
        productType: 'Niacinamide (4–5%) + Zinc Serum',
        tip: 'Helps keep midday T-zone shine calm and pores refined.',
      },
      {
        step: '03. Weightless Hydrator',
        productType: 'Oil-Free Water Gel Moisturiser',
        tip: 'Look for Hyaluronic Acid or Centella in a quick-dry gel.',
      },
      {
        step: '04. Matte Protection',
        productType: 'Lightweight Fluid / Gel SPF 50+',
        tip: 'Watery Japanese or Korean UV gels sit invisibly in humidity.',
      },
    ],
    nightRoutine: [
      {
        step: '01. Thorough Cleanse',
        productType: 'Gentle Gel or Micellar + Cleanser',
        tip: 'Dissolve sunscreen and city pollution completely before bed.',
      },
      {
        step: '02. Pore Treatment (2–3x/wk)',
        productType: 'Salicylic Acid (BHA) Toner or Serum',
        tip: 'Decongests clogged pores; alternate with soothing Cica on rest nights.',
      },
      {
        step: '03. Soothing Gel Cream',
        productType: 'Centella or Aloe Gel Moisturiser',
        tip: 'Keeps skin barrier calm overnight so oil glands relax.',
      },
    ],
    dos: [
      'Use non-comedogenic, oil-free gel moisturisers and watery sunscreens.',
      'Incorporate Niacinamide and Salicylic Acid (BHA) for pore clarity.',
      'Wash gently twice a day—morning and night.',
      'Use Kaolin clay masks once a week to lift excess sebum.',
    ],
    donts: [
      'Do not over-wash or use harsh SLS cleansers—stripping triggers rebound oil.',
      'Avoid heavy pore-cloggers like Coconut Oil, Cocoa Butter, and Isopropyl Myristate.',
      'Do not pop pimples; use hydrocolloid patches or targeted spot care.',
      'Never skip sunscreen out of fear of grease—fluid UV gels feel weightless.',
    ],
    lookFor: ['Niacinamide', 'Salicylic Acid', 'Zinc PCA', 'Centella Asiatica', 'Hyaluronic Acid', 'Kaolin Clay'],
    watchOutFor: ['Coconut Oil', 'Isopropyl Myristate', 'Cocoa Butter', 'Lanolin', 'Sodium Lauryl Sulfate (SLS)'],
  },
  combination: {
    type: 'combination',
    label: 'Combination',
    shortTag: 'Oily T-zone, dry or normal cheeks',
    summary:
      'Combination skin mixes an oily forehead, nose, and chin (T-zone) with dry or tight cheeks. Zone-targeted layering gives every part of your face what it needs.',
    dailyTips: [
      'Practice zone layering: apply light gel hydration everywhere, then dab an extra layer of ceramide cream onto dry cheeks only.',
      'When using Salicylic Acid (BHA) or clay masks, apply them strictly on your T-zone and skip your cheeks.',
      'Look for balancing all-rounders like Niacinamide and Centella Asiatica that calm both oiliness and dryness.',
    ],
    morningRoutine: [
      {
        step: '01. Gentle Gel Cleanse',
        productType: 'pH-Balanced Amino Acid Gel Cleanser',
        tip: 'Clears T-zone oil gently without leaving cheeks parched.',
      },
      {
        step: '02. Balancing Serum',
        productType: 'Niacinamide + Hyaluronic Acid Serum',
        tip: 'Hydrates dry cheeks while calming T-zone shine.',
      },
      {
        step: '03. Smart Moisturise',
        productType: 'Lightweight Lotion or Gel-Cream',
        tip: 'Apply a thin coat on the T-zone and an extra dab on cheeks.',
      },
      {
        step: '04. Breathable SPF',
        productType: 'Hydrating Fluid SPF 50+',
        tip: 'Satin-finish sunscreens prevent dry patches without looking shiny.',
      },
    ],
    nightRoutine: [
      {
        step: '01. Soft Cleanse',
        productType: 'Mild Hydrating Gel Cleanser',
        tip: 'Removes daily sunscreen cleanly with zero tight after-feel.',
      },
      {
        step: '02. Targeted Care',
        productType: 'BHA on T-zone / Cica on Cheeks',
        tip: 'Treat blackheads on nose & chin without drying out cheeks.',
      },
      {
        step: '03. Barrier Lotion',
        productType: 'Ceramide + Panthenol Light Cream',
        tip: 'Repairs skin overnight with balanced, non-greasy comfort.',
      },
    ],
    dos: [
      'Multi-mask: clay mask on your T-zone, hydrating mask on cheeks.',
      'Use pH-balanced, sulfate-free gentle gel cleansers.',
      'Layer light hydrators like Hyaluronic Acid, Niacinamide, and Ceramides.',
      'Adjust cream thickness based on how your cheeks feel in air-con.',
    ],
    donts: [
      'Do not use harsh alcohol toners across your whole face.',
      'Avoid heavy facial oils or Coconut Oil on the T-zone.',
      'Do not treat your entire face with strong acne acids meant only for oily zones.',
      'Skip abrasive walnut/apricot scrubs that irritate dry cheeks.',
    ],
    lookFor: ['Niacinamide', 'Hyaluronic Acid', 'Ceramides', 'Centella Asiatica', 'Panthenol', 'Squalane'],
    watchOutFor: ['Alcohol Denat.', 'Coconut Oil', 'Isopropyl Myristate', 'Sodium Lauryl Sulfate (SLS)'],
  },
};

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    scores: Record<SkinType, number>;
  }[];
}

export const SKIN_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'after-wash',
    question: '1. How does your skin feel 30 minutes after washing with plain water or a mild cleanser?',
    options: [
      {
        label: 'Tight, parched, or slightly flaky',
        scores: { dry: 3, oily: 0, combination: 1 },
      },
      {
        label: 'Already shiny or greasy all over',
        scores: { dry: 0, oily: 3, combination: 0 },
      },
      {
        label: 'Tight on cheeks, but fine or slightly oily on forehead & nose',
        scores: { dry: 1, oily: 0, combination: 3 },
      },
    ],
  },
  {
    id: 'midday-shine',
    question: '2. By midday (especially in Malaysian weather), where do you notice shine?',
    options: [
      {
        label: 'Almost nowhere—my skin stays matte or dull',
        scores: { dry: 3, oily: 0, combination: 0 },
      },
      {
        label: 'Forehead, nose, cheeks, and chin all look shiny',
        scores: { dry: 0, oily: 3, combination: 0 },
      },
      {
        label: 'Mainly my forehead, nose, and chin (T-zone)',
        scores: { dry: 0, oily: 1, combination: 3 },
      },
    ],
  },
  {
    id: 'pores',
    question: '3. How visible are your pores?',
    options: [
      {
        label: 'Very small or barely visible',
        scores: { dry: 3, oily: 0, combination: 1 },
      },
      {
        label: 'Enlarged and noticeable across nose, forehead, and cheeks',
        scores: { dry: 0, oily: 3, combination: 1 },
      },
      {
        label: 'Visible on nose and forehead, smaller on cheeks',
        scores: { dry: 0, oily: 1, combination: 3 },
      },
    ],
  },
  {
    id: 'flaking-breakouts',
    question: '4. Which skin concern bothers you most often?',
    options: [
      {
        label: 'Dry patches, flakiness, or rough texture',
        scores: { dry: 3, oily: 0, combination: 1 },
      },
      {
        label: 'Frequent breakouts, blackheads, and excess oil',
        scores: { dry: 0, oily: 3, combination: 1 },
      },
      {
        label: 'Occasional T-zone pimples alongside dry or sensitive cheeks',
        scores: { dry: 0, oily: 1, combination: 3 },
      },
    ],
  },
  {
    id: 'moisturiser-feel',
    question: '5. How does your skin react to a rich cream moisturiser?',
    options: [
      {
        label: 'Drinks it right up and feels relieved',
        scores: { dry: 3, oily: 0, combination: 1 },
      },
      {
        label: 'Feels heavy, sticky, or clogs my pores',
        scores: { dry: 0, oily: 3, combination: 1 },
      },
      {
        label: 'Cheeks love it, but my nose & forehead feel too greasy',
        scores: { dry: 0, oily: 1, combination: 3 },
      },
    ],
  },
];
