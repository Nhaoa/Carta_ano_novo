import React from 'react';
import type { SceneId } from '../data/letterData';
import { CatCharacter, GardenETs, PenguinCharacter } from './Characters';

interface SceneStageProps {
  scene: SceneId;
  accent: string;
}

/**
 * Reusable miniature planetoid / hill anchor that grounds the storybook aesthetic
 * inspired by nocturnal astronomy & O Pequeno Príncipe.
 */
function PlanetArc({ fill = '#16233d', stroke = 'rgba(232,196,122,0.28)' }: { fill?: string; stroke?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id="planetArcFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fill} stopOpacity="0.85" />
          <stop offset="70%" stopColor={fill} stopOpacity="0.32" />
          <stop offset="100%" stopColor={fill} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M -245 108 Q 0 58 245 108 L 245 135 L -245 135 Z"
        fill="url(#planetArcFade)"
      />
      <path
        d="M -240 108 Q 0 58 240 108"
        fill="none"
        stroke={stroke}
        strokeWidth="1.2"
      />
    </g>
  );
}

/**
 * Red biplane with optional yellow details (lines 22-25)
 */
function RedBiplane({
  showYellow = false,
  scale = 1,
  x = 0,
  y = -18,
}: {
  showYellow?: boolean;
  scale?: number;
  x?: number;
  y?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className="animate-plane-glide">
      {/* Subtle aerodynamic airflow stream lines */}
      <path
        d="M -155 -12 Q -120 -18 -92 -10 M -165 8 Q -128 12 -96 6"
        fill="none"
        stroke="rgba(255,235,190,0.32)"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
      {/* Tail fin */}
      <path d="M -78 -4 L -94 -24 L -70 -20 L -64 -4 Z" fill="#c72c36" stroke="#8a1a22" strokeWidth="1.4" />
      {showYellow && <path d="M -88 -20 L -74 -17" stroke="#f7cf54" strokeWidth="2.6" strokeLinecap="round" />}
      {/* Fuselage */}
      <path
        d="M -80 0 C -45 -10, 35 -12, 74 -2 C 82 0, 82 14, 72 17 C 32 23, -44 19, -80 10 Z"
        fill="#d6323c"
        stroke="#8c1c24"
        strokeWidth="1.6"
      />
      {/* Yellow lightning/star stripe detail */}
      {showYellow && (
        <>
          <path d="M -68 6 L 64 5" stroke="#f8d25c" strokeWidth="4" strokeLinecap="round" />
          <polygon
            points="12,0 14,4.5 19,4.5 15,7.5 16.5,12 12,9.2 7.5,12 9,7.5 5,4.5 10,4.5"
            fill="#ffe275"
          />
        </>
      )}
      {/* Upper wing */}
      <rect
        x="-18"
        y="-36"
        width="68"
        height="11"
        rx="5.5"
        fill="#e03a44"
        stroke="#8c1c24"
        strokeWidth="1.4"
      />
      {showYellow && (
        <rect x="-12" y="-33" width="56" height="4.5" rx="2" fill="#f8d25c" />
      )}
      {/* Wing struts */}
      <line x1="-2" y1="-25" x2="-2" y2="2" stroke="#612126" strokeWidth="2" />
      <line x1="36" y1="-25" x2="36" y2="2" stroke="#612126" strokeWidth="2" />
      {/* Lower wing */}
      <rect
        x="-12"
        y="12"
        width="56"
        height="9"
        rx="4.5"
        fill="#bd2730"
        stroke="#821820"
        strokeWidth="1.3"
      />
      {showYellow && <line x1="-6" y1="16.5" x2="38" y2="16.5" stroke="#f8d25c" strokeWidth="2.5" strokeLinecap="round" />}
      {/* Propeller */}
      <ellipse cx="82" cy="7" rx="3.2" ry="20" fill="rgba(255, 240, 210, 0.45)" />
      <circle cx="80" cy="7" r="4.5" fill={showYellow ? '#f8d25c' : '#d6d9e0'} stroke="#783024" strokeWidth="1.2" />
      {/* Wheels */}
      <line x1="22" y1="20" x2="18" y2="33" stroke="#5e2428" strokeWidth="2" />
      <circle cx="18" cy="35" r="6" fill="#222633" stroke="#858c9e" strokeWidth="1.5" />
      </g>
    </g>
  );
}

/**
 * Serene Buddha silhouette motif for lines 25-26
 */
