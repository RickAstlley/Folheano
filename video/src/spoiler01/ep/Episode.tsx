import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {S01, S02, S03, S04a, S04b} from './b1';
import {S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15} from './b2';
import {S16, S17, S18, S19, S20, S23, S24} from './b3';
import {S25, S26, S27, S29, S30, S31, S32} from './b4';
import {S33, S34, S35, S36, S37, S38} from './b5';
import {S39, S44, S46, S47} from './b6';
import {S48, S49, S50, S51} from './b7';
import {Bug, Captions, FPS, Faixa, FixedChip, Grain, INK, SC, Shot, Sting, cl, mk, tl} from './kit';

// Spoiler do Brasil — EP01 completo, 16:9 (~13 min). Narração: public/spoiler01/ep_narracao.mp3 (scripts/build-spoiler01-ep.mjs).

type ShotDef = {C: React.FC; id: string; lead?: number; fadeIn?: number};
type Item = ShotDef | {sting: number};

// Ordem do vídeo: planos (um ou mais trechos S do roteiro) e vinhetas entre blocos.
const ORDER: Item[] = [
  {C: S01, id: 'S01', fadeIn: 0},
  {C: S02, id: 'S02'},
  {C: S03, id: 'S03'},
  {C: S04a, id: 'S04a'},
  {C: S04b, id: 'S04b', fadeIn: 0.15},
  {sting: 0},
  {C: S05, id: 'S05', fadeIn: 0},
  {C: S06, id: 'S06'},
  {C: S07, id: 'S07'},
  {C: S08, id: 'S08'},
  {C: S09, id: 'S09'},
  {C: S10, id: 'S10'},
  {C: S11, id: 'S11'},
  {C: S12, id: 'S12'},
  {C: S13, id: 'S13'},
  {C: S14, id: 'S14'},
  {C: S15, id: 'S15'},
  {sting: 1},
  {C: S16, id: 'S16', fadeIn: 0},
  {C: S17, id: 'S17'},
  {C: S18, id: 'S18'},
  {C: S19, id: 'S19'},
  {C: S20, id: 'S20'}, // S20–S22
  {C: S23, id: 'S23'},
  {C: S24, id: 'S24'},
  {C: S25, id: 'S25', lead: 0.6, fadeIn: 0.6},
  {C: S26, id: 'S26'},
  {C: S27, id: 'S27'}, // S27–S28 (tarja arrancada)
  {C: S29, id: 'S29', lead: 0.9, fadeIn: 0.5},
  {C: S30, id: 'S30'},
  {C: S31, id: 'S31'},
  {C: S32, id: 'S32'},
  {C: S33, id: 'S33', lead: 0.12, fadeIn: 0},
  {C: S34, id: 'S34', lead: 0.4},
  {C: S35, id: 'S35'},
  {C: S36, id: 'S36'},
  {C: S37, id: 'S37'},
  {C: S38, id: 'S38'},
  {sting: 2},
  {C: S39, id: 'S39', fadeIn: 0}, // S39–S43
  {C: S44, id: 'S44'}, // S44–S45
  {C: S46, id: 'S46'},
  {C: S47, id: 'S47'},
  {sting: 3},
  {C: S48, id: 'S48', fadeIn: 0},
  {C: S49, id: 'S49'},
  {C: S50, id: 'S50'},
  {C: S51, id: 'S51', lead: 0.6, fadeIn: 0.5},
];

const shots = (() => {
  const res: {name: string; C: React.FC; from: number; to: number; fadeIn: number; fadeOut: boolean}[] = [];
  ORDER.forEach((it, i) => {
    if ('sting' in it) return;
    const prev = ORDER[i - 1];
    const next = ORDER[i + 1];
    const from = i === 0 ? 0 : prev && 'sting' in prev ? tl.stings[prev.sting].to - 0.3 : SC[it.id].start - (it.lead ?? 0.15);
    let to = tl.end;
    if (next && 'sting' in next) to = tl.stings[next.sting].from + 0.35;
    else if (next) to = SC[next.id].start - (next.lead ?? 0.15) + 0.35;
    // Sai com fade só quando o próximo plano entra com fade (corte seco e vinheta cobrem a troca sozinhos).
    const fadeOut = !!next && !('sting' in next) && (next.fadeIn ?? 0.3) > 0;
    res.push({name: it.id, C: it.C, from, to, fadeIn: it.fadeIn ?? 0.3, fadeOut});
  });
  return res;
})();

