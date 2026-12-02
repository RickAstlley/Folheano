import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {T10Dilema, T1Hook, T2Recap, T3AberturaB, T4Advogada, T5Portaria, T6Moura, T7Fim, T8Audio, T9Decidir} from './scenes/Scenes';

const SCENES = [
  {C: T1Hook, start: 0, end: M.s2},
  {C: T2Recap, start: M.s2, end: M.s3},
  {C: T3AberturaB, start: M.s3, end: M.a1},
  {C: T4Advogada, start: M.a1, end: M.n3},
  {C: T5Portaria, start: M.n3, end: M.g1},
  {C: T6Moura, start: M.g1, end: M.n4},
  {C: T7Fim, start: M.n4, end: M.d1},
  {C: T8Audio, start: M.d1, end: M.n5},
  {C: T9Decidir, start: M.n5, end: M.s9},
  {C: T10Dilema, start: M.s9, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const abria = T.words.find((w) => w.text === 'abria')!.start;
const passou = T.words.find((w) => w.text === 'passou.')!.start;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.17, 0.15, 0], cl);
  // a trilha recua quando a advogada e a Moura falam
  const talk = interpolate(t, [M.a1 - 0.3, M.a1, M.n3 - 0.2, M.n3, M.g1 - 0.3, M.g1, M.n4 - 0.2, M.n4], [1, 0.4, 0.4, 1, 1, 0.35, 0.35, 1], cl);
  // silêncio seco enquanto toca a voz do diretor
  const rec = interpolate(t, [M.d1 - 0.4, M.d1, M.n5, M.n5 + 0.6], [1, 0, 0, 1], cl);
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s9, M.s9 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * talk * rec * silence;
};

export const Holerite06B: React.FC = () => (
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
    <Sequence from={f(abria)} name="Crachá negado">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.8} />
    </Sequence>
    <Sequence from={f(M.s2)} durationInFrames={20} name="Recap">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(M.nao)} name="Não">
      <Audio src={staticFile('sfx/portao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(passou)} name="Crachá negado 2">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.tocou)} durationInFrames={f(M.d1 - M.tocou)} name="Celular tocando">
      <Audio src={staticFile('sfx/msg_recebida.mp3')} loop volume={0.45} />
    </Sequence>
    <Sequence from={f(M.s9)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
