import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bug, Captions, DarkBg, FPS, Grain, INK, Shot, TimeProvider, cl} from '../kit';
import {Cade, FinalEuropeu, MapaUE, NaoELei, PL, Portao} from '../Previa';
import {ORDER} from './order';
import {At, EP, ETL, LEAD, Slide, SlideCfg, slideSfx} from './parts';
import {A08, A09, A10, A11, AberturaEp, UsuarioPerdido} from './s01';
import * as S2 from './s02';
import * as S3 from './s03';
import * as S4 from './s04';
import * as S5 from './s05';
import * as S6 from './s06';
import * as S7 from './s07';
import * as S8 from './s08';

// Spoiler do Brasil — EP03 completo (S01–S10), 60 fps. Montagem LINEAR: um plano por frase-âncora (order.ts),
// ligados por fusão sobre um fundo contínuo, sem vinheta nem título de bloco. Cada plano é um "Slide" com dados,
// fonte no rodapé e, quando cabe, uma ficha informativa; S01 reaproveita os planos da prévia aprovada.

type Entry = React.FC | SlideCfg;
const isCfg = (e: Entry): e is SlideCfg => typeof e === 'object' && e !== null && 'id' in e;

const MAP: Record<string, Entry> = {
  A01: AberturaEp,
  A02: PL,
  A03: Cade,
  A04: Portao,
  A05: NaoELei,
  A06: MapaUE,
  A07: FinalEuropeu,
  A07b: UsuarioPerdido,
  A08,
  A09,
  A10,
  A11,
  ...(S2 as unknown as Record<string, Entry>),
  ...(S3 as unknown as Record<string, Entry>),
  ...(S4 as unknown as Record<string, Entry>),
  ...(S5 as unknown as Record<string, Entry>),
  ...(S6 as unknown as Record<string, Entry>),
  ...(S7 as unknown as Record<string, Entry>),
  ...(S8 as unknown as Record<string, Entry>),
};

const X = 0.35; // sobreposição na troca (fusão)
const END = ETL.end;

type ShotDef = {id: string; e: Entry; from: number; to: number};
export const SHOTS: ShotDef[] = (() => {
  const starts = ORDER.map(([id], i) => (i === 0 ? 0 : EP.SC[id].start + 0.2 - LEAD - 0.12));
  return ORDER.map(([id], i) => {
    const e = MAP[id];
    if (!e) throw new Error(`plano ${id} sem componente`);
    return {id, e, from: starts[i], to: i + 1 < starts.length ? starts[i + 1] + X : END};
  });
})();

// ───────────── efeitos ─────────────
type Fx = [string, number, number];
const A = (id: string, p: string, d = 0, nth = 0) => At(id, p, d, nth);
const SC = EP.SC;

/** Efeitos dos planos da prévia (S01, A01–A07), recalculados na linha do tempo do episódio. */
const FX_S01: Fx[] = [
  ['impacto', A('A01', 'A regulação'), 0.42],
  ['whoosh', A('A01', 'já teve', -0.2), 0.3],
  ['impacto', A('A01', 'E eu vou'), 0.5],
  ['whoosh', SC.A01.end + 0.05, 0.4],
  ['carimbo', SC.A01.end + 0.3, 0.4],
  ['tick', A('A02', 'três de dezembro'), 0.3],
  ['ding', A('A02', 'aprovou', 0.1), 0.3],
  ['carimbo', A('A02', 'pê éle'), 0.35],
  ['whoosh', A('A02', 'Foram', -0.1), 0.26],
  ...Array.from({length: 12}, (_, i) => ['pulso', A('A02', 'Foram', 0.15) + i * 0.09, 0.15] as Fx),
  ['seco', A('A02', 'Foram', 1.25), 0.4],
  ['swish', A('A02', 'O relator'), 0.24],
  ['impacto', A('A03', 'Cade'), 0.32],
  ['tick', A('A03', 'designar'), 0.3],
  ['tick', A('A03', 'impor'), 0.3],
  ['carimbo', A('A03', 'Modelo preventivo'), 0.45],
  ['ding', A('A04', 'antes da briga'), 0.3],
  ['risco', A('A04', 'não depois', 0.25), 0.4],
  ['carimbo', A('A05', 'ainda não é lei'), 0.45],
  ['tick', A('A05', 'Falta o Senado'), 0.3],
  ['tick', A('A05', 'Falta sanção'), 0.3],
  ['impacto', A('A06', 'Digital'), 0.4],
  ['carimbo', A('A07', 'multa', 0.35), 0.35],
  ['carimbo', A('A07', 'loja alternativa', 0.35), 0.35],
  ['carimbo', A('A07', 'tela de escolha', 0.35), 0.35],
  ['impacto', A('A07b', 'usuário perdido'), 0.45],
  ['carimbo', A('A07b', 'usuário perdido', 0.5), 0.3],
  ['tick', A('A01', 'já teve', 0.3), 0.18],
];

