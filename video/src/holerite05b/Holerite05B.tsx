import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {Q2Recap} from '../holerite05a/scenes/Scenes';
import {R1Hook, R3AberturaB, R4Advogada, R5Ligacao, R6Paula, R7Email, R8Decidir, R9Dilema} from './scenes/Scenes';

const SCENES = [
  {C: R1Hook, start: 0, end: M.s2},
  {C: Q2Recap, start: M.s2, end: M.s3},
  {C: R3AberturaB, start: M.s3, end: M.a1},
  {C: R4Advogada, start: M.a1, end: M.n3},
  {C: R5Ligacao, start: M.n3, end: M.p1},
  {C: R6Paula, start: M.p1, end: M.n4},
  {C: R7Email, start: M.n4, end: M.n5},
  {C: R8Decidir, start: M.n5, end: M.s9},
  {C: R9Dilema, start: M.s9, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const justa = T.words.find((w) => w.text === 'justa')!.start;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.17, 0.15, 0], cl);
  // a trilha recua quando a advogada e a Paula falam
  const talk = interpolate(t, [M.a1 - 0.3, M.a1, M.n3 - 0.2, M.n3, M.p1 - 0.3, M.p1, M.n4 - 0.2, M.n4], [1, 0.4, 0.4, 1, 1, 0.45, 0.45, 1], cl);
  // silêncio seco na revelação do nome
  const hit = interpolate(t, [M.meu - 0.4, M.meu - 0.2, M.meu + 1, M.meu + 1.8], [1, 0, 0, 1], cl);
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s9, M.s9 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * talk * hit * silence;
};

export const Holerite05B: React.FC = () => (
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
    <Sequence from={f(justa)} name="Carimbo">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.8} />
    </Sequence>
    <Sequence from={f(M.s2)} durationInFrames={20} name="Recap">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(M.s3)} durationInFrames={f(M.desliguei - M.s3) + 8} name="Vibração">
      <Audio src={staticFile('sfx/msg_recebida.mp3')} loop volume={0.5} />
    </Sequence>
    <Sequence from={f(M.manha) + 20} name="Papéis">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.email)} name="E-mail">
      <Audio src={staticFile('sfx/msg_recebida.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.meu) - 4} name="Impacto nome">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.9} />
    </Sequence>
    <Sequence from={f(M.s9)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
