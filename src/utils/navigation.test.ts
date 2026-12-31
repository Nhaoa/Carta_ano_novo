import test from 'node:test';
import assert from 'node:assert/strict';
import { LETTER_LINES } from '../data/letterData';
import {
  COVER_STEP,
  LAST_STEP,
  TOTAL_LINES,
  canGoBack,
  canGoNext,
  clampStep,
  getNextStep,
  getPaletteForStep,
  getPrevStep,
  getProgressRatio,
  hexToRgb,
  lerpColor,
  parseInitialStep,
} from './navigation';

test('letter contains all 63 verbatim lines in exact order', () => {
  assert.equal(LETTER_LINES.length, 63);
  assert.equal(TOTAL_LINES, 63);
  assert.equal(LETTER_LINES[0].text, 'Estava com saudades das cartas?');
  assert.equal(LETTER_LINES[1].text, 'Eu estava com saudades de escrever.');
  assert.equal(LETTER_LINES[9].text, 'Lagrimejei enquanto escrevia.');
  assert.equal(
    LETTER_LINES[17].text,
    'Me enrolei mais do que os cachos do seu cabelo, que tanto amo.'
  );
  assert.equal(
    LETTER_LINES[21].text,
    'Se fosse uma das duas, tenho certeza de que pintaria o seu avião de vermelho.'
  );
  assert.equal(
    LETTER_LINES[22].text,
    'Eu me dedicaria — só para acrescentar — aos detalhes amarelos.'
  );
  assert.equal(
    LETTER_LINES[27].text,
    'Com ETs de todo tipo: cristão, bandido, drogado, maconheiro, festeiro e o que mais tivermos de ideia para completar o jardim.'
  );
  assert.equal(
    LETTER_LINES[60].text,
    'Quero você em cada ano, como uma soma até o infinito na minha vida.'
  );
  assert.equal(LETTER_LINES[61].text, 'Te amo.');
  assert.equal(LETTER_LINES[62].text, 'Feliz Ano Novo.');

  for (let i = 0; i < LETTER_LINES.length; i++) {
    assert.equal(LETTER_LINES[i].index, i);
    assert.ok(LETTER_LINES[i].scene.length > 0);
    assert.ok(LETTER_LINES[i].palette.top.startsWith('#'));
  }
});

test('navigation clamping and bounds behave predictably', () => {
  assert.equal(clampStep(-99), COVER_STEP);
  assert.equal(clampStep(999), LAST_STEP);
  assert.equal(clampStep(12.9), 12);
  assert.equal(canGoBack(COVER_STEP), false);
  assert.equal(canGoBack(0), true);
  assert.equal(canGoNext(0), true);
  assert.equal(canGoNext(LAST_STEP), false);
  assert.equal(getNextStep(COVER_STEP), 0);
  assert.equal(getNextStep(LAST_STEP), LAST_STEP);
  assert.equal(getPrevStep(0), COVER_STEP);
  assert.equal(getPrevStep(COVER_STEP), COVER_STEP);
});

test('URL query parsing supports autostart and direct line indexing', () => {
  assert.equal(parseInitialStep(''), COVER_STEP);
  assert.equal(parseInitialStep('?autostart=1'), 0);
  assert.equal(parseInitialStep('?line=1'), 0);
  assert.equal(parseInitialStep('?line=28'), 27);
  assert.equal(parseInitialStep('?line=63'), 62);
  assert.equal(parseInitialStep('?line=999'), COVER_STEP);
  assert.equal(parseInitialStep('?line=0'), COVER_STEP);
});

test('progress ratio and color interpolation work smoothly', () => {
  assert.equal(getProgressRatio(COVER_STEP), 0);
  assert.equal(getProgressRatio(LAST_STEP), 1);
  assert.ok(getProgressRatio(0) > 0 && getProgressRatio(0) < 0.05);

  const p = getPaletteForStep(27);
  assert.equal(p.top, '#071419');

  const rgbA = hexToRgb('#000000');
  const rgbB = hexToRgb('#ffffff');
  assert.deepEqual(lerpColor(rgbA, rgbB, 0.5), [127.5, 127.5, 127.5]);
});
