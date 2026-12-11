import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {MiniTarja, cl, useT} from '../kit';
import {Stripes} from '../Previa';
import {ACC, BLUE, COLD, COND, GRAY, GREEN, HEAD, ON_ACC, PAPER, RED_SOFT, SlideCfg} from './parts';

// S05 — o final europeu: a tarja é arrancada; multas, proporção, vitórias citadas, pesquisas de atrito e o quadro.

/** Tarja SPOILER que já está na tela e é rasgada ao meio no momento `at`. */
export const TarjaRasga: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 0.9], [0, 1], {...cl, easing: (x) => x * x});
  if (k >= 1) return null;
  const jag = 'polygon(0 0, 50% 0, 47% 18%, 53% 36%, 46% 55%, 52% 74%, 48% 100%, 0 100%)';
  const jagR = 'polygon(50% 0, 100% 0, 100% 100%, 48% 100%, 52% 74%, 46% 55%, 53% 36%, 47% 18%)';
  const half = (clip: string, dir: number) => (
    <div
      style={{
        position: 'absolute',
        left: -290,
        top: 380,
        width: 2500,
        clipPath: clip,
        background: ACC,
        boxShadow: '0 30px 90px rgba(0,0,0,0.75)',
        padding: '44px 0 40px',
        textAlign: 'center',
        transform: `translate(${dir * k * 900}px, ${k * k * 700}px) rotate(${-4 + dir * k * 22}deg)`,
        opacity: 1 - k * 0.3,
      }}
    >
      <Stripes pos="top" />
      <Stripes pos="bottom" />
      <div style={{fontFamily: HEAD, fontSize: 200, lineHeight: 1.08, color: ON_ACC, letterSpacing: 10}}>SPOILER</div>
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 52, letterSpacing: 7, color: ON_ACC, marginTop: 4}}>O FINAL EUROPEU</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(6,12,14,0.6)', opacity: 1 - k}} />
      {half(jag, -1)}
      {half(jagR, 1)}
    </AbsoluteFill>
  );
};

export const E01: SlideCfg = {
  id: 'E01',
  bg: {tint: '#2A2333'},
  k: ['Primeiras multas', 'O FINAL EUROPEU · AS MULTAS DO DMA', ACC],
  blocks: [
    {
      kind: 'bars',
      pos: {x: 150, y: 180},
      max: 500,
      lw: 300,
      bh: 46,
      items: [
        {at: 'Apple', label: 'APPLE', v: 500, txt: '€ 500 MI', c: ACC, sub: '23/04/2025 · impedia avisar de ofertas fora da App Store'},
        {at: 'Meta', label: 'META', v: 200, txt: '€ 200 MI', c: ACC, sub: '23/04/2025 · modelo "pague ou consinta"'},
        {at: 'Google multado', label: 'GOOGLE BUSCA', v: 460, txt: '€ 460 MI', c: BLUE, sub: 'jul/2026 · busca favorecendo os próprios serviços'},
        {at: 'Mais quatrocentos', label: 'GOOGLE PLAY', v: 430, txt: '€ 430 MI', c: BLUE, sub: 'jul/2026 · loja de apps'},
      ],
    },
    {kind: 'stamp', pos: {x: 1250, y: 300}, at: 'As duas recorreram', t: 'RECORRERAM', size: 54, rot: -8, c: RED_SOFT},
    {kind: 'box', pos: {x: 150, y: 770}, at: 'Google Play', t: 'SOMA: € 1,59 BILHÃO EM MULTAS', size: 46},
  ],
  overlay: (r) => <TarjaRasga at={r(['Primeiras multas', -0.35])} />,
  src: 'Fonte: Comissão Europeia — decisões de 23/04/2025 e jul/2026 · Apple e Meta recorreram ao Tribunal Geral da UE',
};

