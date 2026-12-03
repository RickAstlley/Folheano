import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from '../components/Captions';
import {SAFE} from '../components/SafeZone';
import {sans} from '../theme';
import tl from './timeline.json';

// FatoZonia #01 — "O que sai de uma cana?". Vídeo base sem as legendas chinesas (scripts/clean-fatozonia-base.py),
// narração nova em português e títulos novos no lugar dos antigos.

const FPS = 30;
const YELLOW = '#FFD23F';
const INK = '#0B0B14';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Seg = (typeof tl.segs)[number];

/** Título do trecho: vidro fosco sobre a área do título antigo (esconde o retoque) e o nome em amarelo por cima. */
const Title: React.FC<{seg: Seg; dur: number}> = ({seg, dur}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const [x0, y0, x1, y1] = seg.box;
  const cy = (y0 + y1) / 2;
  const lines = seg.title.split('\n');
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(150, Math.floor((SAFE.right - SAFE.left) / (longest * 0.7)));
  const pop = spring({frame, fps, config: {damping: 12, stiffness: 180, mass: 0.6}});
  const out = interpolate(frame, [dur - 6, dur], [1, 0], cl);
  const glassIn = interpolate(frame, [0, 4], [0, 1], cl);
  const brand = seg.title === 'FatoZonia';
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: x0 - 50,
          top: y0 - 50,
          width: x1 - x0 + 100,
          height: y1 - y0 + 100,
          backdropFilter: 'blur(22px) saturate(1.1)',
          WebkitBackdropFilter: 'blur(22px) saturate(1.1)',
          background: 'rgba(8,8,18,0.28)',
          borderRadius: 60,
          maskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)',
          opacity: glassIn * out,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: SAFE.left - 40,
          width: SAFE.right - SAFE.left + 80,
          top: cy,
          transform: `translateY(-50%) scale(${0.6 + 0.4 * pop}) rotate(${(1 - pop) * -4}deg)`,
          opacity: Math.min(1, pop * 1.5) * out,
          textAlign: 'center',
          fontFamily: sans,
          fontWeight: 800,
          fontSize: brand ? 140 : size,
          lineHeight: 1.0,
          letterSpacing: -2,
          color: YELLOW,
          WebkitTextStroke: `${Math.round(size / 18)}px ${INK}`,
          paintOrder: 'stroke fill',
          textShadow: `0 ${Math.round(size / 14)}px 0 rgba(0,0,0,0.55), 0 0 40px rgba(0,0,0,0.7)`,
        }}
      >
        {brand ? (
          <>
            <div style={{fontSize: 64, color: '#FFF6EA', letterSpacing: 0}}>SEGUE O</div>
            <div>
              Fato<span style={{color: '#FFF6EA'}}>Zonia</span>
            </div>
          </>
        ) : (
          lines.map((l, i) => <div key={i}>{l}</div>)
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Selo do canal, discreto, dentro da zona segura. */
const Bug: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [10, 25], [0, 0.92], cl);
  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.left,
        top: SAFE.top + 18,
        padding: '8px 22px',
        borderRadius: 40,
        background: 'rgba(11,11,20,0.55)',
        border: `3px solid ${YELLOW}`,
        fontFamily: sans,
        fontWeight: 800,
        fontSize: 34,
        color: '#FFF6EA',
        opacity: o,
        letterSpacing: 0.5,
      }}
    >
      Fato<span style={{color: YELLOW}}>Zonia</span>
    </div>
  );
};

const f = (s: number) => Math.round(s * FPS);

// Legenda some enquanto um título ocupa a faixa dela (y > 1000) e no card final.
const hidden: [number, number][] = tl.segs.filter((s) => s.box[3] > 1000 || s.title === 'FatoZonia').map((s) => [s.titleFrom, s.titleTo]);

export const FatoZonia01: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {tl.segs.map((s, i) => (
      <Sequence key={i} from={f(s.from)} durationInFrames={f(s.to) - f(s.from)} name={`Trecho ${i}`}>
        <OffthreadVideo src={staticFile('fatozonia01/base.mp4')} startFrom={f(s.src)} playbackRate={s.rate} muted />
      </Sequence>
    ))}
    {tl.segs.map((s, i) => (
      <Sequence key={`t${i}`} from={f(s.titleFrom)} durationInFrames={f(s.titleTo) - f(s.titleFrom)} name={`Título ${s.title.replace('\n', ' ')}`}>
        <Title seg={s} dur={f(s.titleTo) - f(s.titleFrom)} />
      </Sequence>
    ))}
    <Captions words={tl.words} hidden={hidden} y={1062} />
    <Sequence from={0} durationInFrames={f(tl.end) - 0} name="Selo">
      <Bug />
    </Sequence>
    <Audio src={staticFile('fatozonia01/narracao.mp3')} />
  </AbsoluteFill>
);
