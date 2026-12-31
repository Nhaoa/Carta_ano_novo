import { LETTER_LINES, PALETTES, type ScenePalette } from '../data/letterData';

/**
 * Step index:
 * -1 = Cover screen ("Carta de Fim de Ano")
 *  0 .. LETTER_LINES.length - 1 = Letter lines 1..63
 */
export const COVER_STEP = -1;
export const TOTAL_LINES = LETTER_LINES.length;
export const LAST_STEP = TOTAL_LINES - 1;

export function clampStep(step: number): number {
  if (!Number.isFinite(step)) return COVER_STEP;
  return Math.max(COVER_STEP, Math.min(LAST_STEP, Math.trunc(step)));
}

export function getNextStep(current: number): number {
  return clampStep(current + 1);
}

export function getPrevStep(current: number): number {
  return clampStep(current - 1);
}

export function canGoBack(current: number): boolean {
  return current > COVER_STEP;
}

export function canGoNext(current: number): boolean {
  return current < LAST_STEP;
}

/**
 * Parses URL query parameters:
 * - ?line=N (1-indexed, e.g., ?line=28 opens line 28)
 * - ?autostart=1 opens directly on line 1 (index 0)
 * - Default returns COVER_STEP (-1)
 */
export function parseInitialStep(search: string): number {
  const params = new URLSearchParams(search);
  const lineParam = params.get('line');
  if (lineParam !== null) {
    const parsed = Number.parseInt(lineParam, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= TOTAL_LINES) {
      return parsed - 1;
    }
  }
  const autostart = params.get('autostart');
  if (autostart === '1' || autostart === 'true') {
    return 0;
  }
  return COVER_STEP;
}

export function getProgressRatio(step: number): number {
  if (step < 0) return 0;
  if (TOTAL_LINES <= 1) return 1;
  return Math.min(1, Math.max(0, (step + 1) / TOTAL_LINES));
}

export function getPaletteForStep(step: number): ScenePalette {
  if (step < 0 || step >= TOTAL_LINES) {
    return PALETTES.midnightLetter;
  }
  return LETTER_LINES[step].palette;
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = Number.parseInt(clean, 16);
  if (Number.isNaN(num)) return [10, 14, 28];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function lerpColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * clamped,
    a[1] + (b[1] - a[1]) * clamped,
    a[2] + (b[2] - a[2]) * clamped,
  ];
}
