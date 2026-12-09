export const WIDTH = 1080;
export const HEIGHT = 1920;
/** One square, in pixels: the board fills the width of the video. */
export const SQUARE = 135;
/** Where the board starts, from the top of the video. */
export const BOARD_TOP = 420;

export const COLORS = {
  background: '#14161a',
  light: '#e9edf2',
  dark: '#7b8fa6',
  lastMove: 'rgba(255, 214, 10, 0.45)',
  handle: '#9aa4b2',
};

/** Top-left corner of a square inside the board, with white at the bottom. */
export function squareXY(square: string): {x: number; y: number} {
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0);
  const rank = Number(square[1]);
  return {x: file * SQUARE, y: (8 - rank) * SQUARE};
}

export function isDark(square: string): boolean {
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0);
  return (file + Number(square[1])) % 2 === 1;
}