function BuddhaSilhouette({ x, y, scale = 1, opacity = 0.72 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Soft golden aura */}
      <circle cx="0" cy="-34" r="24" fill="rgba(245, 202, 108, 0.12)" stroke="rgba(245, 202, 108, 0.28)" strokeWidth="1" />
      {/* Ushnisha & Head */}
      <circle cx="0" cy="-51" r="5" fill="#d9ad64" />
      <circle cx="0" cy="-37" r="12" fill="#d9ad64" />
      {/* Shoulders & meditative posture */}
      <path
        d="M -22 -14 C -19 -24, -10 -26, 0 -26 C 10 -26, 19 -24, 22 -14 C 28 -4, 34 8, 28 18 C 18 24, -18 24, -28 18 C -34 8, -28 -4, -22 -14 Z"
        fill="#c99a52"
      />
      {/* Lotus pedestal */}
      <path
        d="M -34 19 Q -18 29 0 24 Q 18 29 34 19 Q 20 34 0 33 Q -20 34 -34 19 Z"
        fill="#e5ba73"
        opacity="0.75"
      />
    </g>
  );
}

export function SceneStage({ scene, accent }: SceneStageProps) {
  const renderSceneContent = () => {
    switch (scene) {
      case 'letters_saudade':
      case 'letters_writing':
      case 'letters_orbit':
      case 'letters_converge': {
        const isConverging = scene === 'letters_converge';
        const isOrbit = scene === 'letters_orbit';
        return (
          <g>
            {/* Orbital ellipses for mental letters */}
            <ellipse
              cx="0"
              cy="-14"
              rx="155"
              ry="56"
              fill="none"
              stroke={accent}
              strokeOpacity="0.22"
              strokeDasharray="4 6"
              className="animate-orbit-slow"
            />
            {/* Floating letters around the penguin */}
            {[
              { x: isConverging ? -52 : -132, y: isConverging ? -56 : -54, r: -14 },
              { x: isConverging ? 54 : 128, y: isConverging ? -58 : -46, r: 12 },
              { x: isConverging ? -84 : -95, y: isConverging ? -22 : 12, r: 8 },
              { x: isConverging ? 84 : 104, y: isConverging ? -22 : 18, r: -10 },
            ].map((env, i) => (
              <g key={i} transform={`translate(${env.x}, ${env.y}) rotate(${env.r})`}>
                <g className="animate-float-slow" style={{ animationDelay: `${i * 0.55}s` }}>
                  <rect
                    x="-16"
                    y="-11"
                    width="32"
                    height="22"
                    rx="2.5"
                    fill={isConverging ? '#faecc8' : 'rgba(248, 236, 208, 0.22)'}
                    stroke="#f4d694"
                    strokeWidth="1.2"
                  />
                  <path d="M -16 -11 L 0 2 L 16 -11" fill="none" stroke="#d49e48" strokeWidth="1.1" />
                  {isConverging && <circle cx="0" cy="2" r="2.6" fill="#d94f4f" />}
                </g>
              </g>
            ))}
            {isConverging && (
              <g transform="translate(0, -76)">
                <g className="animate-float-gentle">
                  <circle cx="0" cy="0" r="32" fill="rgba(245, 204, 118, 0.14)" />
                  <rect x="-24" y="-16" width="48" height="32" rx="3" fill="#fbf0d5" stroke="#e0b563" strokeWidth="1.6" />
                  <path d="M -24 -16 L 0 3 L 24 -16" fill="none" stroke="#c9933c" strokeWidth="1.4" />
                  <circle cx="0" cy="3" r="4.2" fill="#c94040" />
                </g>
              </g>
            )}
            <PlanetArc />
            <PenguinCharacter
              x={isOrbit ? -42 : 0}
              y={24}
              scale={0.98}
              mood={scene === 'letters_writing' ? 'peaceful' : 'happy'}
              prop={scene === 'letters_writing' ? 'quill' : 'none'}
            />
            {isOrbit && <CatCharacter x={78} y={14} scale={0.78} dreamForm mood="peaceful" />}
          </g>
        );
      }

      case 'saudade_peak':
        return (
          <g>
            {/* Constellation outline of the orange cat in the distance */}
            <g transform="translate(92, -38)">
              <g className="animate-float-slow">
                <circle cx="0" cy="0" r="48" fill="rgba(244, 181, 122, 0.08)" />
                <CatCharacter x={0} y={8} scale={0.68} dreamForm mood="smiling_eyes" />
              </g>
            </g>
            {/* Delicate dotted gravitational tether between penguin and dream cat */}
            <path
              d="M -42 10 Q 18 -30 62 -32"
              fill="none"
              stroke="rgba(244, 198, 134, 0.35)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <PlanetArc fill="#111a30" />
            <PenguinCharacter x={-64} y={24} scale={0.98} mood="longing" />
          </g>
        );

      case 'movie_night':
        return (
          <g>
            {/* Soft cinema projector beam from upper left */}
            <polygon
              points="-210,-90 190,-55 190,60 -210,-78"
              fill="url(#projectorBeam)"
              opacity="0.35"
            />
            <defs>
              <linearGradient id="projectorBeam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#c9e0ff" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#c9e0ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Cozy sofa */}
            <rect x="-112" y="34" width="224" height="46" rx="14" fill="#1e2a45" stroke="#364970" strokeWidth="1.4" />
            <rect x="-124" y="42" width="22" height="38" rx="9" fill="#253454" />
            <rect x="102" y="42" width="22" height="38" rx="9" fill="#253454" />
            {/* Penguin on left side of couch */}
            <PenguinCharacter x={-46} y={14} scale={0.92} mood="longing" />
            {/* Empty cushion beside with faint starry cat silhouette */}
            <CatCharacter x={48} y={16} scale={0.84} dreamForm mood="peaceful" />
          </g>
        );

      case 'gaming_bored':
        return (
          <g>
            {/* Soft floating pixel screen glow beside the penguin */}
            <rect
              x="24"
              y="-56"
              width="126"
              height="68"
              rx="8"
              fill="rgba(26, 42, 74, 0.72)"
              stroke="rgba(140, 183, 232, 0.35)"
              strokeWidth="1.3"
            />
            {/* Minimal paused game planets on screen */}
            <circle cx="58" cy="-22" r="9" fill="none" stroke="#8cb7e8" strokeWidth="1.2" opacity="0.7" />
            <line x1="74" y1="-22" x2="118" y2="-22" stroke="#8cb7e8" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />
            <rect x="122" y="-29" width="3" height="14" fill="#8cb7e8" opacity="0.6" />
            <rect x="128" y="-29" width="3" height="14" fill="#8cb7e8" opacity="0.6" />
            <PlanetArc fill="#111a2e" />
            <PenguinCharacter x={-48} y={24} scale={0.96} mood="bored" prop="controller" />
          </g>
        );

      case 'cooking_warmth':
        return (
          <g>
            {/* Warm steaming pot on a small stove */}
            <g transform="translate(18, 42)">
              {/* Steam wisps rising into tiny stars */}
              <path
                d="M -12 -18 Q -18 -34 -8 -48"
                fill="none"
                stroke="#fbe3bd"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-steam-1"
              />
              <path
                d="M 2 -20 Q 10 -36 0 -52"
                fill="none"
                stroke="#fbe3bd"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-steam-2"
              />
              <path
                d="M 14 -17 Q 20 -31 12 -45"
                fill="none"
                stroke="#fbe3bd"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="animate-steam-3"
              />
              {/* Warm copper pot */}
              <rect x="-26" y="-12" width="52" height="32" rx="7" fill="#c96f4b" stroke="#8f4528" strokeWidth="1.4" />
              <rect x="-33" y="-7" width="8" height="5" rx="2.5" fill="#e69e6c" />
              <rect x="25" y="-7" width="8" height="5" rx="2.5" fill="#e69e6c" />
              <ellipse cx="0" cy="-12" rx="26" ry="5" fill="#e89468" />
            </g>
            <PlanetArc fill="#291c22" stroke="rgba(240, 179, 106, 0.35)" />
            <PenguinCharacter x={-48} y={22} scale={0.95} mood="happy" prop="spoon" />
            {/* Imagined cat peeking curiously */}
            <CatCharacter x={102} y={22} scale={0.85} dreamForm mood="wonder" />
          </g>
        );

      case 'writing_plans':
        return (
          <g>
            {/* Glowing blueprint constellations of future plans above the desk */}
            <g stroke="#f0cd84" strokeOpacity="0.45" fill="none" strokeWidth="1.1">
              <circle cx="-86" cy="-46" r="14" strokeDasharray="3 3" />
              <path d="M -72 -46 L -12 -58 L 58 -40 L 106 -56" />
              <circle cx="-12" cy="-58" r="3" fill="#f7d68a" />
              <circle cx="58" cy="-40" r="3.5" fill="#f4b57a" />
              <circle cx="106" cy="-56" r="3" fill="#8dc0ff" />
            </g>
            <PlanetArc />
            {/* Desk notebook */}
            <path d="M 10 56 L 68 50 L 82 64 L 22 70 Z" fill="#f5ead4" stroke="#c9b48d" strokeWidth="1.2" />
            <PenguinCharacter x={-32} y={22} scale={0.95} mood="gazing" prop="quill" />
          </g>
        );

      case 'teardrop_ripple':
        return (
          <g>
            {/* Rippling starry reflection pool */}
            <ellipse
              cx="0"
              cy="76"
              rx="155"
              ry="24"
              fill="rgba(18, 42, 74, 0.65)"
              stroke="rgba(144, 200, 240, 0.35)"
              strokeWidth="1.2"
            />
            <ellipse
              cx="26"
              cy="76"
              rx="36"
              ry="8"
              fill="none"
              stroke="#9ad4ff"
              strokeWidth="1.3"
              className="animate-ripple"
            />
            <PenguinCharacter x={-6} y={14} scale={0.98} mood="teary" />
          </g>
        );

      case 'frozen_moment':
        return (
          <g>
            {/* Suspended crystalline orbital rings */}
            <g stroke="#b8defa" strokeOpacity="0.45" fill="none" strokeWidth="1.1">
              <polygon points="0,-78 66,-39 66,39 0,78 -66,39 -66,-39" strokeDasharray="5 5" />
              <circle cx="-112" cy="-34" r="10" />
              <path d="M -112 -46 V -22 M -124 -34 H -100" />
              <circle cx="118" cy="-24" r="8" />
              <path d="M 118 -34 V -14 M 108 -24 H 128" />
            </g>
            <PlanetArc fill="#142847" stroke="rgba(181, 216, 247, 0.35)" />
            <PenguinCharacter x={-46} y={24} scale={0.96} mood="blush" />
            <CatCharacter x={56} y={24} scale={0.94} mood="wonder" />
          </g>
        );

      case 'love_equations':
      case 'love_constellation':
      case 'mystery_prism':
      case 'singular_orbit':
      case 'exploring_details': {
        return (
          <g>
            {/* Prism / double-body orbit diagram */}
            {scene === 'mystery_prism' ? (
              <g>
                <polygon
                  points="0,-72 -38,-8 38,-8"
                  fill="rgba(255,255,255,0.06)"
                  stroke="rgba(246, 224, 180, 0.5)"
                  strokeWidth="1.4"
                />
                <line x1="-155" y1="-34" x2="-19" y2="-38" stroke="#fff6e0" strokeWidth="2" opacity="0.7" />
                <line x1="19" y1="-38" x2="150" y2="-58" stroke="#f2b872" strokeWidth="1.6" opacity="0.65" />
                <line x1="21" y1="-35" x2="152" y2="-38" stroke="#f6e094" strokeWidth="1.6" opacity="0.65" />
                <line x1="23" y1="-32" x2="150" y2="-18" stroke="#9ec9f5" strokeWidth="1.6" opacity="0.65" />
              </g>
            ) : (
              <g className="animate-orbit-slow" opacity="0.45">
                <ellipse cx="0" cy="-8" rx="135" ry="48" fill="none" stroke="#ebb67c" strokeWidth="1.1" />
                <ellipse cx="0" cy="-8" rx="95" ry="64" fill="none" stroke="#8dc0ff" strokeWidth="1" strokeDasharray="3 5" />
              </g>
            )}
            <PlanetArc fill="#1a1736" />
            <PenguinCharacter
              x={-58}
              y={24}
              scale={0.94}
              mood={scene === 'exploring_details' ? 'gazing' : 'happy'}
              prop={scene === 'exploring_details' ? 'lantern' : 'none'}
            />
            <CatCharacter x={60} y={24} scale={0.95} mood={scene === 'mystery_prism' ? 'smiling_eyes' : 'wonder'} />
          </g>
        );
      }

      case 'tangled_thoughts':
      case 'curly_spirals':
        return (
          <g>
            {/* Playful golden Fibonacci curls swirling gracefully between them */}
            <g fill="none" stroke="#f5c66c" strokeWidth="2" strokeLinecap="round" opacity="0.75">
              <path d="M -120 -34 C -95 -62, -62 -46, -74 -26 C -84 -10, -54 -2, -38 -24 C -24 -44, 2 -48, 12 -28" />
              <path d="M 122 -32 C 98 -62, 62 -48, 76 -26 C 88 -8, 56 -2, 38 -22" />
            </g>
            <PlanetArc fill="#281d30" stroke="rgba(243, 193, 104, 0.36)" />
            <PenguinCharacter x={-56} y={24} scale={0.94} mood="blush" />
            <CatCharacter x={56} y={24} scale={0.96} mood="smiling_eyes" curlyHalo />
          </g>
        );

      case 'aviator_cat':
        return (
          <g>
            {/* Soft twilight clouds */}
            <g fill="rgba(255, 224, 196, 0.14)">
              <ellipse cx="-125" cy="48" rx="75" ry="20" />
              <ellipse cx="110" cy="54" rx="85" ry="22" />
              <ellipse cx="0" cy="68" rx="115" ry="22" />
            </g>
            <g className="animate-float-gentle">
              <CatCharacter x={0} y={10} scale={1.06} mood="happy" aviatorGoggles />
            </g>
          </g>
        );

      case 'astronomer_cat':
        return (
          <g>
            {/* Ringed planet Saturn & stars in upper right */}
            <g transform="translate(105, -58)">
              <g className="animate-float-slow">
                <ellipse cx="0" cy="0" rx="34" ry="9" fill="none" stroke="#f0cd80" strokeWidth="2.4" transform="rotate(-16)" />
                <circle cx="0" cy="0" r="16" fill="#d99a64" stroke="#f5d38c" strokeWidth="1.2" />
                <path d="M -30 6 Q 0 15 30 -6" fill="none" stroke="#f5d38c" strokeWidth="2.4" />
              </g>
            </g>
            {/* Brass telescope on tripod */}
            <g transform="translate(18, 22)">
              <line x1="0" y1="0" x2="-16" y2="52" stroke="#9e7a48" strokeWidth="2.4" />
              <line x1="0" y1="0" x2="18" y2="52" stroke="#9e7a48" strokeWidth="2.4" />
              <g transform="rotate(-28)">
                <rect x="-24" y="-7" width="66" height="12" rx="4" fill="#d9ab5b" stroke="#8c6326" strokeWidth="1.4" />
                <rect x="38" y="-9" width="12" height="16" rx="2.5" fill="#f0ca78" />
                <circle cx="50" cy="-1" r="6" fill="#9bcfff" opacity="0.6" />
              </g>
            </g>
            <PlanetArc fill="#0e1933" />
            <CatCharacter x={-46} y={24} scale={0.98} mood="wonder" />
            <PenguinCharacter x={-122} y={32} scale={0.78} mood="gazing" />
          </g>
        );

      case 'ideologies_dawn':
        return (
          <g>
            {/* Rising crimson-gold sun rays */}
            <circle cx="0" cy="54" r="68" fill="rgba(244, 198, 93, 0.14)" />
            <circle cx="0" cy="54" r="42" fill="rgba(222, 72, 68, 0.25)" />
            <PlanetArc fill="#381720" stroke="rgba(244, 198, 93, 0.42)" />
            <CatCharacter x={42} y={22} scale={0.96} mood="happy" />
            <PenguinCharacter x={-48} y={24} scale={0.94} mood="happy" prop="flag" />
          </g>
        );

      case 'red_biplane':
      case 'red_yellow_biplane': {
        const hasYellow = scene === 'red_yellow_biplane';
        return (
          <g>
            <RedBiplane showYellow={hasYellow} x={0} y={-64} scale={0.98} />
            <PlanetArc fill="#33151e" stroke="rgba(244, 198, 93, 0.35)" />
            <PenguinCharacter
              x={-72}
              y={30}
              scale={0.9}
              mood="happy"
              prop={hasYellow ? 'yellowBrush' : 'none'}
            />
            <CatCharacter
              x={74}
              y={28}
              scale={0.9}
              mood={hasYellow ? 'smiling_eyes' : 'happy'}
              aviatorGoggles
              redBrush={!hasYellow}
            />
          </g>
        );
      }

      case 'late_capitalism_stars':
        return (
          <g>
            {/* Broken brass clockwork gear & soaring red-gold star */}
            <g transform="translate(0, -42)" opacity="0.72">
              <circle cx="-44" cy="0" r="18" fill="none" stroke="#f5c65d" strokeWidth="1.6" strokeDasharray="5 4" />
              <circle cx="44" cy="0" r="18" fill="none" stroke="#f5c65d" strokeWidth="1.6" strokeDasharray="5 4" />
              <polygon
                points="0,-24 6,-7 24,-7 10,4 15,21 0,11 -15,21 -10,4 -24,-7 -6,-7"
                fill="#f5c65d"
                stroke="#d93838"
                strokeWidth="1.6"
              />
            </g>
            <PlanetArc fill="#33161e" stroke="rgba(244, 198, 93, 0.42)" />
            <PenguinCharacter x={-42} y={24} scale={0.96} mood="happy" prop="flag" />
            <CatCharacter x={46} y={24} scale={0.96} mood="happy" aviatorGoggles />
          </g>
        );

      case 'buddha_flight':
        return (
          <g>
            {/* Soft golden clouds */}
            <g fill="rgba(248, 212, 146, 0.12)">
              <ellipse cx="-135" cy="52" rx="75" ry="18" />
              <ellipse cx="135" cy="48" rx="80" ry="20" />
              <ellipse cx="0" cy="68" rx="125" ry="22" />
            </g>
            <BuddhaSilhouette x={-124} y={14} scale={0.95} opacity={0.78} />
            <BuddhaSilhouette x={122} y={18} scale={0.85} opacity={0.68} />
            {/* Red & yellow biplane soaring gracefully with cat & penguin silhouettes */}
            <g transform="translate(0, -34) scale(0.84)">
              <RedBiplane showYellow x={0} y={0} />
              <g transform="translate(-8, -22) scale(0.45)">
                <CatCharacter mood="happy" aviatorGoggles />
              </g>
              <g transform="translate(-38, -20) scale(0.42)">
                <PenguinCharacter mood="happy" />
              </g>
            </g>
          </g>
        );

      case 'buddha_stories':
        return (
          <g>
            <BuddhaSilhouette x={0} y={-22} scale={1.1} opacity={0.34} />
            <PlanetArc fill="#2e1f2c" stroke="rgba(242, 194, 101, 0.36)" />
            <PenguinCharacter x={-52} y={26} scale={0.94} mood="peaceful" prop="lantern" />
            <CatCharacter x={54} y={26} scale={0.95} mood="smiling_eyes" />
          </g>
        );

      case 'et_garden_intro':
      case 'et_garden_full': {
        const showAll = scene === 'et_garden_full';
        return (
          <g>
            {/* Cute hovering mini saucer overhead */}
            <g transform="translate(0, -82)">
              <g className="animate-float-slow">
                <polygon points="-14,8 14,8 34,58 -34,58" fill="rgba(158, 224, 184, 0.09)" />
                <ellipse cx="0" cy="0" rx="28" ry="8" fill="#6aa89a" stroke="#b5f2d2" strokeWidth="1.2" />
                <path d="M -14 -2 C -12 -16, 12 -16, 14 -2 Z" fill="rgba(196, 250, 226, 0.65)" />
                <circle cx="-14" cy="1" r="2" fill="#f7d56e" />
                <circle cx="0" cy="3" r="2" fill="#f7d56e" />
                <circle cx="14" cy="1" r="2" fill="#f7d56e" />
              </g>
            </g>
            <PlanetArc fill="#123030" stroke="rgba(158, 224, 184, 0.36)" />
            {/* Tiny glowing garden flowers */}
            {[-155, -88, 90, 155].map((fx, i) => (
              <g key={i} transform={`translate(${fx}, 78)`}>
                <line x1="0" y1="0" x2="0" y2="16" stroke="#539e7a" strokeWidth="1.6" />
                <circle cx="0" cy="0" r="3.5" fill={i % 2 === 0 ? '#f7cf73' : '#f29ea6'} />
              </g>
            ))}
            <GardenETs showAll={showAll} />
            <PenguinCharacter x={-48} y={20} scale={0.9} mood="happy" />
            <CatCharacter x={48} y={20} scale={0.9} mood="smiling_eyes" />
          </g>
        );
      }

      case 'tongue_twisters_listen':
      case 'tongue_twisters_laugh': {
        const laughing = scene === 'tongue_twisters_laugh';
        return (
          <g>
            {/* Playful curly sound ribbons floating between them */}
            <g fill="none" stroke="#a6e8c3" strokeWidth="1.8" strokeLinecap="round" opacity="0.72">
              <path d="M 32 -36 Q 10 -58 -14 -34 T -58 -36" />
              <path d="M 22 -20 Q 2 -36 -18 -18 T -54 -20" stroke="#f7cf73" />
            </g>
            <PlanetArc fill="#123030" stroke="rgba(158, 224, 184, 0.36)" />
            <GardenETs showAll={false} />
            <PenguinCharacter x={-50} y={24} scale={0.94} mood={laughing ? 'laughing' : 'happy'} />
            <CatCharacter x={52} y={24} scale={0.94} mood="laughing" />
          </g>
        );
      }

      case 'smiling_eyes':
      case 'puzzle_pieces':
        return (
          <g>
            {/* Warm golden halo & starlight constellation pieces */}
            <circle cx="0" cy="0" r="88" fill="rgba(245, 190, 120, 0.1)" />
            {scene === 'puzzle_pieces' && (
              <g stroke="#f5c678" strokeOpacity="0.45" fill="none" strokeWidth="1.2">
                <path d="M -110 -34 L -56 -56 L 0 -38 L 58 -58 L 114 -32" />
                {[-110, -56, 0, 58, 114].map((px, i) => (
                  <circle key={i} cx={px} cy={i % 2 === 0 ? -35 : -57} r="3.5" fill="#ffe2a8" />
                ))}
              </g>
            )}
            <PlanetArc fill="#301e29" stroke="rgba(245, 190, 120, 0.36)" />
            <PenguinCharacter x={-44} y={24} scale={0.98} mood="happy" />
            <CatCharacter x={46} y={22} scale={1.02} mood="smiling_eyes" />
          </g>
        );

      case 'time_year':
      case 'time_months':
      case 'time_days':
      case 'time_hours':
      case 'time_minutes':
      case 'time_seconds':
        return (
          <g>
            {/* Astronomical time-scale visual */}
            {scene === 'time_year' && (
              <g>
                <ellipse cx="0" cy="-12" rx="148" ry="52" fill="none" stroke="#e9c173" strokeOpacity="0.42" strokeWidth="1.4" />
                <circle cx="0" cy="-42" r="14" fill="#f5c869" opacity="0.85" />
                <circle cx="148" cy="-12" r="6" fill="#7cb8f7" />
              </g>
            )}
            {scene === 'time_months' && (
              <g>
                {/* 7 visible lunar phases across an arc */}
                {[-144, -96, -48, 0, 48, 96, 144].map((mx, idx) => {
                  const my = -42 - Math.cos((idx - 3) * 0.45) * 26;
                  return (
                    <g key={idx} transform={`translate(${mx}, ${my})`}>
                      <circle cx="0" cy="0" r="9.5" fill="#f5dc9b" opacity="0.85" />
                      {idx !== 3 && (
                        <circle
                          cx={idx < 3 ? 4.5 : -4.5}
                          cy="0"
                          r="8.5"
                          fill="#121b33"
                        />
                      )}
                    </g>
                  );
                })}
              </g>
            )}
            {scene === 'time_days' && (
              <g>
                {/* Half sun / half crescent moon horizon */}
                <circle cx="-86" cy="-44" r="16" fill="#f3bd68" opacity="0.72" />
                <path d="M 96 -58 A 16 16 0 1 0 96 -28 A 12 12 0 1 1 96 -58 Z" fill="#dbe8ff" opacity="0.82" />
              </g>
            )}
            {(scene === 'time_hours' || scene === 'time_minutes' || scene === 'time_seconds') && (
              <g transform="translate(0, -64)">
                <circle cx="0" cy="0" r="38" fill="none" stroke="#e9c173" strokeOpacity="0.4" strokeWidth="1.4" />
                <circle cx="0" cy="0" r="31" fill="none" stroke="#e9c173" strokeOpacity="0.2" strokeDasharray="2 5" />
                <line x1="0" y1="0" x2="0" y2="-22" stroke="#f5d489" strokeWidth="2" strokeLinecap="round" />
                <line
                  x1="0"
                  y1="0"
                  x2={scene === 'time_seconds' ? 23 : 18}
                  y2={scene === 'time_seconds' ? -12 : 9}
                  stroke={scene === 'time_seconds' ? '#f4b57a' : '#8dc0ff'}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="2.8" fill="#ffe7ad" />
              </g>
            )}
            <PlanetArc fill="#15213d" />
            <PenguinCharacter
              x={-48}
              y={26}
              scale={0.94}
              mood={scene === 'time_minutes' ? 'longing' : scene === 'time_days' ? 'peaceful' : 'happy'}
            />
            <CatCharacter
              x={52}
              y={26}
              scale={0.94}
              dreamForm={scene === 'time_days' || scene === 'time_minutes'}
              mood={scene === 'time_seconds' ? 'smiling_eyes' : 'happy'}
            />
          </g>
        );

      case 'academic_journey':
        return (
          <g>
            {/* Glowing starry path showing her 1/2 milestone and his finish constellation */}
            <path
              d="M -170 46 Q 0 -18 170 46"
              fill="none"
              stroke="#f5c670"
              strokeWidth="1.8"
              strokeDasharray="5 5"
              opacity="0.65"
            />
            {/* Milestone lanterns */}
            <g transform="translate(-14, -4)">
              <circle cx="0" cy="0" r="16" fill="rgba(244, 181, 122, 0.16)" />
              <text x="0" y="5" textAnchor="middle" fill="#fce4b8" fontSize="13" fontFamily="JetBrains Mono, monospace">
                ½
              </text>
            </g>
            <g transform="translate(128, 12)">
              <circle cx="0" cy="0" r="16" fill="rgba(130, 188, 255, 0.18)" />
              <polygon points="0,-9 2.6,-3 9,-3 4,1 6,7 0,3.5 -6,7 -4,1 -9,-3 -2.6,-3" fill="#ffe49e" />
            </g>
            <PlanetArc fill="#212742" stroke="rgba(245, 194, 112, 0.36)" />
            <CatCharacter x={-48} y={24} scale={0.94} mood="happy" />
            <PenguinCharacter x={54} y={24} scale={0.94} mood="happy" prop="lantern" />
          </g>
        );

      case 'challenges_shield':
      case 'together_different':
      case 'question_storms':
        return (
          <g>
            {/* Protective golden starlight dome shielding both together */}
            <path
              d="M -112 72 A 112 108 0 0 1 112 72"
              fill="rgba(245, 198, 118, 0.08)"
              stroke="rgba(245, 206, 130, 0.45)"
              strokeWidth="1.6"
            />
            <PlanetArc fill="#1a263b" />
            <PenguinCharacter x={-36} y={26} scale={0.96} mood="happy" />
            <CatCharacter x={38} y={26} scale={0.96} mood={scene === 'together_different' ? 'smiling_eyes' : 'peaceful'} />
          </g>
        );

      case 'infinite_sum':
      case 'years_stepping':
      case 'certainty_heart':
        return (
          <g>
            {/* Luminous golden infinite summation & lemniscate constellation */}
            <g transform="translate(0, -48)">
              <path
                d="M -68 0 C -68 -24, -24 -24, 0 0 C 24 24, 68 24, 68 0 C 68 -24, 24 -24, 0 0 C -24 24, -68 24, -68 0 Z"
                fill="none"
                stroke="#f5ce74"
                strokeWidth="2"
                opacity="0.72"
              />
              {scene === 'infinite_sum' && (
                <text
                  x="0"
                  y="-30"
                  textAnchor="middle"
                  fill="#fce8b8"
                  fontSize="16"
                  fontFamily="Cormorant Garamond, serif"
                  fontStyle="italic"
                  opacity="0.9"
                >
                  ∑ n = 1 → ∞
                </text>
              )}
              <circle cx="-68" cy="0" r="3.5" fill="#8dc0ff" />
              <circle cx="68" cy="0" r="3.5" fill="#f4b57a" />
            </g>
            <PlanetArc fill="#151e3d" stroke="rgba(243, 203, 116, 0.42)" />
            <PenguinCharacter x={-36} y={26} scale={0.96} mood="happy" />
            <CatCharacter x={38} y={26} scale={0.96} mood="smiling_eyes" />
          </g>
        );

      case 'te_amo':
        return (
          <g>
            {/* Warm, quiet golden intimacy aura */}
            <circle cx="0" cy="14" r="108" fill="rgba(244, 190, 122, 0.12)" />
            <circle cx="0" cy="14" r="68" fill="rgba(244, 190, 122, 0.12)" />
            {/* Tiny floating golden heart constellation above their heads */}
            <path
              d="M 0 -64 C -6 -74, -20 -70, -16 -58 C -13 -48, 0 -41, 0 -41 C 0 -41, 13 -48, 16 -58 C 20 -70, 6 -74, 0 -64 Z"
              fill="#f5be78"
              opacity="0.9"
              className="animate-float-slow"
            />
            <PlanetArc fill="#2c1926" stroke="rgba(244, 190, 122, 0.45)" />
            {/* Snuggled right beside each other */}
            <PenguinCharacter x={-38} y={24} scale={0.98} mood="peaceful" />
            <CatCharacter x={40} y={24} scale={0.98} mood="smiling_eyes" />
          </g>
        );

      case 'feliz_ano_novo':
        return (
          <g>
            {/* Graceful celestial starbursts in the SVG foreground to complement canvas fireworks */}
            {[
              { x: -125, y: -62, c: '#f7cf73', r: 22 },
              { x: 118, y: -66, c: '#f5a97f', r: 25 },
              { x: 4, y: -86, c: '#9bc6f5', r: 18 },
            ].map((b, idx) => (
              <g key={idx} transform={`translate(${b.x}, ${b.y})`} className="animate-pulse-soft">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <line
                    key={deg}
                    x1="0"
                    y1="0"
                    x2={Math.cos((deg * Math.PI) / 180) * b.r}
                    y2={Math.sin((deg * Math.PI) / 180) * b.r}
                    stroke={b.c}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                ))}
                <circle cx="0" cy="0" r="3" fill="#fff8e0" />
              </g>
            ))}
            <PlanetArc fill="#162140" stroke="rgba(247, 207, 115, 0.48)" />
            <PenguinCharacter x={-40} y={24} scale={0.98} mood="happy" />
            <CatCharacter x={42} y={24} scale={0.98} mood="smiling_eyes" />
          </g>
        );

      default: {
        // Serene shared stargazing / horizon / future perspective scenes
        const isHorizon =
          scene === 'future_perspective' ||
          scene === 'future_with_you' ||
          scene === 'timeline_certainty' ||
          scene === 'conviction_bridge' ||
          scene === 'firmness_star' ||
          scene === 'our_year' ||
          scene === 'important_year' ||
          scene === 'first_year_rings' ||
          scene === 'conquests_peaks';

        return (
          <g>
            {isHorizon ? (
              <g>
                {/* Twin interlocking golden orbital rings or polar star */}
                <circle cx="-24" cy="-42" r="24" fill="none" stroke="#8dc0ff" strokeOpacity="0.45" strokeWidth="1.3" />
                <circle cx="24" cy="-42" r="24" fill="none" stroke="#f4b57a" strokeOpacity="0.5" strokeWidth="1.3" />
                <circle cx="0" cy="-42" r="3.5" fill="#fff2cc" />
              </g>
            ) : (
              <g opacity="0.55">
                {/* Observatory constellation arc */}
                <path
                  d="M -112 -46 Q 0 -84 112 -46"
                  fill="none"
                  stroke="#f0cd80"
                  strokeWidth="1.1"
                  strokeDasharray="3 6"
                />
                <circle cx="-72" cy="-60" r="2.8" fill="#ffe8b0" />
                <circle cx="0" cy="-66" r="3.4" fill="#ffe8b0" />
                <circle cx="72" cy="-60" r="2.8" fill="#ffe8b0" />
              </g>
            )}
            <PlanetArc fill="#17233f" />
            <PenguinCharacter
              x={-40}
              y={25}
              scale={0.96}
              mood={scene.startsWith('question_') ? 'gazing' : 'happy'}
            />
            <CatCharacter
              x={42}
              y={25}
              scale={0.96}
              mood={scene === 'mutual_support' || scene === 'our_year' ? 'smiling_eyes' : 'gazing'}
            />
          </g>
        );
      }
    }
  };

  return (
    <div
      key={scene}
      data-testid="scene-stage"
      data-scene={scene}
      className="w-full max-w-[540px] mx-auto animate-scene-in select-none pointer-events-none"
      aria-hidden="true"
    >
      <svg
        viewBox="-240 -128 480 264"
        className="w-full h-auto max-h-[265px] sm:max-h-[300px] md:max-h-[330px] overflow-visible"
        role="presentation"
      >
        {renderSceneContent()}
      </svg>
    </div>
  );
}
