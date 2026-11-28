import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  FlaskConical,
  Heart,
  Lightbulb,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS_DB } from '../data/products';
import { SKIN_PROFILES } from '../data/skinTips';
import { AppView, Product, SkinType } from '../types/skincare';
import { computeProductMatchScore } from '../utils/ingredientAnalyzer';
import { CategoryArt } from './CategoryArt';

interface HomeDashboardProps {
  skinType: SkinType;
  wishlistIds: string[];
  onNavigate: (view: AppView) => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/skincare_buddy_hero_1795835852720.jpg';

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  skinType,
  wishlistIds,
  onNavigate,
  onSelectProduct,
  onToggleWishlist,
}) => {
  const profile = SKIN_PROFILES[skinType];
  const [tipIndex, setTipIndex] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(true);

  const currentTip = profile.dailyTips[tipIndex % profile.dailyTips.length];

  const topPicks = useMemo(() => {
    return PRODUCTS_DB.filter((p) => p.suitableFor.includes(skinType))
      .map((p) => ({
        product: p,
        matchScore: computeProductMatchScore(p, skinType),
      }))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 3);
  }, [skinType]);

  const shortcuts: {
    id: AppView;
    title: string;
    description: string;
    actionLabel: string;
    icon: React.ReactNode;
    accentBg: string;
  }[] = [
    {
      id: 'checker',
      title: 'Ingredient Checker',
      description: 'Paste any product label or search 48+ ingredients for instant safety verdicts.',
      actionLabel: 'Check a label',
      icon: <FlaskConical className="w-6 h-6 text-pink-600" />,
      accentBg: 'bg-pink-100/80',
    },
    {
      id: 'shop',
      title: 'Shop Smart',
      description: 'Browse 32 Watsons & Guardian Malaysia picks filtered by budget and match.',
      actionLabel: 'Explore pharmacy picks',
      icon: <ShoppingBag className="w-6 h-6 text-pink-600" />,
      accentBg: 'bg-rose-100/80',
    },
    {
      id: 'tips',
      title: 'Skin Tips',
      description: `Morning & night steps plus do's and don'ts tailored for ${profile.label.toLowerCase()} skin.`,
      actionLabel: 'View routine',
      icon: <Sparkles className="w-6 h-6 text-pink-600" />,
      accentBg: 'bg-fuchsia-100/70',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner + Saved Skin Type Badge */}
      <section className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100/90 text-pink-800 text-xs font-bold mb-4">
                <span>Your skin type:</span>
                <span className="text-pink-700">{profile.label}</span>
              </div>
              <h1
                className="text-2xl sm:text-3xl font-extrabold text-[#2D2229] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Welcome back! Your skin type: {profile.label}
              </h1>
              <p className="text-sm sm:text-base text-[#614D58] mt-2 leading-relaxed max-w-2xl">
                {profile.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('checker')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold shadow-sm shadow-pink-600/20 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Scan Ingredients</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('wishlist')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-pink-200 bg-pink-50/70 hover:bg-pink-100/70 text-pink-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Bookmark className="w-4 h-4 text-pink-600" />
                <span>Shopping List ({wishlistIds.length})</span>
              </button>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-4 relative bg-pink-50">
            {heroLoaded ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="Curated pink skincare essentials"
                referrerPolicy="no-referrer"
                onError={() => setHeroLoaded(false)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-100 to-rose-50" />
            )}
          </div>
        </div>
      </section>

      {/* Daily Tailored Tip */}
      <section className="bg-gradient-to-r from-pink-50/90 via-white to-rose-50/80 rounded-2xl border border-pink-200/80 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-pink-600 text-white flex items-center justify-center shrink-0 mt-0.5">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-pink-700">
                Daily tip for {profile.label} skin
              </p>
              <p className="text-sm sm:text-base font-medium text-[#2D2229] mt-1 leading-relaxed">
                {currentTip}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTipIndex((prev) => prev + 1)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-pink-200 text-xs font-bold text-pink-700 hover:bg-pink-50 transition-colors shrink-0 self-start sm:self-center cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Another tip</span>
          </button>
        </div>
      </section>

      {/* Three Big Shortcut Cards */}
      <section>
        <h2 className="text-lg font-bold text-[#2D2229] mb-3">What would you like to do?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {shortcuts.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="group text-left bg-white rounded-2xl border border-pink-100 p-6 shadow-sm shadow-pink-900/5 hover:border-pink-300 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-2xl ${card.accentBg} flex items-center justify-center mb-4`}
                >
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-[#2D2229] group-hover:text-pink-700 transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-[#614D58] mt-1.5 leading-relaxed">
                  {card.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-pink-600">
                <span>{card.actionLabel}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Top Pharmacy Picks Preview */}
      <section>
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-lg font-bold text-[#2D2229]">
              Top picks for {profile.label} skin
            </h2>
            <p className="text-xs text-[#614D58]">
              Highest ingredient match scores from Watsons &amp; Guardian Malaysia
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="text-sm font-bold text-pink-600 hover:text-pink-800 min-h-[40px] px-2 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>See all 32</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topPicks.map(({ product, matchScore }) => {
            const isSaved = wishlistIds.includes(product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-pink-100 shadow-sm shadow-pink-900/5 overflow-hidden flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="text-left block w-full cursor-pointer group"
                >
                  <CategoryArt category={product.category} className="h-32 w-full" />
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#614D58] mb-1">
                      <span className="font-semibold text-pink-700">
                        {product.brand} · {product.category}
                      </span>
                      <span className="font-bold text-emerald-700 tabular-nums">
                        {matchScore}% match
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#2D2229] group-hover:text-pink-700 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#614D58] mt-1.5 line-clamp-2 leading-relaxed">
                      {product.whyItSuits[skinType]}
                    </p>
                  </div>
                </button>
                <div className="px-4 pb-4 pt-2 border-t border-pink-50 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-[#2D2229] tabular-nums">
                      RM {product.priceRM.toFixed(2)}
                    </span>
                    <span className="text-xs text-[#614D58]">
                      · {product.stores.join(' / ')}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                    onClick={() => onToggleWishlist(product.id)}
                    className={`min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-pink-100 text-pink-600'
                        : 'bg-pink-50/70 text-[#614D58] hover:bg-pink-100 hover:text-pink-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
