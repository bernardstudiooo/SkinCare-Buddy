import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Bookmark,
  Heart,
  Info,
  Search,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { PRODUCTS_DB } from '../data/products';
import { SKIN_PROFILES } from '../data/skinTips';
import {
  AppView,
  Product,
  ProductCategory,
  SkinType,
  StoreName,
} from '../types/skincare';
import { computeProductMatchScore } from '../utils/ingredientAnalyzer';
import { CategoryArt } from './CategoryArt';

interface ShopSmartProps {
  skinType: SkinType;
  wishlistIds: string[];
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onNavigate: (view: AppView) => void;
}

type StoreFilter = 'Both' | StoreName;
type BudgetFilter = 'all' | 'under30' | '30to60' | 'above60';
type SortMode = 'match' | 'price_asc' | 'price_desc';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Cleanser',
  'Moisturiser',
  'Sunscreen',
  'Serum',
  'Toner',
  'Treatment',
];

export const ShopSmart: React.FC<ShopSmartProps> = ({
  skinType,
  wishlistIds,
  onSelectProduct,
  onToggleWishlist,
  onNavigate,
}) => {
  const [storeFilter, setStoreFilter] = useState<StoreFilter>('Both');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProductCategory>('All');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('match');
  const [searchTerm, setSearchTerm] = useState('');
  const [onlySuitable, setOnlySuitable] = useState(true);

  const skinLabel = SKIN_PROFILES[skinType].label;

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return PRODUCTS_DB.map((product) => ({
      product,
      matchScore: computeProductMatchScore(product, skinType),
    }))
      .filter(({ product }) => {
        if (onlySuitable && !product.suitableFor.includes(skinType)) {
          return false;
        }
        if (storeFilter !== 'Both' && !product.stores.includes(storeFilter)) {
          return false;
        }
        if (categoryFilter !== 'All' && product.category !== categoryFilter) {
          return false;
        }
        if (budgetFilter === 'under30' && product.priceRM >= 30) {
          return false;
        }
        if (
          budgetFilter === '30to60' &&
          (product.priceRM < 30 || product.priceRM > 60)
        ) {
          return false;
        }
        if (budgetFilter === 'above60' && product.priceRM <= 60) {
          return false;
        }
        if (q) {
          const haystack = `${product.brand} ${product.name} ${product.category} ${product.keyIngredients.join(' ')}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortMode === 'price_asc') return a.product.priceRM - b.product.priceRM;
        if (sortMode === 'price_desc') return b.product.priceRM - a.product.priceRM;
        return b.matchScore - a.matchScore;
      });
  }, [
    skinType,
    onlySuitable,
    storeFilter,
    categoryFilter,
    budgetFilter,
    searchTerm,
    sortMode,
  ]);

  const resetFilters = () => {
    setStoreFilter('Both');
    setCategoryFilter('All');
    setBudgetFilter('all');
    setSearchTerm('');
    setOnlySuitable(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
            Shop Smart Malaysia
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2D2229] mt-0.5">
            Pharmacy picks for {skinLabel} skin
          </h1>
          <p className="text-sm text-[#614D58] mt-1">
            Tap any product to run its full ingredient list through our checker.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('wishlist')}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white border border-pink-200 hover:bg-pink-50 text-sm font-bold text-pink-700 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Bookmark className="w-4 h-4" />
          <span>Wishlist ({wishlistIds.length})</span>
        </button>
      </div>

      {/* Filters Panel */}
      <div className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-5 space-y-4">
        {/* Top Row: Store Segmented Control + Search + Sort */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          {/* Store Selector */}
          <div className="lg:col-span-5">
            <span className="block text-xs font-bold text-[#614D58] mb-1.5">
              Choose pharmacy store
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-pink-50/90 rounded-xl border border-pink-100">
              {(['Both', 'Watsons', 'Guardian'] as StoreFilter[]).map((store) => {
                const active = storeFilter === store;
                return (
                  <button
                    key={store}
                    type="button"
                    onClick={() => setStoreFilter(store)}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-pink-600 text-white shadow-xs'
                        : 'text-[#4A3B43] hover:text-pink-700'
                    }`}
                  >
                    {store === 'Both' ? 'Both Stores' : `${store} MY`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search */}
          <div className="lg:col-span-4">
            <label
              htmlFor="product-search"
              className="block text-xs font-bold text-[#614D58] mb-1.5"
            >
              Search brand or ingredient
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-pink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="product-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="CeraVe, Hada Labo, Niacinamide..."
                className="w-full min-h-[44px] pl-10 pr-3 rounded-xl border border-pink-200 bg-[#FFFBFD] text-sm text-[#2D2229] placeholder:text-[#9D8593] focus:outline-none focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500"
              />
            </div>
          </div>

          {/* Sort */}
          <div className="lg:col-span-3">
            <label
              htmlFor="sort-products"
              className="block text-xs font-bold text-[#614D58] mb-1.5"
            >
              Sort by
            </label>
            <div className="relative">
              <ArrowUpDown className="w-4 h-4 text-pink-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="sort-products"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="w-full min-h-[44px] pl-9 pr-3 rounded-xl border border-pink-200 bg-[#FFFBFD] text-sm font-semibold text-[#2D2229] focus:outline-none focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 cursor-pointer"
              >
                <option value="match">Best Match</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div>
          <span className="block text-xs font-bold text-[#614D58] mb-1.5">Category</span>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#2D2229] text-white'
                      : 'bg-pink-50/70 text-[#4A3B43] hover:bg-pink-100/80'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget + Skin Fit Toggle Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-pink-50">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#614D58] mr-1">Budget (RM):</span>
            {[
              { id: 'all', label: 'All Prices' },
              { id: 'under30', label: 'Under RM30' },
              { id: '30to60', label: 'RM30 – RM60' },
              { id: 'above60', label: 'Above RM60' },
            ].map((b) => {
              const active = budgetFilter === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBudgetFilter(b.id as BudgetFilter)}
                  className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-pink-100 text-pink-800 border border-pink-300'
                      : 'bg-white border border-pink-100 text-[#614D58] hover:bg-pink-50'
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#4A3B43] cursor-pointer select-none min-h-[36px]">
            <input
              type="checkbox"
              checked={onlySuitable}
              onChange={(e) => setOnlySuitable(e.target.checked)}
              className="w-4 h-4 rounded accent-pink-600 cursor-pointer"
            />
            <span>Only best fits for {skinLabel} skin</span>
          </label>
        </div>
      </div>

      {/* Results Count + Disclaimer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <p className="text-sm font-bold text-[#2D2229] tabular-nums">
          Showing {filteredProducts.length} product
          {filteredProducts.length === 1 ? '' : 's'}
        </p>
        <p className="text-xs text-[#614D58] inline-flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-pink-500 shrink-0" />
          <span>
            Product availability and prices are for demo purposes and may vary in store.
          </span>
        </p>
      </div>

      {/* Product Grid or Friendly Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-pink-100 p-10 text-center">
          <ShoppingBag className="w-10 h-10 text-pink-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#2D2229]">
            No matching products in this filter
          </h3>
          <p className="text-sm text-[#614D58] mt-1 max-w-md mx-auto">
            Try widening your RM budget range, selecting &ldquo;Both Stores&rdquo;, or unchecking
            the skin-fit filter to browse the full 32-product catalog.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 min-h-[44px] px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold transition-colors cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map(({ product, matchScore }) => {
            const isSaved = wishlistIds.includes(product.id);
            const scoreBadgeClass =
              matchScore >= 80
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : matchScore >= 60
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-rose-50 text-rose-800 border-rose-200';

            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 hover:border-pink-300 hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="text-left w-full cursor-pointer group flex-1 flex flex-col"
                >
                  <CategoryArt category={product.category} className="h-36 w-full" />

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-bold text-pink-700 uppercase tracking-wide truncate">
                          {product.brand} · {product.category}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-lg border text-xs font-bold tabular-nums shrink-0 ${scoreBadgeClass}`}
                        >
                          {matchScore}% match
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-[#2D2229] group-hover:text-pink-700 transition-colors leading-snug">
                        {product.name}
                      </h3>

                      <p className="text-xs text-[#614D58] mt-1.5 leading-relaxed">
                        <span className="font-bold text-[#4A3B43]">Key: </span>
                        {product.keyIngredients.join(', ')}
                      </p>

                      <p className="text-xs text-[#4A3B43] mt-2 leading-relaxed">
                        {product.whyItSuits[skinType]}
                      </p>
                    </div>

                    {/* Store Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {product.stores.map((store) => (
                        <span
                          key={store}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[11px] font-bold ${
                            store === 'Watsons'
                              ? 'bg-teal-50 text-teal-800 border border-teal-200'
                              : 'bg-orange-50 text-orange-800 border border-orange-200'
                          }`}
                        >
                          <Store className="w-3 h-3" />
                          <span>{store}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </button>

                {/* Bottom Price & Wishlist Row */}
                <div className="px-5 py-3.5 border-t border-pink-50 bg-[#FFFBFD] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-base font-extrabold text-[#2D2229] tabular-nums">
                      RM {product.priceRM.toFixed(2)}
                    </span>
                    <span className="text-xs text-[#614D58] ml-1.5">
                      · {product.sizeLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
                    className={`min-h-[42px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-pink-100 text-pink-700'
                        : 'bg-pink-50 text-[#4A3B43] hover:bg-pink-100 hover:text-pink-700'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