// Efeitos sonoros: [arquivo, tempo absoluto (s), volume]. Sem trilha.
const at = (id: string, phrase: string, d = 0, nth = 0) => mk(id, phrase, nth) + d;
export const SFX: [string, number, number][] = [
  ...tl.stings.map((s) => ['whoosh', s.from - 0.12, 0.45] as [string, number, number]),
  ['impacto', at('S03', 'tarja', 0.02), 0.65], // cai quando a tarja assenta (mola começa 0,1 s antes da palavra)
  ['swish', at('S04b', 'No Reino', 0.05), 0.3],
  ['carimbo', at('S05', 'publicada no', 0.1), 0.45],
  ['tick', at('S06', 'Primeira'), 0.3],
  ['tick', at('S06', 'Segunda'), 0.3],
  ['swish', at('S06', 'tudo isso'), 0.28],
  ['tick', at('S07', 'Passo um'), 0.32],
  ['tick', at('S07', 'Passo dois'), 0.32],
  ['risco', at('S07', 'É dia', 0.03, 1), 0.4], // 2º "é dia" (o 1º está dentro de "Não é dia")
  ['risco', at('S08', 'para quarenta e duas'), 0.4],
  ['tick', at('S08', 'quarenta e duas'), 0.32],
  ['tick', at('S09', 'Passo três'), 0.32],
  ['carimbo', at('S09', 'Agora o limite'), 0.45],
  ['swish', SC.S10.start + 0.05, 0.28], // entrada do card do STF
  ['carimbo', at('S10', 'continua de pé'), 0.45],
  ['tick', at('S11', 'você sabe'), 0.3],
  ['pulso', at('S13', 'catorze vírgula oito', 0.6), 0.3],
  ['impacto', at('S14', 'a empresa aguenta'), 0.35],
  ['swish', at('S15', 'Outro país', -0.2), 0.32],
  ['swish', at('S16', 'Na época'), 0.28],
  ['carimbo', at('S17', 'Guarda essa'), 0.45],
  ...(['de junho', 'sessenta e uma', 'cerca de dois', 'com o mesmo'] as const).map((p) => ['tick', at('S18', p), 0.28] as [string, number, number]),
  ...(['adotou', 'escalonou', 'cada setor'] as const).map((p) => ['swish', at('S19', p, -0.1), 0.22] as [string, number, number]),
  ['tick', at('S21', 'Cem por cento do'), 0.32],
  ['tick', at('S21', 'Oitenta'), 0.32],
  ['tick', at('S21', 'E a meta'), 0.32],
  ['risco', at('S22', 'Repara'), 0.3],
  ...(['naquela', 'na tarefa', 'no processo'] as const).map((p) => ['tick', at('S23', p, -0.1), 0.28] as [string, number, number]),
  ['impacto', at('S24', 'a empresa aguenta'), 0.32],
  ['alerta', SC.S25.start - 0.45, 0.45],
  ['tick', at('S26', 'Isso dá'), 0.3],
  ['tick', at('S26', 'E dezoito'), 0.3],
  ['tensao', at('S28', 'sai', 0.12) - 3.0, 0.5],
  ['rasgo', at('S28', 'sai', 0.12), 0.9],
  ['impacto', at('S29', 'oitenta e nove', -0.12), 0.42], // pulso do 89% (a revelação foi no rasgo)
  ['impacto', at('S29', 'cinquenta e um', -0.12), 0.3],
  ['risco', at('S30', 'não oitenta', 0.5), 0.4],
  ['tick', at('S31', 'mais da'), 0.3],
  ['swish', SC.S32.start - 0.1, 0.25],
  ['alerta', at('S32', 'Lembra', -0.1), 0.45],
  ['impacto', at('S33', 'teste voluntário'), 0.6],
  ['impacto', at('S33', 'E sem'), 0.5],
  ['risco', at('S36', 'No teste britânico', 0.4), 0.4],
  ['tick', at('S37', 'Quem é a favor'), 0.3],
  ['tick', at('S37', 'Quem é contra'), 0.3],
  ['carimbo', at('S37', 'O retrato'), 0.38],
  ['carimbo', at('S38', 'É lei'), 0.55],
  ['tick', at('S39', 'Tamanho'), 0.28],
  ['tick', at('S40', 'Entrada'), 0.28],
  ['tick', at('S41', 'Formato'), 0.28],
  ['tick', at('S42', 'Redução'), 0.28],
  ['tick', at('S43', 'Salário'), 0.28],
  ['carimbo', at('S43', 'Nesse ponto'), 0.5],
  ...(['S44:Primeiro', 'S44:Segundo', 'S45:Terceiro'] as const).map((x) => {
    const [id, p] = x.split(':');
    return ['tick', at(id, p), 0.28] as [string, number, number];
  }),
  ['swish', at('S46', 'Quem vai', -0.1), 0.28],
  ...(['Primeiro', 'Segundo', 'E terceiro'] as const).map((p) => ['tick', at('S47', p), 0.28] as [string, number, number]),
  ...(['No Reino', 'Um ano', 'e cinquenta', 'Mas foi', 'No Brasil', 'As quarenta'] as const).map((p) => ['tick', at('S48', p, -0.1), 0.26] as [string, number, number]),
  ['carimbo', at('S50', 'Comenta'), 0.45],
];

