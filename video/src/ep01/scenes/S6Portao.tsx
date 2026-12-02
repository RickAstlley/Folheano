import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {Layer} from '../../components/Parallax';
import {EXPR, Head, mixExpr, Person, useBlink} from '../../components/Characters';
import {ease, f, lin, rand} from '../../lib/anim';
import {D, M} from '../marks';

export const Night: React.FC<{frame: number}> = ({frame}) => (
  <svg width={1080} height={1920}>
    <defs>
      <linearGradient id="sky6" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#070A1C" />
        <stop offset="1" stopColor="#151A36" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#sky6)" />
    {Array.from({length: 40}).map((_, i) => (
      <circle key={i} cx={rand(i) * 1080} cy={rand(i + 3) * 600} r={1.5 + rand(i + 1) * 1.5} fill="#FFFFFF" opacity={0.3 + 0.4 * Math.abs(Math.sin((frame + i * 13) / 25))} />
    ))}
    {Array.from({length: 6}).map((_, i) => (
      <polygon key={i} points={`${i * 200 - 60},760 ${i * 200 + 40},640 ${i * 200 + 140},760 ${i * 200 + 140},900 ${i * 200 - 60},900`} fill="#0E1124" />
    ))}
  </svg>
);

export const S6Portao: React.FC<{dur: number; start: number}> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (sec: number) => f(sec - start);
  const closeA = r(D.paiClose);
  const closeN = r(D.narrClose);
  const audio = useAudioData(staticFile('ep01/pai.mp3'));
  const blinkA = useBlink(1);
  const blinkN = useBlink(8);

  if (frame < closeA) {
    const cam = {zoom: ease(frame, [0, closeA], [1.0, 1.32], Easing.inOut(Easing.sin)), x: ease(frame, [0, closeA], [0, -120]), y: ease(frame, [0, closeA], [0, -90])};
    const moth = (i: number) => ({x: 880 + Math.sin(frame / 7 + i * 2) * 50, y: 560 + Math.cos(frame / 5 + i) * 40});
    return (
      <AbsoluteFill style={{background: '#070A1C'}}>
        <Layer cam={cam} depth={0}>
          <Night frame={frame} />
        </Layer>
        <Layer cam={cam} depth={0.35}>
          <svg width={1080} height={1920}>
            {/* muro e portão de ferro */}
            <rect y={820} width={1080} height={760} fill="#3A3550" />
            <rect y={820} width={1080} height={30} fill="#4A4562" />
            <rect x={140} y={880} width={560} height={700} fill="#0C0E1C" />
            {Array.from({length: 12}).map((_, i) => (
              <rect key={i} x={160 + i * 46} y={900} width={12} height={680} fill="#1E2236" />
            ))}
            <rect x={140} y={900} width={560} height={14} fill="#272B42" />
            <rect x={140} y={1250} width={560} height={12} fill="#272B42" />
            {Array.from({length: 6}).map((_, i) => (
              <circle key={i} cx={190 + i * 92} cy={1110} r={34} fill="none" stroke="#272B42" strokeWidth={8} />
            ))}
            <rect y={1580} width={1080} height={340} fill="#1C1B26" />
            {/* poste */}
            <rect x={950} y={420} width={20} height={1180} fill="#2A2D3D" />
            <path d="M 960 430 Q 960 380 880 380 L 860 380" fill="none" stroke="#2A2D3D" strokeWidth={14} />
            <ellipse cx={860} cy={400} rx={46} ry={16} fill="#FFD27A" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={moth(i).x} cy={moth(i).y} r={4} fill="#FFE9B8" opacity={0.8} />
            ))}
          </svg>
        </Layer>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 55% 60% at 80% 32%, rgba(255,200,110,0.32), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
        <Layer cam={cam} depth={0.62}>
          <svg width={1080} height={1920}>
            <ellipse cx={560} cy={1790} rx={380} ry={36} fill="#000" opacity={0.35} />
            <g transform="translate(730 960) scale(0.58)">
              <Person who="narradora" id="s6n" pose="stand" expr={EXPR.worried} look={{x: -0.8, y: 0}} arms={{left: {elbow: [-200, 470], hand: [-150, 600]}, right: {elbow: [190, 500], hand: [120, 640]}}} blinkSeed={9} light={0.8} />
            </g>
            <g transform="translate(390 880) scale(0.62)">
              <Person who="arlindo" id="s6a" pose="stand" expr={EXPR.serious} look={{x: 0.8, y: 0.05}} jacketOpen envelope arms={{left: {elbow: [-200, 500], hand: [-130, 640]}, right: {elbow: [220, 470], hand: [380, 450], sleeve: '#22232F'}}} headTilt={-4} blinkSeed={2} light={0.85} />
            </g>
          </svg>
        </Layer>
      </AbsoluteFill>
    );
  }

  if (frame < closeN) {
    // Close no pai cochichando: a boca segue o volume do áudio
    const local = frame - r(M.pai);
    let mouth = 0;
    if (audio && local >= 0) {
      const v = visualizeAudio({fps, frame: local, audioData: audio, numberOfSamples: 32});
      const amp = v.slice(0, 12).reduce((a, b) => a + b, 0) / 12;
      mouth = Math.min(0.55, amp * 9);
    }
    const fr = frame - closeA;
    const pleading = lin(frame, [r(M.pai + 4.6), r(M.pai + 5.0)], [0, 1]);
    const expr = mixExpr(EXPR.whisper, EXPR.worried, pleading * 0.6);
    return (
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 80% 10%, #3B3142 0%, #090A15 70%)'}}>
        <AbsoluteFill style={{transform: `scale(${ease(fr, [0, closeN - closeA], [1.0, 1.1])})`}}>
          <svg width={1080} height={1920}>
            <path d="M 60 1920 C 60 1420 300 1260 540 1260 C 780 1260 1020 1420 1020 1920 Z" fill="#22232F" />
            <path d="M 430 1262 L 540 1440 L 650 1262 Z" fill="#8FA3B8" />
            <g transform="translate(540 780) scale(2.75)">
              <Head who="arlindo" expr={{...expr, mouthOpen: Math.max(expr.mouthOpen, mouth)}} look={{x: 0.55, y: 0.05}} blink={blinkA} id="s6ac" light={0.9} />
            </g>
          </svg>
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'linear-gradient(225deg, rgba(255,200,110,0.28), rgba(0,0,0,0) 45%)', mixBlendMode: 'screen'}} />
      </AbsoluteFill>
    );
  }

  const fr = frame - closeN;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 20% 10%, #2E2A40 0%, #090A15 70%)'}}>
      <AbsoluteFill style={{transform: `scale(${1.04 + fr * 0.003})`}}>
        <svg width={1080} height={1920}>
          <path d="M 60 1920 C 60 1420 300 1260 540 1260 C 780 1260 1020 1420 1020 1920 Z" fill="#2F6F6A" />
          <g transform="translate(540 790) scale(2.75)">
            <Head who="narradora" expr={EXPR.worried} look={{x: -0.6, y: 0.1}} blink={blinkN} id="s6nc" light={0.2} />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(255,200,110,0.18), rgba(0,0,0,0) 40%)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};
