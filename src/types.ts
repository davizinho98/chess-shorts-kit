export type Color = 'w' | 'b';
export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type Classification = 'brilliant' | 'great' | 'best' | 'mistake' | 'blunder';

/** A piece on the board. `id` is the square it started the game on, so it stays the same piece while it moves. */
export interface BoardPiece {
  id: string;
  color: Color;
  type: PieceType;
  square: string;
}

export interface Move {
  /** How the move is written in the script: "16. Qb8+" (white) or "16... Nxb8" (black). */
  label: string;
  san: string;
  color: Color;
  from: string;
  to: string;
  pieceId: string;
  capturedId?: string;
  /** On castling, the rook moves too. */
  castle?: {rookId: string; from: string; to: string};
  promotion?: PieceType;
  /** Every piece on the board after this move. */
  piecesAfter: BoardPiece[];
}

export interface Game {
  /** The position before the first move. */
  initial: BoardPiece[];
  moves: Move[];
}
