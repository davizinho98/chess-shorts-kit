import {lastStarted, type Timeline} from './timeline';
import type {Classification} from './types';

/** The icon of each classification: a colored circle with a white symbol. */
export const CLASSIFICATION_STYLE: Record<Classification, {color: string; symbol: string}> = {
  brilliant: {color: '#22b8b0', symbol: '!!'},
  great: {color: '#5b8fd1', symbol: '!'},
  best: {color: '#7fb24a', symbol: '★'},
  mistake: {color: '#f5a142', symbol: '?'},
  blunder: {color: '#e5482f', symbol: '??'},
};

const FLASH_PEAK = 0.7;
const FLASH_SECONDS = 0.33;
const PUNCH_SCALE = 1.06;
const PUNCH_PEAK_SECONDS = 0.1;
const PUNCH_SECONDS = 0.3;

/** The move whose icon is on screen: from its land until the next move starts. Only classified moves have one. */
export function iconAt(tl: Timeline, classes: (Classification | undefined)[], frame: number): number | undefined {
  const ev = lastStarted(tl, frame);
  if (!ev || frame < ev.land || !classes[ev.index]) return undefined;
  return ev.index;
}

/** White flash over the screen when a brilliant move lands: 0.7, fading to 0 in a third of a second. */
export function flashOpacity(frame: number, land: number, fps: number): number {
  const length = Math.round(FLASH_SECONDS * fps);
  if (frame < land || frame >= land + length) return 0;
  return FLASH_PEAK * (1 - (frame - land) / length);
}

/** Quick zoom on the board when a brilliant move lands: up to 1.06 and back to 1 in 0.3 s. */
export function punchScale(frame: number, land: number, fps: number): number {
  const peak = land + Math.round(PUNCH_PEAK_SECONDS * fps);
  const end = land + Math.round(PUNCH_SECONDS * fps);
  if (frame <= land || frame >= end) return 1;
  const t = frame <= peak ? (frame - land) / (peak - land) : (end - frame) / (end - peak);
  return 1 + (PUNCH_SCALE - 1) * t;
}
