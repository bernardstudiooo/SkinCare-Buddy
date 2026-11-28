import { IngredientInfo } from '../types/skincare';

/**
 * Built-in Skincare Ingredient Knowledge Base (48 common ingredients).
 * Easily editable: add new entries or tweak verdicts per skin type ('dry', 'oily', 'combination').
 */
export const INGREDIENTS_DB: IngredientInfo[] = [
  {
    id: 'hyaluronic-acid',
    name: 'Hyaluronic Acid',
    aliases: ['sodium hyaluronate', 'hydrolyzed hyaluronic acid', 'hyaluronan'],
    role: 'Humectant',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Draws moisture deep into dehydrated skin; layer under a moisturiser to lock it in.',
      },
      oily: {
        verdict: 'good',
        reason: 'Delivers weightless, oil-free hydration without clogging pores or adding shine.',
      },
      combination: {
        verdict: 'good',
        reason: 'Balances dry cheeks with pure hydration while staying light on your oily T-zone.',
      },
    },
  },
  {
    id: 'glycerin',
    name: 'Glycerin',
    aliases: ['glycerol', 'vegetable glycerin'],
    role: 'Humectant',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Gold-standard humectant that pulls water into the outer barrier and softens flakiness.',
      },
      oily: {
        verdict: 'good',
        reason: 'Non-comedogenic hydration that keeps oily skin plump without feeling greasy.',
      },
      combination: {
        verdict: 'good',
        reason: 'Gentle all-over hydrator that supports both dry and oily zones equally well.',
      },
    },
  },
  {
    id: 'ceramides',
    name: 'Ceramides',
    aliases: ['ceramide np', 'ceramide ap', 'ceramide eop', 'ceramide ns', 'ceramide 3', 'ceramide 1'],
    role: 'Barrier Repair Lipid',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Rebuilds your protective lipid barrier to stop moisture loss and tightness.',
      },
      oily: {
        verdict: 'good',
        reason: 'Strengthens skin barrier gently—great especially if you use acne actives.',
      },
      combination: {
        verdict: 'good',
        reason: 'Restores dry cheek barriers while keeping balanced moisture across the T-zone.',
      },
    },
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    aliases: ['vitamin b3', 'nicotinamide'],
    role: 'Barrier & Sebum Balancer',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Boosts natural ceramide production and calms redness; 2–5% works best for dry skin.',
      },
      oily: {
        verdict: 'good',
        reason: 'Helps regulate excess oil, minimizes the look of enlarged pores, and fades marks.',
      },
      combination: {
        verdict: 'good',
        reason: 'Ideal multitasker that controls T-zone shine while strengthening dry cheek barrier.',
      },
    },
  },
  {
    id: 'salicylic-acid',
    name: 'Salicylic Acid',
    aliases: ['bha', 'beta hydroxy acid', 'willow bark extract'],
    role: 'Oil-Soluble Exfoliant (BHA)',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Can be drying or flaky on dry skin; use sparingly as a targeted spot treatment.',
      },
      oily: {
        verdict: 'good',
        reason: 'Dissolves excess sebum inside pores to clear blackheads, whiteheads, and breakouts.',
      },
      combination: {
        verdict: 'good',
        reason: 'Great for clearing a congested T-zone; apply mainly on oily areas rather than dry cheeks.',
      },
    },
  },
  {
    id: 'benzoyl-peroxide',
    name: 'Benzoyl Peroxide',
    aliases: ['bpo'],
    role: 'Acne Antibacterial',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Very drying and prone to causing peeling and irritation on already dry skin.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Effective against acne bacteria, but start at 2.5% to avoid excessive dryness.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Use only as a spot treatment on active blemishes; avoid spreading onto dry cheeks.',
      },
    },
  },
  {
    id: 'retinol',
    name: 'Retinol',
    aliases: ['vitamin a', 'retinyl palmitate', 'retinaldehyde', 'retinal'],
    role: 'Cell-Turnover Active',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Potent anti-aging active, but can trigger flaking; buffer with a rich moisturiser.',
      },
      oily: {
        verdict: 'good',
        reason: 'Unclogs pores, smooths texture, and reduces oiliness over time with night use.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Effective for texture and pores, though dry cheeks may need extra hydration alongside it.',
      },
    },
  },
  {
    id: 'vitamin-c',
    name: 'Vitamin C',
    aliases: ['ascorbic acid', 'l-ascorbic acid', 'sodium ascorbyl phosphate', 'ethyl ascorbic acid', 'ascorbyl glucoside'],
    role: 'Brightening Antioxidant',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Pure L-ascorbic acid can sting dry skin; gentler derivatives or buffered formulas work better.',
      },
      oily: {
        verdict: 'good',
        reason: 'Brightens post-acne dark spots and shields skin from UV and pollution damage.',
      },
      combination: {
        verdict: 'good',
        reason: 'Evens out skin tone and boosts daytime protection; pair with sunscreen.',
      },
    },
  },
  {
    id: 'glycolic-acid',
    name: 'Glycolic Acid',
    aliases: ['aha', 'alpha hydroxy acid'],
    role: 'Exfoliating Acid (AHA)',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Removes dead flaky cells, but high strengths can sting; stick to low % once or twice weekly.',
      },
      oily: {
        verdict: 'good',
        reason: 'Smooths rough texture and keeps surface dead cells from trapping oil.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Helpful for dullness, just avoid over-exfoliating sensitive or dry cheek areas.',
      },
    },
  },
  {
    id: 'lactic-acid',
    name: 'Lactic Acid',
    aliases: ['mild aha'],
    role: 'Hydrating Exfoliant (AHA)',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Gentlest AHA that gently lifts flakes while acting as a mild humectant.',
      },
      oily: {
        verdict: 'good',
        reason: 'Refines skin texture smoothly without stripping the moisture barrier.',
      },
      combination: {
        verdict: 'good',
        reason: 'Balanced exfoliation that works well across both dry cheeks and oily T-zone.',
      },
    },
  },
  {
    id: 'squalane',
    name: 'Squalane',
    aliases: ['squalene', 'olive squalane', 'sugarcane squalane'],
    role: 'Lightweight Emollient',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Mimics natural skin lipids to soften rough patches without heaviness.',
      },
      oily: {
        verdict: 'good',
        reason: 'Non-comedogenic, fast-absorbing emollient that hydrates without clogging pores.',
      },
      combination: {
        verdict: 'good',
        reason: 'Lightweight enough for the T-zone while deeply comforting dry cheeks.',
      },
    },
  },
  {
    id: 'shea-butter',
    name: 'Shea Butter',
    aliases: ['butyrospermum parkii', 'butyrospermum parkii butter'],
    role: 'Rich Emollient',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Deeply nourishing plant butter that seals cracks and calms flaky skin.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Heavy texture can feel greasy and trap excess oil on very oily skin.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Great on dry cheeks, but keep away from T-zone if you clog easily.',
      },
    },
  },
  {
    id: 'mineral-oil',
    name: 'Mineral Oil',
    aliases: ['paraffinum liquidum', 'liquid paraffin'],
    role: 'Occlusive Sealant',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Purified cosmetic mineral oil locks moisture in tightly and rarely irritates dry skin.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Feels overly heavy and shiny for oily skin during humid weather.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Fine in wash-off cleansers, but leave-on creams may feel too thick on the T-zone.',
      },
    },
  },
  {
    id: 'coconut-oil',
    name: 'Coconut Oil',
    aliases: ['cocos nucifera oil', 'cocos nucifera'],
    role: 'Heavy Comedogenic Oil',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Very rich, though it can clog facial pores if you are acne-prone; better for body.',
      },
      oily: {
        verdict: 'avoid',
        reason: 'Highly comedogenic (pore-clogging) and very likely to trigger breakouts on oily skin.',
      },
      combination: {
        verdict: 'avoid',
        reason: 'Too heavy and pore-clogging for T-zone areas; safer alternatives like squalane exist.',
      },
    },
  },
  {
    id: 'alcohol-denat',
    name: 'Alcohol Denat.',
    aliases: ['denatured alcohol', 'sd alcohol', 'ethanol', 'isopropyl alcohol', 'alcohol'],
    role: 'Solvent / Fast-Dry Agent',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Strips protective lipids and worsens tightness, flaking, and barrier irritation.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Gives a quick matte finish in sunscreens, but high amounts can trigger rebound oiliness.',
      },
      combination: {
        verdict: 'avoid',
        reason: 'Dehydrates dry cheek areas rapidly while irritating the T-zone barrier.',
      },
    },
  },
  {
    id: 'fragrance',
    name: 'Fragrance / Parfum',
    aliases: ['fragrance', 'parfum', 'perfume', 'aroma', 'linalool', 'limonene'],
    role: 'Scent Additive',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Common sensitizer that can irritate compromised, dry skin barriers.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Adds no skincare benefit and may irritate active breakouts if sensitive.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Watch for stinging on dry cheeks; fragrance-free formulas are gentler long term.',
      },
    },
  },
  {
    id: 'essential-oils',
    name: 'Essential Oils',
    aliases: ['lavender oil', 'peppermint oil', 'eucalyptus oil', 'citrus oil', 'lemon oil', 'rosemary oil', 'bergamot oil'],
    role: 'Fragrant Plant Extracts',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Volatile compounds can inflame and further dry out delicate skin barriers.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Can cause contact sensitivity when paired with strong acne treatments.',
      },
      combination: {
        verdict: 'caution',
        reason: 'May irritate dry patches; patch-test carefully before regular use.',
      },
    },
  },
  {
    id: 'witch-hazel',
    name: 'Witch Hazel',
    aliases: ['hamamelis virginiana', 'hamamelis virginiana water'],
    role: 'Botanical Astringent',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Tannins and alcohol-distilled extracts strip moisture and leave dry skin tight.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Temporarily reduces shine, but repeated use can irritate; alcohol-free versions are milder.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Okay on oily T-zone in alcohol-free toners, but too drying for dry cheeks.',
      },
    },
  },
  {
    id: 'kaolin-clay',
    name: 'Kaolin Clay',
    aliases: ['kaolin', 'white clay', 'china clay'],
    role: 'Gentle Oil-Absorbing Clay',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Mildest clay, yet still absorbs oils—limit masks to 5–8 minutes and moisturise right after.',
      },
      oily: {
        verdict: 'good',
        reason: 'Gently draws out excess sebum and impurities without harshly stripping skin.',
      },
      combination: {
        verdict: 'good',
        reason: 'Excellent for multi-masking on your T-zone while leaving cheeks comfortable.',
      },
    },
  },
  {
    id: 'bentonite-clay',
    name: 'Bentonite Clay',
    aliases: ['bentonite'],
    role: 'Strong Oil-Absorbing Clay',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Too strong at pulling lipids—can leave dry skin parched and flaky.',
      },
      oily: {
        verdict: 'good',
        reason: 'Deeply absorbs stubborn shine and helps decongest clogged pores once a week.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Use strictly on oily nose and forehead areas; skip dry cheeks.',
      },
    },
  },
  {
    id: 'zinc-oxide',
    name: 'Zinc Oxide',
    aliases: ['ci 77947'],
    role: 'Mineral UV Filter & Soother',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Gentle broad-spectrum UV filter that also calms redness and irritation.',
      },
      oily: {
        verdict: 'good',
        reason: 'Lightly mattifying and non-comedogenic UV protection for breakout-prone skin.',
      },
      combination: {
        verdict: 'good',
        reason: 'Reliable mineral sun shield that comforts cheeks and controls T-zone shine.',
      },
    },
  },
  {
    id: 'titanium-dioxide',
    name: 'Titanium Dioxide',
    aliases: ['ci 77891'],
    role: 'Mineral UV Filter',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Non-irritating physical sun filter safe for sensitive and dry skin.',
      },
      oily: {
        verdict: 'good',
        reason: 'Protects from UV rays without clogging pores; look for sheer fluid textures.',
      },
      combination: {
        verdict: 'good',
        reason: 'Gentle daytime UV defense suitable for all facial zones.',
      },
    },
  },
  {
    id: 'panthenol',
    name: 'Panthenol',
    aliases: ['vitamin b5', 'd-panthenol', 'provitamin b5'],
    role: 'Soothing Humectant',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Deeply hydrates, reduces tightness, and speeds up dry barrier recovery.',
      },
      oily: {
        verdict: 'good',
        reason: 'Light, calming hydration that helps soothe inflamed blemishes without grease.',
      },
      combination: {
        verdict: 'good',
        reason: 'Universal skin comforter that hydrates dry areas smoothly.',
      },
    },
  },
  {
    id: 'centella-asiatica',
    name: 'Centella Asiatica',
    aliases: ['cica', 'gotu kola', 'centella asiatica extract', 'madecassoside', 'asiaticoside'],
    role: 'Calming Botanical',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Calms redness and supports barrier repair in dry, sensitive skin.',
      },
      oily: {
        verdict: 'good',
        reason: 'Soothes active acne inflammation and redness without adding oil.',
      },
      combination: {
        verdict: 'good',
        reason: 'Balances sensitized areas across both cheeks and T-zone effortlessly.',
      },
    },
  },
  {
    id: 'tea-tree-oil',
    name: 'Tea Tree Oil',
    aliases: ['melaleuca alternifolia leaf oil', 'tea tree leaf oil', 'tea tree extract'],
    role: 'Botanical Blemish Care',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Can sting, dry out, and irritate flaky or sensitive dry skin.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Helps target breakouts in diluted formulas, but pure or high % can irritate.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Keep to diluted spot treatments on T-zone blemishes rather than all-over application.',
      },
    },
  },
  {
    id: 'sls',
    name: 'Sodium Lauryl Sulfate (SLS)',
    aliases: ['sodium lauryl sulfate', 'sls', 'sodium laureth sulfate', 'sles'],
    role: 'Harsh Foaming Surfactant',
    verdicts: {
      dry: {
        verdict: 'avoid',
        reason: 'Strips essential natural oils, leaving dry skin tight, squeaky, and irritated.',
      },
      oily: {
        verdict: 'avoid',
        reason: 'Over-strips your barrier, triggering your skin to produce even more rebound oil.',
      },
      combination: {
        verdict: 'avoid',
        reason: 'Too harsh for daily facial cleansing; choose gentler amino-acid or glucoside cleansers.',
      },
    },
  },
  {
    id: 'petrolatum',
    name: 'Petrolatum',
    aliases: ['petroleum jelly', 'vaseline'],
    role: 'Heavy Occlusive',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Prevents up to 98% of overnight water loss—fantastic for sealing dry patches.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Non-comedogenic in lab tests, yet feels way too sticky and heavy for oily faces.',
      },
      combination: {
        verdict: 'caution',
        reason: 'Best saved for dry cheek spots or lips rather than applying over your oily T-zone.',
      },
    },
  },
  {
    id: 'dimethicone',
    name: 'Dimethicone',
    aliases: ['silicone', 'cyclopentasiloxane', 'cyclomethicone', 'amodimethicone'],
    role: 'Silky Protective Silicone',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Creates a breathable, silky seal that prevents moisture evaporation.',
      },
      oily: {
        verdict: 'good',
        reason: 'Gives oil-free gel creams and sunscreens a smooth, velvety matte slip.',
      },
      combination: {
        verdict: 'good',
        reason: 'Smooths texture and locks in hydration comfortably across mixed zones.',
      },
    },
  },
  {
    id: 'urea',
    name: 'Urea',
    aliases: ['carbamide', 'hydroxyethyl urea'],
    role: 'Humectant & Keratolytic',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'At 2–5%, deeply hydrates and gently softens rough, scaly dry skin.',
      },
      oily: {
        verdict: 'good',
        reason: 'Lightweight hydrator that softens rough pores without oiliness.',
      },
      combination: {
        verdict: 'good',
        reason: 'Maintains smooth, hydrated skin texture on both dry and oily areas.',
      },
    },
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    aliases: ['aloe barbadensis leaf juice', 'aloe barbadensis', 'aloe extract'],
    role: 'Cooling Soother',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Soothes sun-stressed or irritated dry skin; seal it in with a cream afterwards.',
      },
      oily: {
        verdict: 'good',
        reason: 'Refreshes and hydrates oily skin in hot Malaysian weather without grease.',
      },
      combination: {
        verdict: 'good',
        reason: 'Lightweight calming gel ingredient safe for every part of your face.',
      },
    },
  },
  {
    id: 'allantoin',
    name: 'Allantoin',
    aliases: [],
    role: 'Anti-Irritant Soother',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Calms sensitivity, softens rough flakes, and supports skin comfort.',
      },
      oily: {
        verdict: 'good',
        reason: 'Soothes irritation from acne treatments without adding heaviness.',
      },
      combination: {
        verdict: 'good',
        reason: 'Gentle skin-calming ingredient suitable for daily use across all zones.',
      },
    },
  },
  {
    id: 'lanolin',
    name: 'Lanolin',
    aliases: ['lanolin alcohol', 'wool wax'],
    role: 'Thick Emollient',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Rich moisture lock for very dry skin, though patch test if sensitive.',
      },
      oily: {
        verdict: 'avoid',
        reason: 'Too thick and waxy for oily skin; can feel suffocating and clog pores.',
      },
      combination: {
        verdict: 'avoid',
        reason: 'Overly heavy for T-zone skin; lighter emollients like squalane are safer.',
      },
    },
  },
  {
    id: 'isopropyl-myristate',
    name: 'Isopropyl Myristate',
    aliases: ['ipm'],
    role: 'Fast-Spreading Ester',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Gives creams a velvety slip, though it may clog pores if you are breakout-prone.',
      },
      oily: {
        verdict: 'avoid',
        reason: 'Notoriously comedogenic—high risk of triggering blackheads and acne on oily skin.',
      },
      combination: {
        verdict: 'avoid',
        reason: 'Often triggers T-zone congestion and whiteheads; best skipped in leave-on products.',
      },
    },
  },
  {
    id: 'aqua',
    name: 'Water (Aqua)',
    aliases: ['water', 'aqua', 'purified water'],
    role: 'Base Solvent',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Clean hydration carrier that dissolves humectants safely.',
      },
      oily: {
        verdict: 'good',
        reason: 'Lightweight water base keeps gel formulas refreshing and oil-free.',
      },
      combination: {
        verdict: 'good',
        reason: 'Neutral, non-irritating base ingredient for balanced formulas.',
      },
    },
  },
  {
    id: 'butylene-glycol',
    name: 'Butylene Glycol',
    aliases: ['1,3-butylene glycol', 'propanediol', 'pentylene glycol'],
    role: 'Humectant & Texture Carrier',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Helps active ingredients absorb cleanly while adding light moisture.',
      },
      oily: {
        verdict: 'good',
        reason: 'Weightless slip and hydration without leaving any oily residue.',
      },
      combination: {
        verdict: 'good',
        reason: 'Keeps serums and toners light and evenly absorbed.',
      },
    },
  },
  {
    id: 'tocopherol',
    name: 'Vitamin E (Tocopherol)',
    aliases: ['tocopherol', 'tocopheryl acetate', 'vitamin e'],
    role: 'Antioxidant & Emollient',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Nourishing fat-soluble antioxidant that protects dry skin lipids.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Fine in small antioxidant doses, but heavy Vitamin E oils can clog oily pores.',
      },
      combination: {
        verdict: 'good',
        reason: 'Great antioxidant boost in moisturisers and sunscreens at standard levels.',
      },
    },
  },
  {
    id: 'azelaic-acid',
    name: 'Azelaic Acid',
    aliases: ['potassium azeloyl diglycinate'],
    role: 'Calming & Brightening Acid',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Gently calms redness and uneven tone with far less dryness than BHA/BPO.',
      },
      oily: {
        verdict: 'good',
        reason: 'Clears clogged pores, calms acne redness, and fades stubborn dark spots.',
      },
      combination: {
        verdict: 'good',
        reason: 'Well-tolerated multitasker for both red cheeks and breakout-prone T-zones.',
      },
    },
  },
  {
    id: 'alpha-arbutin',
    name: 'Alpha Arbutin',
    aliases: ['arbutin'],
    role: 'Gentle Brightener',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Fades dark spots gently without stripping or irritating dry skin.',
      },
      oily: {
        verdict: 'good',
        reason: 'Targets post-acne hyperpigmentation smoothly in water-based serums.',
      },
      combination: {
        verdict: 'good',
        reason: 'Evens complexion safely across both dry and oily skin zones.',
      },
    },
  },
  {
    id: 'tranexamic-acid',
    name: 'Tranexamic Acid',
    aliases: ['txa'],
    role: 'Tone-Evening Active',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Fades stubborn dark spots gently without triggering dryness or peeling.',
      },
      oily: {
        verdict: 'good',
        reason: 'Helps fade post-blemish marks cleanly without clogging pores.',
      },
      combination: {
        verdict: 'good',
        reason: 'Non-irritating brightening active suited for everyday layering.',
      },
    },
  },
  {
    id: 'snail-mucin',
    name: 'Snail Mucin',
    aliases: ['snail secretion filtrate'],
    role: 'Hydrating Repair Essence',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Deeply cushions and hydrates dry, tight skin while aiding barrier comfort.',
      },
      oily: {
        verdict: 'good',
        reason: 'Lightweight gel bounce that hydrates and repairs without oiliness.',
      },
      combination: {
        verdict: 'good',
        reason: 'Plumps dry cheeks smoothly while keeping the T-zone light and calm.',
      },
    },
  },
  {
    id: 'jojoba-oil',
    name: 'Jojoba Oil',
    aliases: ['simmondsia chinensis seed oil', 'simmondsia chinensis oil'],
    role: 'Sebum-Mimicking Oil',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Closely resembles natural skin esters to soften flaking comfortably.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Lighter than most plant oils, though best used only 1–2 drops at night if oily.',
      },
      combination: {
        verdict: 'good',
        reason: 'Balances dry cheek patches nicely without feeling overly greasy.',
      },
    },
  },
  {
    id: 'zinc-pca',
    name: 'Zinc PCA',
    aliases: [],
    role: 'Sebum Regulator',
    verdicts: {
      dry: {
        verdict: 'caution',
        reason: 'Designed to reduce oil production—unnecessary and slightly drying for dry skin.',
      },
      oily: {
        verdict: 'good',
        reason: 'Actively balances excess sebum and reduces midday shine.',
      },
      combination: {
        verdict: 'good',
        reason: 'Great paired with niacinamide to keep T-zone oiliness under control.',
      },
    },
  },
  {
    id: 'phenoxyethanol',
    name: 'Phenoxyethanol',
    aliases: [],
    role: 'Gentle Preservative',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Standard safe preservative (under 1%) that keeps products free from bacteria.',
      },
      oily: {
        verdict: 'good',
        reason: 'Well-tolerated preservative that keeps water-based gels fresh and safe.',
      },
      combination: {
        verdict: 'good',
        reason: 'Mild, paraben-free preservative suitable for everyday skincare.',
      },
    },
  },
  {
    id: 'caprylic-triglyceride',
    name: 'Caprylic/Capric Triglyceride',
    aliases: ['caprylic triglyceride', 'mct oil'],
    role: 'Silky Emollient',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Smooth, lightweight emollient that softens dry skin quickly.',
      },
      oily: {
        verdict: 'caution',
        reason: 'Usually fine in light lotions, though very acne-prone skin may prefer oil-free gels.',
      },
      combination: {
        verdict: 'good',
        reason: 'Softens cheeks cleanly without leaving heavy grease on the T-zone.',
      },
    },
  },
  {
    id: 'green-tea',
    name: 'Green Tea Extract',
    aliases: ['camellia sinensis leaf extract', 'camellia sinensis', 'egcg'],
    role: 'Soothing Antioxidant',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Calms environmental redness and shields dry skin from daily stress.',
      },
      oily: {
        verdict: 'good',
        reason: 'Antioxidant powerhouse that helps soothe breakouts and curb excess sebum.',
      },
      combination: {
        verdict: 'good',
        reason: 'Refreshes and calms both oily and dry facial zones effortlessly.',
      },
    },
  },
  {
    id: 'beta-glucan',
    name: 'Beta-Glucan',
    aliases: ['oat beta-glucan', 'avena sativa kernel extract'],
    role: 'Deep Humectant',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Holds intense hydration and calms itchy, compromised dry patches.',
      },
      oily: {
        verdict: 'good',
        reason: 'Oil-free moisture binder that soothes irritation without shine.',
      },
      combination: {
        verdict: 'good',
        reason: 'Gentle hydrating booster that strengthens skin comfortably.',
      },
    },
  },
  {
    id: 'cocoa-butter',
    name: 'Cocoa Butter',
    aliases: ['theobroma cacao seed butter'],
    role: 'Heavy Occlusive Butter',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Ultra-rich barrier balm for severely dry, flaky areas.',
      },
      oily: {
        verdict: 'avoid',
        reason: 'Very comedogenic on the face; likely to clog pores and trigger acne.',
      },
      combination: {
        verdict: 'avoid',
        reason: 'Far too heavy for combination faces—keep for body lotions instead.',
      },
    },
  },
  {
    id: 'peptides',
    name: 'Peptides',
    aliases: ['palmitoyl tripeptide-1', 'copper tripeptide-1', 'matrixyl', 'acetyl hexapeptide-8'],
    role: 'Firming Amino Acids',
    verdicts: {
      dry: {
        verdict: 'good',
        reason: 'Supports plumpness, elasticity, and a stronger moisture barrier.',
      },
      oily: {
        verdict: 'good',
        reason: 'Featherlight anti-aging and barrier support without clogging pores.',
      },
      combination: {
        verdict: 'good',
        reason: 'Safe, gentle, and effective across both dry and oily areas.',
      },
    },
  },
];

