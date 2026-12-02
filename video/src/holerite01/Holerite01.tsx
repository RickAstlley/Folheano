import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {H1Hook, H2Amigas, H3Impressora, H4Holerites, H5Corredor} from './scenes/H1to5';
import {H6Flashback, H7Assinatura, H8Cafes, H9Decidir, H10Dilema} from './scenes/H6to10';

const SCENES = [
  {C: H1Hook, start: 0, end: M.s2},
  {C: H2Amigas, start: M.s2, end: M.s3},
  {C: H3Impressora, start: M.s3, end: M.s4},
  {C: H4Holerites, start: M.s4, end: M.s5},
  {C: H5Corredor, start: M.s5, end: M.s6},
  {C: H6Flashback, start: M.s6, end: M.s7},
  {C: H7Assinatura, start: M.s7, end: M.s8},
  {C: H8Cafes, start: M.s8, end: M.s9},
  {C: H9Decidir, start: M.s9, end: M.s10},
  {C: H10Dilema, start: M.s10, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.18, 0.16, 0], cl);
  const hit = interpolate(t, [M.sete - 0.05, M.sete, M.sete + 0.5, M.sete + 1.4], [1, 0.2, 0.2, 1], cl);
  const paula = interpolate(t, [M.paula - 0.5, M.paula, M.paulaEnd, M.paulaEnd + 0.5], [1, 0.4, 0.4, 1], cl);
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s10, M.s10 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * hit * paula * silence;
};

export const Holerite01: React.FC = () => (
  <AbsoluteFill style={{background: '#05050F'}}>
    {SCENES.map(({C, start, end}, i) => (
      <Sequence key={i} from={f(start)} durationInFrames={f(end) - f(start)} name={`Cena ${i + 1}`}>
        <C dur={f(end) - f(start)} start={start} />
      </Sequence>
    ))}
    <Grade />
    <Vignette strength={0.6} />
    <Grain />
    <Captions words={T.words} hidden={[[0, D.hookTextEnd], [M.s10, M.end + 1]]} />

    {T.audio.map((a) => (
      <Sequence key={a.id} from={f(a.from)} name={`Voz ${a.id}`}>
        <Audio src={staticFile(a.src)} volume={a.id === 'paula' ? 1.1 : 1} />
      </Sequence>
    ))}
    <Audio src={staticFile('sfx/trilha.mp3')} volume={musicVolume} loop />
    <Sequence from={f(M.s2)} durationInFrames={f(M.s9) - f(M.s2)} name="Escritório">
      <Audio src={staticFile('sfx/escritorio.mp3')} loop volume={(fr) => interpolate(fr, [0, 20, f(M.s6 - M.s2), f(M.s6 - M.s2) + 10, f(M.s7 - M.s2), f(M.s7 - M.s2) + 10], [0, 0.14, 0.14, 0.03, 0.03, 0.12], cl)} />
    </Sequence>
    <Sequence from={f(16.6)} name="Impressora">
      <Audio src={staticFile('sfx/impressora.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.sete) + 3} name="Impacto">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.85} />
    </Sequence>
    <Sequence from={f(M.costas) - 14} name="Papel">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.8} />
    </Sequence>
    <Sequence from={f(M.s10)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
