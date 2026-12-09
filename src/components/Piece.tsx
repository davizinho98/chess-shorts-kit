import {Img} from 'remotion';
import {SQUARE} from '../layout';
import {pieceImage} from '../pieces';
import type {Color, PieceType} from '../types';

export const Piece: React.FC<{color: Color; type: PieceType; x: number; y: number; onTop?: boolean; glow?: string}> = ({
  color,
  type,
  x,
  y,
  onTop,
  glow,
}) => (
  <Img
    src={pieceImage(color, type)}
    style={{
      position: 'absolute', left: x, top: y, width: SQUARE, height: SQUARE, zIndex: onTop ? 2 : 1,
      filter: glow ? `drop-shadow(0 0 18px ${glow}) drop-shadow(0 0 8px ${glow})` : undefined,
    }}
  />
);
