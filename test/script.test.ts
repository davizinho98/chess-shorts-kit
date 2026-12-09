import {expect, test} from 'vitest';
import {readScript} from '../src/script';

test('fills the defaults', () => {
  const s = readScript({title: 'T', beats: {bpm: 100, offset: 0}});
  expect(s).toMatchObject({musicStart: 0, classifications: {}, endSeconds: 2, fps: 30});
});

test('names the field that is missing or wrong', () => {
  expect(() => readScript({beats: {bpm: 100, offset: 0}})).toThrow('script.json: "title" must be a text');
  expect(() => readScript({title: 'T'})).toThrow('script.json: "beats.bpm" must be a number greater than 0');
  expect(() => readScript({title: 'T', beats: {bpm: '100', offset: 0}})).toThrow('"beats.bpm"');
  expect(() => readScript({title: 'T', beats: {bpm: 100, offset: 0}, classifications: {'1. e4': 'genius'}}))
    .toThrow('script.json: "genius" is not a classification (use brilliant, great, best, mistake, blunder)');
});
