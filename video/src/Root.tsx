import {Composition} from 'remotion';
import {EP01} from './ep01/EP01';
import timeline from './ep01/timeline.json';
import {Sheet} from './Sheet';

export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="Sheet" component={Sheet} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition
    id="EP01"
    component={EP01}
    durationInFrames={timeline.durationInFrames}
    fps={timeline.fps}
    width={1080}
    height={1920}
  />
  </>
);
