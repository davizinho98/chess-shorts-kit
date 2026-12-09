import {AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame} from 'remotion';
import {Board} from './components/Board';
import {Piece} from './components/Piece';
import {Title} from './components/Title';
import {BOARD_TOP, COLORS, WIDTH, squareXY} from './layout';
import type {Video} from './load';
import {lastStarted, stateAt} from './timeline';
import type {BoardPiece} from './types';

export type ShortProps = Partial<Video> & {error?: string};

const ErrorScreen: React.FC<{message: string}> = ({message}) => (
  <AbsoluteFill style={{background: '#7a1010', color: 'white', padding: 80, justifyContent: 'center', fontFamily: 'sans-serif'}}>
    <div style={{fontSize: 56, fontWeight: 800, marginBottom: 40}}>Something is wrong in the video folder</div>
    <div style={{fontSize: 44, lineHeight: 1.35}}>{message}</div>
  </AbsoluteFill>
);

const ease = Easing.inOut(Easing.cubic);

export const Short: React.FC<ShortProps> = ({script, game, timeline, error}) => {
  const frame = useCurrentFrame();
  if (error || !script || !game || !timeline) {
    return <ErrorScreen message={error ?? 'script.json or game.pgn did not load.'} />;
  }

  const {pieces, moving} = stateAt(timeline, game, frame);
  const latest = lastStarted(timeline, frame);
  const lastMove = latest && game.moves[latest.index];

  // where a piece is drawn: its square, or on its way there while its move slides
  const position = (p: BoardPiece) => {
    const m = moving?.move;
    const path =
      m && p.id === m.pieceId ? {from: m.from, to: m.to}
      : m?.castle && p.id === m.castle.rookId ? m.castle
      : undefined;
    if (!path || !moving) return squareXY(p.square);
    const a = squareXY(path.from);
    const b = squareXY(path.to);
    const t = ease(moving.progress);
    return {x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t};
  };

  return (
    <AbsoluteFill style={{background: COLORS.background}}>
      <Audio src={staticFile('music.mp3')} trimBefore={Math.round(script.musicStart * script.fps)} />
      <Title title={script.title} handle={script.handle} />
      <div style={{position: 'absolute', top: BOARD_TOP, left: 0, width: WIDTH, height: WIDTH}}>
        <Board lastMove={lastMove && {from: lastMove.from, to: lastMove.to}}>
          {pieces.map(p => (
            <Piece key={p.id} color={p.color} type={p.type} {...position(p)} onTop={p.id === moving?.move.pieceId} />
          ))}
        </Board>
      </div>
    </AbsoluteFill>
  );
};