export interface ExampleIngredientPreset {
  id: string;
  label: string;
  subtitle: string;
  ingredientsText: string;
}

export const EXAMPLE_PRESETS: ExampleIngredientPreset[] = [
  {
    id: 'hydrating-cream',
    label: 'Hydrating Barrier Cream',
    subtitle: 'Rich barrier repair blend',
    ingredientsText:
      'Water, Glycerin, Ceramide NP, Squalane, Shea Butter, Panthenol, Hyaluronic Acid, Allantoin, Dimethicone, Tocopherol, Phenoxyethanol',
  },
  {
    id: 'clarifying-gel',
    label: 'Clarifying Acne Gel',
    subtitle: 'Oil-control & pore care',
    ingredientsText:
      'Aqua, Butylene Glycol, Niacinamide, Salicylic Acid, Zinc PCA, Centella Asiatica, Green Tea Extract, Aloe Vera, Panthenol, Phenoxyethanol',
  },
  {
    id: 'harsh-toner',
    label: 'Harsh Scented Formula',
    subtitle: 'Contains common irritants',
    ingredientsText:
      'Water, Alcohol Denat., Witch Hazel, Fragrance, Sodium Lauryl Sulfate, Coconut Oil, Isopropyl Myristate, Essential Oils, Glycerin',
  },
];
