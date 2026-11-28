import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Plus,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { EXAMPLE_PRESETS, INGREDIENTS_DB } from '../data/ingredients';
import { SKIN_PROFILES } from '../data/skinTips';
import { IngredientVerdict, SkinType } from '../types/skincare';
import { analyzeIngredientList } from '../utils/ingredientAnalyzer';

interface IngredientCheckerProps {
  skinType: SkinType;
  initialText?: string;
}

type VerdictFilter = 'all' | IngredientVerdict | 'unknown';

export const IngredientChecker: React.FC<IngredientCheckerProps> = ({
  skinType,
  initialText = '',
}) => {
  const [inputText, setInputText] = useState(
    initialText || EXAMPLE_PRESETS[0].ingredientsText
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>('all');

  const skinLabel = SKIN_PROFILES[skinType].label;

  const analysis = useMemo(
    () => analyzeIngredientList(inputText, skinType),
    [inputText, skinType]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return INGREDIENTS_DB.slice(0, 8);
    return INGREDIENTS_DB.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.aliases.some((a) => a.toLowerCase().includes(q))
    ).slice(0, 10);
  }, [searchQuery]);

  const filteredItems = useMemo(() => {
    if (verdictFilter === 'all') return analysis.items;
    return analysis.items.filter((item) => item.verdict === verdictFilter);
  }, [analysis.items, verdictFilter]);

  const handleAddIngredient = (ingredientName: string) => {
    const current = inputText.trim();
    if (!current) {
      setInputText(ingredientName);
      return;
    }
    const existingTokens = current
      .split(/[,;\n]+/)
      .map((s) => s.trim().toLowerCase());
    if (existingTokens.includes(ingredientName.toLowerCase())) {
      return;
    }
    setInputText(`${current}, ${ingredientName}`);
  };

  const getSummaryColors = () => {
    switch (analysis.overallTier) {
      case 'great':
        return {
          card: 'bg-emerald-50/70 border-emerald-200',
          score: 'text-emerald-700',
          ring: 'stroke-emerald-500',
          badge: 'bg-emerald-100 text-emerald-800',
        };
      case 'not_recommended':
        return {
          card: 'bg-rose-50/80 border-rose-200',
          score: 'text-rose-700',
          ring: 'stroke-rose-500',
          badge: 'bg-rose-100 text-rose-800',
        };
      case 'okay':
        return {
          card: 'bg-amber-50/70 border-amber-200',
          score: 'text-amber-700',
          ring: 'stroke-amber-500',
          badge: 'bg-amber-100 text-amber-800',
        };
      default:
        return {
          card: 'bg-pink-50/50 border-pink-200',
          score: 'text-pink-700',
          ring: 'stroke-pink-400',
          badge: 'bg-pink-100 text-pink-800',
        };
    }
  };

  const summaryStyle = getSummaryColors();
  const circumference = 2 * Math.PI * 30;
  const dashOffset = circumference - (analysis.score / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
            Ingredient Checker
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2D2229] mt-0.5">
            Check ingredients for {skinLabel} skin
          </h1>
          <p className="text-sm text-[#614D58] mt-1">
            Paste a comma-separated label below or add ingredients from our 48-ingredient library.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Input + Quick Examples + Ingredient Picker */}
        <div className="lg:col-span-5 space-y-5">
          {/* Paste Label Box */}
          <div className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <label
                htmlFor="ingredient-textarea"
                className="text-sm font-bold text-[#2D2229] flex items-center gap-2"
              >
                <FlaskConical className="w-4 h-4 text-pink-600" />
                <span>Paste product ingredients</span>
              </label>
              {inputText.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setInputText('');
                    setVerdictFilter('all');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#614D58] hover:text-rose-700 min-h-[36px] px-2 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <textarea
              id="ingredient-textarea"
              rows={5}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. Water, Glycerin, Niacinamide, Salicylic Acid, Fragrance..."
              className="w-full rounded-2xl border border-pink-200 bg-[#FFFBFD] p-3.5 text-sm text-[#2D2229] placeholder:text-[#9D8593] focus:outline-none focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 resize-y"
            />

            {/* 3 Try an example buttons */}
            <div className="mt-4">
              <p className="text-xs font-bold text-[#614D58] mb-2">Try an example:</p>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setInputText(preset.ingredientsText);
                      setVerdictFilter('all');
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl border border-pink-200 bg-pink-50/70 hover:bg-pink-100 text-xs font-bold text-pink-800 transition-colors cursor-pointer text-left"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search & Add from Knowledge Base */}
          <div className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-5 sm:p-6">
            <label
              htmlFor="ingredient-search"
              className="block text-sm font-bold text-[#2D2229] mb-2"
            >
              Search &amp; add from database ({INGREDIENTS_DB.length} ingredients)
            </label>
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-pink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="ingredient-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. Hyaluronic Acid, BHA, Retinol..."
                className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-pink-200 bg-[#FFFBFD] text-sm text-[#2D2229] placeholder:text-[#9D8593] focus:outline-none focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500"
              />
            </div>

            {searchResults.length === 0 ? (
              <p className="text-xs text-[#614D58] py-3 text-center">
                No matching ingredient in our quick picker. You can still paste it directly above!
              </p>
            ) : (
              <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                {searchResults.map((item) => {
                  const detail = item.verdicts[skinType];
                  const dotColor =
                    detail.verdict === 'good'
                      ? 'text-emerald-700'
                      : detail.verdict === 'caution'
                        ? 'text-amber-700'
                        : 'text-rose-700';

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAddIngredient(item.name)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-pink-50 hover:border-pink-200 hover:bg-pink-50/60 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#2D2229] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#614D58] truncate">
                          {item.role} ·{' '}
                          <span className={`font-semibold ${dotColor}`}>
                            {detail.verdict === 'good'
                              ? 'Good'
                              : detail.verdict === 'caution'
                                ? 'Caution'
                                : 'Avoid'}
                          </span>
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-pink-600 shrink-0">
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live Summary + Ingredient Verdicts */}
        <div className="lg:col-span-7 space-y-5">
          {/* Score & Overall Verdict Card */}
          <div className={`rounded-3xl border p-6 transition-colors ${summaryStyle.card}`}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {/* Circular Score Ring */}
              <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72">
                  <circle
                    cx="36"
                    cy="36"
                    r="30"
                    fill="none"
                    stroke="rgba(255,255,255,0.8)"
                    strokeWidth="6"
                  />
                  {analysis.overallTier !== 'empty' && (
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      className={`${summaryStyle.ring} transition-all duration-300`}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                    />
                  )}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className={`text-xl font-extrabold tabular-nums ${summaryStyle.score}`}
                  >
                    {analysis.overallTier === 'empty' ? '--' : analysis.score}
                  </span>
                  <span className="text-[10px] font-bold text-[#614D58]">/ 100</span>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${summaryStyle.badge}`}
                  >
                    For {skinLabel} Skin
                  </span>
                  {analysis.counts.total > 0 && (
                    <span className="text-xs font-semibold text-[#614D58] tabular-nums">
                      {analysis.counts.total} ingredient
                      {analysis.counts.total === 1 ? '' : 's'} checked
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#2D2229]">
                  {analysis.headline}
                </h2>
                <p className="text-sm text-[#4A3B43] mt-1 leading-relaxed">
                  {analysis.subtext}
                </p>
              </div>
            </div>

            {/* Filter Tabs */}
            {analysis.counts.total > 0 && (
              <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-black/5">
                {[
                  { id: 'all', label: `All (${analysis.counts.total})` },
                  { id: 'good', label: `Good (${analysis.counts.good})` },
                  { id: 'caution', label: `Caution (${analysis.counts.caution})` },
                  { id: 'avoid', label: `Avoid (${analysis.counts.avoid})` },
                  { id: 'unknown', label: `Unlisted (${analysis.counts.unknown})` },
                ].map((tab) => {
                  const active = verdictFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setVerdictFilter(tab.id as VerdictFilter)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        active
                          ? 'bg-[#2D2229] text-white'
                          : 'bg-white/80 text-[#4A3B43] hover:bg-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Ingredient Breakdown List */}
          {analysis.counts.total === 0 ? (
            <div className="bg-white rounded-3xl border border-pink-100 p-8 text-center">
              <FlaskConical className="w-10 h-10 text-pink-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-[#2D2229]">
                No ingredients entered yet
              </h3>
              <p className="text-sm text-[#614D58] mt-1 max-w-md mx-auto">
                Paste an ingredient list on the left or click one of the three &ldquo;Try an
                example&rdquo; buttons for an instant demo.
              </p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="bg-white rounded-3xl border border-pink-100 p-8 text-center">
              <p className="text-sm font-semibold text-[#614D58]">
                No ingredients match this filter. Try switching back to &ldquo;All&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((item, idx) => {
                const badgeConfig =
                  item.verdict === 'good'
                    ? {
                        bg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
                        icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />,
                        label: 'Good for you',
                      }
                    : item.verdict === 'caution'
                      ? {
                          bg: 'bg-amber-50 border-amber-200 text-amber-800',
                          icon: <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />,
                          label: 'Use with caution',
                        }
                      : item.verdict === 'avoid'
                        ? {
                            bg: 'bg-rose-50 border-rose-200 text-rose-800',
                            icon: <XCircle className="w-4 h-4 text-rose-600 shrink-0" />,
                            label: 'Avoid',
                          }
                        : {
                            bg: 'bg-slate-50 border-slate-200 text-slate-700',
                            icon: <HelpCircle className="w-4 h-4 text-slate-500 shrink-0" />,
                            label: 'Not in our database',
                          };

                const displayTitle = item.matchedIngredient
                  ? item.matchedIngredient.name
                  : item.rawInput;
                const matchedViaAlias =
                  item.matchedIngredient &&
                  item.matchedIngredient.name.toLowerCase() !==
                    item.rawInput.toLowerCase();

                return (
                  <div
                    key={`${item.rawInput}-${idx}`}
                    className="bg-white rounded-2xl border border-pink-100 p-4 shadow-sm shadow-pink-900/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-[#2D2229]">
                          {displayTitle}
                        </h3>
                        {matchedViaAlias && (
                          <span className="text-xs text-[#614D58]">
                            (matched &ldquo;{item.rawInput}&rdquo;)
                          </span>
                        )}
                        <span className="text-xs text-pink-700 font-semibold">
                          · {item.role}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A3B43] mt-1 leading-relaxed">
                        {item.reason}
                      </p>
                    </div>

                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 self-start sm:self-center whitespace-nowrap ${badgeConfig.bg}`}
                    >
                      {badgeConfig.icon}
                      <span>{badgeConfig.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
