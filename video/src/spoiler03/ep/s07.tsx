import React from 'react';
import {COND, HEAD, PAPER, Stamp, blurIn, ez, useT} from '../kit';
import {ACC, Anc, GRAY, GREEN, RED_SOFT, SlideCfg} from './parts';

// S07 — o veredito: o que a lei fez, o que não mudou, a porta mais dura do Brasil, o placar e "pressão, não milagre".

type R = (a: Anc | undefined) => number;

/** Placar linha a linha: item + carimbo SIM (verde = avanço, vermelho = atrito). */
const Placar: React.FC<{r: R; rows: {at: Anc; t: string; v: string; c: string}[]}> = ({r, rows}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: 150, top: 190, width: 1300}}>
      {rows.map((w, i) => {
        const a = r(w.at);
        const k = ez(t, a, 0.5);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 104, borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: Math.min(1, k * 1.3), filter: blurIn(k, 8)}}>
            <div style={{fontFamily: HEAD, fontSize: 60, color: PAPER}}>{w.t}</div>
            <Stamp at={a + 0.35} size={52} rot={-6} color={w.c}>
              {w.v}
            </Stamp>
          </div>
        );
      })}
    </div>
  );
};

export const G01: SlideCfg = {
  id: 'G01',
  bg: {tint: '#0E1A1C'},
  blocks: [
    {kind: 'stamp', pos: {x: 0, y: 240, center: true}, at: 'Veredito', t: 'VEREDITO', size: 150, rot: -5},
    {kind: 'big', pos: {x: 0, y: 520, center: true}, lines: [{at: 'A lei mordeu', t: <span style={{color: ACC}}>A LEI MORDEU.</span>, size: 120}]},
  ],
};

export const G02: SlideCfg = {
  id: 'G02',
  bg: {tint: '#17302F'},
  k: ['Na Europa', 'NA EUROPA, TEVE', GREEN],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 170},
      size: 48,
      items: [
        {at: 'teve multa', t: 'MULTA: APPLE · META · GOOGLE', c: GREEN},
        {at: 'Teve loja', t: 'LOJA ALTERNATIVA', c: GREEN},
        {at: 'Teve tela', t: 'TELA DE ESCOLHA', c: GREEN},
        {at: 'Teve navegador', t: 'NAVEGADOR NOVO GANHANDO USUÁRIO', c: GREEN},
        {at: 'Teve interoperabilidade', t: 'INTEROPERABILIDADE (LIMITADA)', c: GREEN},
        {at: 'Teve revisão', t: 'REVISÃO OFICIAL: "ADEQUADO À FINALIDADE"', c: GREEN},
      ],
    },
  ],
  src: 'Fonte: Comissão Europeia (2024–2026)',
};

export const G03: SlideCfg = {
  id: 'G03',
  bg: {v: 'v06-rua-antuerpia.mp4', len: 16.73, from: 9, dim: 0.32, blur: 2},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      out: ['A lei não ficou', -0.2],
      lines: [
        {at: 'Isso é fato', t: 'ISSO É FATO.', size: 90},
        {at: 'Mas fato', t: <span style={{color: GRAY}}>MAS FATO ≠ TRANSFORMAÇÃO COMPLETA.</span>, size: 70},
        {at: 'A pergunta', t: <span style={{color: ACC}}>QUANTO CHEGOU NA PONTA?</span>, size: 100},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 230},
      lines: [
        {at: 'A lei não ficou', t: <span style={{color: GREEN}}>A LEI NÃO FICOU NO PAPEL.</span>, size: 96},
        {at: 'Mas os portões', t: <span style={{color: ACC}}>MAS OS PORTÕES CONTINUAM DE PÉ.</span>, size: 96},
      ],
    },
  ],
};

