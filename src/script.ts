import type {Classification} from './types';

/** What `videos/<name>/script.json` holds, with the defaults filled in. */
export interface Script {
  title: string;
  handle?: string;
  /** The first move shown, as written in the PGN ("13. Rxd7"). Without it, the whole game. */
  start?: string;
  /** The music's beat grid: `bpm` beats per minute, the first beat `offset` seconds into the song. */
  beats: {bpm: number; offset: number};
  /** Where the video starts inside the song, in seconds. */
  musicStart: number;
  classifications: Record<string, Classification>;
  /** How long the last position stays on screen after the last move. */
  endSeconds: number;
  fps: number;
}

export const CLASSIFICATIONS: Classification[] = ['brilliant', 'great', 'best', 'mistake', 'blunder'];
const FPS_OPTIONS = [24, 25, 30, 60];

const fail = (message: string): never => {
  throw new Error('script.json: ' + message);
};
const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

function optionalNumber(o: Record<string, unknown>, key: string, name: string, fallback: number): number {
  if (o[key] === undefined) return fallback;
  if (!isNumber(o[key])) fail(`"${name}" must be a number`);
  return o[key] as number;
}

function optionalTime(o: Record<string, unknown>, key: string, fallback: number): number {
  const v = optionalNumber(o, key, key, fallback);
  if (v < 0) fail(`"${key}" must be 0 or more`);
  return v;
}

/** Checks the parsed script.json and fills the defaults. Throws an Error naming the field that is wrong. */
export function readScript(json: unknown): Script {
  if (typeof json !== 'object' || json === null || Array.isArray(json)) fail('must be an object { ... }');
  const o = json as Record<string, unknown>;

  if (!isText(o.title)) fail('"title" must be a text');
  if (o.handle !== undefined && typeof o.handle !== 'string') fail('"handle" must be a text');
  if (o.start !== undefined && !isText(o.start)) fail('"start" must be a move, like "13. Rxd7"');

  const beats = (typeof o.beats === 'object' && o.beats !== null ? o.beats : {}) as Record<string, unknown>;
  if (!isNumber(beats.bpm) || beats.bpm <= 0) fail('"beats.bpm" must be a number greater than 0');
  const offset = optionalNumber(beats, 'offset', 'beats.offset', 0);

  const classifications: Record<string, Classification> = {};
  if (o.classifications !== undefined) {
    if (typeof o.classifications !== 'object' || o.classifications === null) fail('"classifications" must be an object { "move": "brilliant" }');
    for (const [move, c] of Object.entries(o.classifications as Record<string, unknown>)) {
      if (!CLASSIFICATIONS.includes(c as Classification)) {
        fail(`"${String(c)}" is not a classification (use ${CLASSIFICATIONS.join(', ')})`);
      }
      classifications[move] = c as Classification;
    }
  }

  const fps = optionalNumber(o, 'fps', 'fps', 30);
  if (!FPS_OPTIONS.includes(fps)) fail('"fps" must be 24, 25, 30 or 60');

  return {
    title: o.title as string,
    handle: o.handle as string | undefined,
    start: o.start as string | undefined,
    beats: {bpm: beats.bpm as number, offset},
    musicStart: optionalTime(o, 'musicStart', 0),
    classifications,
    endSeconds: optionalTime(o, 'endSeconds', 2),
    fps,
  };
}
