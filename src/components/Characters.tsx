import React from 'react';

export type PenguinMood =
  | 'happy'
  | 'longing'
  | 'teary'
  | 'blush'
  | 'laughing'
  | 'peaceful'
  | 'gazing'
  | 'bored';

export type PenguinProp =
  | 'none'
  | 'quill'
  | 'controller'
  | 'spoon'
  | 'yellowBrush'
  | 'lantern'
  | 'flag';

export interface PenguinProps {
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  mood?: PenguinMood;
  prop?: PenguinProp;
  className?: string;
}

/**
 * O Pinguim — chapéu azul de lã e cachecol azul esvoaçante.
 */
export function PenguinCharacter({
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  mood = 'happy',
  prop = 'none',
  className = '',
}: PenguinProps) {
  const transform = `translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`;

  return (
    <g transform={transform} className={className}>
      {/* Soft ground shadow */}
      <ellipse cx="0" cy="66" rx="28" ry="6.5" fill="rgba(5, 9, 20, 0.35)" />

      {/* Warm golden feet */}
      <ellipse cx="-12" cy="61" rx="9.5" ry="4.5" fill="#eba044" />
      <ellipse cx="12" cy="61" rx="9.5" ry="4.5" fill="#eba044" />

      {/* Round penguin body (deep slate-navy) */}
      <path
        d="M -30 22 C -31 -18, -22 -42, 0 -42 C 22 -42, 31 -18, 30 22 C 30 48, 20 62, 0 62 C -20 62, -30 48, -30 22 Z"
        fill="#1f2d4d"
        stroke="#151f38"
        strokeWidth="1.5"
      />

      {/* Snow-cream belly */}
      <path
        d="M -21 24 C -21 -2, -13 -18, 0 -18 C 13 -18, 21 -2, 21 24 C 21 46, 13 57, 0 57 C -13 57, -21 46, -21 24 Z"
        fill="#f6f2e8"
      />

      {/* Soft facial snow mask */}
      <path
        d="M -18 -14 C -18 -29, -8 -35, 0 -28 C 8 -35, 18 -29, 18 -14 C 18 -3, 10 2, 0 2 C -10 2, -18 -3, -18 -14 Z"
        fill="#f6f2e8"
      />

      {/* Left flipper */}
      <path
        d={
          prop === 'yellowBrush' || prop === 'lantern' || prop === 'flag'
            ? 'M -27 6 C -42 -4, -46 8, -34 22 C -29 26, -25 22, -25 14 Z'
            : 'M -28 6 C -38 14, -39 34, -30 40 C -24 42, -23 28, -25 14 Z'
        }
        fill="#1c2946"
        stroke="#141e36"
        strokeWidth="1.2"
      />

      {/* Right flipper */}
      <path
        d={
          prop === 'quill' || prop === 'spoon' || prop === 'yellowBrush'
            ? 'M 27 4 C 42 -6, 46 6, 36 20 C 31 24, 26 20, 26 12 Z'
            : 'M 28 6 C 38 14, 39 34, 30 40 C 24 42, 23 28, 25 14 Z'
        }
        fill="#1c2946"
        stroke="#141e36"
        strokeWidth="1.2"
      />

      {/* BLUE KNIT SCARF (cachecol azul) */}
      <g>
        {/* Fluttering scarf tail */}
        <g className="animate-scarf" style={{ transformOrigin: '14px 4px' }}>
          <path
            d="M 10 2 C 22 6, 34 14, 38 28 C 33 32, 27 32, 22 27 C 19 20, 14 14, 7 10 Z"
            fill="#3a7ee0"
            stroke="#2458a8"
            strokeWidth="1.2"
          />
          <path
            d="M 19 14 L 31 19 M 23 21 L 35 25"
            stroke="#7db5ff"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Tiny fringe tassels */}
          <path
            d="M 25 29 L 27 35 M 30 30 L 32 36 M 35 29 L 38 34"
            stroke="#7db5ff"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
        {/* Scarf collar wrap */}
        <path
          d="M -25 0 C -14 9, 14 9, 25 0 C 27 6, 25 12, 21 13 C 10 18, -10 18, -21 13 C -25 12, -27 6, -25 0 Z"
          fill="#4a8ef0"
          stroke="#2659ab"
          strokeWidth="1.3"
        />
        <path
          d="M -16 5 C -6 10, 6 10, 16 5"
          fill="none"
          stroke="#8dc0ff"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* Rosy cheeks */}
      <ellipse
        cx="-13"
        cy="-9"
        rx="4.2"
        ry="2.4"
        fill="#f29388"
        opacity={mood === 'blush' ? 0.85 : 0.45}
      />
      <ellipse
        cx="13"
        cy="-9"
        rx="4.2"
        ry="2.4"
        fill="#f29388"
        opacity={mood === 'blush' ? 0.85 : 0.45}
      />

      {/* Eyes based on mood */}
      <g className={mood === 'laughing' || mood === 'peaceful' ? '' : 'animate-blink'}>
        {mood === 'laughing' ? (
          <>
            <path d="M -12 -16 Q -8.5 -21 -5 -16" fill="none" stroke="#182035" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M 5 -16 Q 8.5 -21 12 -16" fill="none" stroke="#182035" strokeWidth="2.1" strokeLinecap="round" />
          </>
        ) : mood === 'peaceful' ? (
          <>
            <path d="M -12 -16 Q -8.5 -12.5 -5 -16" fill="none" stroke="#182035" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 5 -16 Q 8.5 -12.5 12 -16" fill="none" stroke="#182035" strokeWidth="1.9" strokeLinecap="round" />
          </>
        ) : mood === 'bored' ? (
          <>
            <circle cx="-8.5" cy="-16" r="3" fill="#182035" />
            <circle cx="8.5" cy="-16" r="3" fill="#182035" />
            <rect x="-12" y="-19.5" width="7" height="3" fill="#f6f2e8" />
            <rect x="5" y="-19.5" width="7" height="3" fill="#f6f2e8" />
          </>
        ) : (
          <>
            <circle cx="-8.5" cy={mood === 'gazing' ? -17.5 : -16} r="3.2" fill="#161f33" />
            <circle cx="8.5" cy={mood === 'gazing' ? -17.5 : -16} r="3.2" fill="#161f33" />
            <circle cx="-7.5" cy={mood === 'gazing' ? -18.8 : -17.2} r="1.15" fill="#ffffff" />
            <circle cx="9.5" cy={mood === 'gazing' ? -18.8 : -17.2} r="1.15" fill="#ffffff" />
            {mood === 'longing' && (
              <>
                <path d="M -12 -21 L -6 -19.5" stroke="#161f33" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
                <path d="M 12 -21 L 6 -19.5" stroke="#161f33" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
              </>
            )}
          </>
        )}
      </g>

      {/* Teardrop when teary */}
      {mood === 'teary' && (
        <path
          d="M 11 -11 C 13 -8, 13.5 -5, 11 -4 C 8.5 -5, 9 -8, 11 -11 Z"
          fill="#8fd0ff"
          className="animate-tear"
        />
      )}

      {/* Golden beak */}
      <path
        d="M -5.5 -10.5 Q 0 -13.5 5.5 -10.5 Q 0 -4.5 -5.5 -10.5 Z"
        fill="#f0a83e"
        stroke="#c97f22"
        strokeWidth="0.9"
      />

      {/* BLUE KNIT HAT (chapéu azul) */}
      <g>
        {/* Pom-pom */}
        <circle cx="0" cy="-54" r="6.5" fill="#9bcaff" stroke="#3978d4" strokeWidth="1.2" />
        {/* Beanie dome */}
        <path
          d="M -23 -28 C -23 -47, -13 -53, 0 -53 C 13 -53, 23 -47, 23 -28 Z"
          fill="#3574d1"
          stroke="#204d94"
          strokeWidth="1.4"
        />
        {/* Knit highlight lines */}
        <path
          d="M -11 -49 C -13 -41, -13 -35, -13 -30 M 0 -52 L 0 -30 M 11 -49 C 13 -41, 13 -35, 13 -30"
          fill="none"
          stroke="#75b1ff"
          strokeWidth="1.1"
          opacity="0.45"
        />
        {/* Ribbed brim */}
        <rect
          x="-25"
          y="-32"
          width="50"
          height="9.5"
          rx="4.75"
          fill="#4a8ef0"
          stroke="#215099"
          strokeWidth="1.3"
        />
        <path
          d="M -16 -31 L -16 -23.5 M -8 -31 L -8 -23.5 M 0 -31 L 0 -23.5 M 8 -31 L 8 -23.5 M 16 -31 L 16 -23.5"
          stroke="#2659ab"
          strokeWidth="1.1"
          opacity="0.55"
        />
      </g>

      {/* Optional contextual props */}
      {prop === 'quill' && (
        <g transform="translate(36, 4) rotate(22)">
          <path d="M 0 14 L 4 -14" stroke="#f5e6c8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 4 -14 C 12 -10, 12 0, 2 4 C 0 -2, 0 -10, 4 -14 Z" fill="#f2cf84" opacity="0.9" />
        </g>
      )}

      {prop === 'controller' && (
        <g transform="translate(0, 28)">
          <rect x="-15" y="-6" width="30" height="13" rx="6" fill="#2a354d" stroke="#53668c" strokeWidth="1.2" />
          <path d="M -9 0.5 H -5 M -7 -1.5 V 2.5" stroke="#9ab4e3" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="7" cy="-1" r="1.5" fill="#f2b866" />
          <circle cx="10.5" cy="1.8" r="1.5" fill="#8fd0ff" />
        </g>
      )}

      {prop === 'spoon' && (
        <g transform="translate(38, 0) rotate(28)">
          <line x1="0" y1="16" x2="0" y2="-10" stroke="#c98f55" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="0" cy="-13" rx="4.5" ry="6" fill="#d9a168" />
        </g>
      )}

      {prop === 'yellowBrush' && (
        <g transform="translate(39, -2) rotate(32)">
          <line x1="0" y1="16" x2="0" y2="-8" stroke="#996942" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="-2.4" y="-11" width="4.8" height="4" fill="#d4d8e2" />
          <path d="M -3.5 -11 C -4 -19, 4 -19, 3.5 -11 Z" fill="#f7cb45" />
          <circle cx="0" cy="-19" r="2.2" fill="#ffe270" />
        </g>
      )}

      {prop === 'lantern' && (
        <g transform="translate(-40, 2)">
          <line x1="0" y1="-6" x2="0" y2="3" stroke="#d4af65" strokeWidth="1.4" />
          <circle cx="0" cy="11" r="12" fill="rgba(247, 206, 110, 0.2)" />
          <rect x="-5.5" y="3" width="11" height="15" rx="4" fill="#f8d178" stroke="#c7953c" strokeWidth="1.3" />
          <circle cx="0" cy="10.5" r="3" fill="#fff7db" />
        </g>
      )}

      {prop === 'flag' && (
        <g transform="translate(-39, -12)">
          <line x1="0" y1="32" x2="0" y2="-20" stroke="#d6b984" strokeWidth="2" strokeLinecap="round" />
          <path d="M 0 -20 L 24 -12 L 0 -3 Z" fill="#d93b3b" stroke="#f5c656" strokeWidth="1.2" />
          <circle cx="7.5" cy="-11.5" r="2.3" fill="#f7cf5e" />
        </g>
      )}
    </g>
  );
}