export const G04: SlideCfg = {
  id: 'G04',
  bg: {tint: '#2A2333'},
  k: ['Google com mais', 'OS PORTÕES', ACC],
  blocks: [
    {
      kind: 'stats',
      pos: {x: 150, y: 190},
      gap: 110,
      items: [
        {at: 'Google com mais', txt: '90%+', label: 'DAS BUSCAS NA EUROPA: GOOGLE', size: 150},
        {at: 'gatekeepers', v: 7, label: 'GATEKEEPERS SEGUEM NO GRUPO', size: 150},
        {at: 'serviços', txt: '23', label: 'SERVIÇOS DESIGNADOS', size: 150},
      ],
    },
  ],
  src: 'Fontes: StatCounter (buscas, Europa) · Comissão Europeia — revisão do DMA (28/04/2026)',
};

export const G05: SlideCfg = {
  id: 'G05',
  bg: {tint: '#152943'},
  k: ['O usuário comum', 'O USUÁRIO COMUM NEM SABE QUE A LEI EXISTE', RED_SOFT],
  blocks: [
    {
      kind: 'stats',
      pos: {x: 150, y: 190},
      gap: 80,
      items: [
        {at: 'oitenta', v: 80, suf: '%', label: 'NUNCA OUVIRAM FALAR DO DMA', c: RED_SOFT, size: 120},
        {at: 'trinta e nove', v: 39, suf: '%', label: 'TAREFAS FICARAM MAIS COMPLICADAS', c: RED_SOFT, size: 120},
      ],
    },
    {
      kind: 'stats',
      pos: {x: 150, y: 480},
      gap: 80,
      items: [
        {at: 'Só dois', v: 2, label: 'SERVIÇOS PEQUENOS NO WHATSAPP ABERTO', c: RED_SOFT, size: 120},
        {at: 'Buscas por', txt: '+20%', label: 'BUSCAS POR "MAPS", SEM GANHO PARA RIVAIS', c: RED_SOFT, size: 120},
      ],
    },
  ],
  src: 'Fontes: ECIPE/Ipsos (jul/2025) · Comissão Europeia · Pape & Rossi (2025)',
};

export const G06: SlideCfg = {
  id: 'G06',
  bg: {v: 'v09-noite-timelapse.mp4', len: 8.0, dim: 0.36},
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 170},
      size: 54,
      out: ['É uma lei', -0.2],
      items: [
        {at: 'Ninguém foi', t: 'NINGUÉM DESMEMBRADO', mark: '✕', markBg: RED_SOFT},
        {at: 'As multas', t: 'MULTAS = FRAÇÃO DO FATURAMENTO', mark: '÷', markBg: ACC},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 440},
      out: ['É uma lei', -0.2],
      lines: [
        {at: 'Então não é', t: 'NÃO É VITÓRIA TOTAL.', size: 80},
        {at: 'Nem fracasso', t: 'NEM FRACASSO TOTAL.', size: 80},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 170},
      lines: [
        {at: 'É uma lei', t: <span style={{color: GREEN}}>MUDOU A PORTA.</span>, size: 110},
        {at: 'Mas não mudou', t: <span style={{color: ACC}}>NÃO MUDOU O DONO DA RUA.</span>, size: 110},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 560}, at: 'E dono da rua', t: 'DONO DA RUA = QUEM DECIDE O QUE VOCÊ VÊ PRIMEIRO', size: 50},
  ],
};

