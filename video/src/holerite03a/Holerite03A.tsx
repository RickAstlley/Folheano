import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {K10Decidir, K11Dilema, K1Hook, K2Recap, K3AberturaA, K4RH, K5Moura, K6Frase, K7Demissao, K8Ameaca, K9Paula} from './scenes/Scenes';

const SCENES = [
  {C: K1Hook, start: 0, end: M.s2},
  {C: K2Recap, start: M.s2, end: M.s3},
  {C: K3AberturaA, start: M.s3, end: M.r1},
  {C: K4RH, start: M.r1, end: M.n3},
  {C: K5Moura, start: M.n3, end: M.g1},
  {C: K6Frase, start: M.g1, end: M.n4},
  {C: K7Demissao, start: M.n4, end: M.g2},
  {C: K8Ameaca, start: M.g2, end: M.n5},
  {C: K9Paula, start: M.n5, end: M.decidir},
  {C: K10Decidir, start: M.decidir, end: M.s9},
  {C: K11Dilema, start: M.s9, end: M.end},
];

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.17, 0.15, 0], cl);
  // silêncio seco quando a Moura fala
  const moura = interpolate(t, [M.g1 - 0.3, M.g1, M.n4 - 0.2, M.n4, M.g2 - 0.3, M.g2, M.n5 - 0.3, M.n5], [1, 0.35, 0.35, 1, 1, 0.35, 0.35, 1], cl);
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s9, M.s9 + 0.6], [1, 0.15, 0.15, 0.7], cl);
  return base * moura * silence;
};

export const Holerite03A: React.FC = () => (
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
    <Sequence from={f(M.s2)} durationInFrames={20} name="Recap">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(M.entrei)} durationInFrames={f(M.n3 - M.entrei)} name="Escritório">
      <Audio src={staticFile('sfx/escritorio.mp3')} loop volume={0.12} />
    </Sequence>
    <Sequence from={f(M.n2) + 6} durationInFrames={50} name="Teclado">
      <Audio src={staticFile('sfx/digitando.mp3')} volume={0.4} />
    </Sequence>
    <Sequence from={f(M.tres)} name="Impacto 3 meses">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.45} />
    </Sequence>
    <Sequence from={f(M.encaminhado)} name="Impacto encaminhado">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.75} />
    </Sequence>
    <Sequence from={f(M.n4) + 4} durationInFrames={30} name="Gaveta">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.6} />
    </Sequence>
    <Sequence from={f(M.papel) + 4} name="Papel">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.7} />
    </Sequence>
    <Sequence from={f(M.demissao)} name="Impacto demissão">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.8} />
    </Sequence>
    <Sequence from={f(M.falso)} name="Papel relatório">
      <Audio src={staticFile('sfx/papel.mp3')} volume={0.5} />
    </Sequence>
    <Sequence from={f(M.s9)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
