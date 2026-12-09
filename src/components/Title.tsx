import {COLORS} from '../layout';

const FONT = "'Arial Black', 'Arial', sans-serif";

export const Title: React.FC<{title: string; handle?: string}> = ({title, handle}) => (
  <>
    <div
      style={{
        position: 'absolute', top: 250, left: 40, right: 40, textAlign: 'center',
        fontFamily: FONT, fontWeight: 900, fontSize: 64, lineHeight: 1.1, color: 'white',
      }}
    >
      {title}
    </div>
    {handle && (
      <div
        style={{
          position: 'absolute', top: 1600, left: 0, right: 0, textAlign: 'center',
          fontFamily: FONT, fontWeight: 700, fontSize: 36, color: COLORS.handle,
        }}
      >
        {handle}
      </div>
    )}
  </>
);
