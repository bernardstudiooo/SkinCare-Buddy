import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  FlaskConical,
  Home,
  Settings,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HomeDashboard } from './components/HomeDashboard';
import { IngredientChecker } from './components/IngredientChecker';
import { Onboarding } from './components/Onboarding';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SettingsAboutPage } from './components/SettingsAboutPage';
import { ShopSmart } from './components/ShopSmart';
import { SkinTipsPage } from './components/SkinTipsPage';
import { WishlistPage } from './components/WishlistPage';
import { SKIN_PROFILES } from './data/skinTips';
import { AppView, Product, SkinType } from './types/skincare';

const STORAGE_KEYS = {
  skinType: 'skincare_buddy_skin_type',
  wishlist: 'skincare_buddy_wishlist',
  checked: 'skincare_buddy_checked',
  demoMode: 'skincare_buddy_demo_mode',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function removeStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors gracefully
  }
}

export default function App() {
  const [skinType, setSkinType] = useState<SkinType | null>(() => {
    const saved = readStorage<SkinType | null>(STORAGE_KEYS.skinType, null);
    if (saved === 'dry' || saved === 'oily' || saved === 'combination') {
      return saved;
    }
    return null;
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );

  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.checked, [])
  );

  const [demoMode, setDemoMode] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.demoMode, false)
  );

  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (skinType) {
      writeStorage(STORAGE_KEYS.skinType, skinType);
    }
  }, [skinType]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wishlist, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.checked, checkedIds);
  }, [checkedIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.demoMode, demoMode);
  }, [demoMode]);

  const handleSelectSkinType = (nextType: SkinType) => {
    setSkinType(nextType);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleToggleChecked = (productId: string) => {
    setCheckedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleClearWishlist = () => {
    setWishlistIds([]);
    setCheckedIds([]);
  };

  const handleResetApp = () => {
    removeStorage(STORAGE_KEYS.skinType);
    removeStorage(STORAGE_KEYS.wishlist);
    removeStorage(STORAGE_KEYS.checked);
    removeStorage(STORAGE_KEYS.demoMode);
    setSkinType(null);
    setWishlistIds([]);
    setCheckedIds([]);
    setDemoMode(false);
    setSelectedProduct(null);
    setCurrentView('home');
  };

  // First-time onboarding flow if no skinType is saved yet
  if (!skinType) {
    return <Onboarding onSelectSkinType={handleSelectSkinType} />;
  }

  const desktopNavItems: { id: AppView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'checker', label: 'Ingredient Checker' },
    { id: 'shop', label: 'Shop Smart' },
    { id: 'tips', label: 'Skin Tips' },
    {
      id: 'wishlist',
      label: wishlistIds.length > 0 ? `Wishlist (${wishlistIds.length})` : 'Wishlist',
    },
  ];

  const mobileNavItems: {
    id: AppView;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'checker', label: 'Checker', icon: <FlaskConical className="w-5 h-5" /> },
    { id: 'shop', label: 'Shop', icon: <ShoppingBag className="w-5 h-5" /> },
    { id: 'tips', label: 'Tips', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'wishlist', label: 'Saved', icon: <Bookmark className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#FFF5F8] text-[#2D2229] flex flex-col pb-20 md:pb-10">
      {/* Desktop Top Navigation Bar (3-zone contract) */}
      <header className="hidden md:block sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="font-display text-lg font-extrabold tracking-tight text-pink-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            SkinCare Buddy
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav className="flex items-center gap-6" aria-label="Primary navigation">
            {desktopNavItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-pink-700 border-pink-600'
                      : 'text-[#614D58] border-transparent hover:text-[#2D2229] hover:border-pink-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => handleNavigate('settings')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'settings'
                ? 'bg-pink-700 text-white'
                : 'bg-pink-600 hover:bg-pink-700 text-white'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{SKIN_PROFILES[skinType].label} · Settings</span>
          </button>
        </div>
      </header>

      {/* Mobile Compact Header (scrolls naturally to respect <=15% sticky height cap) */}
      <header className="md:hidden bg-white border-b border-pink-100 px-4 h-13 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="font-display text-base font-extrabold text-pink-600 whitespace-nowrap shrink-0 cursor-pointer"
        >
          SkinCare Buddy
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('settings')}
          aria-label="Open skin profile and settings"
          className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'settings'
              ? 'bg-pink-600 text-white'
              : 'bg-pink-50 text-pink-800 border border-pink-200'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>{SKIN_PROFILES[skinType].label}</span>
        </button>
      </header>

      {/* Optional Exhibition Demo Mode Quick-Switcher Bar */}
      {demoMode && (
        <div className="bg-pink-600 text-white px-4 py-2">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold">
              Demo Mode: Quick switch skin profile
            </span>
            <div className="flex items-center gap-1.5">
              {(['dry', 'oily', 'combination'] as SkinType[]).map((t) => {
                const active = skinType === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSkinType(t)}
                    className={`min-h-[32px] px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-pink-700'
                        : 'bg-pink-700/70 text-white hover:bg-pink-500'
                    }`}
                  >
                    {SKIN_PROFILES[t].label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentView === 'home' && (
              <HomeDashboard
                skinType={skinType}
                wishlistIds={wishlistIds}
                onNavigate={handleNavigate}
                onSelectProduct={setSelectedProduct}
                onToggleWishlist={handleToggleWishlist}
              />
            )}

            {currentView === 'checker' && (
              <IngredientChecker skinType={skinType} />
            )}

            {currentView === 'shop' && (
              <ShopSmart
                skinType={skinType}
                wishlistIds={wishlistIds}
                onSelectProduct={setSelectedProduct}
                onToggleWishlist={handleToggleWishlist}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'tips' && (
              <SkinTipsPage skinType={skinType} onNavigate={handleNavigate} />
            )}

            {currentView === 'wishlist' && (
              <WishlistPage
                skinType={skinType}
                wishlistIds={wishlistIds}
                checkedIds={checkedIds}
                onToggleChecked={handleToggleChecked}
                onRemoveFromWishlist={handleToggleWishlist}
                onClearWishlist={handleClearWishlist}
                onSelectProduct={setSelectedProduct}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'settings' && (
              <SettingsAboutPage
                skinType={skinType}
                demoMode={demoMode}
                onChangeSkinType={setSkinType}
                onToggleDemoMode={() => setDemoMode((prev) => !prev)}
                onRetakeQuiz={() => {
                  removeStorage(STORAGE_KEYS.skinType);
                  setSkinType(null);
                }}
                onResetApp={handleResetApp}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-pink-100 pb-safe"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {mobileNavItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative flex flex-col items-center justify-center min-h-[48px] transition-colors cursor-pointer ${
                  active ? 'text-pink-600' : 'text-[#614D58] hover:text-pink-600'
                }`}
              >
                <div className="relative">
                  {item.icon}
                  {item.id === 'wishlist' && wishlistIds.length > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-pink-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                      {wishlistIds.length}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold mt-0.5 tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Product Detail + Auto Ingredient Check Modal */}
      <ProductDetailModal
        product={selectedProduct}
        skinType={skinType}
        isSaved={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
      />
    </div>
  );
}
