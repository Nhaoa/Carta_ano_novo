import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { LETTER_LINES, PALETTES } from './data/letterData';
import {
  COVER_STEP,
  LAST_STEP,
  TOTAL_LINES,
  canGoBack,
  canGoNext,
  getNextStep,
  getPaletteForStep,
  getPrevStep,
  getProgressRatio,
  parseInitialStep,
} from './utils/navigation';
import { CosmicCanvas } from './components/CosmicCanvas';
import { CoverView } from './components/CoverView';
import { SceneStage } from './components/SceneStage';

export default function App() {
  const [step, setStep] = useState<number>(() =>
    typeof window !== 'undefined' ? parseInitialStep(window.location.search) : COVER_STEP
  );

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const isCover = step === COVER_STEP;
  const currentLine = isCover ? null : LETTER_LINES[step];
  const palette = isCover ? PALETTES.midnightLetter : getPaletteForStep(step);
  const canvasMode = currentLine ? currentLine.canvasMode : 'starfield_letters';
  const progress = getProgressRatio(step);

  const handleNext = useCallback(() => {
    setStep((prev) => getNextStep(prev));
  }, []);

  const handlePrev = useCallback(() => {
    setStep((prev) => getPrevStep(prev));
  }, []);

  const handleRestart = useCallback(() => {
    setStep(COVER_STEP);
  }, []);

  // Keyboard navigation (ArrowLeft / ArrowRight / Space)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (event.key === 'ArrowRight' || (event.key === ' ' && !isCover)) {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isCover]);

  // Subtle mobile swipe support
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null || e.changedTouches.length !== 1) {
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Trigger only on intentional horizontal swipe
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) {
        handleNext();
      } else if (!isCover) {
        handlePrev();
      }
    }
  };

  const isLastLine = step === LAST_STEP;

  const textScaleClass =
    currentLine?.emphasis === 'climactic'
      ? 'text-[clamp(1.95rem,4.5vw,3.35rem)] font-medium leading-[1.28]'
      : currentLine?.emphasis === 'poetic'
        ? 'text-[clamp(1.6rem,3.1vw,2.45rem)] font-normal leading-[1.38]'
        : 'text-[clamp(1.42rem,2.65vw,2.15rem)] font-normal leading-[1.45]';

  return (
    <div
      data-step={step}
      data-scene={currentLine ? currentLine.scene : 'cover'}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-dvh w-full overflow-hidden text-[#faf5eb]"
    >
      {/* Adaptive sky, astronomy & physics canvas */}
      <CosmicCanvas mode={canvasMode} palette={palette} step={step} />

      {/* Measured subtle vignette so text & illustrations always retain serene contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(4,7,16,0.48)_100%)]"
      />

      {isCover ? (
        <CoverView onOpen={handleNext} />
      ) : (
        <div className="relative z-10 flex min-h-dvh flex-col justify-between px-5 sm:px-8 md:px-12 py-5 sm:py-7">
          {/* Ultra-quiet top whisper (never overshadows the letter) */}
          <header className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleRestart}
              className="font-letter text-sm sm:text-base tracking-wide text-[#f5f0e6]/45 transition-colors duration-200 hover:text-[#faf5eb]/85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f2d79c]/50 rounded px-1 py-0.5 cursor-pointer whitespace-nowrap"
            >
              Carta de Fim de Ano
            </button>

            <div className="flex items-center gap-2 text-xs text-[#f5f0e6]/38 select-none">
              <span className="hidden sm:inline font-ui tracking-wide">{currentLine?.act}</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="font-physics tracking-wider">
                {String(step + 1).padStart(2, '0')} / {String(TOTAL_LINES).padStart(2, '0')}
              </span>
            </div>
          </header>

          {/* Main narrative + adaptive scene */}
          <main className="my-auto flex flex-col items-center justify-center py-4 sm:py-6">
            {currentLine && (
              <>
                <SceneStage scene={currentLine.scene} accent={palette.accent} />

                <div
                  key={currentLine.index}
                  className="mt-5 sm:mt-7 w-full max-w-[680px] text-center animate-letter-reveal px-1"
                >
                  <p
                    data-testid="letter-line"
                    className={`font-letter text-[#fbf6ec] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.58)] ${textScaleClass}`}
                  >
                    {currentLine.text}
                  </p>
                </div>
              </>
            )}
          </main>

          {/* Subtle, unobtrusive Back & Forward controls */}
          <nav
            aria-label="Navegação da carta"
            className="flex items-center justify-center gap-6 sm:gap-10 pb-2 pt-2"
          >
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoBack(step)}
              aria-label="Linha anterior"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 min-h-[44px] min-w-[44px] text-xs font-ui tracking-wide text-[#f5f0e6]/45 transition-all duration-200 hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-[#faf5eb]/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f2d79c]/50 disabled:opacity-15 disabled:pointer-events-none cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Voltar</span>
            </button>

            {isLastLine ? (
              <button
                type="button"
                onClick={handleRestart}
                aria-label="Ler carta novamente"
                className="group inline-flex items-center gap-2 rounded-full border border-[#f2d79c]/20 bg-white/[0.03] px-4 py-2 min-h-[44px] text-xs font-ui tracking-wide text-[#f5e7c8]/65 transition-all duration-200 hover:border-[#f2d79c]/45 hover:bg-white/[0.08] hover:text-[#fff6e0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f2d79c]/60 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ler novamente</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext(step)}
                aria-label="Próxima linha"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 min-h-[44px] min-w-[44px] text-xs font-ui tracking-wide text-[#f5f0e6]/50 transition-all duration-200 hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-[#faf5eb]/95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f2d79c]/50 disabled:opacity-15 disabled:pointer-events-none cursor-pointer whitespace-nowrap"
              >
                <span>Avançar</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            )}
          </nav>

          {/* Whisper-thin hairline progress filament along bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 h-[2px] bg-white/[0.05]"
          >
            <div
              className="h-full transition-all duration-500 ease-out opacity-55"
              style={{
                width: `${(progress * 100).toFixed(2)}%`,
                backgroundColor: palette.accent,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
