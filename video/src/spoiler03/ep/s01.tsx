import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {BRoll, BigLine, COND, Cam, Footer, Kicker, MiniTarja, RedBox, Vignette, cl, ez, useScene, useT} from '../kit';
import {Abertura, useA} from '../Previa';
import {ACC, BLUE, Flag, GRAY, GREEN, PAPER, SlideCfg, useR} from './parts';

// S01 do EP03: abertura (prévia + faixa de dados), linha do tempo, Cade, portão, mapa da UE e os planos novos
// A08 (o desenho), A09 (tramitação), A10 (o que o PL cobre), A11 (a pergunta).

/** Faixa de dados no rodapé da abertura: o essencial de cada lado em etiquetas curtas. */
const Chip: React.FC<{at: number; children: React.ReactNode; c?: string}> = ({at, children, c = ACC}) => {
  const t = useT();
  const k = ez(t, at, 0.45);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(6,14,16,0.82)', border: '2px solid rgba(255,255,255,0.12)', borderRadius: 40, padding: '10px 24px 8px', opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
      <div style={{width: 12, height: 12, borderRadius: 6, background: c}} />
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 32, letterSpacing: 2, color: PAPER, whiteSpace: 'nowrap'}}>{children}</div>
    </div>
  );
};

export const AberturaEp: React.FC = () => {
  const a = useA();
  const t = useT();
  const sc = useScene();
  const x = a('A01', 'já teve', -0.15);
  const end = sc('A01').end + 0.05;
  const o1 = 1 - interpolate(t, [x - 0.1, x + 0.2], [0, 1], cl);
  const o2 = interpolate(t, [x + 0.1, x + 0.4], [0, 1], cl) * (1 - interpolate(t, [end, end + 0.25], [0, 1], cl));
  return (
    <AbsoluteFill>
      <Abertura />
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', gap: 18, opacity: o1}}>
        <Chip at={0.5} c={GREEN}>PL 4.675/2025</Chip>
        <Chip at={1.0} c={GREEN}>APROVADO NA CÂMARA · 03/12/2026</Chip>
        <Chip at={1.5} c={GREEN}>FALTAM SENADO E SANÇÃO</Chip>
      </div>
      {t > x && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', gap: 18, opacity: o2}}>
          <Chip at={x + 0.3} c={BLUE}>UNIÃO EUROPEIA · 27 PAÍSES</Chip>
          <Chip at={x + 0.8} c={BLUE}>DIGITAL MARKETS ACT</Chip>
          <Chip at={x + 1.3} c={BLUE}>OBRIGAÇÕES DESDE 07/03/2024</Chip>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** "Mas também tem pesquisa mostrando usuário perdido" (versão do episódio, sem a pergunta final da prévia). */
export const UsuarioPerdido: React.FC = () => {
  const r = useR('A07');
  return (
    <AbsoluteFill>
      <BRoll file="celular-rua.mp4" len={31.948} from={4} dim={0.42} sat={0.7} seed={37} />
      <Vignette k={0.7} />
      <Cam push={0.04}>
        <div style={{position: 'absolute', left: 150, top: 230}}>
          <Kicker at={0.15} color={ACC}>
            MAS TAMBÉM TEM
          </Kicker>
          <BigLine size={80} at={r('pesquisa')} font={COND} style={{fontWeight: 600, letterSpacing: 2}}>
            PESQUISA MOSTRANDO
          </BigLine>
          <div style={{marginTop: 16}}>
            <RedBox size={120} at={r('usuário perdido')}>
              USUÁRIO PERDIDO
            </RedBox>
          </div>
        </div>
        <MiniTarja at={r('usuário perdido') + 0.5} style={{right: 160, bottom: 300}} size={56} />
      </Cam>
      <Footer text="Fontes: Nextrade (2025) · ECIPE/Ipsos (jul/2025) — números no fim do episódio" />
    </AbsoluteFill>
  );
};

export const A08: SlideCfg = {
  id: 'A08',
  bg: {tint: '#17302F'},
  k: ['Repara', 'O DESENHO DO PL 4.675/2025', ACC],
  t: [['Repara', 'TRÊS PASSOS, NESSA ORDEM', 84]],
  blocks: [
    {
      kind: 'steps',
      pos: {x: 150, y: 360},
      out: ['Na Europa', -0.45],
      items: [
        {at: 'identifica', t: 'IDENTIFICA', s: 'designa quem controla a porta'},
        {at: 'obriga', t: 'OBRIGA', s: 'impõe deveres a cada empresa'},
        {at: 'acompanha', t: 'ACOMPANHA', s: 'revisa e cobra o cumprimento'},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 640}, at: 'Não precisa', t: 'SEM ESPERAR O DANO ACONTECER', size: 60, out: ['Na Europa', -0.45]},
    {
      kind: 'ruler',
      pos: {x: 150, y: 330},
      at: ['Na Europa', -0.35],
      items: [
        {at: 'saiu do papel', f: 0.22, t: '07/03/2024', s: 'OBRIGAÇÕES DO DMA EM VIGOR', c: BLUE},
        {at: 'primeiras multas', f: 0.72, t: '2025', s: 'PRIMEIRAS MULTAS (VALORES: MAIS ADIANTE)', c: ACC, up: false},
      ],
    },
  ],
  src: 'Fontes: PL 4.675/2025 — texto aprovado pela Câmara · Comissão Europeia — aplicação do DMA (2024–2025)',
};

export const A09: SlideCfg = {
  id: 'A09',
  bg: {v: 'v02-congresso-brasilia.mp4', len: 10.75, dim: 0.24, blur: 3},
  k: ['O Brasil', 'BRASIL · O CAMINHO DO PL 4.675/2025', GREEN],
  t: [['O Brasil', 'AINDA NO COMEÇO', 96]],
  blocks: [
    {
      kind: 'ruler',
      pos: {x: 150, y: 330},
      at: 'O governo',
      now: 0.62,
      items: [
        {at: 'O governo', f: 0.06, t: 'SET/2025', s: 'GOVERNO ENVIA (18/09/2025)', c: GREEN},
        {at: ['A Câmara', -0.25], f: 0.36, t: 'MAR/2026', s: 'URGÊNCIA APROVADA (18/03)', c: GREEN, up: false},
        {at: 'aprovou', f: 0.62, t: '03/12/2026', s: 'CÂMARA APROVA · 311 × 160', c: GREEN},
        {at: 'Agora o texto', f: 0.92, t: 'SENADO', s: 'É AQUI QUE ESTÁ', c: ACC, up: false},
      ],
    },
    {kind: 'box', pos: {x: 150, y: 700}, at: 'catorze meses', t: '14 MESES DO ENVIO À APROVAÇÃO NA CÂMARA', size: 52, out: ['E isso não', -0.1]},
    {kind: 'big', pos: {x: 150, y: 690}, lines: [{at: 'É sinal', t: <span style={{color: ACC}}>É SINAL.</span>, size: 110}]},
  ],
  src: 'Fonte: Congresso Nacional — tramitação do PL 4.675/2025 (envio 18/09/2025 · urgência 18/03/2026 · Câmara 03/12/2026)',
};

export const A10: SlideCfg = {
  id: 'A10',
  bg: {tint: '#152943'},
  k: ['O projeto', 'O QUE O PL COBRE — E O QUE ELE NÃO COBRE', ACC],
  blocks: [
    {
      kind: 'tags',
      pos: {x: 150, y: 230},
      cols: 4,
      ts: 40,
      out: ['Eu vou', -0.2],
      items: [
        {at: 'transparência', t: 'TRANSPARÊNCIA', s: 'regras e rankings explicados', c: GREEN},
        {at: 'interoperabilidade', t: 'INTEROPERABILIDADE', s: 'serviços que conversam', c: GREEN},
        {at: 'acesso', t: 'ACESSO A DADOS', s: 'quem gera, acessa', c: GREEN},
        {at: 'tela de escolha', t: 'TELA DE ESCOLHA', s: 'você define o padrão', c: GREEN},
      ],
    },
    {kind: 'tags', pos: {x: 150, y: 470, w: 640}, cols: 1, ts: 64, out: ['Eu vou', -0.2], items: [{at: 'Mas não fala', t: 'CONTEÚDO', s: 'moderação de redes sociais fica de fora', c: '#55696B', strike: ['conteúdo', 0.25]}]},
    {kind: 'stamp', pos: {x: 880, y: 500}, at: ['conteúdo', 0.45], t: 'FORA DO PL', size: 76, rot: -7, out: ['Eu vou', -0.2]},
    {kind: 'big', pos: {x: 0, y: 160, center: true}, out: ['Sem torcida', -0.15], lines: [{at: 'Eu vou', t: 'O QUE ESTÁ NA TELA:', size: 64, cond: true, c: GRAY}]},
    {
      kind: 'big',
      pos: {x: 0, y: 260, center: true},
      out: ['E no fim', -0.15],
      lines: [
        {at: 'Sem torcida', t: 'SEM TORCIDA.', size: 120},
        {at: 'Só dado', t: 'SÓ DADO.', size: 120},
        {at: 'Só o que', t: <span style={{color: ACC}}>SÓ O QUE ACONTECEU.</span>, size: 120},
      ],
    },
    {kind: 'stamp', pos: {x: 0, y: 360, center: true}, at: 'um veredito', t: 'NO FIM: O VEREDITO', size: 96, rot: -5},
  ],
  src: 'Fonte: PL 4.675/2025 — texto aprovado pela Câmara — 03/12/2026',
};

export const A11: SlideCfg = {
  id: 'A11',
  bg: {v: 'v07-paulista-drone.mp4', len: 42.97, from: 28, dim: 0.3},
  blocks: [
    {
      kind: 'node',
      out: ['Porque não', -0.2],
      render: (r) => (
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', gap: 140}}>
          <div style={{textAlign: 'center'}}>
            <BigLine at={r('copiando')} size={64} font={COND} style={{fontWeight: 600, letterSpacing: 3}}>
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 20}}>
                <Flag c="br" w={80} /> O BRASIL ESTÁ
              </span>
            </BigLine>
            <BigLine at={r(['copiando', 0.1])} size={130} color={GREEN}>
              COPIANDO?
            </BigLine>
          </div>
          <div style={{textAlign: 'center'}}>
            <BigLine at={r('indo além')} size={64} font={COND} style={{fontWeight: 600, letterSpacing: 3}}>
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 20}}>
                OU <Flag c="ue" w={80} /> ESTÁ
              </span>
            </BigLine>
            <BigLine at={r(['indo além', 0.1])} size={130} color={BLUE}>
              INDO ALÉM?
            </BigLine>
          </div>
        </div>
      ),
    },
    {
      kind: 'big',
      pos: {x: 0, y: 250, center: true},
      lines: [
        {at: 'não é sobre gostar', t: 'NÃO É SOBRE GOSTAR OU NÃO DE GIGANTE', size: 64, cond: true, c: '#B9C7C8'},
        {at: 'quem manda', t: <span>QUEM MANDA <span style={{color: ACC}}>NA PORTA?</span></span>, size: 150},
        {at: 'chega no seu', t: 'E ISSO CHEGA NO SEU CELULAR', size: 64, cond: true},
      ],
    },
  ],
  src: 'Spoiler do Brasil · EP03 · PL 4.675/2025 (Brasil) × Digital Markets Act (União Europeia)',
};
