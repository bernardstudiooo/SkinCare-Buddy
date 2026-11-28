import React, { useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Heart,
  HelpCircle,
  Store,
  X,
  XCircle,
} from 'lucide-react';
import { SKIN_PROFILES } from '../data/skinTips';
import { Product, SkinType } from '../types/skincare';
import {
  analyzeIngredientList,
  computeProductMatchScore,
} from '../utils/ingredientAnalyzer';
import { CategoryArt } from './CategoryArt';

interface ProductDetailModalProps {
  product: Product | null;
  skinType: SkinType;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  skinType,
  isSaved,
  onClose,
  onToggleWishlist,
}) => {
  const analysis = useMemo(() => {
    if (!product) return null;
    return analyzeIngredientList(product.fullIngredients, skinType);
  }, [product, skinType]);

  const matchScore = useMemo(() => {
    if (!product) return 0;
    return computeProductMatchScore(product, skinType);
  }, [product, skinType]);

  if (!product || !analysis) return null;

  const skinLabel = SKIN_PROFILES[skinType].label;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-2xl max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-pink-100 shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-bold text-pink-600 uppercase tracking-wider truncate">
              {product.brand} · {product.category}
            </p>
            <h2
              id="modal-product-title"
              className="text-lg font-extrabold text-[#2D2229] truncate"
            >
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-pink-50 hover:bg-pink-100 text-[#2D2229] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Header summary */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-4 rounded-2xl overflow-hidden border border-pink-100">
              <CategoryArt category={product.category} className="h-36 w-full" />
            </div>

            <div className="sm:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-2xl font-extrabold text-[#2D2229] tabular-nums">
                  RM {product.priceRM.toFixed(2)}
                  <span className="text-xs font-semibold text-[#614D58] ml-1.5">
                    ({product.sizeLabel})
                  </span>
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tabular-nums">
                  {matchScore}% match for {skinLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {product.stores.map((store) => (
                  <span
                    key={store}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                      store === 'Watsons'
                        ? 'bg-teal-50 text-teal-800 border border-teal-200'
                        : 'bg-orange-50 text-orange-800 border border-orange-200'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{store} Malaysia</span>
                  </span>
                ))}
              </div>

              <div className="bg-pink-50/70 border border-pink-100 rounded-2xl p-3.5">
                <p className="text-xs font-bold text-pink-700 mb-0.5">
                  Why it suits {skinLabel.toLowerCase()} skin
                </p>
                <p className="text-sm text-[#2D2229] leading-relaxed">
                  {product.whyItSuits[skinType]}
                </p>
              </div>
            </div>
          </div>

          {/* Automatic Ingredient Checker Breakdown */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-base font-extrabold text-[#2D2229]">
                  Full Ingredient Check ({skinLabel} Skin)
                </h3>
                <p className="text-xs text-[#614D58]">
                  Automatically analyzed {analysis.counts.total} ingredients from this product
                </p>
              </div>
              <div className="text-xs font-bold text-[#4A3B43] tabular-nums">
                <span className="text-emerald-700">{analysis.counts.good} Good</span>
                {' · '}
                <span className="text-amber-700">{analysis.counts.caution} Caution</span>
                {' · '}
                <span className="text-rose-700">{analysis.counts.avoid} Avoid</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {analysis.items.map((item, idx) => {
                const badge =
                  item.verdict === 'good'
                    ? {
                        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                        icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
                        label: 'Good for you',
                      }
                    : item.verdict === 'caution'
                      ? {
                          cls: 'bg-amber-50 text-amber-800 border-amber-200',
                          icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />,
                          label: 'Use with caution',
                        }
                      : item.verdict === 'avoid'
                        ? {
                            cls: 'bg-rose-50 text-rose-800 border-rose-200',
                            icon: <XCircle className="w-3.5 h-3.5 text-rose-600" />,
                            label: 'Avoid',
                          }
                        : {
                            cls: 'bg-slate-50 text-slate-700 border-slate-200',
                            icon: <HelpCircle className="w-3.5 h-3.5 text-slate-500" />,
                            label: 'Not in database',
                          };

                return (
                  <div
                    key={`${item.rawInput}-${idx}`}
                    className="rounded-xl border border-pink-100 bg-[#FFFBFD] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#2D2229]">
                        {item.matchedIngredient ? item.matchedIngredient.name : item.rawInput}
                        <span className="text-xs font-normal text-[#614D58] ml-1.5">
                          · {item.role}
                        </span>
                      </p>
                      <p className="text-xs text-[#4A3B43] mt-0.5">{item.reason}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold shrink-0 self-start sm:self-center whitespace-nowrap ${badge.cls}`}
                    >
                      {badge.icon}
                      <span>{badge.label}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Footer Action */}
        <div className="p-4 sm:px-6 border-t border-pink-100 bg-white flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            className={`flex-1 min-h-[48px] px-5 py-3 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isSaved
                ? 'bg-pink-100 text-pink-800 border border-pink-300'
                : 'bg-pink-600 hover:bg-pink-700 text-white shadow-sm shadow-pink-600/20'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-5 py-3 rounded-xl border border-pink-200 text-sm font-bold text-[#4A3B43] hover:bg-pink-50 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