export const E02: SlideCfg = {
  id: 'E02',
  bg: {tint: '#152943'},
  k: ['A multa máxima', 'O TAMANHO DA MORDIDA · APPLE', ACC],
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 220},
      out: ['A multa máxima', -0.2],
      lines: [
        {at: 'Olha o tamanho', t: 'NÃO É TROCO.', size: 120},
        {at: 'Mas também', t: <span style={{color: ACC}}>MAS NÃO É DESMEMBRAMENTO.</span>, size: 100},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 230},
      out: ['A Apple faturou', -0.2],
      lines: [
        {at: 'A multa máxima', t: 'TETO DO DMA:', size: 70, c: GRAY},
        {at: ['A multa máxima', 0.15], t: <span style={{color: ACC}}>10% DO FATURAMENTO MUNDIAL</span>, size: 96},
        {at: 'As multas aplicadas', t: 'MULTA APLICADA: UMA FRAÇÃO DISSO.', size: 70},
      ],
    },
    {
      kind: 'bars',
      pos: {x: 150, y: 190},
      max: 391,
      lw: 420,
      out: ['Ninguém foi', -0.2],
      items: [
        {at: 'A Apple faturou', label: 'FATURAMENTO 2024', v: 391, txt: 'US$ 391 BI', c: COLD},
        {at: 'O teto', label: 'TETO DO DMA (10%)', v: 39.1, txt: 'US$ 39 BI', c: ACC},
        {at: 'Os quinhentos', label: 'MULTA APLICADA', v: 0.54, txt: '€ 500 MI', c: RED_SOFT, sub: 'menos de 0,2% do faturamento'},
      ],
    },
    {
      kind: 'big',
      pos: {x: 150, y: 230},
      lines: [
        {at: 'Ninguém foi', t: <span style={{color: ACC}}>NINGUÉM FOI DESMEMBRADO.</span>, size: 100},
        {at: 'A lei mexe', t: 'MEXE NO COMPORTAMENTO,', size: 76},
        {at: 'não na existência', t: <span style={{color: GRAY}}>NÃO NA EXISTÊNCIA DA EMPRESA.</span>, size: 76},
      ],
    },
  ],
  ficha: {
    at: ['A multa máxima', 0.2],
    y: 560,
    title: 'A CONTA',
    lines: [
      [['A multa máxima', 0.5], 'Teto do DMA: 10% do faturamento mundial'],
      ['zero vírgula', '€ 500 mi ≈ US$ 0,54 bi ÷ US$ 391 bi = 0,14%'],
    ],
    leave: ['Ninguém foi', -0.2],
  },
  src: 'Fontes: Apple — relatório anual 2024 (US$ 391 bi) · Comissão Europeia (23/04/2025) · DMA, art. 30',
};

export const E03: SlideCfg = {
  id: 'E03',
  bg: {v: 'v09-noite-timelapse.mp4', len: 8.0, dim: 0.34},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 300, center: true},
      lines: [
        {at: 'A lei morde', t: <span style={{color: ACC}}>A LEI MORDE.</span>, size: 150},
        {at: 'Mas não arranca', t: 'MAS NÃO ARRANCA A CABEÇA.', size: 96},
      ],
    },
  ],
};

export const E04: SlideCfg = {
  id: 'E04',
  bg: {tint: '#17302F'},
  k: ['Agora as vitórias', 'AS VITÓRIAS CITADAS PELA COMISSÃO', GREEN],
  blocks: [
    {
      kind: 'stats',
      pos: {x: 150, y: 170},
      gap: 80,
      items: [
        {at: 'Navegador Aloha', txt: '+250%', label: 'ALOHA · NOVOS USUÁRIOS', c: GREEN, size: 120},
        {at: 'Firefox', txt: '2×', label: 'FIREFOX · USUÁRIOS DIÁRIOS NO iOS (ALEMANHA E FRANÇA)', c: GREEN, size: 120},
        {at: 'Opera', txt: '+164%', label: 'OPERA · NOVOS USUÁRIOS', c: GREEN, size: 120},
      ],
    },
    {
      kind: 'bars',
      pos: {x: 150, y: 540},
      max: 65,
      lw: 520,
      items: [
        {at: 'A desistência', label: 'EPIC · DESISTÊNCIA ANTES', v: 65, txt: '65%', c: RED_SOFT},
        {at: ['vinte e cinco', -0.2], label: 'DEPOIS DO DMA', v: 25, txt: '25%', c: GREEN},
      ],
    },
  ],
  src: 'Fonte: dados das empresas citados pela Comissão Europeia (2025) · desistência = quem abandona a instalação no meio',
};

export const E05: SlideCfg = {
  id: 'E05',
  bg: {v: 'x-maos-celular.mp4', len: 15.02, from: 5, dim: 0.32},
  k: ['Chats de terceiros', 'WHATSAPP ABERTO A OUTROS APPS · NOV/2025', GREEN],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 200, w: 1100},
      cols: 2,
      ts: 64,
      h: 130,
      items: [
        {at: 'BirdyChat', t: 'BIRDYCHAT', c: GREEN},
        {at: 'Haiket', t: 'HAIKET', c: GREEN},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 400}, at: 'Alcance limitado', t: 'ALCANCE LIMITADO', size: 64, bg: COLD},
    {
      kind: 'big',
      pos: {x: 150, y: 560},
      lines: [{at: 'Ou seja', t: <>A PORTA ABRIU, <span style={{color: ACC}}>MAS POUCA GENTE ATRAVESSOU.</span></>, size: 70}],
    },
  ],
  src: 'Fonte: Comissão Europeia e Meta — interoperabilidade do WhatsApp (nov/2025)',
};

