import {mkdtempSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {expect, test} from 'vitest';
import {missingFiles} from '../scripts/videoFolder';

test('missingFiles lists what the video folder lacks', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kit-'));
  writeFileSync(join(dir, 'game.pgn'), '1. e4');
  expect(missingFiles(dir)).toEqual(['script.json', 'music.mp3']);
});

test('missingFiles on a folder that does not exist lists all three', () => {
  expect(missingFiles(join(tmpdir(), 'kit-does-not-exist-123'))).toEqual(['game.pgn', 'script.json', 'music.mp3']);
});
