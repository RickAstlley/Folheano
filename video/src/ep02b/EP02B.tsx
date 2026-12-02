import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {E1Hook, E2Recap, E3AberturaB, E4Varal} from './scenes/E1to4';
import {E5Comprovantes, E6Bilhete, E7Quarto, E8Dilema} from './scenes/E5to8';

const SCENES = [
  {C: E1Hook, start: 0, end: M.s2},
  {C: E2Recap, start: M.s2, end: M.s3},
  {C: E3AberturaB, start: M.s3, end: M.s4},
  {C: E4Varal, start: M.s4, end: M.s5},
  {C: E5Comprovantes, start: M.s5, end: M.s6},
  {C: E6Bilhete, start: M.s6, end: M.s7},
  {C: E7Quarto, start: M.s7, end: M.s8},
  {C: E8Dilema, start: M.s8, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.18, 0.16, 0], cl);
  const note = interpolate(t, [M.mePerdoa - 0.6, M.mePerdoa, M.s7, M.s7 + 0.6], [1, 0.35, 0.35, 1], cl);
  const silence = interpolate(t, [M.s8 - 0.9, M.s8 - 0.6, M.s8, M.s8 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * note * silence;
};

export const EP02B: React.FC = () => (
  <AbsoluteFill style={{background: '#05050F'}}>
    {SCENES.map(({C, start, end}, i) => (
      <Sequence key={i} from={f(start)} durationInFrames={f(end) - f(start)} name={`Cena ${i + 1}`}>
        <C dur={f(end) - f(start)} start={start} />
      </Sequence>
    ))}
    <Grade />
    <Vignette />
    <Grain />
    <Captions words={T.words} hidden={[[0, D.hookTextEnd], [M.s8, M.end + 1]]} />

    {T.audio.map((a) => (
      <Sequence key={a.id} from={f(a.from)} name={`Voz ${a.id}`}>
        <Audio src={staticFile(a.src)} />
      </Sequence>
    ))}
    <Audio src={staticFile('sfx/trilha.mp3')} volume={musicVolume} loop />
    <Sequence from={f(M.s2)} durationInFrames={f(M.s3 - M.s2)} name="Recap (whoosh)">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(M.s3)} durationInFrames={f(M.portao - M.s3)} name="Almoço">
      <Audio src={staticFile('sfx/almoco.mp3')} loop volume={(fr) => interpolate(fr, [0, 15, f(M.portao - M.s3) - 15, f(M.portao - M.s3)], [0, 0.22, 0.22, 0], cl)} />
    </Sequence>
    <Sequence from={f(M.portao) + 3} name="Portão">
      <Audio src={staticFile('sfx/portao.mp3')} volume={0.55} />
    </Sequence>
    <Sequence from={f(M.s4)} durationInFrames={f(M.s5 - M.s4)} name="Varal">
      <Audio src={staticFile('sfx/varal.mp3')} volume={0.45} />
    </Sequence>
    <Sequence from={f(M.envelope) + 8} name="Papel">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.7} />
    </Sequence>
    <Sequence from={f(M.tresAnos) + 2} name="Impacto">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.s8)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