export const E06: SlideCfg = {
  id: 'E06',
  bg: {tint: '#2A2333'},
  k: ['Olha o outro lado', 'O OUTRO LADO · PESQUISA NEXTRADE', RED_SOFT],
  blocks: [
    {
      kind: 'stats',
      pos: {x: 150, y: 170},
      gap: 80,
      items: [
        {at: 'Dois terços', txt: '2/3', label: 'PRECISAM DE MAIS CLIQUES', c: RED_SOFT, size: 120},
        {at: 'sessenta e um', v: 61, suf: '%', label: 'DOS QUE BUSCAM MUITO: ATÉ 50% MAIS TEMPO', c: RED_SOFT, size: 120},
      ],
    },
    {
      kind: 'stats',
      pos: {x: 150, y: 470},
      gap: 80,
      items: [
        {at: 'quarenta e dois', v: 42, suf: '%', label: 'DOS VIAJANTES: BUSCA DE VOO E HOTEL PIOROU MUITO', c: RED_SOFT, size: 120},
        {at: 'Mais de quarenta', txt: '40%+', label: 'PAGARIAM PARA TER O RECURSO DE ANTES', c: RED_SOFT, size: 120},
      ],
    },
  ],
  ficha: {
    at: 'Pesquisa Nextrade',
    title: 'A PESQUISA',
    c: RED_SOFT,
    lines: [
      ['cinco mil', '5.000 consumidores'],
      ['vinte países', '20 países'],
      [['vinte países', 1.2], 'Feita em 2025'],
    ],
  },
  src: 'Fonte: Nextrade Group (2025) — pesquisa com consumidores europeus',
};

export const E07: SlideCfg = {
  id: 'E07',
  bg: {tint: '#152943'},
  k: ['Pesquisa ECIPE', 'PESQUISA ECIPE / IPSOS', RED_SOFT],
  blocks: [
    {kind: 'waffle', pos: {x: 150, y: 200}, at: 'oitenta', n: 80, c: COLD, big: '80%', label: 'NUNCA OUVIRAM FALAR DO DMA'},
    {kind: 'stats', pos: {x: 150, y: 620}, items: [{at: 'trinta e nove', txt: '39%', label: 'TAREFAS DO DIA A DIA FICARAM MAIS COMPLICADAS', c: RED_SOFT, size: 90}]},
  ],
  ficha: {
    at: ['Pesquisa ECIPE', 0.4],
    title: 'A PESQUISA',
    c: RED_SOFT,
    lines: [
      ['três mil', '3.500 pessoas'],
      ['sete países', '7 países da UE'],
      ['Julho', 'Julho de 2025'],
    ],
  },
  src: 'Fonte: ECIPE / Ipsos — pesquisa de julho de 2025',
};

export const E08: SlideCfg = {
  id: 'E08',
  bg: {v: 'v10-celular-rua.mp4', len: 31.95, from: 12, dim: 0.32},
  blocks: [
    {
      kind: 'big',
      pos: {x: 0, y: 290, center: true},
      lines: [
        {at: 'Traduzindo', t: 'TRADUZINDO:', size: 56, cond: true, c: GRAY},
        {at: 'a lei mudou', t: 'A LEI MUDOU O CAMINHO.', size: 110},
        {at: 'e muita gente', t: <span style={{color: ACC}}>E O CAMINHO FICOU MAIS LONGO.</span>, size: 100},
      ],
    },
  ],
};

export const E09: SlideCfg = {
  id: 'E09',
  bg: {tint: '#2A2333'},
  k: ['Google continua', 'OS PORTÕES CONTINUAM DE PÉ', ACC],
  blocks: [
    {
      kind: 'stats',
      pos: {x: 150, y: 170},
      gap: 90,
      items: [
        {at: 'Google continua', txt: '90%+', label: 'DAS BUSCAS NA EUROPA SEGUEM NO GOOGLE', c: ACC, size: 130},
        {at: 'Buscas por', txt: '+20%', label: 'BUSCAS POR "MAPS" DEPOIS QUE O MAPS SAIU DA BUSCA', c: ACC, size: 130},
        {at: 'Só dois', v: 2, label: 'SERVIÇOS PEQUENOS NO WHATSAPP ABERTO', c: ACC, size: 130},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 600}, at: 'Sem ganho', t: 'SEM GANHO PARA OS CONCORRENTES', size: 56, bg: RED_SOFT, fg: PAPER},
  ],
  src: 'Fontes: StatCounter (participação nas buscas, Europa) · Pape & Rossi (2025), buscas por "maps" · Comissão Europeia',
};

