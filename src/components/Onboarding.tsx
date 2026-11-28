import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { SKIN_PROFILES, SKIN_QUIZ_QUESTIONS } from '../data/skinTips';
import { SkinType } from '../types/skincare';

interface OnboardingProps {
  onSelectSkinType: (skinType: SkinType) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/skincare_buddy_hero_1795835852720.jpg';

const SKIN_OPTIONS: {
  type: SkinType;
  title: string;
  subtitle: string;
  traits: string;
  emoji: string;
}[] = [
  {
    type: 'dry',
    title: 'Dry Skin',
    subtitle: 'Feels tight, flaky, or dull',
    traits: 'Often feels parched after cleansing and loves rich moisture.',
    emoji: '💧',
  },
  {
    type: 'oily',
    title: 'Oily Skin',
    subtitle: 'Shiny, enlarged pores',
    traits: 'Gets shiny easily across forehead, cheeks, and nose in humid weather.',
    emoji: '✨',
  },
  {
    type: 'combination',
    title: 'Combination (Mix)',
    subtitle: 'Oily T-zone, dry cheeks',
    traits: 'Shine around your forehead and nose, while cheeks feel normal or dry.',
    emoji: '🌸',
  },
];

export const Onboarding: React.FC<OnboardingProps> = ({ onSelectSkinType }) => {
  const [heroLoaded, setHeroLoaded] = useState(true);
  const [selectedType, setSelectedType] = useState<SkinType | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizResult, setQuizResult] = useState<SkinType | null>(null);

