import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {L10Decidir, L11Dilema, L1Hook, L2Recap, L3AberturaB, L4Moura, L5Mesa, L6Bilhete, L7Celular, L8Diretor, L9Chefe} from './scenes/Scenes';

const SCENES = [
  {C: L1Hook, start: 0, end: M.s2},
  {C: L2Recap, start: M.s2, end: M.s3},
  {C: L3AberturaB, start: M.s3, end: M.g1},
  {C: L4Moura, start: M.g1, end: M.n3},
  {C: L5Mesa, start: M.n3, end: M.p1},
  {C: L6Bilhete, start: M.p1, end: M.n4},
  {C: L7Celular, start: M.n4, end: M.d1},
  {C: L8Diretor, start: M.d1, end: M.n5},
  {C: L9Chefe, start: M.n5, end: M.decidir},
  {C: L10Decidir, start: M.decidir, end: M.s9},
  {C: L11Dilema, start: M.s9, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.17, 0.15, 0], cl);
  // silêncio seco quando a Moura fala
  // a trilha recua quando outros personagens falam
  const talk = interpolate(t, [M.g1 - 0.3, M.g1, M.n3 - 0.2, M.n3, M.p1 - 0.3, M.p1, M.n4 - 0.3, M.n4, M.d1 - 0.3, M.d1, M.n5 - 0.3, M.n5], [1, 0.35, 0.35, 1, 1, 0.5, 0.5, 1, 1, 0.3, 0.3, 1], cl);
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s9, M.s9 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * talk * silence;
};

export const Holerite04B: React.FC = () => (
  <AbsoluteFill style={{background: '#05050F'}}>
    {SCENES.map(({C, start, end}, i) => (
      <Sequence key={i} from={f(start)} durationInFrames={f(end) - f(start)} name={`Cena ${i + 1}`}>
        <C dur={f(end) - f(start)} start={start} />
      </Sequence>
    ))}
    <Grade />
    <Vignette strength={0.6} />
    <Grain />
    <Captions words={T.words} hidden={[[0, D.hookTextEnd], [M.s9, M.end + 1]]} />
    {T.audio.map((a) => (
      <Sequence key={a.id} from={f(a.from)} name={`Voz ${a.id}`}>
        <Audio src={staticFile(a.src)} volume={a.speaker === 'narradora' ? 1 : 1.1} />
      </Sequence>
    ))}
    <Audio src={staticFile('sfx/trilha.mp3')} volume={musicVolume} loop />
    <Sequence from={f(3.55)} name="Carimbo">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.8} />
    </Sequence>
    <Sequence from={f(M.s2)} durationInFrames={20} name="Recap">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(M.rasguei) + 10} name="Rasgo">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.9} />
    </Sequence>
    <Sequence from={f(M.rasguei) + 12} name="Impacto rasgo">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.mesa)} durationInFrames={f(M.p1 - M.mesa)} name="Escritório">
      <Audio src={staticFile('sfx/escritorio.mp3')} loop volume={0.12} />
    </Sequence>
    <Sequence from={f(M.bilhete)} name="Papel bilhete">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.celular)} durationInFrames={f(M.d1 - M.celular)} name="Vibração">
      <Audio src={staticFile('sfx/msg_recebida.mp3')} loop volume={0.55} />
    </Sequence>
    <Sequence from={f(M.s9)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
