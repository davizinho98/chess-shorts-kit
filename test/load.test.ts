import {expect, test} from 'vitest';
import {loadVideo} from '../src/load';

const OPERA = '[Event "Paris"]\n[Result "1-0"]\n\n1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8# 1-0';
const base = {title: 'T', start: '13. Rxd7', beats: {bpm: 100, offset: 0}};
const script = (o = {}) => JSON.stringify({...base, ...o});

test('loads the demo: sliced from start, classifications by move index, timeline', () => {
  const v = loadVideo(script({classifications: {'16. Qb8+': 'brilliant', '17. Rd8': 'best'}}), OPERA);
  expect(v.game.moves).toHaveLength(9);
  expect(v.classes).toEqual([undefined, undefined, undefined, undefined, undefined, undefined, 'brilliant', undefined, 'best']);
  expect(v.timeline.durationInFrames).toBe(240);
});

test('a move that is not in the video names the field and the move', () => {
  expect(() => loadVideo(script({start: '13. Rxd8'}), OPERA)).toThrow('script.json "start": Move not found: 13. Rxd8');
  expect(() => loadVideo(script({classifications: {'2. Nf3': 'best'}}), OPERA))
    .toThrow('script.json "classifications": Move not found: 2. Nf3');
});

test('broken files say which file is broken', () => {
  expect(() => loadVideo('{"title": ', OPERA)).toThrow('script.json: not valid JSON');
  expect(() => loadVideo(script(), '1. e4 e5 2. Kz9')).toThrow('game.pgn: ');
  expect(() => loadVideo(script({start: undefined}), '[Event "x"]\n\n*')).toThrow('game.pgn: no moves found');
});
