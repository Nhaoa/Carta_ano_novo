import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CatCharacter, PenguinCharacter } from './Characters';

interface CoverViewProps {
  onOpen: () => void;
}

export function CoverView({ onOpen }: CoverViewProps) {
  return (
    <main className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6 py-12 text-center">
      <div className="w-full max-w-[560px] flex flex-col items-center animate-scene-in">
        {/* Handcrafted cover astronomical vignette with Penguin & Cat */}
        <div className="w-full max-w-[460px] mb-4 select-none pointer-events-none" aria-hidden="true">
          <svg
            viewBox="-220 -132 440 248"
            className="w-full h-auto max-h-[260px] overflow-visible"
            role="presentation"
          >
            <defs>
              <linearGradient id="coverPlanetFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#162340" stopOpacity="0.9" />
                <stop offset="75%" stopColor="#141e38" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#141e38" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Rotating astronomical brass ring */}
            <g className="animate-orbit-slow" opacity="0.38">
              <circle cx="0" cy="-22" r="96" fill="none" stroke="#e8c47a" strokeWidth="1" strokeDasharray="3 7" />
              <circle cx="0" cy="-118" r="2.8" fill="#f7d88e" />
            </g>

            {/* Sealed golden envelope star floating cleanly above both characters */}
            <g transform="translate(0, -78)">
              <g className="animate-float-slow">
                <circle cx="0" cy="0" r="25" fill="rgba(232, 196, 122, 0.1)" />
                <rect
                  x="-19"
                  y="-12"
                  width="38"
                  height="24"
                  rx="2.5"
                  fill="rgba(250, 238, 212, 0.18)"
                  stroke="#ecd092"
                  strokeWidth="1.2"
                />
                <path d="M -19 -12 L 0 2 L 19 -12" fill="none" stroke="#ecd092" strokeWidth="1.1" />
                <circle cx="0" cy="2" r="2.8" fill="#d95b5b" />
              </g>
            </g>

            {/* Miniature planet horizon with soft fade */}
            <path d="M -215 98 Q 0 54 215 98 L 215 118 L -215 118 Z" fill="url(#coverPlanetFade)" />
            <path d="M -210 98 Q 0 54 210 98" fill="none" stroke="rgba(232, 196, 122, 0.32)" strokeWidth="1.2" />

            {/* Penguin (blue beanie & blue scarf) and Light-Orange Cat (white belly) */}
            <PenguinCharacter x={-46} y={24} scale={0.95} mood="gazing" />
            <CatCharacter x={48} y={24} scale={0.95} mood="smiling_eyes" />
          </svg>
        </div>

        <p className="font-physics text-[11px] tracking-[0.22em] text-[#f5f0e6]/45 mb-3">
          para você · sob as mesmas estrelas
        </p>

        <h1 className="font-letter text-[clamp(2.35rem,5.2vw,3.85rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#fbf6ec] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
          Carta de Fim de Ano
        </h1>

        <p className="mt-4 max-w-[38ch] font-letter italic text-[clamp(1.1rem,2vw,1.35rem)] text-[#f5f0e6]/70 leading-relaxed">
          Um pequeno pedaço de céu, linha por linha, guardado para nós dois.
        </p>

        <div className="mt-9">
          <button
            type="button"
            onClick={onOpen}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#f2d79c]/25 bg-white/[0.04] px-6 py-3 min-h-[44px] text-sm font-ui font-normal tracking-wide text-[#faf3e4]/85 transition-all duration-200 hover:border-[#f2d79c]/50 hover:bg-white/[0.09] hover:text-[#fff9ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d79c]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d1a] cursor-pointer whitespace-nowrap"
          >
            <span>Abrir carta</span>
            <ArrowRight
              className="h-4 w-4 text-[#f2d79c]/75 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </main>
  );
}
