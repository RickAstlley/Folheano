import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {TableScene} from '../three/Table3D';
import {f, lin} from '../../lib/anim';
import {M} from '../marks';

export const S7Domingo: React.FC<{dur: number; start: number}> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const dimAt = f(M.decidirEnd - start) - 4;
  const black = lin(frame, [dimAt, dur - 2], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#0B0A12'}}>
      <ThreeCanvas width={1080} height={1920} camera={{fov: 42, position: [0, 1, 2.3]}} gl={{antialias: true}}>
        <TableScene dur={dur} dimAt={dimAt} />
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 40%, rgba(5,5,15,0.6) 100%)'}} />
      <AbsoluteFill style={{background: '#05050F', opacity: black}} />
    </AbsoluteFill>
  );
};