export type CatMood =
  | 'happy'
  | 'smiling_eyes'
  | 'wonder'
  | 'peaceful'
  | 'laughing'
  | 'gazing';

export interface CatProps {
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  mood?: CatMood;
  dreamForm?: boolean;
  aviatorGoggles?: boolean;
  curlyHalo?: boolean;
  redBrush?: boolean;
  className?: string;
}

/**
 * A Gata — gato laranja claro com barriga branca e cauda suave.
 */
export function CatCharacter({
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  mood = 'happy',
  dreamForm = false,
  aviatorGoggles = false,
  curlyHalo = false,
  redBrush = false,
  className = '',
}: CatProps) {
  const transform = `translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`;

  const furMain = dreamForm ? 'rgba(246, 198, 138, 0.35)' : '#f4b57a';
  const furStroke = dreamForm ? 'rgba(255, 224, 178, 0.72)' : '#cf8a4e';
  const bellyFill = dreamForm ? 'rgba(255, 248, 236, 0.36)' : '#fdf8ef';
  const stripeColor = dreamForm ? 'rgba(255, 225, 185, 0.5)' : '#d98c4c';

  return (
    <g transform={transform} className={className} opacity={dreamForm ? 0.88 : 1}>
      {/* Ground shadow */}
      {!dreamForm && <ellipse cx="0" cy="64" rx="27" ry="6" fill="rgba(5, 9, 20, 0.32)" />}

      {/* Swaying light-orange tail: starts thin at base and ends thick and fluffy with white tip */}
      <g className="animate-tail" style={{ transformOrigin: '19px 46px' }}>
        <path
          d="M 19 44 C 31 41, 36 31, 32 20 C 29 12, 31 5, 38 4 C 45 3, 51 11, 50 22 C 49 38, 36 49, 19 48.5 Z"
          fill={furMain}
          stroke={furStroke}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Plush white fluffy tip following the thick rounded end */}
        <path
          d="M 31.6 18 C 29.4 11.4, 31.6 5, 38 4 C 44.6 3.1, 49.8 9.6, 50.1 18.2 C 44.5 14.8, 37.5 15.2, 31.6 18 Z"
          fill={bellyFill}
        />
        {/* Re-stroke outer contour cleanly over the white tip */}
        <path
          d="M 19 44 C 31 41, 36 31, 32 20 C 29 12, 31 5, 38 4 C 45 3, 51 11, 50 22 C 49 38, 36 49, 19 48.5 Z"
          fill="none"
          stroke={furStroke}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </g>

      {/* Soft light-orange body */}
      <path
        d="M -25 22 C -26 2, -17 -10, 0 -10 C 17 -10, 26 2, 25 22 C 25 46, 17 59, 0 59 C -17 59, -25 46, -25 22 Z"
        fill={furMain}
        stroke={furStroke}
        strokeWidth="1.4"
      />

      {/* Distinct WHITE BELLY (barriga branca) */}
      <path
        d="M -16 25 C -16 6, -9 -4, 0 -4 C 9 -4, 16 6, 16 25 C 16 44, 10 55, 0 55 C -10 55, -16 44, -16 25 Z"
        fill={bellyFill}
      />

      {/* Cute white front paws */}
      <ellipse cx="-10" cy="57" rx="7.5" ry="5" fill={bellyFill} stroke={furStroke} strokeWidth="1" />
      <ellipse cx="10" cy="57" rx="7.5" ry="5" fill={bellyFill} stroke={furStroke} strokeWidth="1" />

      {/* Optional subtle curly hair halo (cachos do seu cabelo) */}
      {curlyHalo && (
        <g stroke="#e8a962" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.88">
          <path d="M -28 -22 C -37 -26, -38 -12, -29 -10 C -36 -5, -33 6, -24 5" />
          <path d="M 28 -22 C 37 -26, 38 -12, 29 -10 C 36 -5, 33 6, 24 5" />
          <path d="M -12 -45 C -10 -54, 4 -55, 5 -46 C 12 -52, 22 -45, 17 -37" />
        </g>
      )}

      {/* Cat Ears (triangular & soft) */}
      <path
        d="M -21 -28 L -26 -50 L -7 -38 Z"
        fill={furMain}
        stroke={furStroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M -19 -31 L -22 -44 L -11 -37 Z" fill={dreamForm ? 'rgba(255,220,210,0.4)' : '#f7c5be'} />

      <path
        d="M 21 -28 L 26 -50 L 7 -38 Z"
        fill={furMain}
        stroke={furStroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M 19 -31 L 22 -44 L 11 -37 Z" fill={dreamForm ? 'rgba(255,220,210,0.4)' : '#f7c5be'} />

      {/* Round light-orange cat head */}
      <ellipse
        cx="0"
        cy="-20"
        rx="26"
        ry="22"
        fill={furMain}
        stroke={furStroke}
        strokeWidth="1.4"
      />

      {/* Soft white muzzle/chin patch */}
      <ellipse cx="0" cy="-12" rx="11.5" ry="7.5" fill={bellyFill} opacity="0.92" />

      {/* Gentle light-orange tabby forehead stripes */}
      <path
        d="M -5 -39 L -4 -33 M 0 -41 L 0 -33 M 5 -39 L 4 -33"
        stroke={stripeColor}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Side cheek tabby marks */}
      <path
        d="M -24 -22 L -19 -20 M -24 -17 L -19 -17 M 24 -22 L 19 -20 M 24 -17 L 19 -17"
        stroke={stripeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Delicate whiskers */}
      <g stroke={dreamForm ? 'rgba(255,245,230,0.55)' : '#8f5d38'} strokeWidth="1" strokeLinecap="round" opacity="0.75">
        <line x1="-17" y1="-14" x2="-31" y2="-16" />
        <line x1="-17" y1="-11" x2="-30" y2="-10" />
        <line x1="17" y1="-14" x2="31" y2="-16" />
        <line x1="17" y1="-11" x2="30" y2="-10" />
      </g>

      {/* Warm blush */}
      <ellipse cx="-14" cy="-14" rx="4" ry="2.2" fill="#f08f86" opacity={dreamForm ? 0.3 : 0.45} />
      <ellipse cx="14" cy="-14" rx="4" ry="2.2" fill="#f08f86" opacity={dreamForm ? 0.3 : 0.45} />

      {/* Expressive eyes */}
      <g className={mood === 'smiling_eyes' || mood === 'laughing' || mood === 'peaceful' ? '' : 'animate-blink'}>
        {mood === 'smiling_eyes' || mood === 'laughing' ? (
          <>
            <path d="M -14 -20 Q -9.5 -26 -5 -20" fill="none" stroke="#2d1e15" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 5 -20 Q 9.5 -26 14 -20" fill="none" stroke="#2d1e15" strokeWidth="2.2" strokeLinecap="round" />
            {/* Tiny starry sparkle near smiling eyes */}
            <circle cx="-15.5" cy="-24" r="1.1" fill="#fff6d6" />
            <circle cx="15.5" cy="-24" r="1.1" fill="#fff6d6" />
          </>
        ) : mood === 'peaceful' ? (
          <>
            <path d="M -13 -20 Q -9.5 -16.5 -6 -20" fill="none" stroke="#2d1e15" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 6 -20 Q 9.5 -16.5 13 -20" fill="none" stroke="#2d1e15" strokeWidth="1.9" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-9.5" cy={mood === 'gazing' ? -22 : -20.5} r="3.4" fill="#291c14" />
            <circle cx="9.5" cy={mood === 'gazing' ? -22 : -20.5} r="3.4" fill="#291c14" />
            <circle cx="-8.3" cy={mood === 'gazing' ? -23.4 : -21.8} r="1.25" fill="#fffdf7" />
            <circle cx="10.7" cy={mood === 'gazing' ? -23.4 : -21.8} r="1.25" fill="#fffdf7" />
            {mood === 'wonder' && (
              <>
                <circle cx="-10.5" cy="-19.3" r="0.65" fill="#ffe7a8" />
                <circle cx="8.5" cy="-19.3" r="0.65" fill="#ffe7a8" />
              </>
            )}
          </>
        )}
      </g>

      {/* Cute pink nose & gentle cat smile */}
      <path d="M -2.5 -14.5 L 2.5 -14.5 L 0 -11.5 Z" fill="#e88a84" />
      <path
        d="M -5 -10 Q -2.5 -7.5 0 -10.5 Q 2.5 -7.5 5 -10"
        fill="none"
        stroke="#4f3322"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Optional Aviator Goggles */}
      {aviatorGoggles && (
        <g transform="translate(0, -34)">
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#7d4c2d" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="-9" cy="0" r="7.5" fill="#3a526e" stroke="#d9a852" strokeWidth="2.2" />
          <circle cx="9" cy="0" r="7.5" fill="#3a526e" stroke="#d9a852" strokeWidth="2.2" />
          <path d="M -12 -2 L -7 -4 M 6 -2 L 11 -4" stroke="#d8ecff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
        </g>
      )}

      {/* Optional red paintbrush */}
      {redBrush && (
        <g transform="translate(-30, 8) rotate(-30)">
          <line x1="0" y1="15" x2="0" y2="-8" stroke="#996942" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="-2.2" y="-11" width="4.4" height="3.8" fill="#d4d8e2" />
          <path d="M -3.5 -11 C -4 -19, 4 -19, 3.5 -11 Z" fill="#d93838" />
        </g>
      )}

      {/* Dream starlight aura */}
      {dreamForm && (
        <g fill="#ffe8b3" opacity="0.8">
          <circle cx="-26" cy="-42" r="1.5" />
          <circle cx="28" cy="-34" r="1.2" />
          <circle cx="22" cy="18" r="1.5" />
          <circle cx="-28" cy="10" r="1.2" />
        </g>
      )}
    </g>
  );
}

