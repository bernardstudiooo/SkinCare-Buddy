import React, { useState } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  RotateCcw,
  ShoppingBag,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { SKIN_PROFILES } from '../data/skinTips';
import { SkinType } from '../types/skincare';

interface SettingsAboutPageProps {
  skinType: SkinType;
  demoMode: boolean;
  onChangeSkinType: (next: SkinType) => void;
  onToggleDemoMode: () => void;
  onRetakeQuiz: () => void;
  onResetApp: () => void;
}

export const SettingsAboutPage: React.FC<SettingsAboutPageProps> = ({
  skinType,
  demoMode,
  onChangeSkinType,
  onToggleDemoMode,
  onRetakeQuiz,
  onResetApp,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const skinChoices: { type: SkinType; label: string; desc: string }[] = [
    { type: 'dry', label: 'Dry', desc: 'Feels tight, flaky, or dull' },
    { type: 'oily', label: 'Oily', desc: 'Shiny, enlarged pores' },
    { type: 'combination', label: 'Combination', desc: 'Oily T-zone, dry cheeks' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
          Profile &amp; Settings
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2D2229] mt-0.5">
          Your skin profile &amp; app info
        </h1>
      </div>

      {/* Change Skin Type Section */}
      <section className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#2D2229]">
              Change skin type
            </h2>
            <p className="text-sm text-[#614D58]">
              Currently saved: <strong className="text-pink-700">{SKIN_PROFILES[skinType].label} Skin</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onRetakeQuiz}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-pink-200 bg-pink-50/70 hover:bg-pink-100 text-sm font-bold text-pink-800 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Retake skin quiz</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {skinChoices.map((choice) => {
            const active = skinType === choice.type;
            return (
              <button
                key={choice.type}
                type="button"
                onClick={() => onChangeSkinType(choice.type)}
                className={`text-left p-4 rounded-2xl border transition-all min-h-[88px] flex flex-col justify-between cursor-pointer ${
                  active
                    ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-500/20'
                    : 'border-pink-100 bg-[#FFFBFD] hover:border-pink-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-[#2D2229]">
                    {choice.label}
                  </span>
                  {active && <CheckCircle2 className="w-4 h-4 text-pink-600" />}
                </div>
                <span className="text-xs text-[#614D58] mt-1">{choice.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Exhibition Demo Controls (Demo Mode Toggle + Reset App) */}
      <section className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <Sliders className="w-5 h-5 text-pink-600" />
          <h2 className="text-lg font-extrabold text-[#2D2229]">
            Exhibition &amp; Demo Controls
          </h2>
        </div>

        {/* Hidden / Discreet Demo Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFBFD] border border-pink-100">
          <div>
            <h3 className="text-sm font-bold text-[#2D2229]">
              Demo mode (Quick Skin Switcher)
            </h3>
            <p className="text-xs text-[#614D58] mt-0.5 leading-relaxed">
              Shows a quick Dry / Oily / Combination switcher bar at the top of the screen so you
              can demonstrate all three skin profiles live without resetting the app.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={demoMode}
            onClick={onToggleDemoMode}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap ${
              demoMode
                ? 'bg-pink-600 text-white'
                : 'bg-pink-100/70 text-[#4A3B43] hover:bg-pink-200/70'
            }`}
          >
            {demoMode ? 'Demo mode: ON' : 'Demo mode: OFF'}
          </button>
        </div>

        {/* Reset App */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFBFD] border border-pink-100">
          <div>
            <h3 className="text-sm font-bold text-[#2D2229]">Reset app</h3>
            <p className="text-xs text-[#614D58] mt-0.5">
              Clears your saved skin type and wishlist from localStorage and returns to the
              first-time onboarding screen.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700 transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset app</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onResetApp}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                Confirm reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-pink-200 text-xs font-bold text-[#4A3B43] hover:bg-pink-50 cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About / How It Works */}
      <section className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
            About / How It Works
          </p>
          <h2 className="text-xl font-extrabold text-[#2D2229] mt-0.5">
            How SkinCare Buddy helps you choose smarter
          </h2>
          <p className="text-sm text-[#4A3B43] mt-2 leading-relaxed">
            SkinCare Buddy works 100% offline in your browser using a curated skincare ingredient
            knowledge base and realistic Malaysian pharmacy product catalog. This is a prototype for
            a university project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#FFFBFD] border border-pink-100 p-4">
            <FlaskConical className="w-5 h-5 text-pink-600 mb-2" />
            <h3 className="text-sm font-bold text-[#2D2229]">
              1. Ingredient Checker
            </h3>
            <p className="text-xs text-[#614D58] mt-1 leading-relaxed">
              Matches pasted INCI ingredient lists case-insensitively against 48 common actives,
              humectants, surfactants, and oils, scoring compatibility out of 100 for your skin
              type.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFBFD] border border-pink-100 p-4">
            <ShoppingBag className="w-5 h-5 text-pink-600 mb-2" />
            <h3 className="text-sm font-bold text-[#2D2229]">
              2. Shop Smart Malaysia
            </h3>
            <p className="text-xs text-[#614D58] mt-1 leading-relaxed">
              Filters 32 pharmacy products stocked at Watsons and Guardian Malaysia by category, RM
              budget, and live ingredient match score, with a store-grouped shopping wishlist.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFBFD] border border-pink-100 p-4">
            <Sparkles className="w-5 h-5 text-pink-600 mb-2" />
            <h3 className="text-sm font-bold text-[#2D2229]">
              3. Tailored Skin Tips
            </h3>
            <p className="text-xs text-[#614D58] mt-1 leading-relaxed">
              Provides straightforward morning and night routine steps plus practical do&apos;s and
              don&apos;ts customized for Dry, Oily, or Combination skin.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
