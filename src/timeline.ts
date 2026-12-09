import type {Script} from './script';
import type {BoardPiece, Game, Move} from './types';

/** The opening position stays on screen at least this long before the first move lands. */
export const MIN_INTRO_SECONDS = 1;
/** How long a piece takes to slide to its square. */
export const SLIDE_SECONDS = 0.25;

/** One move on the video's clock, in frames: the piece leaves at `start` and lands at `land`, on a beat. */
export interface MoveEvent {
  index: number;
  start: number;
  land: number;
}

export interface Timeline {
  fps: number;
  events: MoveEvent[];
  durationInFrames: number;
}

/** Puts move i on the i-th beat that comes at least MIN_INTRO_SECONDS into the video. */
export function buildTimeline(moveCount: number, script: Script): Timeline {
  const {fps} = script;
  const {bpm, offset} = script.beats;
  const beatSeconds = 60 / bpm;
  const slide = Math.round(SLIDE_SECONDS * fps);

  // first beat k (music time offset + k * beatSeconds) that falls at or after MIN_INTRO_SECONDS of video
  let k = Math.max(0, Math.ceil((MIN_INTRO_SECONDS + script.musicStart - offset) / beatSeconds - 1e-9));
  const events: MoveEvent[] = [];
  let previousLand = 0;
  for (let index = 0; index < moveCount; index++, k++) {
    const seconds = offset + k * beatSeconds - script.musicStart;
    // beats closer than one frame would land together: keep at least one frame between moves
    const land = Math.max(Math.round(seconds * fps), previousLand + 1);
    events.push({index, start: Math.max(land - slide, previousLand), land});
    previousLand = land;
  }
  const lastLand = events.length ? previousLand : Math.round(MIN_INTRO_SECONDS * fps);
  // at least one frame after the last land, so the last move is seen landed even with endSeconds 0
  return {fps, events, durationInFrames: Math.max(lastLand + 1, lastLand + Math.round(script.endSeconds * fps))};
}

/** How far the piece has slid: 0 before `start`, 1 from `land` on. */
export function moveProgress(ev: MoveEvent, frame: number): number {
  if (frame >= ev.land) return 1;
  if (frame <= ev.start) return 0;
  return (frame - ev.start) / (ev.land - ev.start);
}

/** The latest move whose piece has started sliding by `frame`. */
export function lastStarted(tl: Timeline, frame: number): MoveEvent | undefined {
  let current: MoveEvent | undefined;
  for (const ev of tl.events) {
    if (ev.start > frame) break;
    current = ev;
  }
  return current;
}

/** The pieces at rest on `frame`, plus the move that is sliding, if any. */
export function stateAt(
  tl: Timeline,
  game: Game,
  frame: number,
): {pieces: BoardPiece[]; moving?: {move: Move; event: MoveEvent; progress: number}} {
  const current = lastStarted(tl, frame);
  if (!current) return {pieces: game.initial};
  const i = current.index;
  if (frame >= current.land) return {pieces: game.moves[i].piecesAfter};
  return {
    pieces: i === 0 ? game.initial : game.moves[i - 1].piecesAfter,
    moving: {move: game.moves[i], event: current, progress: moveProgress(current, frame)},
  };
}
