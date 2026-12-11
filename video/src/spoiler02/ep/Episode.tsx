import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bug, Captions, FPS, Grain, INK, Shot, Sting, TimeProvider, cl} from '../kit';
import {Celular, GloboUK, Preco, Proibicao, QuemPune, SetentaENove, TarjaUK} from '../Previa';
import {AberturaEp} from './b1';
import {S07, S08, S09} from './b2';
import {B3, SFX3} from './b3';
import {B4, SFX4} from './b4';
import {B5, SFX5} from './b5';
import {B6, SFX6} from './b6';
import {B7, SFX7} from './b7';
import {At, EP, ETL} from './parts';

// Spoiler do Brasil — EP02 (bets), episódio completo, 16:9 a 60 fps.
// Narração: public/spoiler02/ep_narracao.mp3 (scripts/build-spoiler02-ep.mjs). Cenas por bloco em b1…b7.tsx.

export type Fx = [string, number, number];
/** [cena, frase onde o plano começa (null = início da cena), componente] */
export type Entry = [string, string | null, React.FC];

const ENTRIES: Entry[] = [
  ['S01', null, AberturaEp],
  ['S02', 'Foi tudo', Celular],
  ['S02', 'E a lei', QuemPune],
  ['S03', null, SetentaENove],
  ['S04', null, Proibicao],
  ['S05', null, GloboUK],
  ['S05', 'E tem um', TarjaUK],
  ['S06', null, Preco],
  ['S07', null, S07],
  ['S08', null, S08],
  ['S09', null, S09],
  ...B3,
  ...B4,
  ...B5,
  ...B6,
  ...B7,
];

const SC = EP.SC;
const X = 0.35; // sobreposição na troca
const stingBefore = Object.fromEntries(ETL.stings.map((s) => [(s as unknown as {scene: string}).scene, s]));
type ShotDef = {name: string; C: React.FC; from: number; to: number; fadeIn: number; fadeOut: boolean; afterSting: boolean};
const starts = ENTRIES.map(([id, phrase]) => {
  if (phrase) return {from: At(id, phrase) - 0.12, sting: null};
  const st = stingBefore[id];
  if (st) return {from: st.to - 0.3, sting: st};
  return {from: id === 'S01' ? 0 : SC[id].start - 0.05, sting: null};
});
export const SHOTS: ShotDef[] = ENTRIES.map(([id, phrase, C], i) => {
  const nx = starts[i + 1];
  const to = !nx ? ETL.end : nx.sting ? nx.sting.from + 0.35 : nx.from + X;
  return {name: `${id}${phrase ? ` · ${phrase}` : ''}`, C, from: starts[i].from, to, fadeIn: starts[i].sting || i === 0 ? 0 : 0.3, fadeOut: !!nx && !nx.sting, afterSting: !!starts[i].sting};
});

