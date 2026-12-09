import {existsSync} from 'node:fs';
import {join} from 'node:path';

/** The three files every video folder needs. */
export const VIDEO_FILES = ['game.pgn', 'script.json', 'music.mp3'];

export function missingFiles(dir: string): string[] {
  return VIDEO_FILES.filter(f => !existsSync(join(dir, f)));
}
