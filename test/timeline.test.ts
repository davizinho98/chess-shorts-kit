import {expect, test} from 'vitest';
import {readGame} from '../src/chess/game';
import {readScript} from '../src/script';
import {buildTimeline, lastStarted, moveProgress, stateAt} from '../src/timeline';

const s = (o = {}) => readScript({title: 'T', beats: {bpm: 100, offset: 0}, ...o});

test('demo grid: 100 bpm, first land at 1.2 s (36 f), then every 18 frames', () => {
  const tl = buildTimeline(9, s());
  expect(tl.events.map(e => e.land)).toEqual([36, 54, 72, 90, 108, 126, 144, 162, 180]);
  expect(tl.events[0].start).toBe(28);
  expect(tl.durationInFrames).toBe(240);
});

test('musicStart moves the grid: offset 0.3, musicStart 2, 60 bpm → first land at 1.3 s', () => {
  expect(buildTimeline(1, s({beats: {bpm: 60, offset: 0.3}, musicStart: 2})).events[0].land).toBe(39);
});

test('fast beats never overlap: each move starts at or after the previous land', () => {
  const tl = buildTimeline(5, s({beats: {bpm: 300, offset: 0}}));
  tl.events.slice(1).forEach((e, i) => expect(e.start).toBeGreaterThanOrEqual(tl.events[i].land));
});

test('60 fps and endSeconds are respected', () => {
  const tl = buildTimeline(1, s({fps: 60, endSeconds: 3}));
  expect(tl.events[0].land).toBe(72);
  expect(tl.durationInFrames).toBe(72 + 180);
});

test('moveProgress is 0 before start, 0.5 halfway, 1 from land on', () => {
  const ev = {index: 0, start: 10, land: 20};
  expect([moveProgress(ev, 5), moveProgress(ev, 15), moveProgress(ev, 25)]).toEqual([0, 0.5, 1]);
});

test('stateAt: initial before, moving during, piecesAfter after', () => {
  const g = readGame('1. e4 e5');
  const tl = buildTimeline(2, s());
  expect(stateAt(tl, g, 0).pieces).toBe(g.initial);
  const mid = stateAt(tl, g, 50);
  expect(mid.moving?.move.label).toBe('1... e5');
  expect(mid.pieces).toBe(g.moves[0].piecesAfter);
  expect(stateAt(tl, g, 999).pieces).toBe(g.moves[1].piecesAfter);
});

test('lastStarted is the latest move that has started by this frame', () => {
  const tl = buildTimeline(2, s());
  expect(lastStarted(tl, 27)).toBeUndefined();
  expect(lastStarted(tl, 28)?.index).toBe(0);
  expect(lastStarted(tl, 999)?.index).toBe(1);
});

test('endSeconds 0 still shows the last move landed', () => {
  const tl = buildTimeline(2, s({endSeconds: 0}));
  expect(tl.durationInFrames - 1).toBeGreaterThanOrEqual(tl.events[1].land);
});
