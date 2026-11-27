import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {G1Hook, G2Recap, G3AberturaA, G4Confissao, G5Projeto, G6Choro, G7Email, G8Decidir, G9Dilema} from './scenes/Scenes';

const SCENES = [
  {C: G1Hook, start: 0, end: M.s2},
  {C: G2Recap, start: M.s2, end: M.s3},
  {C: G3AberturaA, start: M.s3, end: M.p1},
  {C: G4Confissao, start: M.p1, end: M.n3},
  {C: G5Projeto, start: M.n3, end: M.p3},
  {C: G6Choro, start: M.p3, end: M.n4},
  {C: G7Email, start: M.n4, end: M.decidir},
  {C: G8Decidir, start: M.decidir, end: M.s9},
  {C: G9Dilema, start: M.s9, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.17, 0.15, 0], cl);
  const talk = interpolate(t, [M.p1 - 0.5, M.p1, M.n4 - 0.4, M.n4], [1, 0.55, 0.55, 1], cl);
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s9, M.s9 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * talk * silence;
};

export const Holerite02A: React.FC = () => (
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
        <Audio src={staticFile(a.src)} volume={a.speaker === 'paula' ? 1.1 : 1} />
      </Sequence>
    ))}
    <Audio src={staticFile('sfx/trilha.mp3')} volume={musicVolume} loop />
    <Sequence from={f(M.s2)} durationInFrames={20} name="Recap">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(M.s3)} durationInFrames={f(M.branca - M.s3)} name="Refeitório">
      <Audio src={staticFile('sfx/almoco.mp3')} loop volume={0.16} />
    </Sequence>
    <Sequence from={f(M.mesa) + 4} name="Papel">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.7} />
    </Sequence>
    <Sequence from={f(M.n3) + 20} name="Carimbo">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.75} />
    </Sequence>
    <Sequence from={f(M.n4) + 2} durationInFrames={40} name="Vibração">
      <Audio src={staticFile('sfx/msg_recebida.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.s9)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
