import React, { useMemo } from 'react';
import {
  Check,
  Heart,
  ShoppingBag,
  Store,
  Trash2,
} from 'lucide-react';
import { PRODUCTS_DB } from '../data/products';
import { AppView, Product, SkinType } from '../types/skincare';
import { computeProductMatchScore } from '../utils/ingredientAnalyzer';

interface WishlistPageProps {
  skinType: SkinType;
  wishlistIds: string[];
  checkedIds: string[];
  onToggleChecked: (productId: string) => void;
  onRemoveFromWishlist: (productId: string) => void;
  onClearWishlist: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: AppView) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  skinType,
  wishlistIds,
  checkedIds,
  onToggleChecked,
  onRemoveFromWishlist,
  onClearWishlist,
  onSelectProduct,
  onNavigate,
}) => {
  const savedProducts = useMemo(() => {
    return PRODUCTS_DB.filter((p) => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  const grouped = useMemo(() => {
    const both: Product[] = [];
    const watsonsOnly: Product[] = [];
    const guardianOnly: Product[] = [];

    for (const p of savedProducts) {
      const hasW = p.stores.includes('Watsons');
      const hasG = p.stores.includes('Guardian');
      if (hasW && hasG) both.push(p);
      else if (hasW) watsonsOnly.push(p);
      else guardianOnly.push(p);
    }

    return [
      {
        id: 'both',
        title: 'Available at Both (Watsons & Guardian)',
        subtitle: 'Easy to grab at whichever pharmacy is closer to you',
        badgeClass: 'bg-pink-100 text-pink-800',
        items: both,
      },
      {
        id: 'watsons',
        title: 'Watsons Malaysia',
        subtitle: 'Pick these up on your Watsons trip',
        badgeClass: 'bg-teal-50 text-teal-800 border border-teal-200',
        items: watsonsOnly,
      },
      {
        id: 'guardian',
        title: 'Guardian Malaysia',
        subtitle: 'Pick these up on your Guardian trip',
        badgeClass: 'bg-orange-50 text-orange-800 border border-orange-200',
        items: guardianOnly,
      },
    ].filter((group) => group.items.length > 0);
  }, [savedProducts]);

  const totalRM = useMemo(
    () => savedProducts.reduce((sum, p) => sum + p.priceRM, 0),
    [savedProducts]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
            Wishlist &amp; Shopping List
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2D2229] mt-0.5">
            Your saved pharmacy picks
          </h1>
          <p className="text-sm text-[#614D58] mt-1">
            Grouped by store so you can tick items off while shopping at Watsons or Guardian.
          </p>
        </div>

        {savedProducts.length > 0 && (
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-2xl border border-pink-100 px-4 py-2.5 text-right">
              <p className="text-[11px] font-bold text-[#614D58]">Estimated Total</p>
              <p className="text-lg font-extrabold text-pink-700 tabular-nums">
                RM {totalRM.toFixed(2)}
              </p>
            </div>
            <button
              type="button"
              onClick={onClearWishlist}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-pink-200 bg-white hover:bg-rose-50 text-xs font-bold text-[#614D58] hover:text-rose-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear all</span>
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {savedProducts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-10 text-center shadow-sm shadow-pink-900/5">
          <div className="w-14 h-14 rounded-2xl bg-pink-50 text-pink-500 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-[#2D2229]">
            Your skincare shopping list is empty
          </h2>
          <p className="text-sm text-[#614D58] mt-1.5 max-w-md mx-auto leading-relaxed">
            Tap the heart button on any product in Shop Smart to save it here, organized neatly by
            store.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="mt-5 inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold shadow-sm shadow-pink-600/20 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Browse Shop Smart</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map((group) => (
            <section
              key={group.id}
              className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-pink-50">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold ${group.badgeClass}`}
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{group.title}</span>
                  </span>
                  <p className="text-xs text-[#614D58] mt-1.5">{group.subtitle}</p>
                </div>
                <span className="text-xs font-bold text-[#4A3B43] tabular-nums">
                  {group.items.length} item{group.items.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="divide-y divide-pink-50">
                {group.items.map((product) => {
                  const isChecked = checkedIds.includes(product.id);
                  const matchScore = computeProductMatchScore(product, skinType);

                  return (
                    <div
                      key={product.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onToggleChecked(product.id)}
                          aria-label={
                            isChecked
                              ? `Uncheck ${product.name}`
                              : `Mark ${product.name} as bought`
                          }
                          className={`w-7 h-7 min-w-[28px] rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                            isChecked
                              ? 'bg-pink-600 border-pink-600 text-white'
                              : 'bg-white border-pink-300 hover:border-pink-500'
                          }`}
                        >
                          {isChecked && <Check className="w-4 h-4" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left min-w-0 flex-1 cursor-pointer group"
                        >
                          <p
                            className={`text-sm sm:text-base font-bold transition-colors truncate ${
                              isChecked
                                ? 'line-through text-[#9D8593]'
                                : 'text-[#2D2229] group-hover:text-pink-700'
                            }`}
                          >
                            {product.brand} — {product.name}
                          </p>
                          <p className="text-xs text-[#614D58] mt-0.5 tabular-nums">
                            {product.category} · {product.sizeLabel} ·{' '}
                            <span className="font-bold text-emerald-700">
                              {matchScore}% match
                            </span>
                          </p>
                        </button>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-sm font-extrabold text-[#2D2229] tabular-nums">
                          RM {product.priceRM.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveFromWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="min-w-[40px] min-h-[40px] rounded-xl text-[#9D8593] hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
