import {expect, test} from 'vitest';
import {BOARD_TOP, SQUARE, isDark, squareXY} from '../src/layout';

test('white plays up the screen: a1 is bottom-left, h8 is top-right, 135 px squares under the title', () => {
  expect(SQUARE * 8).toBe(1080);
  expect(BOARD_TOP).toBe(420);
  expect(squareXY('a1')).toEqual({x: 0, y: 945});
  expect(squareXY('h8')).toEqual({x: 945, y: 0});
  expect(squareXY('d7')).toEqual({x: 405, y: 135});
});

test('a1 and h8 are dark squares, h1 and a8 are light', () => {
  expect([isDark('a1'), isDark('h8'), isDark('h1'), isDark('a8')]).toEqual([true, true, false, false]);
});
