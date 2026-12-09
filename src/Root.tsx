import {Composition, getRemotionEnvironment, staticFile, type CalculateMetadataFunction} from 'remotion';
import {HEIGHT, WIDTH} from './layout';
import {loadVideo} from './load';
import {Short, type ShortProps} from './Short';

async function readText(name: string): Promise<string> {
  const res = await fetch(staticFile(name));
  if (!res.ok) throw new Error(`${name} is missing from the video folder`);
  return res.text();
}

// Reads the video folder (passed as --public-dir) and sizes the composition to the game and the beats.
const calculateMetadata: CalculateMetadataFunction<ShortProps> = async () => {
  try {
    const video = loadVideo(await readText('script.json'), await readText('game.pgn'));
    return {fps: video.script.fps, durationInFrames: video.timeline.durationInFrames, props: video};
  } catch (e) {
    // when rendering, stop with the message; in the Studio, show it on screen
    if (getRemotionEnvironment().isRendering) throw e;
    return {fps: 30, durationInFrames: 90, props: {error: e instanceof Error ? e.message : String(e)}};
  }
};

export const Root: React.FC = () => (
  <Composition
    id="Short"
    component={Short}
    width={WIDTH}
    height={HEIGHT}
    fps={30}
    durationInFrames={300}
    defaultProps={{} as ShortProps}
    calculateMetadata={calculateMetadata}
  />
);
