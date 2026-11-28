import { Product } from '../types/skincare';

/**
 * Built-in Malaysian Pharmacy Product Dataset (32 realistic products).
 * Covers Watsons Malaysia & Guardian Malaysia across all 6 categories and 3 skin types.
 * Prices in RM are realistic demo estimates.
 */
export const PRODUCTS_DB: Product[] = [
  // ========================
  // CLEANSERS (6 products)
  // ========================
  {
    id: 'cetaphil-gentle-cleanser',
    name: 'Gentle Skin Cleanser',
    brand: 'Cetaphil',
    category: 'Cleanser',
    priceRM: 39.9,
    sizeLabel: '250ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Niacinamide', 'Panthenol', 'Glycerin'],
    fullIngredients:
      'Water, Glycerin, Cetearyl Alcohol, Panthenol, Niacinamide, Pantolactone, Xanthan Gum, Sodium Cocoyl Isethionate, Sodium Benzoate, Citric Acid',
    whyItSuits: {
      dry: 'Soap-free creamy wash with Glycerin & Panthenol that cleanses without leaving dry skin tight.',
      oily: 'Very mild and non-stripping, though very oily skin may prefer a slightly deeper gel wash.',
      combination: 'Cleanses the T-zone softly while keeping dry cheeks comfortable and calm.',
    },
  },
  {
    id: 'cerave-foaming-cleanser',
    name: 'Foaming Cleanser for Normal to Oily Skin',
    brand: 'CeraVe',
    category: 'Cleanser',
    priceRM: 58.9,
    sizeLabel: '236ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Ceramides', 'Niacinamide', 'Hyaluronic Acid'],
    fullIngredients:
      'Water, Cocamidopropyl Hydroxysultaine, Glycerin, Sodium Lauroyl Sarcosinate, Niacinamide, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Phenoxyethanol',
    whyItSuits: {
      dry: 'Foaming surfactants can feel slightly brisk on dry cheeks, even with added ceramides.',
      oily: 'Removes excess sebum cleanly while Niacinamide and Ceramides protect your moisture barrier.',
      combination: 'Balances oily T-zone shine without stripping cheeks thanks to barrier-friendly ceramides.',
    },
  },
  {
    id: 'simple-refreshing-wash',
    name: 'Kind to Skin Refreshing Facial Wash',
    brand: 'Simple',
    category: 'Cleanser',
    priceRM: 21.9,
    sizeLabel: '150ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'oily', 'combination'],
    keyIngredients: ['Panthenol', 'Tocopherol', 'Glycerin'],
    fullIngredients:
      'Water, Cocamidopropyl Betaine, Propylene Glycol, Panthenol, Tocopheryl Acetate, Glycerin, Sodium Chloride, Phenoxyethanol',
    whyItSuits: {
      dry: '100% soap-free and fragrance-free gel wash that keeps dry skin soft on a student budget.',
      oily: 'Cleanses lightly without harsh sulfates, preventing rebound oiliness.',
      combination: 'Gentle everyday pH-balanced gel wash safe for both oily T-zone and dry cheeks.',
    },
  },
  {
    id: 'senka-perfect-whip-acne',
    name: 'Perfect Whip Acne Care',
    brand: 'Senka',
    category: 'Cleanser',
    priceRM: 24.9,
    sizeLabel: '100g',
    stores: ['Watsons'],
    suitableFor: ['oily'],
    keyIngredients: ['Salicylic Acid', 'Chamomile', 'Glycerin'],
    fullIngredients:
      'Water, Stearic Acid, Myristic Acid, Glycerin, Salicylic Acid, Potassium Hydroxide, Butylene Glycol, Sodium Hyaluronate, Fragrance',
    whyItSuits: {
      dry: 'Rich foaming alkaline whip with Salicylic Acid is too drying for dry or flaky skin.',
      oily: 'Dense cushion foam with Salicylic Acid helps clear excess sebum and pore buildup.',
      combination: 'Good for very oily T-zones, though dry cheeks may feel slightly tight after rinsing.',
    },
  },
  {
    id: 'hada-labo-hydrating-wash',
    name: 'Hydrating Face Wash',
    brand: 'Hada Labo',
    category: 'Cleanser',
    priceRM: 32.9,
    sizeLabel: '100g',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Hyaluronic Acid', 'Glycerin', 'Petrolatum'],
    fullIngredients:
      'Water, Glycerin, Sodium Cocoyl Glycinate, Butylene Glycol, Hyaluronic Acid, Sodium Hyaluronate, Hydroxyethyl Urea, Petrolatum, Citric Acid',
    whyItSuits: {
      dry: 'Super-hyaluronic acid keeps moisture locked into dry skin even after rinsing.',
      oily: 'Gentle creamy foam—great if your oily skin feels dehydrated from acne treatments.',
      combination: 'Amino-acid cleanser that leaves cheeks plump while cleansing T-zone shine.',
    },
  },
  {
    id: 'safi-sensitive-cleanser',
    name: 'Derma Safe Gentle Cream Cleanser',
    brand: 'Safi',
    category: 'Cleanser',
    priceRM: 19.9,
    sizeLabel: '100g',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Niacinamide', 'Licorice', 'Allantoin'],
    fullIngredients:
      'Water, Glycerin, Niacinamide, Allantoin, Centella Asiatica, Panthenol, Butylene Glycol, Phenoxyethanol',
    whyItSuits: {
      dry: 'Fragrance-free, budget-friendly local cream cleanser that comforts tight dry skin.',
      oily: 'Calming and gentle, though oily skin may want a lighter gel wash in humid weather.',
      combination: 'Soothes sensitive dry cheeks while supporting balanced T-zone skin.',
    },
  },

  // ========================
  // TONERS (5 products)
  // ========================
  {
    id: 'hada-labo-gokujyun-lotion',
    name: 'Gokujyun Hydrating Lotion (Rich)',
    brand: 'Hada Labo',
    category: 'Toner',
    priceRM: 59.9,
    sizeLabel: '170ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Hyaluronic Acid', 'Glycerin', 'Butylene Glycol'],
    fullIngredients:
      'Water, Butylene Glycol, Glycerin, Hyaluronic Acid, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate, Phenoxyethanol',
    whyItSuits: {
      dry: 'Cult-favorite Japanese hydrating essence-toner with multiple Hyaluronic Acid weights to quench dry skin.',
      oily: 'Rich texture can feel slightly tacky on very oily skin; opt for the Light version instead.',
      combination: 'Plumps dry cheeks deeply—use 1 thin pat across the T-zone and 2 layers on cheeks.',
    },
  },
  {
    id: 'some-by-mi-aha-bha-pha-toner',
    name: 'AHA BHA PHA 30 Days Miracle Toner',
    brand: 'Some By Mi',
    category: 'Toner',
    priceRM: 52.0,
    sizeLabel: '150ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Niacinamide', 'Salicylic Acid', 'Tea Tree Oil'],
    fullIngredients:
      'Water, Butylene Glycol, Niacinamide, Tea Tree Leaf Oil, Salicylic Acid, Glycolic Acid, Allantoin, Adenosine, Centella Asiatica, Witch Hazel',
    whyItSuits: {
      dry: 'Contains exfoliating acids, witch hazel, and tea tree—too astringent for dry skin.',
      oily: 'Gentle daily chemical exfoliant with Niacinamide and BHA to keep oily pores clear.',
      combination: 'Sweep over your T-zone a few nights a week to tackle blackheads smoothly.',
    },
  },
  {
    id: 'simple-soothing-toner',
    name: 'Kind to Skin Soothing Facial Toner',
    brand: 'Simple',
    category: 'Toner',
    priceRM: 22.9,
    sizeLabel: '200ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'oily', 'combination'],
    keyIngredients: ['Panthenol', 'Allantoin', 'Witch Hazel'],
    fullIngredients:
      'Water, Panthenol, Allantoin, Niacinamide, Chamomile Extract, Witch Hazel, Glycerin, Phenoxyethanol',
    whyItSuits: {
      dry: 'Alcohol-free and enriched with Panthenol and Allantoin to calm dry skin gently.',
      oily: 'Light refreshing prep step that balances pH without stinging or grease.',
      combination: 'Affordable, alcohol-free toner that preps both dry and oily areas cleanly.',
    },
  },
  {
    id: 'cosmoderm-tea-tree-toner',
    name: 'Tea Tree Oil Clarifying Toning Lotion',
    brand: 'Cosmoderm',
    category: 'Toner',
    priceRM: 20.5,
    sizeLabel: '100ml',
    stores: ['Guardian'],
    suitableFor: ['oily'],
    keyIngredients: ['Tea Tree Oil', 'Salicylic Acid', 'Aloe Vera'],
    fullIngredients:
      'Water, Butylene Glycol, Aloe Barbadensis Leaf Juice, Tea Tree Leaf Oil, Salicylic Acid, Panthenol, Alcohol Denat., Fragrance',
    whyItSuits: {
      dry: 'Contains Alcohol Denat. and Tea Tree Oil which can strip and sting dry skin.',
      oily: 'Budget Malaysian pharmacy favorite for toning down shine on very oily, acne-prone zones.',
      combination: 'Use strictly on oily T-zone blemishes—skip dry cheeks to avoid flaking.',
    },
  },
  {
    id: 'eucerin-proacne-toner',
    name: 'ProACNE Solution Toner',
    brand: 'Eucerin',
    category: 'Toner',
    priceRM: 46.9,
    sizeLabel: '200ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily'],
    keyIngredients: ['Lactic Acid', 'Glycerin', 'Butylene Glycol'],
    fullIngredients:
      'Water, Alcohol Denat., Butylene Glycol, Lactic Acid, Glycerin, Caprylyl Glycol, Fragrance',
    whyItSuits: {
      dry: 'High Alcohol Denat. content will dehydrate dry skin barriers quickly.',
      oily: 'Targets T-zone congestion with 2% Lactic Acid to unclog pores.',
      combination: 'Better reserved for oily T-zone spots rather than all-over application.',
    },
  },

  // ========================
  // SERUMS (6 products)
  // ========================
  {
    id: 'ordinary-niacinamide-10',
    name: 'Niacinamide 10% + Zinc 1%',
    brand: 'The Ordinary',
    category: 'Serum',
    priceRM: 36.0,
    sizeLabel: '30ml',
    stores: ['Watsons'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Niacinamide', 'Zinc PCA', 'Glycerin'],
    fullIngredients:
      'Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Tamarindus Indica Seed Gum, Xanthan Gum, Phenoxyethanol',
    whyItSuits: {
      dry: 'High 10% Niacinamide + Zinc PCA is geared toward oil reduction and can feel drying on dry skin.',
      oily: 'Powerhouse oil-balancing serum that visibly reduces midday shine and enlarged pores.',
      combination: 'Apply 2–3 drops across your T-zone to tame shine and smooth skin texture.',
    },
  },
  {
    id: 'ordinary-hyaluronic-2',
    name: 'Hyaluronic Acid 2% + B5',
    brand: 'The Ordinary',
    category: 'Serum',
    priceRM: 42.0,
    sizeLabel: '30ml',
    stores: ['Watsons'],
    suitableFor: ['dry', 'oily', 'combination'],
    keyIngredients: ['Hyaluronic Acid', 'Panthenol', 'Ceramides'],
    fullIngredients:
      'Aqua, Sodium Hyaluronate, Pentylene Glycol, Propanediol, Panthenol, Ceramide NP, Glycerin, Phenoxyethanol',
    whyItSuits: {
      dry: 'Multi-molecular Hyaluronic Acid + Vitamin B5 deeply rehydrates parched, flaky skin.',
      oily: 'Oil-free bounce that hydrates dehydrated oily skin without clogging pores.',
      combination: 'Plumps dry cheeks smoothly while staying light across the forehead and nose.',
    },
  },
  {
    id: 'garnier-vitamin-c-serum',
    name: 'Bright Complete 30X Vitamin C Booster Serum',
    brand: 'Garnier',
    category: 'Serum',
    priceRM: 43.9,
    sizeLabel: '30ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Vitamin C', 'Niacinamide', 'Salicylic Acid'],
    fullIngredients:
      'Aqua, Glycerin, Alcohol Denat., Niacinamide, Ascorbyl Glucoside, Salicylic Acid, Hyaluronic Acid, Fragrance, Phenoxyethanol',
    whyItSuits: {
      dry: 'Contains Alcohol Denat. and Fragrance, which can irritate sensitive dry skin.',
      oily: 'Fast-absorbing watery serum that brightens post-acne dark marks without stickiness.',
      combination: 'Good budget brightener for dull T-zones; follow with a gentle moisturiser on cheeks.',
    },
  },
  {
    id: 'aiken-prebiotic-serum',
    name: 'Prebiotic Hydra Plus Essence Water Serum',
    brand: 'Aiken',
    category: 'Serum',
    priceRM: 27.9,
    sizeLabel: '30ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Niacinamide', 'Hyaluronic Acid', 'Panthenol'],
    fullIngredients:
      'Water, Butylene Glycol, Glycerin, Niacinamide, Panthenol, Sodium Hyaluronate, Allantoin, Centella Asiatica, Phenoxyethanol',
    whyItSuits: {
      dry: 'Alcohol-free local drugstore gem with Hyaluronic Acid and Panthenol to soothe tightness.',
      oily: 'Lightweight hydrating base, especially helpful if your oily skin is sensitized.',
      combination: 'Balances dry cheeks and calms redness without adding any heaviness.',
    },
  },
  {
    id: 'lrp-effaclar-serum',
    name: 'Effaclar Ultra Concentrated Serum',
    brand: 'La Roche-Posay',
    category: 'Serum',
    priceRM: 119.0,
    sizeLabel: '30ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily'],
    keyIngredients: ['Salicylic Acid', 'Glycolic Acid', 'Niacinamide'],
    fullIngredients:
      'Aqua, Alcohol Denat., Propanediol, Glycolic Acid, Niacinamide, Salicylic Acid, Sodium Hydroxide, Fragrance',
    whyItSuits: {
      dry: 'Strong exfoliating acid blend + alcohol is far too intense for dry skin.',
      oily: 'Dermatologist-grade triple-acid serum that clears stubborn blackheads and post-acne marks.',
      combination: 'Potent T-zone exfoliant—avoid applying directly onto dry cheek areas.',
    },
  },
  {
    id: 'innisfree-green-tea-serum',
    name: 'Green Tea Seed Hyaluronic Serum',
    brand: 'Innisfree',
    category: 'Serum',
    priceRM: 98.0,
    sizeLabel: '80ml',
    stores: ['Watsons'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Green Tea Extract', 'Hyaluronic Acid', 'Niacinamide'],
    fullIngredients:
      'Water, Propanediol, Glycerin, Camellia Sinensis Leaf Extract, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin, Tocopherol, Fragrance',
    whyItSuits: {
      dry: 'Packed with antioxidant Green Tea and Hyaluronic Acid to rescue dehydrated cheeks.',
      oily: 'Light milky-gel feel, though very oily skin might prefer fragrance-free options.',
      combination: 'Great daily moisture booster that absorbs quickly without greasiness.',
    },
  },

  // ========================
  // MOISTURISERS (6 products)
  // ========================
  {
    id: 'cerave-moisturising-cream',
    name: 'Moisturising Cream (Dry to Very Dry Skin)',
    brand: 'CeraVe',
    category: 'Moisturiser',
    priceRM: 59.9,
    sizeLabel: '177ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry'],
    keyIngredients: ['Ceramides', 'Hyaluronic Acid', 'Petrolatum'],
    fullIngredients:
      'Water, Glycerin, Cetearyl Alcohol, Caprylic/Capric Triglyceride, Petrolatum, Dimethicone, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Phenoxyethanol',
    whyItSuits: {
      dry: 'Rich, fragrance-free barrier cream with 3 essential ceramides that stops flaking all day.',
      oily: 'Too thick and occlusive for oily faces—better for dry areas or body care.',
      combination: 'Wonderful on very dry cheeks at night, though too heavy for an oily T-zone.',
    },
  },
  {
    id: 'neutrogena-hydro-boost',
    name: 'Hydro Boost Water Gel',
    brand: 'Neutrogena',
    category: 'Moisturiser',
    priceRM: 54.9,
    sizeLabel: '50g',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Hyaluronic Acid', 'Glycerin', 'Dimethicone'],
    fullIngredients:
      'Water, Dimethicone, Glycerin, Sodium Hyaluronate, Olive Squalane, Cetearyl Olivate, Phenoxyethanol, Fragrance',
    whyItSuits: {
      dry: 'Refreshing gel texture feels light, so very dry skin may need a richer cream layered over it.',
      oily: 'Oil-free cooling water gel that hydrates instantly with a breathable satin finish.',
      combination: 'Weightless hydration that satisfies dry cheeks without making your T-zone shiny.',
    },
  },
  {
    id: 'simple-light-moisturiser',
    name: 'Kind to Skin Hydrating Light Moisturiser',
    brand: 'Simple',
    category: 'Moisturiser',
    priceRM: 24.9,
    sizeLabel: '125ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination', 'dry'],
    keyIngredients: ['Glycerin', 'Panthenol', 'Niacinamide'],
    fullIngredients:
      'Water, Glycerin, Paraffinum Liquidum, Polyglyceryl-3 Methylglucose Distearate, Panthenol, Niacinamide, Tocopheryl Acetate, Allantoin, Phenoxyethanol',
    whyItSuits: {
      dry: 'Gentle, fragrance-free daily lotion—good daytime base, though pair with a richer cream at night.',
      oily: 'Absorbs fast with zero perfume or harsh additives; great affordable daily lotion.',
      combination: 'Balanced everyday lotion that keeps cheeks soft and T-zone comfortable.',
    },
  },
  {
    id: 'laneige-water-bank-gel',
    name: 'Water Bank Blue Hyaluronic Cream (Gel)',
    brand: 'Laneige',
    category: 'Moisturiser',
    priceRM: 115.0,
    sizeLabel: '50ml',
    stores: ['Watsons'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Hyaluronic Acid', 'Beta-Glucan', 'Squalane'],
    fullIngredients:
      'Water, Propanediol, Glycerin, Squalane, Hydrolyzed Hyaluronic Acid, Beta-Glucan, Panthenol, Allantoin, Tocopherol, Fragrance',
    whyItSuits: {
      dry: 'Soothing and hydrating, though the richer Cream version suits severely dry skin better than the Gel.',
      oily: 'Cooling gel capsules melt in cleanly to hydrate oily skin in Malaysia’s heat.',
      combination: 'Squalane and Beta-Glucan keep cheeks bouncy while staying fresh on the T-zone.',
    },
  },
  {
    id: 'cetaphil-moisturising-lotion',
    name: 'Moisturising Lotion',
    brand: 'Cetaphil',
    category: 'Moisturiser',
    priceRM: 49.9,
    sizeLabel: '237ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Glycerin', 'Niacinamide', 'Panthenol'],
    fullIngredients:
      'Water, Glycerin, Isopropyl Palmitate, Cetearyl Alcohol, Niacinamide, Panthenol, Tocopheryl Acetate, Dimethicone, Avocado Oil, Phenoxyethanol',
    whyItSuits: {
      dry: 'Lightweight yet deeply comforting lotion with Niacinamide and Panthenol for dry skin.',
      oily: 'Slightly rich for very oily faces in humid daytime weather.',
      combination: 'Reliable daily barrier lotion—smooth extra onto dry cheek zones.',
    },
  },
  {
    id: 'bioderma-sebium-mat',
    name: 'Sebium Mat Control',
    brand: 'Bioderma',
    category: 'Moisturiser',
    priceRM: 78.9,
    sizeLabel: '30ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Zinc Gluconate', 'Glycerin', 'Salicylic Acid'],
    fullIngredients:
      'Water, Glycerin, Cyclopentasiloxane, Zinc PCA, Salicylic Acid, Allantoin, Tocopherol, Phenoxyethanol, Fragrance',
    whyItSuits: {
      dry: 'Mattifying oil-control formula will feel too dry on already dry cheeks.',
      oily: 'Controls shine for hours while keeping pores clear and hydration balanced.',
      combination: 'Ideal daytime primer-moisturiser for oily T-zones in hot weather.',
    },
  },

  // ========================
  // SUNSCREENS (5 products)
  // ========================
  {
    id: 'biore-uv-aqua-rich',
    name: 'UV Aqua Rich Watery Essence SPF 50+ PA++++',
    brand: 'Biore',
    category: 'Sunscreen',
    priceRM: 36.9,
    sizeLabel: '50g',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Hyaluronic Acid', 'Glycerin', 'Royal Jelly Extract'],
    fullIngredients:
      'Water, Alcohol Denat., Ethylhexyl Methoxycinnamate, Glycerin, Sodium Hyaluronate, Dimethicone, Butylene Glycol, Fragrance, Phenoxyethanol',
    whyItSuits: {
      dry: 'Alcohol content gives an ultra-light finish that can feel slightly drying on flaky dry skin.',
      oily: 'Weightless, zero-white-cast Japanese watery gel that disappears cleanly on oily skin.',
      combination: 'Feels super breathable in Malaysian humidity; layer over a good moisturiser on cheeks.',
    },
  },
  {
    id: 'skin-aqua-uv-moisture-gel',
    name: 'UV Super Moisture Gel SPF 50+ PA++++',
    brand: 'Skin Aqua',
    category: 'Sunscreen',
    priceRM: 42.9,
    sizeLabel: '110g',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Hyaluronic Acid', 'Glycerin', 'Arginine'],
    fullIngredients:
      'Water, Butylene Glycol, Glycerin, Hyaluronic Acid, Sodium Hyaluronate, Hydrolyzed Collagen, Tocopherol, Alcohol Denat., Phenoxyethanol',
    whyItSuits: {
      dry: 'Hydrating watery gel packed with Hyaluronic Acid that feels comfortable without white cast.',
      oily: 'Light gel texture, though has a subtle dewy glow rather than a matte finish.',
      combination: 'Generous 110g value bottle that leaves dry cheeks soft and T-zone natural.',
    },
  },
  {
    id: 'lrp-anthelios-uvmune',
    name: 'Anthelios UVMune 400 Invisible Fluid SPF 50+',
    brand: 'La Roche-Posay',
    category: 'Sunscreen',
    priceRM: 112.0,
    sizeLabel: '50ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'oily', 'combination'],
    keyIngredients: ['Tocopherol', 'Glycerin', 'Thermal Spring Water'],
    fullIngredients:
      'Aqua, Alcohol Denat., Triethyl Citrate, Diisopropyl Sebacate, Silica, Glycerin, Tocopherol, Dimethicone, Perlite',
    whyItSuits: {
      dry: 'Ultra-high UVA/UVB protection; layer over a ceramide cream if your skin is very dry.',
      oily: 'Featherlight fluid with silica & perlite to absorb excess sweat and oil.',
      combination: 'High-protection, zero-white-cast daily fluid suitable across all skin zones.',
    },
  },
  {
    id: 'wardah-uv-shield-aqua',
    name: 'UV Shield Aqua Fresh Essence SPF 50 PA++++',
    brand: 'Wardah',
    category: 'Sunscreen',
    priceRM: 28.9,
    sizeLabel: '30ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'oily', 'combination'],
    keyIngredients: ['Panthenol', 'Bisabolol', 'Glycerin'],
    fullIngredients:
      'Aqua, Propanediol, Glycerin, Panthenol, Allantoin, Tocopheryl Acetate, Aloe Barbadensis Leaf Juice, Phenoxyethanol',
    whyItSuits: {
      dry: 'Alcohol-free soothing essence with Panthenol and Aloe that protects dry skin comfortably.',
      oily: 'Light watery essence with 0% alcohol—hydrating without heavy grease.',
      combination: 'Halal-certified, alcohol-free budget sunscreen that feels fresh all day.',
    },
  },
  {
    id: 'nivea-sun-oil-control',
    name: 'Sun Protect & Oil Control Serum SPF 50+ PA+++',
    brand: 'Nivea',
    category: 'Sunscreen',
    priceRM: 34.5,
    sizeLabel: '30ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Carnitine', 'Tocopherol', 'Glycerin'],
    fullIngredients:
      'Aqua, Alcohol Denat., Homosalate, Glycerin, Dimethicone, Tapioca Starch, Tocopherol, Fragrance, Phenoxyethanol',
    whyItSuits: {
      dry: 'Oil-absorbing starch and alcohol make this too matte for dry skin.',
      oily: 'Formulated specifically to control shine under makeup or bare skin in humid weather.',
      combination: 'Keeps T-zone matte for hours; apply a hydrating lotion underneath on dry cheeks.',
    },
  },

  // ========================
  // TREATMENTS (4 products)
  // ========================
  {
    id: 'himalaya-neem-pack',
    name: 'Purifying Neem Face Pack',
    brand: 'Himalaya',
    category: 'Treatment',
    priceRM: 18.9,
    sizeLabel: '100ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Kaolin Clay', 'Bentonite Clay', 'Neem'],
    fullIngredients:
      'Aqua, Kaolin, Bentonite, Glycerin, Melia Azadirachta Leaf Extract, Curcuma Longa Root Extract, Fragrance, Phenoxyethanol',
    whyItSuits: {
      dry: 'Dual Kaolin & Bentonite clays pull oils strongly—too drying for dry skin.',
      oily: 'Affordable weekly clay mask that draws out excess oil and helps calm breakouts.',
      combination: 'Great for T-zone multi-masking once a week while keeping cheeks mask-free.',
    },
  },
  {
    id: 'eucerin-aquaphor-balm',
    name: 'Aquaphor Soothing Skin Balm',
    brand: 'Eucerin',
    category: 'Treatment',
    priceRM: 45.0,
    sizeLabel: '45ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry'],
    keyIngredients: ['Petrolatum', 'Panthenol', 'Glycerin'],
    fullIngredients:
      'Petrolatum, Paraffinum Liquidum, Cera Microcristallina, Panthenol, Glycerin, Bisabolol',
    whyItSuits: {
      dry: 'Rescue occlusive balm with Panthenol that seals cracked, flaky patches overnight.',
      oily: 'Far too heavy and shiny for oily skin—keep for lips or elbows only.',
      combination: 'Dab strictly on flaky dry spots around the nose or lips at night.',
    },
  },
  {
    id: 'ordinary-salicylic-2',
    name: 'Salicylic Acid 2% Solution',
    brand: 'The Ordinary',
    category: 'Treatment',
    priceRM: 39.0,
    sizeLabel: '30ml',
    stores: ['Watsons'],
    suitableFor: ['oily', 'combination'],
    keyIngredients: ['Salicylic Acid', 'Witch Hazel', 'Allantoin'],
    fullIngredients:
      'Aqua, Saccharide Isomerate, Cocamidopropyl Dimethylamine, Salicylic Acid, Witch Hazel, Allantoin, Phenoxyethanol',
    whyItSuits: {
      dry: 'Strong 2% BHA + Witch Hazel is too stripping for dry skin; use only on rare spots.',
      oily: 'Targeted BHA treatment that clears stubborn blackheads and congested pores fast.',
      combination: 'Apply 2–3 nights weekly on your oily nose, forehead, and chin only.',
    },
  },
  {
    id: 'lrp-cicaplast-baume',
    name: 'Cicaplast Baume B5+ Repairing Balm',
    brand: 'La Roche-Posay',
    category: 'Treatment',
    priceRM: 65.9,
    sizeLabel: '40ml',
    stores: ['Watsons', 'Guardian'],
    suitableFor: ['dry', 'combination'],
    keyIngredients: ['Panthenol', 'Centella Asiatica', 'Shea Butter'],
    fullIngredients:
      'Aqua, Hydrogenated Polyisobutene, Dimethicone, Glycerin, Butyrospermum Parkii Butter, Panthenol, Madecassoside, Zinc Gluconate, Allantoin',
    whyItSuits: {
      dry: 'Rich 5% Panthenol + Centella + Shea Butter rescue balm that heals irritated dry skin fast.',
      oily: 'Rich balm texture is heavy for daytime oily skin, though great as a tiny barrier spot cream.',
      combination: 'Soothes sensitized dry cheeks or over-exfoliated spots overnight.',
    },
  },
];
