import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Moon,
  Sparkles,
  Sun,
  XCircle,
} from 'lucide-react';
import { SKIN_PROFILES } from '../data/skinTips';
import { AppView, SkinType } from '../types/skincare';

interface SkinTipsPageProps {
  skinType: SkinType;
  onNavigate: (view: AppView) => void;
}

export const SkinTipsPage: React.FC<SkinTipsPageProps> = ({
  skinType,
  onNavigate,
}) => {
  const profile = SKIN_PROFILES[skinType];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
              Skin Tips &amp; Daily Routine
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2D2229] mt-0.5">
              Care guide for {profile.label} skin
            </h1>
            <p className="text-sm sm:text-base text-[#614D58] mt-1.5 max-w-2xl leading-relaxed">
              {profile.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold shadow-sm shadow-pink-600/20 transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
          >
            Find matching products
          </button>
        </div>
      </div>

      {/* Morning & Night Routines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Morning Routine */}
        <section className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#2D2229]">Morning Routine</h2>
              <p className="text-xs text-[#614D58]">
                Hydrate &amp; protect against UV and humidity
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {profile.morningRoutine.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#FFFBFD] border border-pink-100 p-4"
              >
                <p className="text-xs font-bold text-pink-600">{item.step}</p>
                <h3 className="text-base font-bold text-[#2D2229] mt-0.5">
                  {item.productType}
                </h3>
                <p className="text-sm text-[#4A3B43] mt-1 leading-relaxed">
                  {item.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Night Routine */}
        <section className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
              <Moon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#2D2229]">Night Routine</h2>
              <p className="text-xs text-[#614D58]">
                Cleanse away the day &amp; repair overnight
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {profile.nightRoutine.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#FFFBFD] border border-pink-100 p-4"
              >
                <p className="text-xs font-bold text-pink-600">{item.step}</p>
                <h3 className="text-base font-bold text-[#2D2229] mt-0.5">
                  {item.productType}
                </h3>
                <p className="text-sm text-[#4A3B43] mt-1 leading-relaxed">
                  {item.tip}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Do's and Don'ts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-emerald-50/50 rounded-3xl border border-emerald-200/80 p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-extrabold text-[#2D2229]">
              Do&apos;s for {profile.label} skin
            </h2>
          </div>
          <ul className="space-y-3">
            {profile.dos.map((line, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-[#2D2229] leading-relaxed"
              >
                <span className="font-extrabold text-emerald-600 mt-0.5">✓</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-rose-50/50 rounded-3xl border border-rose-200/80 p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <XCircle className="w-5 h-5 text-rose-600" />
            <h2 className="text-lg font-extrabold text-[#2D2229]">
              Don&apos;ts for {profile.label} skin
            </h2>
          </div>
          <ul className="space-y-3">
            {profile.donts.map((line, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-[#2D2229] leading-relaxed"
              >
                <span className="font-extrabold text-rose-600 mt-0.5">✕</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Ingredient Cheat Sheet */}
      <section className="bg-white rounded-3xl border border-pink-100 shadow-sm shadow-pink-900/5 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-base font-extrabold text-[#2D2229] flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Star ingredients to look for</span>
            </h3>
            <p className="text-sm text-[#4A3B43] leading-relaxed">
              {profile.lookFor.join(' · ')}
            </p>
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#2D2229] flex items-center gap-2 mb-3">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>Ingredients to watch out for</span>
            </h3>
            <p className="text-sm text-[#4A3B43] leading-relaxed">
              {profile.watchOutFor.join(' · ')}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