/**
 * The 5 whimsical garden ETs mentioned in the letter:
 * cristão, bandido, drogado, maconheiro, festeiro.
 */
export function GardenETs({ showAll = true }: { showAll?: boolean }) {
  const etBase = (
    cx: number,
    cy: number,
    skin: string,
    variant: 'cristao' | 'bandido' | 'drogado' | 'maconheiro' | 'festeiro'
  ) => (
    <g key={variant} transform={`translate(${cx}, ${cy})`}>
      {/* Tiny body */}
      <ellipse cx="0" cy="18" rx="9" ry="12" fill={skin} stroke="#1d4036" strokeWidth="1.1" />
      {/* Classic oval ET head */}
      <ellipse cx="0" cy="0" rx="13" ry="11" fill={skin} stroke="#1d4036" strokeWidth="1.1" />
      {/* Antennae */}
      <line x1="-5" y1="-10" x2="-8" y2="-17" stroke={skin} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="-8" cy="-18" r="2.2" fill="#c6f7d6" />
      <line x1="5" y1="-10" x2="8" y2="-17" stroke={skin} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="-18" r="2.2" fill="#c6f7d6" />

      {/* Variant accessories & expressions */}
      {variant === 'cristao' && (
        <>
          {/* Halo */}
          <ellipse cx="0" cy="-21" rx="9" ry="2.6" fill="none" stroke="#f7d56e" strokeWidth="1.8" />
          {/* Gentle eyes */}
          <ellipse cx="-4.5" cy="0" rx="2.6" ry="3.4" fill="#13241f" />
          <ellipse cx="4.5" cy="0" rx="2.6" ry="3.4" fill="#13241f" />
          <circle cx="-4" cy="-1" r="0.9" fill="#ffffff" />
          <circle cx="5" cy="-1" r="0.9" fill="#ffffff" />
          {/* Tiny book */}
          <rect x="-5" y="13" width="10" height="8" rx="1.2" fill="#6b442a" stroke="#f2cf78" strokeWidth="0.9" />
          <path d="M 0 14.5 V 19.5 M -2 16.5 H 2" stroke="#f7d56e" strokeWidth="0.9" />
        </>
      )}

      {variant === 'bandido' && (
        <>
          {/* Cute bandit mask */}
          <rect x="-11" y="-4" width="22" height="7" rx="3.5" fill="#1b2230" />
          <circle cx="-4.5" cy="-0.5" r="2" fill="#f7f9fc" />
          <circle cx="4.5" cy="-0.5" r="2" fill="#f7f9fc" />
          <circle cx="-4.5" cy="-0.5" r="1" fill="#131924" />
          <circle cx="4.5" cy="-0.5" r="1" fill="#131924" />
          {/* Striped shirt lines */}
          <path d="M -7 14 H 7 M -8 18 H 8 M -7 22 H 7" stroke="#1f2838" strokeWidth="1.6" />
        </>
      )}

      {variant === 'drogado' && (
        <>
          {/* Swirly psychedelic glasses */}
          <circle cx="-5" cy="0" r="4.5" fill="#5e3e8a" stroke="#f5cb69" strokeWidth="1.3" />
          <circle cx="5" cy="0" r="4.5" fill="#3a7d8c" stroke="#f5cb69" strokeWidth="1.3" />
          <line x1="-0.5" y1="0" x2="0.5" y2="0" stroke="#f5cb69" strokeWidth="1.3" />
          <circle cx="-5" cy="0" r="1.7" fill="none" stroke="#ffd8f0" strokeWidth="0.9" />
          <circle cx="5" cy="0" r="1.7" fill="none" stroke="#d8ffef" strokeWidth="0.9" />
          <path d="M -3 6 Q 0 8.5 3 6" fill="none" stroke="#142921" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}

      {variant === 'maconheiro' && (
        <>
          {/* Cozy rasta/knit beanie */}
          <path d="M -11 -6 C -11 -16, 11 -16, 11 -6 Z" fill="#4f9458" stroke="#224a28" strokeWidth="1" />
          <path d="M -11 -7 H 11" stroke="#f0c44d" strokeWidth="2.2" />
          {/* Relaxed half-lidded eyes */}
          <ellipse cx="-4.5" cy="1" rx="2.8" ry="2.2" fill="#142620" />
          <ellipse cx="4.5" cy="1" rx="2.8" ry="2.2" fill="#142620" />
          <rect x="-8" y="-2" width="16" height="2.4" fill={skin} />
          <path d="M -3 6 Q 0 8 3 6" fill="none" stroke="#142620" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}

      {variant === 'festeiro' && (
        <>
          {/* Party cone hat */}
          <path d="M -7 -9 L 0 -25 L 7 -9 Z" fill="#e65c6c" stroke="#f7d56e" strokeWidth="1.1" />
          <circle cx="0" cy="-26" r="2.2" fill="#f7d56e" />
          {/* Cheerful eyes */}
          <path d="M -7 0 Q -4.5 -3.5 -2 0" fill="none" stroke="#13241f" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 2 0 Q 4.5 -3.5 7 0" fill="none" stroke="#13241f" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M -3.5 5 Q 0 9 3.5 5" fill="none" stroke="#13241f" strokeWidth="1.3" strokeLinecap="round" />
          {/* Tiny confetti dots */}
          <circle cx="-13" cy="-14" r="1.4" fill="#f7d56e" />
          <circle cx="14" cy="-11" r="1.4" fill="#7fd6ff" />
        </>
      )}
    </g>
  );

  if (!showAll) {
    return (
      <g>
        {etBase(-160, 42, '#86d9a8', 'festeiro')}
        {etBase(165, 44, '#7ac99c', 'cristao')}
      </g>
    );
  }

  return (
    <g>
      {etBase(-185, 36, '#8ee0b0', 'cristao')}
      {etBase(-122, 48, '#7ad19f', 'bandido')}
      {etBase(122, 48, '#85d9b8', 'drogado')}
      {etBase(182, 36, '#7ec994', 'maconheiro')}
      {etBase(0, 62, '#96e3b6', 'festeiro')}
    </g>
  );
}