export const G07: SlideCfg = {
  id: 'G07',
  bg: {tint: '#17302F'},
  k: ['O Brasil está', 'O BRASIL DESENHA UMA PORTA MAIS DURA', GREEN],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 180},
      size: 46,
      items: [
        {at: 'Critérios', t: 'CRITÉRIOS CUMULATIVOS', c: GREEN},
        {at: 'Seis', t: '6 CARACTERÍSTICAS', c: GREEN},
        {at: 'Designação', t: 'DESIGNAÇÃO POR ATÉ 6 ANOS', c: GREEN},
        {at: 'Revisão', t: 'REVISÃO EM 1 ANO', c: GREEN},
        {at: 'Obrigações', t: 'OBRIGAÇÕES REAVALIADAS EM 2 ANOS', c: GREEN},
      ],
    },
    {
      kind: 'list',
      pos: {x: 1150, y: 180},
      size: 52,
      items: [
        {at: 'Mas ainda falta', t: 'SENADO', mark: '?', markBg: ACC},
        {at: 'Falta sanção', t: 'SANÇÃO', mark: '?', markBg: ACC},
        {at: 'E falta o teste', t: 'O TESTE', mark: '?', markBg: RED_SOFT},
      ],
    },
    {kind: 'box', pos: {x: 1150, y: 80}, at: 'Mas ainda falta', t: 'AINDA FALTA', size: 50},
  ],
  src: 'Fonte: PL 4.675/2025 — texto aprovado pela Câmara',
};

export const G08: SlideCfg = {
  id: 'G08',
  bg: {tint: '#152943'},
  blocks: [
    {
      kind: 'node',
      out: ['Então o placar', -0.2],
      render: (r) => (
        <Placar
          r={r}
          rows={[
            {at: 'Multa sim', t: 'MULTA', v: 'SIM', c: GREEN},
            {at: 'Loja alternativa', t: 'LOJA ALTERNATIVA', v: 'SIM', c: GREEN},
            {at: 'Tela de escolha', t: 'TELA DE ESCOLHA', v: 'SIM', c: GREEN},
            {at: 'Concentração', t: 'CONCENTRAÇÃO', v: 'AINDA SIM', c: RED_SOFT},
            {at: 'Usuário perdido', t: 'USUÁRIO PERDIDO', v: 'SIM', c: RED_SOFT},
          ]}
        />
      ),
    },
    {
      kind: 'big',
      pos: {x: 0, y: 260, center: true},
      lines: [
        {at: 'Então o placar', t: <>PLACAR <span style={{color: ACC}}>MISTO.</span></>, size: 130},
        {at: 'Nem tudo', t: 'NEM TUDO VIROU. MAS NADA FICOU IGUAL.', size: 70, c: GRAY},
      ],
    },
  ],
  overlay: () => (
    <div style={{position: 'absolute', left: 150, top: 96, fontFamily: COND, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: ACC}}>O PLACAR EUROPEU</div>
  ),
  src: 'Fontes: Comissão Europeia (2024–2026) · ECIPE/Ipsos (jul/2025)',
};

export const G09: SlideCfg = {
  id: 'G09',
  bg: {tint: '#0E1A1C'},
  k: ['O veredito é este', 'O VEREDITO', ACC],
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 190},
      lines: [
        {at: 'a regra funciona', t: <>A REGRA FUNCIONA COMO <span style={{color: GREEN}}>PRESSÃO.</span></>, size: 96},
        {at: 'Não como milagre', t: <>NÃO COMO <span style={{color: RED_SOFT}}>MILAGRE.</span></>, size: 96},
        {at: 'Ela abre', t: 'ABRE ESPAÇO. NÃO GARANTE TROCA DE PODER.', size: 60, c: GRAY},
      ],
    },
    {kind: 'stamp', pos: {x: 150, y: 600}, at: 'com lupa', t: 'TESTE BRASILEIRO: COM LUPA, NÃO COM PRESSA', size: 50, rot: -3},
  ],
};

export const G10: SlideCfg = {
  id: 'G10',
  bg: {v: 'v02-congresso-brasilia.mp4', len: 10.75, from: 2, dim: 0.3, blur: 2},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 260, center: true},
      lines: [
        {at: 'O Brasil vai olhar', t: 'O BRASIL VAI OLHAR PARA ISSO?', size: 100},
        {at: 'Ou vai', t: <span style={{color: ACC}}>OU SÓ COPIAR O TEXTO?</span>, size: 110},
      ],
    },
  ],
};
