import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {Q10Dilema, Q1Hook, Q2Recap, Q3AberturaA, Q4Diretor, Q5Acordo, Q6Sorriso, Q7Celular, Q8Rec, Q9Decidir} from './scenes/Scenes';

const SCENES = [
  {C: Q1Hook, start: 0, end: M.s2},
  {C: Q2Recap, start: M.s2, end: M.s3},
  {C: Q3AberturaA, start: M.s3, end: M.d1},
  {C: Q4Diretor, start: M.d1, end: M.n3},
  {C: Q5Acordo, start: M.n3, end: M.d2},
  {C: Q6Sorriso, start: M.d2, end: M.n4},
  {C: Q7Celular, start: M.n4, end: M.n5},
  {C: Q8Rec, start: M.n5, end: M.decidir},
  {C: Q9Decidir, start: M.decidir, end: M.s9},
  {C: Q10Dilema, start: M.s9, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const acendeu = T.words.find((w) => w.start >= M.n4 && w.text === 'acendeu')!.start;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.17, 0.15, 0], cl);
  // a trilha recua quando o diretor fala
  const talk = interpolate(t, [M.d1 - 0.3, M.d1, M.n3 - 0.2, M.n3, M.d2 - 0.3, M.d2, M.n4 - 0.2, M.n4], [1, 0.35, 0.35, 1, 1, 0.35, 0.35, 1], cl);
  // silêncio seco na revelação da foto
  const hit = interpolate(t, [M.moura - 0.4, M.moura - 0.2, M.moura + 1.2, M.moura + 2], [1, 0, 0, 1], cl);
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s9, M.s9 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * talk * hit * silence;
};

export const Holerite05A: React.FC = () => (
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
    <Sequence from={f(3.0)} name="Impacto gancho">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.7} />
    </Sequence>
    <Sequence from={f(M.s2)} durationInFrames={20} name="Recap">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(acendeu)} name="Notificação">
      <Audio src={staticFile('sfx/msg_recebida.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.moura) - 6} name="Impacto Moura">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.9} />
    </Sequence>
    <Sequence from={f(M.s9)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