  const handleAnswerQuiz = (optionIndex: number) => {
    const nextAnswers = [...quizAnswers];
    nextAnswers[quizStep] = optionIndex;
    setQuizAnswers(nextAnswers);

    if (quizStep < SKIN_QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      const totals: Record<SkinType, number> = { dry: 0, oily: 0, combination: 0 };
      nextAnswers.forEach((ansIdx, qIdx) => {
        const question = SKIN_QUIZ_QUESTIONS[qIdx];
        const chosen = question.options[ansIdx];
        if (chosen) {
          totals.dry += chosen.scores.dry;
          totals.oily += chosen.scores.oily;
          totals.combination += chosen.scores.combination;
        }
      });

      let winner: SkinType = 'combination';
      if (totals.dry >= totals.oily && totals.dry >= totals.combination) {
        winner = 'dry';
      } else if (totals.oily >= totals.dry && totals.oily >= totals.combination) {
        winner = 'oily';
      }
      setQuizResult(winner);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  return (
    <div className="min-h-screen bg-[#FFF5F8] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto w-full">
        {/* Welcome Hero Card */}
        <div className="bg-white rounded-3xl shadow-sm shadow-pink-900/5 border border-pink-100 overflow-hidden mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wider uppercase text-pink-600 mb-2">
                SkinCare Buddy
              </p>
              <h1
                className="text-3xl sm:text-4xl font-extrabold text-[#2D2229] tracking-tight leading-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                Smart skincare made simple for your skin type.
              </h1>
              <p className="text-base text-[#614D58] leading-relaxed max-w-xl">
                Check any ingredient label in seconds, discover Watsons &amp; Guardian Malaysia picks
                tailored to your skin, and build a calm daily routine.
              </p>
            </div>

            <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-[280px] bg-gradient-to-br from-pink-100 via-rose-50 to-pink-50">
              {heroLoaded ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Pastel pink skincare cleansers, serums, and cream arranged on blush stone"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroLoaded(false)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <Sparkles className="w-10 h-10 text-pink-500 mb-2" />
                  <span className="text-sm font-semibold text-pink-800">
                    Personalized Skincare Guide
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Interactive Step: Direct Selection OR 5-Question Quiz */}
        {!showQuiz ? (
          <div className="bg-white rounded-3xl shadow-sm shadow-pink-900/5 border border-pink-100 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#2D2229]">
                  What is your skin type?
                </h2>
                <p className="text-sm text-[#614D58] mt-1">
                  Pick the option that sounds closest—we will remember it for every visit.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetQuiz();
                  setShowQuiz(true);
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-pink-200 bg-pink-50/70 text-pink-700 hover:bg-pink-100/80 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>Not sure? Take the quick quiz</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {SKIN_OPTIONS.map((option) => {
                const isSelected = selectedType === option.type;
                return (
                  <button
                    key={option.type}
                    type="button"
                    onClick={() => setSelectedType(option.type)}
                    className={`text-left p-5 rounded-2xl border transition-all min-h-[156px] flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                      isSelected
                        ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-500/20 shadow-sm'
                        : 'border-pink-100 bg-[#FFFBFD] hover:border-pink-300 hover:bg-pink-50/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-2xl" role="img" aria-label={option.title}>
                          {option.emoji}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-5 h-5 text-pink-600 shrink-0" />
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-[#2D2229] mb-1">
                        {option.title}
                      </h3>
                      <p className="text-sm font-semibold text-pink-700 mb-2">
                        {option.subtitle}
                      </p>
                    </div>
                    <p className="text-xs text-[#614D58] leading-relaxed">
                      {option.traits}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-pink-100">
              <p className="text-xs text-[#614D58]">
                Saved privately on your device—no account or login required.
              </p>
              <button
                type="button"
                disabled={!selectedType}
                onClick={() => selectedType && onSelectSkinType(selectedType)}
                className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                  selectedType
                    ? 'bg-pink-600 hover:bg-pink-700 text-white shadow-md shadow-pink-600/20 cursor-pointer active:scale-[0.99]'
                    : 'bg-pink-100 text-pink-400 cursor-not-allowed'
                }`}
              >
                <span>
                  {selectedType
                    ? `Continue with ${SKIN_PROFILES[selectedType].label} Skin`
                    : 'Select a skin type above'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Quick 5-Question Quiz Flow */
          <div className="bg-white rounded-3xl shadow-sm shadow-pink-900/5 border border-pink-100 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold text-pink-600 uppercase tracking-wider">
                  Quick Skin Type Quiz
                </p>
                <h2 className="text-xl font-bold text-[#2D2229] mt-0.5">
                  {quizResult
                    ? 'Your Recommended Skin Type'
                    : `Question ${quizStep + 1} of ${SKIN_QUIZ_QUESTIONS.length}`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowQuiz(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-pink-200 text-sm font-semibold text-[#614D58] hover:bg-pink-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                Back to choices
              </button>
            </div>

            {!quizResult ? (
              <div>
                {/* Progress bar */}
                <div className="w-full h-2 bg-pink-100 rounded-full overflow-hidden mb-6">
                  <div
                    className="h-full bg-pink-500 transition-all duration-200 rounded-full"
                    style={{
                      width: `${((quizStep + 1) / SKIN_QUIZ_QUESTIONS.length) * 100}%`,
                    }}
                  />
                </div>

                <h3 className="text-lg font-bold text-[#2D2229] mb-4">
                  {SKIN_QUIZ_QUESTIONS[quizStep].question}
                </h3>

                <div className="space-y-3">
                  {SKIN_QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAnswerQuiz(idx)}
                      className="w-full text-left p-4 min-h-[52px] rounded-2xl border border-pink-100 bg-[#FFFBFD] hover:border-pink-400 hover:bg-pink-50/70 text-sm sm:text-base font-medium text-[#2D2229] transition-all flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span>{opt.label}</span>
                      <ArrowRight className="w-4 h-4 text-pink-400 shrink-0" />
                    </button>
                  ))}
                </div>

                {quizStep > 0 && (
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setQuizStep(quizStep - 1)}
                      className="text-sm font-semibold text-pink-700 hover:text-pink-900 min-h-[40px] px-2 cursor-pointer"
                    >
                      Previous question
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Quiz Result Card */
              <div className="bg-pink-50/70 border border-pink-200 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm font-semibold text-pink-700">
                      Based on your answers, you likely have:
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2D2229] mt-1">
                      {SKIN_PROFILES[quizResult].label} Skin
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-white border border-pink-200 text-sm font-semibold text-[#614D58] hover:bg-pink-100/50 cursor-pointer self-start"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retake quiz</span>
                  </button>
                </div>

                <p className="text-sm sm:text-base text-[#4A3B43] leading-relaxed mb-6">
                  {SKIN_PROFILES[quizResult].summary}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectSkinType(quizResult)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold shadow-md shadow-pink-600/20 transition-all cursor-pointer"
                  >
                    <span>Save &amp; Start Exploring</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
