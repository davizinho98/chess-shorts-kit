import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CLASSIFICATION_STYLE} from '../effects';
import {SQUARE, squareXY} from '../layout';
import type {Classification} from '../types';

const SIZE = 84;

/** The classification icon on the top-right corner of the square the piece landed on, popping in with a spring. */
export const MoveIcon: React.FC<{classification: Classification; square: string; land: number}> = ({
  classification,
  square,
  land,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {color, symbol} = CLASSIFICATION_STYLE[classification];
  const {x, y} = squareXY(square);
  const onEdge = square[0] === 'h';
  const pop = spring({frame: frame - land, fps, config: {damping: 11, stiffness: 180}});
  return (
    <div
      style={{
        position: 'absolute', zIndex: 3,
        left: onEdge ? x + SQUARE - SIZE : x + SQUARE - SIZE * 0.65,
        top: y - SIZE * 0.35,
        width: SIZE, height: SIZE, borderRadius: '50%', background: color,
        border: '5px solid white', boxSizing: 'border-box', boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontFamily: 'sans-serif', fontWeight: 900, fontSize: symbol === '★' ? 44 : 40,
        transform: `scale(${pop})`,
      }}
    >
      {symbol}
    </div>
  );
};