const FAIXA: [number, number] = [SC.S34.start - 0.4, SC.S38.pauseEnd - 0.3];

const Fixed: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const dy = interpolate(t, [FAIXA[0] - 0.4, FAIXA[0], FAIXA[1], FAIXA[1] + 0.4], [0, 62, 62, 0], cl);
  const o = interpolate(t, [SC.S51.start - 0.8, SC.S51.start - 0.3], [1, 0], cl);
  return (
    <AbsoluteFill style={{opacity: o * interpolate(t, [0.2, 0.7], [0, 1], cl)}}>
      <FixedChip dy={dy} />
      <Bug dy={dy} />
    </AbsoluteFill>
  );
};

// bare: sem legenda, fixos, faixa e granulado (usado pelos cortes 9:16, que desenham os seus).
export const Spoiler01Ep: React.FC<{bare?: boolean}> = ({bare = false}) => {
  const stingHide = tl.stings.map((s) => [s.from - 0.05, s.to] as [number, number]);
  return (
    <AbsoluteFill style={{background: INK}}>
      {shots.map((s) => (
        <Shot key={s.name} name={s.name} from={s.from} to={s.to} fadeIn={s.fadeIn} fadeOut={s.fadeOut}>
          <s.C />
        </Shot>
      ))}
      {!bare && (
        <>
          <Shot name="Faixa B5" from={FAIXA[0]} to={FAIXA[1] + 0.5} fadeIn={0}>
            <Faixa show={0} hide={FAIXA[1] - FAIXA[0]} />
          </Shot>
          <Fixed />
          <Captions hide={[...stingHide, [SC.S51.end + 0.4, 99999]]} />
        </>
      )}
      {tl.stings.map((s, i) => (
        <Shot key={`v${i}`} name={`Vinheta ${s.n}`} from={s.from - 0.05} to={s.to} fadeIn={0}>
          <Sting n={s.n} title={s.title} dur={s.to - s.from + 0.05} />
        </Shot>
      ))}
      {!bare && <Grain />}

      <Audio src={staticFile('spoiler01/ep_narracao.mp3')} />
      {SFX.map(([f, t, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(t * FPS))} durationInFrames={Math.round(3.2 * FPS)} name={`sfx ${f}`}>
          <Audio src={staticFile(`spoiler01/sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
