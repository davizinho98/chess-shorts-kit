import bB from './assets/pieces/cburnett/bB.svg';
import bK from './assets/pieces/cburnett/bK.svg';
import bN from './assets/pieces/cburnett/bN.svg';
import bP from './assets/pieces/cburnett/bP.svg';
import bQ from './assets/pieces/cburnett/bQ.svg';
import bR from './assets/pieces/cburnett/bR.svg';
import wB from './assets/pieces/cburnett/wB.svg';
import wK from './assets/pieces/cburnett/wK.svg';
import wN from './assets/pieces/cburnett/wN.svg';
import wP from './assets/pieces/cburnett/wP.svg';
import wQ from './assets/pieces/cburnett/wQ.svg';
import wR from './assets/pieces/cburnett/wR.svg';
import type {Color, PieceType} from './types';

// To use another piece set, drop 12 SVGs with the same names in a new folder and change these imports.
const IMAGES: Record<string, string> = {bB, bK, bN, bP, bQ, bR, wB, wK, wN, wP, wQ, wR};

export function pieceImage(color: Color, type: PieceType): string {
  return IMAGES[color + type.toUpperCase()];
}