/** Linhas dos quadros lado a lado (Compare) e carimbos do placar: um tique por linha. */
const ticks = (id: string, ph: (string | [string, number])[], v = 0.2): Fx[] => ph.map((p) => ['tick', typeof p === 'string' ? A(id, p) : A(id, p[0], p[1]), v]);
const FX_EXTRA: Fx[] = [
  ...ticks('F03', ['Faturamento', 'Mais atuar', 'Mais seis', 'Na Europa', 'E quarenta', ['E quarenta', 1.2]]),
  ...ticks('F05', ['O DMA já', 'A Europa já multou', 'A Europa já tem', 'O PL ainda', 'Falta sanção', 'O Brasil ainda não', 'O Brasil ainda está']),
  ...ticks('F07', ['A Europa tem', 'serviços', 'processos', 'encerrados', 'O Brasil tem', 'trezentos', 'Relator', 'E uma estimativa']),
  ...(['Multa sim', 'Loja alternativa', 'Tela de escolha', 'Concentração', 'Usuário perdido'].map((p) => ['carimbo', A('G08', p, 0.35), 0.32] as Fx)),
  ['impacto', A('G08', 'Então o placar'), 0.4],
  // a tarja do final europeu é arrancada
  ['rasgo', A('E01', 'Primeiras multas', -0.35), 0.5],
  ['whoosh', A('E01', 'Primeiras multas', -0.3), 0.35],
  ['impacto', A('E01', 'Primeiras multas', 0.1), 0.45],
  ['impacto', A('E03', 'A lei morde'), 0.45],
  ['seco', A('E03', 'Mas não arranca', 0.4), 0.5],
  ['impacto', A('G01', 'A lei mordeu'), 0.45],
  ['tecla', A('H07', 'O que mudou'), 0.25],
  ['impacto', SC.I04.start + 0.3, 0.35],
  ['whoosh', SC.J01.start + 0.1, 0.35],
  ['ding', SC.J01.start + 0.8, 0.3],
  ['impacto', SC.J01.end - 2.4, 0.45],
  ['seco', END - 0.05, 0.5],
];

// troca de plano: só um sopro baixo (é fusão, não cartão entrando)
const FX_CUTS: Fx[] = SHOTS.slice(1).map((s, i) => [i % 3 === 2 ? 'whoosh' : 'swish', s.from + 0.05, i % 3 === 2 ? 0.14 : 0.1]);
const FX_SLIDES: Fx[] = SHOTS.flatMap((s) => (isCfg(s.e) ? slideSfx(s.e, s.from) : []));

/** Tira efeitos repetidos muito próximos (mesmo arquivo a menos de 0,12 s). */
const dedupe = (fx: Fx[]) => {
  const out: Fx[] = [];
  [...fx].sort((a, b) => a[1] - b[1]).forEach((f) => {
    if (!out.some((g) => g[0] === f[0] && Math.abs(g[1] - f[1]) < 0.12)) out.push(f);
  });
  return out;
};
export const SFX: Fx[] = dedupe([...FX_S01, ...FX_EXTRA, ...FX_CUTS, ...FX_SLIDES]).filter(([, t]) => t >= 0 && t < END);

export const spoiler03EpFrames = ETL.durationInFrames;

export const Spoiler03Ep: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const endFade = interpolate(t, [END - 0.3, END - 0.02], [0, 1], cl);
  const fixedO = interpolate(t, [SC.A01.end + 0.4, SC.A01.end + 1], [0, 1], cl) * (1 - interpolate(t, [SC.I04.start - 0.2, SC.I04.start + 0.3], [0, 1], cl));
  return (
    <TimeProvider time={EP}>
      <AbsoluteFill style={{background: INK}}>
        <DarkBg />
        {SHOTS.map((s) => {
          const E = s.e;
          return (
            <Shot key={s.id} name={s.id} from={s.from} to={s.to} fadeIn={s.from === 0 ? 0 : 0.3} fadeOut={s.to < END}>
              {isCfg(E) ? <Slide c={E} /> : <E />}
            </Shot>
          );
        })}
        <AbsoluteFill style={{opacity: fixedO}}>
          <Bug />
        </AbsoluteFill>
        {/* abertura e fecho já têm a frase grande na tela: sem legenda duplicada ali */}
        <Captions hide={[[0, SC.A02.start - 0.05], [SC.I04.start - 0.1, END + 1]]} />
        <Grain />
        <AbsoluteFill style={{background: '#000', opacity: endFade}} />
        <Audio src={staticFile('spoiler03/ep_narracao.mp3')} />
        {SFX.map(([f, at, v], i) => (
          <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3.2 * FPS)} name={`sfx ${f}`}>
            <Audio src={staticFile(`spoiler03/sfx/${f}.wav`)} volume={v} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </TimeProvider>
  );
};


