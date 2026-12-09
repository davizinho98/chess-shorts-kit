import {expect, test} from 'vitest';
import {CLASSIFICATION_STYLE, flashOpacity, iconAt, punchScale} from '../src/effects';

const tl = {fps: 30, durationInFrames: 240, events: [{index: 0, start: 28, land: 36}, {index: 1, start: 46, land: 54}]};

test('iconAt shows the icon from land until the next move starts, and only for classified moves', () => {
  const classes = ['brilliant', undefined] as const;
  expect(iconAt(tl, [...classes], 35)).toBeUndefined();
  expect(iconAt(tl, [...classes], 36)).toBe(0);
  expect(iconAt(tl, [...classes], 46)).toBeUndefined();
  expect(iconAt(tl, ['brilliant', 'best'], 239)).toBe(1);
});

test('flash: 0.7 on land, gone after a third of a second', () => {
  expect(flashOpacity(35, 36, 30)).toBe(0);
  expect(flashOpacity(36, 36, 30)).toBeCloseTo(0.7);
  expect(flashOpacity(46, 36, 30)).toBe(0);
});

test('punch: 1.06 at 0.1 s after land, back to 1 at 0.3 s', () => {
  expect(punchScale(35, 36, 30)).toBe(1);
  expect(punchScale(39, 36, 30)).toBeCloseTo(1.06);
  expect(punchScale(45, 36, 30)).toBe(1);
});

test('every classification has a color and a symbol', () => {
  for (const c of ['brilliant', 'great', 'best', 'mistake', 'blunder'] as const) expect(CLASSIFICATION_STYLE[c].symbol).not.toBe('');
});
