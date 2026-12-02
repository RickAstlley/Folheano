import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {PhoneScene} from '../three/Phone3D';
import {f, lin, rand} from '../../lib/anim';
import {D} from '../marks';

export const S3Saldo: React.FC<{dur: number; start: number}> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const cs = f(D.counterStart - start);
  const ce = f(D.counterEnd - start);
  const flash = lin(frame, [ce, ce + 2, ce + 10], [0, 0.35, 0]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1C2550 0%, #0A0B1A 70%)'}}>
      {/* bokeh ao fundo */}
      <svg width={1080} height={1920} style={{position: 'absolute', filter: 'blur(14px)'}}>
        {Array.from({length: 18}).map((_, i) => (
          <circle key={i} cx={rand(i) * 1080 + Math.sin((frame + i * 20) / 60) * 20} cy={rand(i + 9) * 1920} r={30 + rand(i + 3) * 70} fill={i % 3 ? '#3B5BDB' : '#FFB347'} opacity={0.12 + rand(i + 1) * 0.15} />
        ))}
      </svg>
      <ThreeCanvas width={1080} height={1920} camera={{fov: 38, position: [0, 0, 11]}} gl={{antialias: true}}>
        <PhoneScene counterStart={cs} counterEnd={ce} dur={dur} />
      </ThreeCanvas>
      <AbsoluteFill style={{background: '#FFE7A8', opacity: flash, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};
