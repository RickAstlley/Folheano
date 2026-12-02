import {AbsoluteFill, Audio, Sequence, staticFile, interpolate} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f} from '../lib/anim';
import {D, M, T} from './marks';
import {S1Hook} from './scenes/S1Hook';
import {S2Descoberta} from './scenes/S2Descoberta';
import {S3Saldo} from './scenes/S3Saldo';
import {S4Puxao} from './scenes/S4Puxao';
import {S5Contraste} from './scenes/S5Contraste';
import {S6Portao} from './scenes/S6Portao';
import {S7Domingo} from './scenes/S7Domingo';
import {S8Dilema} from './scenes/S8Dilema';

const SCENES = [
  {C: S1Hook, start: 0, end: M.s2},
  {C: S2Descoberta, start: M.s2, end: M.s3},
  {C: S3Saldo, start: M.s3, end: M.s4},
  {C: S4Puxao, start: M.s4, end: M.s5a},
  {C: S5Contraste, start: M.s5a, end: M.s6},
  {C: S6Portao, start: M.s6, end: M.s7},
  {C: S7Domingo, start: M.s7, end: M.s8},
  {C: S8Dilema, start: M.s8, end: M.end},
];

/** Volume da trilha ao longo do episódio (some no puxão, abaixa na fala do pai e no fim). */
const musicVolume = (fr: number) => {
  const t = fr / 30;
  const base = interpolate(t, [0, 1.2, M.end - 2.5, M.end], [0, 0.2, 0.18, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const gap = interpolate(t, [M.yank - 0.05, M.yank, M.yank + 0.55, M.yank + 1.3], [1, 0, 0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pai = interpolate(t, [M.pai - 0.6, M.pai, M.paiEnd, M.paiEnd + 0.6], [1, 0.35, 0.35, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const silence = interpolate(t, [M.decidirEnd, M.decidirEnd + 0.2, M.s8, M.s8 + 0.6], [1, 0.15, 0.15, 0.7], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return base * gap * pai * silence;
};

export const EP01: React.FC = () => (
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

    {/* Vozes */}
    {T.audio.map((a) => (
      <Sequence key={a.id} from={f(a.from)} name={`Voz ${a.id}`}>
        <Audio src={staticFile(a.src)} volume={a.id === 'pai' ? 1.15 : 1} />
      </Sequence>
    ))}
    {/* Trilha e efeitos */}
    <Audio src={staticFile('sfx/trilha.mp3')} volume={musicVolume} />
    <Sequence from={f(D.counterEnd) - 1} name="Impacto">
      <Audio src={staticFile('sfx/impacto.mp3')} volume={0.9} />
    </Sequence>
    <Sequence from={f(M.yank) - 3} name="Puxão">
      <Audio src={staticFile('sfx/puxao.mp3')} volume={0.8} />
    </Sequence>
    <Sequence from={f(M.s5c) + 10} durationInFrames={f(M.busCard - M.s5c) + 20} name="Ônibus">
      <Audio src={staticFile('sfx/onibus.mp3')} volume={(fr) => interpolate(fr, [0, 15, 70, 95], [0, 0.45, 0.45, 0], {extrapolateRight: 'clamp'})} />
    </Sequence>
    <Sequence from={f(M.s6) + 4} name="Portão">
      <Audio src={staticFile('sfx/portao.mp3')} volume={0.55} />
    </Sequence>
    <Sequence from={f(M.s8)} name="Relógio">
      <Audio src={staticFile('sfx/relogio.mp3')} volume={0.3} loop />
    </Sequence>
  </AbsoluteFill>
);