export const E10: SlideCfg = {
  id: 'E10',
  bg: {v: 'v03-celular-loja-apps.mp4', len: 57.96, from: 40, dim: 0.3, blur: 2},
  k: ['A Apple afirma', 'O QUE A APPLE DIZ', COLD],
  t: [['atrasa', <>“O DMA <span style={{color: ACC}}>ATRASA RECURSOS</span> NA UNIÃO EUROPEIA”</>, 80]],
  blocks: [{kind: 'box', pos: {x: 150, y: 460}, at: 'Essa justificativa', t: 'ARGUMENTO DA EMPRESA · TAMBÉM ENTRA NO PLACAR', size: 52, bg: COLD}],
  ficha: {
    at: ['atrasa', 0.8],
    y: 560,
    w: 600,
    title: 'EXEMPLOS (2024)',
    c: COLD,
    lines: [
      [['atrasa', 1.1], 'Espelhamento do iPhone no Mac'],
      [['atrasa', 1.5], 'Apple Intelligence: chegou depois na UE'],
    ],
  },
  src: 'Fonte: Apple — comunicado de 21/06/2024 e posições públicas sobre o DMA',
};

export const E11: SlideCfg = {
  id: 'E11',
  bg: {tint: '#17302F'},
  k: ['Olha o quadro', 'O QUADRO', ACC],
  blocks: [
    {
      kind: 'list',
      pos: {x: 150, y: 190},
      size: 50,
      out: ['Não é preto', -0.2],
      items: [
        {at: 'Tem multa', t: 'MULTA', c: GREEN},
        {at: 'Tem loja', t: 'LOJA ALTERNATIVA', c: GREEN},
        {at: 'Tem tela', t: 'TELA DE ESCOLHA', c: GREEN},
        {at: 'Tem navegador', t: 'NAVEGADOR NOVO', c: GREEN},
      ],
    },
    {
      kind: 'list',
      pos: {x: 900, y: 190},
      size: 50,
      out: ['Não é preto', -0.2],
      items: [
        {at: 'Mas o usuário', t: 'USUÁRIO NÃO SABE DA LEI', mark: '✕', markBg: RED_SOFT},
        {at: 'E o incumbente', t: 'QUEM JÁ MANDAVA SEGUE FORTE', mark: '✕', markBg: RED_SOFT},
      ],
    },
    {
      kind: 'big',
      pos: {x: 0, y: 290, center: true},
      lines: [
        {at: 'Não é preto', t: 'NÃO É PRETO NO BRANCO.', size: 100, c: GRAY},
        {at: 'É claro', t: <span style={{color: ACC}}>É CLARO E ESCURO AO MESMO TEMPO.</span>, size: 90},
      ],
    },
  ],
};

export const E12: SlideCfg = {
  id: 'E12',
  bg: {v: 'v09-noite-timelapse.mp4', len: 8.0, dim: 0.36},
  blocks: [
    {
      kind: 'big',
      pos: {x: 150, y: 190},
      out: ['E é isso', -0.2],
      lines: [
        {at: 'A lei mudou', t: <span style={{color: GREEN}}>A LEI MUDOU A PORTA.</span>, size: 110},
        {at: 'Não mudou', t: <span style={{color: ACC}}>NÃO MUDOU O DONO DA RUA.</span>, size: 110},
      ],
    },
    {
      kind: 'list',
      pos: {x: 150, y: 190},
      size: 60,
      out: ['Porque copiar', -0.2],
      items: [
        {at: 'Não para copiar o discurso', t: 'COPIAR O DISCURSO', mark: '✕', markBg: RED_SOFT, strike: ['Não para copiar o discurso', 0.6]},
        {at: 'Para copiar o teste', t: 'COPIAR O TESTE', c: GREEN},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 100}, at: 'E é isso', t: 'O QUE O BRASIL PRECISA OLHAR', size: 50, out: ['Porque copiar', -0.2]},
    {
      kind: 'big',
      pos: {x: 150, y: 240},
      lines: [
        {at: 'Porque copiar', t: 'COPIAR TEXTO É FÁCIL.', size: 100},
        {at: 'Copiar resultado', t: <span style={{color: ACC}}>COPIAR RESULTADO É OUTRA COISA.</span>, size: 90},
      ],
    },
  ],
  overlay: (r) => <MiniTarja at={r(['Copiar resultado', 1.2])} style={{right: 200, bottom: 300}} size={60} />,
};
