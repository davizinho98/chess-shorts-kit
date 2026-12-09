import {COLORS, SQUARE, isDark, squareXY} from '../layout';

const FILES = 'abcdefgh';
const SQUARES = [...FILES].flatMap(f => [1, 2, 3, 4, 5, 6, 7, 8].map(r => f + r));

const Square: React.FC<{square: string; color: string}> = ({square, color}) => {
  const {x, y} = squareXY(square);
  return <div style={{position: 'absolute', left: x, top: y, width: SQUARE, height: SQUARE, background: color}} />;
};

/** The 64 squares, the last move's squares painted, and whatever is drawn on top (the pieces). */
export const Board: React.FC<{lastMove?: {from: string; to: string; toColor?: string}; children?: React.ReactNode}> = ({
  lastMove,
  children,
}) => (
  <div style={{position: 'absolute', inset: 0}}>
    {SQUARES.map(sq => (
      <Square key={sq} square={sq} color={isDark(sq) ? COLORS.dark : COLORS.light} />
    ))}
    {lastMove && <Square square={lastMove.from} color={COLORS.lastMove} />}
    {lastMove && <Square square={lastMove.to} color={lastMove.toColor ?? COLORS.lastMove} />}
    {children}
  </div>
);
