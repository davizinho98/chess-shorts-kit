import {findMove, readGame, sliceGame} from './chess/game';
import {readScript, type Script} from './script';
import {buildTimeline, type Timeline} from './timeline';
import type {Classification, Game} from './types';

export type Video = {
  script: Script;
  game: Game;
  timeline: Timeline;
  /** classes[i] is the classification of move i of the video, if it has one. */
  classes: (Classification | undefined)[];
};

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Turns the text of script.json and game.pgn into everything the video needs. Errors say which file and field. */
export function loadVideo(scriptText: string, pgn: string): Video {
  let json: unknown;
  try {
    json = JSON.parse(scriptText);
  } catch (e) {
    throw new Error(`script.json: not valid JSON (${message(e)})`);
  }
  const script = readScript(json);

  let full: Game;
  try {
    full = readGame(pgn);
  } catch (e) {
    throw new Error(`game.pgn: ${message(e)}`);
  }
  if (full.moves.length === 0) throw new Error('game.pgn: no moves found');

  let game: Game;
  try {
    game = sliceGame(full, script.start);
  } catch (e) {
    throw new Error(`script.json "start": ${message(e)}`);
  }

  const classes: (Classification | undefined)[] = game.moves.map(() => undefined);
  for (const [ref, c] of Object.entries(script.classifications)) {
    try {
      classes[findMove(game.moves, ref)] = c;
    } catch (e) {
      const shown = `${game.moves[0].label} to ${game.moves[game.moves.length - 1].label}`;
      throw new Error(`script.json "classifications": ${message(e)} (the video shows ${shown})`);
    }
  }

  return {script, game, timeline: buildTimeline(game.moves.length, script), classes};
}
