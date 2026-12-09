import {Chess} from 'chess.js';
import type {BoardPiece, Game, Move, PieceType} from '../types';

/** Where the rook goes when the king castles, by the king's target square. */
const CASTLE_ROOK: Record<string, {from: string; to: string}> = {
  g1: {from: 'h1', to: 'f1'}, c1: {from: 'a1', to: 'd1'},
  g8: {from: 'h8', to: 'f8'}, c8: {from: 'a8', to: 'd8'},
};

function piecesOf(chess: Chess): BoardPiece[] {
  const pieces: BoardPiece[] = [];
  for (const row of chess.board()) {
    for (const p of row) if (p) pieces.push({id: p.square, color: p.color, type: p.type, square: p.square});
  }
  return pieces;
}

/** Reads the main line of a PGN (headers, comments and variations are fine) and follows every piece by its id. */
export function readGame(pgn: string): Game {
  const chess = new Chess();
  chess.loadPgn(pgn);
  const history = chess.history({verbose: true});
  const initial = piecesOf(new Chess(history[0]?.before ?? chess.fen()));

  const byId = new Map(initial.map(p => [p.id, {...p}]));
  const idAt = new Map(initial.map(p => [p.square, p.id]));
  const take = (square: string) => {
    const id = idAt.get(square);
    if (id) { idAt.delete(square); byId.delete(id); }
    return id;
  };
  const place = (id: string, from: string, to: string) => {
    idAt.delete(from);
    idAt.set(to, id);
    byId.get(id)!.square = to;
  };

  const moves: Move[] = history.map(m => {
    const pieceId = idAt.get(m.from)!;
    // en passant: the captured pawn is beside the moving pawn, not on the target square
    const capturedId = m.flags.includes('e') ? take(m.to[0] + m.from[1]) : m.captured ? take(m.to) : undefined;
    place(pieceId, m.from, m.to);
    if (m.promotion) byId.get(pieceId)!.type = m.promotion as PieceType;
    let castle: Move['castle'];
    if (m.flags.includes('k') || m.flags.includes('q')) {
      const rook = CASTLE_ROOK[m.to];
      const rookId = idAt.get(rook.from)!;
      place(rookId, rook.from, rook.to);
      castle = {rookId, from: rook.from, to: rook.to};
    }
    const number = m.before.split(' ')[5];
    return {
      label: m.color === 'w' ? `${number}. ${m.san}` : `${number}... ${m.san}`,
      san: m.san, color: m.color, from: m.from, to: m.to, pieceId, capturedId, castle,
      promotion: m.promotion as PieceType | undefined,
      piecesAfter: [...byId.values()].map(p => ({...p})),
    };
  });
  return {initial, moves};
}

const normalize = (ref: string) => ref.replace(/[+#!?\s]/g, '');

/** Index of the move written as `ref` ("16. Qb8+", "16. Qb8" or "16...Nxb8" all work). */
export function findMove(moves: Move[], ref: string): number {
  const i = moves.findIndex(m => normalize(m.label) === normalize(ref));
  if (i < 0) throw new Error('Move not found: ' + ref);
  return i;
}

/** The game from the move `start` on, opening on the position before it. Without `start`, the whole game. */
export function sliceGame(game: Game, start?: string): Game {
  if (!start) return game;
  const i = findMove(game.moves, start);
  return {initial: i === 0 ? game.initial : game.moves[i - 1].piecesAfter, moves: game.moves.slice(i)};
}
