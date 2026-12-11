import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Captions} from '../components/Captions';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {f, lin} from '../lib/anim';
import {M, T} from './marks';
import * as S from './scenes/Scenes';

// Vozes do ElevenLabs (timeline.audio). Cortes secos (sem fade) entre todas as cenas.
const SCENES = [
  {C: S.F1Hook, start: 0, end: M.acendeu},
  {C: S.F2Acendeu, start: M.acendeu, end: M.betoPre},
  {C: S.F3Beto, start: M.betoPre, end: M.carro},
  {C: S.F4Carro, start: M.carro, end: M.titulo},
  {C: S.F5Titulo, start: M.titulo, end: M.senha},
  {C: S.F6Senha, start: M.senha, end: M.apagada},
  {C: S.F7Conversa, start: M.apagada, end: M.caio1Pre},
  {C: S.F11Caio, start: M.caio1Pre, end: M.acreditei},
  {C: S.F14Abraco, start: M.acreditei, end: M.pulo},
  {C: S.F15Pulo, start: M.pulo, end: M.prova},
  {C: S.F16Prova, start: M.prova, end: M.vibrouPre},
  {C: S.F17Foto, start: M.vibrouPre, end: M.irmaPre},
  {C: S.F20Irma, start: M.irmaPre, end: M.mentindo},
  {C: S.F22Mentindo, start: M.mentindo, end: M.dilema},
  {C: S.F23Dilema, start: M.dilema, end: M.end},
];

const OFF = M.bateria + 1.0; // o celular desliga
const GLITCH = [M.titulo, OFF, M.canto + 1.0, M.irma + 1.0];
const FLASH = [M.beto, M.msg2, M.canto + 1.0, M.irma + 1.0];

// Trilha tensa em degraus: silêncio seco antes de cada virada, volta no impacto.
const STEPS: [number, number][] = [
  [0, 0.2], [M.betoPre, 0], [M.beto, 0.24], [OFF, 0], [M.caio1, 0.12], [M.caio2, 0],
  [M.foto, 0.2], [M.irmaPre, 0], [M.carol, 0.14], [M.mentindo, 0.2], [M.dilema, 0.16],
];
const tense = (fr: number) => {
  const t = fr / 30;
  const v = [...STEPS].reverse().find(([k]) => t >= k)![1];
  return v * lin(t, [M.end - 1.5, M.end], [1, 0]);
};

const Sfx: React.FC<{at: number; src: string; vol: number; dur?: number; loop?: boolean}> = ({at, src, vol, dur, loop}) => (
  <Sequence from={f(at)} durationInFrames={dur ? f(dur) : undefined} name={src}>
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} loop={loop} />
  </Sequence>
);

export const Faltam01: React.FC = () => {
  const frame = useCurrentFrame();
  const g = S.glitchShift(frame, GLITCH);
  return (
    <AbsoluteFill style={{background: '#05050F'}}>
      <AbsoluteFill style={{transform: `translateX(${g.x}px)`, filter: g.filter}}>
        {SCENES.map(({C, start, end}, i) => (
          <Sequence key={i} from={f(start)} durationInFrames={f(end) - f(start)} name={`Cena ${i + 1}`}>
            <C dur={f(end) - f(start)} start={start} />
          </Sequence>
        ))}
        <Grade />
        <Vignette strength={0.6} />
        <Grain />
      </AbsoluteFill>
      <S.Countdown />
      <Captions words={T.words} hidden={[[0, M.acendeu], [M.dilema, M.end + 1]]} />
      <S.Hits glitch={GLITCH} flash={FLASH} />

      {T.audio.map((a) => (
        <Sequence key={a.id} from={f(a.from)} durationInFrames={Math.ceil(a.duration * 30) + 2} name={`voz ${a.id}`}>
          <Audio src={staticFile(a.src)} volume={a.speaker === 'narradora' ? 1 : 1.1} />
        </Sequence>
      ))}
      <Audio src={staticFile('sfx/trilha.mp3')} volume={tense} loop />
      <Sequence from={f(M.caio2 + 1.2)} durationInFrames={f(M.vibrouPre - M.caio2 - 1.2)} name="Trilha quente">
        <Audio src={staticFile('sfx/trilha_quente.mp3')} volume={(fr) => 0.3 * lin(fr, [0, 15], [0, 1])} />
      </Sequence>
      <Sfx at={0} src="msg_recebida" vol={0.4} />
      <Sfx at={M.acendeu + 1.25} src="msg_recebida" vol={0.6} />
      <Sfx at={M.beto} src="impacto" vol={0.8} />
      <Sfx at={M.titulo} src="glitch" vol={0.5} />
      <Sfx at={M.digitando + 0.4} src="digitando" vol={0.5} dur={M.msg2 - M.digitando - 0.4} loop />
      <Sfx at={M.msg2} src="msg_recebida" vol={0.6} />
      <Sfx at={M.msg2} src="impacto" vol={0.6} />
      <Sfx at={OFF} src="glitch" vol={0.45} />
      <Sfx at={M.caio1} src="puxao" vol={0.6} />
      <Sfx at={M.vibrou + 0.5} src="msg_recebida" vol={0.7} />
      <Sfx at={M.foto} src="msg_recebida" vol={0.5} />
      <Sfx at={M.canto + 1.0} src="impacto" vol={0.8} />
      <Sfx at={M.irmaPre} src="coracao" vol={0.9} dur={M.carolEnd - M.irmaPre} loop />
      <Sfx at={M.irma + 1.0} src="impacto" vol={0.85} />
      <Sfx at={M.mentindo} src="relogio" vol={0.3} loop />
    </AbsoluteFill>
  );
};
