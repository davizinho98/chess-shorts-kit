import {AbsoluteFill} from 'remotion';

export const Flash: React.FC<{opacity: number}> = ({opacity}) =>
  opacity > 0 ? <AbsoluteFill style={{background: 'white', opacity}} /> : null;
