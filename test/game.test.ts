import {expect, test} from 'vitest';
import {findMove, readGame, sliceGame} from '../src/chess/game';

const OPERA = '1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#';

test('labels and ids: white "1. e4", black "1... e5", the piece id is its starting square', () => {
  const g = readGame('1. e4 e5 2. Nf3');
  expect(g.moves.map(m => m.label)).toEqual(['1. e4', '1... e5', '2. Nf3']);
  expect(g.moves[2].pieceId).toBe('g1');
  expect(g.initial).toHaveLength(32);
});

test('capture keeps the id of the captured piece', () => {
  expect(readGame('1. e4 d5 2. exd5').moves[2].capturedId).toBe('d7');
});

test('en passant removes the pawn behind the target square', () => {
  const m = readGame('1. e4 a6 2. e5 d5 3. exd6').moves[4];
  expect(m.capturedId).toBe('d7');
  expect(m.piecesAfter.some(p => p.id === 'd7')).toBe(false);
});

test('castling moves the rook too', () => {
  const m = readGame('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O').moves[6];
  expect(m.pieceId).toBe('e1');
  expect(m.castle).toEqual({rookId: 'h1', from: 'h1', to: 'f1'});
});

test('promotion keeps the pawn id and changes its type', () => {
  const m = readGame('1. h4 g5 2. hxg5 h6 3. gxh6 Bg7 4. hxg7 Nf6 5. gxh8=Q').moves[8];
  expect(m.label).toBe('5. gxh8=Q+');
  expect(m.promotion).toBe('q');
  expect(m.capturedId).toBe('h8');
  expect(m.piecesAfter.find(p => p.id === 'h2')).toMatchObject({type: 'q', square: 'h8'});
});

test('a real PGN with headers, comments, variations, NAGs and result reads the main line', () => {
  const g = readGame('[Event "Test"]\n[Result "1-0"]\n\n1. e4 {best by test} e5 $1 2. Nf3 (2. Bc4 Nf6) Nc6 1-0');
  expect(g.moves.map(m => m.san)).toEqual(['e4', 'e5', 'Nf3', 'Nc6']);
});

test('findMove ignores check and annotation signs and names the ref it cannot find', () => {
  const g = readGame(OPERA);
  expect(findMove(g.moves, '16. Qb8')).toBe(30);
  expect(findMove(g.moves, '16. Qb8+!!')).toBe(30);
  expect(findMove(g.moves, '16...Nxb8')).toBe(31);
  expect(() => findMove(g.moves, '9. Kz9')).toThrow('Move not found: 9. Kz9');
});

test('sliceGame starts at the given move, from the position before it', () => {
  const s = sliceGame(readGame(OPERA), '13. Rxd7');
  expect(s.moves).toHaveLength(9);
  expect(s.moves[0].label).toBe('13. Rxd7');
  expect(s.moves[8].label).toBe('17. Rd8#');
  expect(s.initial.find(p => p.square === 'd7')).toMatchObject({id: 'b8', type: 'n', color: 'b'});
  expect(sliceGame(readGame(OPERA)).moves).toHaveLength(33);
});