// Efeitos: [arquivo, tempo absoluto (s), volume]. Sem trilha.
const A = At;
const SFX_B1: Fx[] = [
  ['tick', A('S01', 'Brasil'), 0.28],
  ['swish', A('S01', 'já aconteceu'), 0.2],
  ['whoosh', A('S01', 'outro lugar', -0.1), 0.3],
  ['impacto', A('S01', 'outro lugar', 0.15), 0.35],
  ['carimbo', A('S01', 'E eu sei'), 0.35],
  ['whoosh', A('S02', 'Em agosto', -0.1), 0.25],
  ['tick', A('S02', 'Em agosto', 0.4), 0.28],
  ['impacto', A('S02', 'Índia'), 0.4],
  ['carimbo', A('S02', 'proibiu todo'), 0.42],
  ['swish', A('S02', 'Não foi só', -0.2), 0.24],
  ['risco', A('S02', 'fantasia'), 0.4],
  ['risco', A('S02', 'pôquer'), 0.4],
  ['risco', A('S02', 'rummy'), 0.4],
  ['tick', A('S02', 'joga'), 0.3],
  ...(['oferece', 'anuncia', 'recebe'] as const).map((p) => ['carimbo', A('S02', p, 0.15), 0.42] as Fx),
  ['impacto', A('S03', 'Setenta'), 0.32],
  ...Array.from({length: 8}, (_, i) => ['pulso', A('S03', 'viraram') + i * 0.08, 0.16] as Fx),
  ['seco', A('S03', 'zero', 0.05), 0.7],
  ...Array.from({length: 6}, (_, i) => ['pagina', A('S03', 'em trinta') + i * 0.18, 0.22] as Fx),
  ...(['Operar', 'oferecer', 'intermediar'] as const).map((p) => ['carimbo', A('S04', p, 0.18), 0.45] as Fx),
  ['carimbo', A('S04', 'fazer propaganda', 0.53), 0.45],
  ['impacto', A('S04', 'Tudo'), 0.5],
  ['tick', A('S05', 'Reino'), 0.28],
  ['carimbo', A('S05', 'limitaram'), 0.4],
  ['impacto', A('S05', 'spoiler', -0.05), 0.5],
  ['tick', A('S06', 'Em agosto'), 0.26],
  ['swish', A('S06', 'mandaram', -0.2), 0.28],
  ['impacto', A('S06', 'três bilhões'), 0.45],
  ['tick', A('S06', 'mediana'), 0.3],
  ...Array.from({length: 7}, (_, i) => ['pulso', A('S06', 'sete', 0.5) + i * 0.12, 0.22] as Fx),
];
const SFX_B2: Fx[] = [
  ['impacto', A('S07', 'o Pix'), 0.4],
  ...Array.from({length: 6}, (_, i) => ['pulso', A('S07', 'mandaram') + 0.4 + i * 0.07, 0.18] as Fx),
  ['impacto', A('S08', 'A CNC', 0.3), 0.42],
  ['carimbo', A('S08', 'ficaram inadimplentes', 0.3), 0.45],
  ['tick', A('S09', 'Em fevereiro'), 0.28],
  ['whoosh', A('S09', 'tomar cartão', -0.1), 0.26],
  ['risco', A('S09', 'Não apostavam', 0.6), 0.4],
  ['impacto', A('S09', 'O lucro'), 0.4],
];
// Troca de plano: swish suave (vinheta: whoosh forte).
const SFX_CUTS: Fx[] = [
  ...SHOTS.slice(1).filter((s) => !s.afterSting).map((s) => ['swish', s.from + 0.05, 0.22] as Fx),
  ...ETL.stings.map((s) => ['whoosh', s.from - 0.12, 0.45] as Fx),
];
export const SFX: Fx[] = [...SFX_B1, ...SFX_B2, ...SFX3, ...SFX4, ...SFX5, ...SFX6, ...SFX7, ...SFX_CUTS].sort((a, b) => a[1] - b[1]);

export const EP_END = ETL.end;
export const epFrames = Math.ceil(EP_END * FPS);

// bare: sem vinhetas, legenda, selo, granulado e fade final (usado pelos cortes 9:16, que desenham os seus).
export const Spoiler02Ep: React.FC<{bare?: boolean}> = ({bare = false}) => {
  const t = useCurrentFrame() / FPS;
  const inSting = ETL.stings.some((s) => t > s.from - 0.05 && t < s.to);
  const fixedO = interpolate(t, [0.3, 0.9], [0, 1], cl) * (inSting ? 0 : 1);
  const endFade = interpolate(t, [EP_END - 0.6, EP_END - 0.05], [0, 1], cl);
  return (
    <TimeProvider time={EP}>
      <AbsoluteFill style={{background: INK}}>
        {SHOTS.map((s) => (
          <Shot key={s.name} name={s.name} from={s.from} to={s.to} fadeIn={s.fadeIn} fadeOut={s.fadeOut}>
            <s.C />
          </Shot>
        ))}
        {!bare && ETL.stings.map((s) => (
          <Sequence key={s.n} from={Math.round((s.from - 0.05) * FPS)} durationInFrames={Math.round((s.to - s.from + 0.4) * FPS)} name={`vinheta ${s.n}`}>
            <Sting n={s.n} title={s.title} dur={s.to - s.from + 0.4} />
          </Sequence>
        ))}
        {!bare && (
          <>
            <AbsoluteFill style={{opacity: fixedO}}>
              <Bug />
            </AbsoluteFill>
            <Captions hide={ETL.stings.map((s) => [s.from - 0.05, s.to] as [number, number])} />
            <Grain />
            <AbsoluteFill style={{background: '#000', opacity: endFade}} />
          </>
        )}
        <Audio src={staticFile('spoiler02/ep_narracao.mp3')} />
        {SFX.map(([f, at, v], i) => (
          <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3.2 * FPS)} name={`sfx ${f}`}>
            <Audio src={staticFile(`spoiler02/sfx/${f}.wav`)} volume={v} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </TimeProvider>
  );
};
