import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import data from './cortes.json';
import {ACC, BRoll, FPS, Grain, HEAD, INK, LogoMark, ON_ACC, PAPER, Photo, SANS, Shot, blurIn, cl, ez, src, usePop, useT} from './kit';

// Spoiler do Brasil — EP05, cortes 9:16 com tema próprio (1080 × 1920, 60 fps).
// Pedido do dono do canal: animação própria para o vertical, pouco texto, o vídeo rolando e só as informações
// aparecendo. Então: B-roll da pasta do EP05 em tela cheia o tempo todo (câmera sempre andando), legenda grande
// no meio-baixo, e no terço de cima só números e frases curtas, que entram na palavra dita e saem. Sem trilha.
// Narração: frases do próprio episódio (scripts/build-spoiler05-cortes.mjs), nada regravado.

type Wd = {text: string; start: number; end: number};
type Corte = {id: string; tema: string; end: number; voiceEnd: number; words: Wd[]};
const CORTES = (data as unknown as {cortes: Corte[]}).cortes;
const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9%]/g, '');
const finder = (ws: Wd[]) => (phrase: string, nth = 0) => {
  const p = phrase.split(/\s+/).map(norm).filter(Boolean);
  let hits = 0;
  for (let i = 0; i < ws.length; i++) {
    if (p.every((x, k) => ws[i + k] && norm(ws[i + k].text) === x)) {
      if (hits === nth) return ws[i].start;
      hits++;
    }
  }
  throw new Error(`Não achei "${phrase}"`);
};

// ───────────────────────── peças verticais ─────────────────────────

/** Degradê em cima e embaixo, para logo, informação e legenda lerem sobre qualquer vídeo. */
const Shade: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(180deg, rgba(3,17,46,0.85) 0%, rgba(3,17,46,0.15) 22%, rgba(3,17,46,0) 40%, rgba(3,17,46,0.1) 52%, rgba(3,17,46,0.88) 78%, rgba(3,17,46,0.95) 100%)',
    }}
  />
);

/** Informação que aparece no terço de cima: entra com escala e desfoque, sai com fade. */
const Info: React.FC<{from: number; to: number; y?: number; children: React.ReactNode}> = ({from, to, y = 430, children}) => {
  const t = useT();
  const p = usePop(from, 12);
  const k = ez(t, from, 0.5);
  const o = 1 - interpolate(t, [to - 0.3, to], [0, 1], cl);
  if (t < from - 0.05 || t > to + 0.05) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: y,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        opacity: Math.min(1, k * 1.4) * o,
        filter: blurIn(k, 14),
        transform: `scale(${interpolate(p, [0, 1], [0.86, 1])}) translateY(${(1 - k) * 30}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 170, color = PAPER}) => (
  <div style={{fontFamily: HEAD, fontSize: size, lineHeight: 1.14, color, letterSpacing: 1, textShadow: '0 10px 40px rgba(0,0,0,0.75)'}}>{children}</div>
);
const Tag: React.FC<{children: React.ReactNode; size?: number; bg?: string; fg?: string}> = ({children, size = 78, bg = ACC, fg = ON_ACC}) => (
  <div
    style={{
      display: 'inline-block',
      background: bg,
      color: fg,
      fontFamily: HEAD,
      fontSize: size,
      lineHeight: 1.16,
      padding: `${size * 0.08}px ${size * 0.32}px ${size * 0.02}px`,
      transform: 'skewX(-6deg)',
      boxShadow: '0 14px 34px rgba(0,0,0,0.5)',
      marginTop: 14,
    }}
  >
    <div style={{transform: 'skewX(6deg)'}}>{children}</div>
  </div>
);
const Note: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.8)', marginTop: 14, letterSpacing: 1, textShadow: '0 3px 10px rgba(0,0,0,0.8)'}}>{children}</div>
);

/** Print do WhatsApp em tela cheia (é vertical), descendo devagar do cabeçalho até o cartão. */
const PrintFull: React.FC<{y0?: number; y1?: number}> = ({y0 = 120, y1 = 300}) => {
  const t = useT();
  const k = interpolate(t, [0, 6], [0, 1], {...cl, easing: (x) => x * (2 - x)});
  const sc = 1080 / 1080;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#0b0b0e'}}>
      <Img src={src('whatsapp-ml.jpg')} style={{position: 'absolute', left: 0, top: -(y0 + (y1 - y0) * k) * sc, width: 1080, transform: `scale(${1.04 + 0.04 * k})`, transformOrigin: '50% 30%'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,17,46,0) 45%, rgba(3,17,46,0.8) 60%, rgba(3,17,46,0.92) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Legenda vertical: blocos de até 3 palavras, palavra falada em amarelo. */
const Legenda: React.FC<{words: Wd[]; hideAfter: number}> = ({words, hideAfter}) => {
  const t = useCurrentFrame() / FPS;
  const chunks = React.useMemo(() => {
    const out: Wd[][] = [];
    let cur: Wd[] = [];
    let chars = 0;
    words.forEach((w, i) => {
      const prev = words[i - 1];
      if (cur.length && (cur.length >= 3 || chars + w.text.length > 17 || /[.?!:,;]["”]?$/.test(prev.text) || w.start - prev.end > 0.35)) {
        out.push(cur);
        cur = [];
        chars = 0;
      }
      cur.push(w);
      chars += w.text.length + 1;
    });
    if (cur.length) out.push(cur);
    return out;
  }, [words]);
  if (t > hideAfter) return null;
  let idx = -1;
  for (let i = 0; i < chunks.length; i++) if (chunks[i][0].start - 0.05 <= t) idx = i;
  if (idx < 0) return null;
  const c = chunks[idx];
  if (t > c[c.length - 1].end + 0.45) return null;
  const k = interpolate(t, [c[0].start - 0.05, c[0].start + 0.1], [0, 1], cl);
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 70,
        top: 1210,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '0 16px',
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: 84,
        lineHeight: 1.5,
        textTransform: 'uppercase',
        opacity: k,
        transform: `translateY(${(1 - k) * 14}px) scale(${0.96 + 0.04 * k})`,
      }}
    >
      {c.map((w, i) => {
        const on = t >= w.start - 0.03 && t < (c[i + 1]?.start ?? w.end + 0.45);
        const txt = w.text.replace(/["“”]/g, '');
        return (
          <span
            key={i}
            style={{
              color: on ? ON_ACC : '#fff',
              background: on ? ACC : 'transparent',
              borderRadius: 10,
              padding: '0 12px',
              WebkitTextStroke: on ? '0px' : '12px #000',
              paintOrder: 'stroke fill',
              textShadow: '0 6px 16px rgba(0,0,0,0.6)',
            }}
          >
            {txt}
          </span>
        );
      })}
    </div>
  );
};

/** Chamada final: logo + "episódio completo no canal". */
const Fim: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = ez(t, at, 0.5);
  if (t < at - 0.05) return null;
  return (
    <AbsoluteFill style={{background: `rgba(3,17,46,${0.82 * k})`, alignItems: 'center', justifyContent: 'center', paddingBottom: 260}}>
      <div style={{opacity: k, filter: blurIn(k, 12), transform: `scale(${0.9 + 0.1 * k})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <LogoMark scale={1.9} />
        <div style={{height: 120}} />
        <Tag size={86}>EPISÓDIO COMPLETO</Tag>
        <Big size={96}>NO CANAL</Big>
      </div>
    </AbsoluteFill>
  );
};

// ───────────────────────── montagem ─────────────────────────

type Plano = {at: string; nth?: number; file: string; len?: number; pos?: string; dim?: number; print?: [number, number]};
type Inf = {at: string; nth?: number; to?: string; toNth?: number; d?: number; y?: number; key?: boolean; el: React.ReactNode};
type Def = {planos: Plano[]; infos: Inf[]};

const V = (file: string, len: number, pos = '50% 50%', dim = 0.62): Omit<Plano, 'at'> => ({file, len, pos, dim});
const F = (file: string, pos = '50% 50%', dim = 0.6): Omit<Plano, 'at'> => ({file, pos, dim});

const DEFS: Record<string, Def> = {
  // ── 1 · "75 centavos": a conta de uma compra, o que a Europa mediu e o veredito ──
  '1': {
    planos: [
      {at: 'Na compra', ...V('D23.mp4', 16.125, '58% 50%')},
      {at: 'Pega uma compra', ...V('B01.mp4', 14.28, '36% 50%')},
      {at: 'Num quartinho', ...V('B26.mp4', 16, '30% 50%')},
      {at: 'Ele pega o fone', ...V('B02.mp4', 10.16, '30% 50%')},
      {at: 'cola a etiqueta', ...V('B03.mp4', 14.6, '45% 50%')},
      {at: 'Desses cem reais', ...V('B06.mp4', 7.97, '38% 50%')},
      {at: 'O resto é do vendedor', ...V('B04.mp4', 19.52, '40% 50%')},
      {at: 'A Cide-Digital não pega', ...F('B22.jpg', '50% 50%', 0.5)},
      {at: 'Por isso tem gente', file: 'whatsapp-ml.jpg', print: [120, 330]},
      {at: 'Só que setenta', ...V('B27.mp4', 16.8, '35% 50%')},
      {at: 'A plataforma pode engolir', ...V('A34.mp4', 20.37, '50% 50%', 0.55)},
      {at: 'Pode subir a comissão', ...V('B26.mp4', 16, '30% 50%')},
      {at: 'E o vendedor pode subir', ...V('B24.mp4', 14.64, '55% 50%')},
      {at: 'Economista', ...V('B24.mp4', 14.64, '55% 50%', 0.4)},
      {at: 'E o Mercado Livre já disse', file: 'whatsapp-ml.jpg', print: [300, 520]},
      {at: 'Se ele joga tudo', ...V('B01.mp4', 14.28, '36% 50%')},
      {at: 'Numa geladeira', ...F('B15.jpg', '75% 50%', 0.55)},
      {at: 'O problema é repasse', ...F('C22.jpg', '50% 40%', 0.55)},
      {at: 'Depois eles foram', ...V('C08.mp4', 7.3, '35% 50%')},
      {at: 'Na França, na Espanha', ...V('C25.mp4', 8.44, '50% 50%')},
      {at: 'Pra cada euro', ...F('C13.jpg', '55% 50%', 0.55)},
      {at: 'No Reino Unido, duas', ...F('C21.jpg', '50% 50%', 0.6)},
      {at: 'Só que o Brasil', ...F('A11.jpg', '45% 50%', 0.5)},
      {at: 'Na Europa, a Amazon repassou', ...V('A34.mp4', 20.37, '50% 50%', 0.5)},
      {at: 'Aqui o imposto bate', ...V('B06.mp4', 7.97, '38% 50%')},
      {at: 'Com repasse honesto', ...F('B22.jpg', '50% 50%', 0.45)},
      {at: 'O veredito', ...V('D23.mp4', 16.125, '58% 50%', 0.5)},
    ],
    infos: [
      {at: 'setenta e cinco', to: 'Pega uma', el: <><Big size={150}>R$ 100</Big><Big size={110} color={ACC}>= R$ 0,75</Big><Note>DE IMPOSTO NUMA COMPRA (EXEMPLO)</Note></>},
      {at: 'Cem reais', nth: 1, to: 'Num quartinho', el: <Tag size={110}>R$ 100</Tag>},
      {at: 'comissão', to: 'O resto', el: <><Big size={90}>COMISSÃO</Big><Tag size={120}>R$ 15</Tag><Note>NO NOSSO EXEMPLO</Note></>},
      {at: 'A Cide-Digital não pega', to: 'setenta e cinco', toNth: 1, el: <Big size={110}>5% DE R$ 15</Big>},
      {at: 'setenta e cinco centavos', nth: 1, to: 'Por isso', el: <><Big size={110}>5% DE R$ 15</Big><Tag size={130}>R$ 0,75</Tag></>, key: true},
      {at: 'Menos de 1%', to: 'Por isso', y: 900, el: <Note>MENOS DE 1% DO PREÇO</Note>},
      {at: 'Alguém paga', to: 'A plataforma', el: <Big size={130}>ALGUÉM PAGA</Big>},
      {at: 'A plataforma pode', to: 'Economista', el: <Tag size={80}>1 · A PLATAFORMA</Tag>},
      {at: 'quem paga é o vendedor', to: 'Economista', y: 560, el: <Tag size={80}>2 · O VENDEDOR</Tag>},
      {at: 'Aí é você', to: 'Economista', y: 690, el: <Tag size={80}>3 · VOCÊ</Tag>},
      {at: 'repasse', to: 'E o Mercado', el: <Big size={190} color={ACC}>REPASSE</Big>, key: true},
      {at: 'vai cobrar mais', to: 'Se ele joga', el: <><Tag size={72}>VAI COBRAR MAIS</Tag><Big size={80}>DE QUEM VENDE</Big></>},
      {at: 'cem reais e setenta', to: 'Numa geladeira', el: <><Big size={90}>O FONE VAI PRA</Big><Tag size={130}>R$ 100,75</Tag></>},
      {at: 'vinte e dois', to: 'O problema', el: <><Big size={100}>GELADEIRA DE R$ 3 MIL</Big><Tag size={120}>R$ 22,50</Tag><Note>DE IMPOSTO · NÚMERO DE EXEMPLO</Note></>},
      {at: 'repasse maior', to: 'Depois eles', el: <><Big size={120}>REPASSE</Big><Tag size={110}>{'>'} IMPOSTO</Tag></>, key: true},
      {at: 'cerca de 2%', to: 'E daí', el: <><Big size={210} color={ACC}>+2%</Big><Note>FRANÇA · ESPANHA · REINO UNIDO (LOGÍSTICA DA AMAZON)</Note></>, key: true},
      {at: 'O vendedor passou', to: 'Pra cada euro', el: <Tag size={84}>O VENDEDOR PASSOU PRO CLIENTE</Tag>},
      {at: 'entre um euro', to: 'No Reino Unido, duas', el: <><Big size={110}>€ 1,50 A € 2,50</Big><Tag size={80}>POR € 1 DE IMPOSTO</Tag><Note>LANGENMAYR & MUDDASANI · CESIFO, MAI/2026</Note></>, key: true},
      {at: 'duas vezes e meia', to: 'Só que o Brasil', el: <><Big size={110}>REINO UNIDO</Big><Tag size={140}>2,5×</Tag></>},
      {at: 'Só que o Brasil', to: 'Na Europa, a Amazon repassou', el: <Big size={120}>O BRASIL NÃO É A FRANÇA</Big>},
      {at: 'Na comissão', to: 'Com repasse', el: <><Big size={90}>AQUI O IMPOSTO É</Big><Tag size={100}>SÓ NA COMISSÃO</Tag></>},
      {at: 'Mas parte de menos', to: 'O veredito', el: <Big size={140} color={ACC}>PARTE DE MENOS</Big>},
      {at: 'O veredito', to: 'A não ser', el: <><Big size={110}>O VEREDITO</Big><Tag size={100}>QUEM PAGA: VOCÊ</Tag><Note>PELO CAMINHO DA COMISSÃO DO VENDEDOR</Note></>, key: true},
      {at: 'A não ser', to: '@fim', el: <><Big size={90}>A NÃO SER QUE</Big><Tag size={86}>A CONCORRÊNCIA SEGURE</Tag></>},
    ],
  },
  // ── 2 · "Por que essa mensagem chegou no seu WhatsApp" ──
  '2': {
    planos: [
      {at: 'Seu celular', ...V('A01.mp4', 7.2, '55% 50%')},
      {at: 'É o Mercado', file: 'whatsapp-ml.jpg', print: [110, 140]},
      {at: 'Você abre', ...V('A35.mp4', 15.68, '50% 50%')},
      {at: 'É um aviso', file: 'whatsapp-ml.jpg', print: [250, 380]},
      {at: 'O imposto se chama', ...V('A08.mp4', 9.375, '50% 50%', 0.45)},
      {at: 'Só que ele', ...F('A06.jpg', '62% 50%')},
      {at: 'Nem da lojinha', ...F('A10.jpg', '55% 40%')},
      {at: 'É cobrado das', ...V('A08.mp4', 9.375, '50% 50%', 0.55)},
      {at: 'Então por que uma', ...V('A04.mp4', 8.78, '57% 50%')},
      {at: 'A alíquota', ...V('A08.mp4', 9.375, '50% 50%', 0.4)},
      {at: 'Anúncio', ...V('A07.mp4', 8.47, '50% 50%')},
      {at: 'Intermediação', ...V('B04.mp4', 19.52, '40% 50%')},
      {at: 'E exploração', ...V('A08.mp4', 9.375, '50% 50%', 0.5)},
      {at: 'O imposto não cai', ...V('A05.mp4', 8.88, '50% 50%')},
      {at: 'E não é qualquer', ...F('A30.jpg', '45% 50%', 0.5)},
      {at: 'A loja pequena', ...F('A11.jpg', '45% 50%', 0.55)},
      {at: 'É imposto de gigante', ...V('A34.mp4', 20.37, '50% 50%', 0.5)},
      {at: 'Até aqui', ...V('A08.mp4', 9.375, '50% 50%', 0.4)},
      {at: 'Ninguém falou', ...V('A04.mp4', 8.78, '57% 50%')},
      {at: 'Porque imposto', ...V('A07.mp4', 8.47, '50% 50%')},
      {at: 'Se você acha', ...F('A19.jpg', '50% 45%', 0.5)},
      {at: 'E a empresa', file: 'whatsapp-ml.jpg', print: [600, 900]},
      {at: 'Não diz que', ...F('B22.jpg', '50% 50%', 0.5)},
      {at: 'A mensagem veio', ...F('B18.jpg', '70% 50%', 0.55)},
      {at: 'Não tem nada', ...V('A35.mp4', 15.68, '50% 50%')},
      {at: 'E o Mercado Livre já disse', file: 'whatsapp-ml.jpg', print: [120, 330]},
      {at: 'Numa nota', ...V('C08.mp4', 7.3, '35% 50%')},
      {at: 'E a mensagem do Mercado', ...V('A04.mp4', 8.78, '57% 50%')},
      {at: 'Mas ela não contou', ...F('B22.jpg', '50% 50%', 0.45)},
      {at: 'E, se você reclamar', ...F('A14.jpg', '50% 50%', 0.5)},
      {at: 'E se a mensagem', ...V('A35.mp4', 15.68, '50% 50%')},
    ],
    infos: [
      {at: 'No WhatsApp', to: 'Você abre', y: 1000, el: <Tag size={80}>MERCADO LIVRE NO WHATSAPP</Tag>},
      {at: 'Não é', to: 'É um aviso', el: <Big size={150}>NÃO É CUPOM</Big>},
      {at: 'Cide-Digital', to: 'Só que', el: <Big size={150} color={ACC}>CIDE-DIGITAL</Big>, key: true},
      {at: 'cobrado de você', to: 'É cobrado das', el: <Tag size={74} bg="rgba(3,17,46,0.85)" fg={PAPER}>VOCÊ: NÃO</Tag>},
      {at: 'capinha', to: 'É cobrado das', y: 560, el: <Tag size={74} bg="rgba(3,17,46,0.85)" fg={PAPER}>A LOJINHA: NÃO</Tag>},
      {at: 'gigantes da internet', to: 'Então por que uma', y: 690, el: <Tag size={74}>AS GIGANTES: SIM</Tag>, key: true},
      {at: 'recado pra você', to: 'A alíquota', el: <Big size={140}>POR QUÊ?</Big>},
      {at: 'A alíquota', to: 'Anúncio', el: <><Big size={90}>ALÍQUOTA</Big><Big size={230} color={ACC}>5%</Big></>, key: true},
      {at: 'Anúncio', to: 'O imposto não cai', el: <Tag size={80}>ANÚNCIO</Tag>},
      {at: 'Intermediação', to: 'O imposto não cai', y: 560, el: <Tag size={80}>INTERMEDIAÇÃO</Tag>},
      {at: 'exploração de dados', to: 'O imposto não cai', y: 690, el: <Tag size={80}>DADOS</Tag>},
      {at: 'O imposto não cai', to: 'E não é qualquer', el: <><Big size={90}>NÃO NO PREÇO DA TELA</Big><Tag size={86}>NO QUE A PLATAFORMA GANHA</Tag></>},
      {at: 'setecentos e cinquenta', to: 'A loja pequena', el: <><Tag size={80}>€ 750 MI NO MUNDO</Tag></>},
      {at: 'cem milhões', to: 'A loja pequena', y: 560, el: <Tag size={80}>+ R$ 100 MI AQUI</Tag>},
      {at: 'Tem que bater', to: 'A loja pequena', y: 700, el: <Note>TEM QUE BATER AS DUAS</Note>},
      {at: 'ficam de fora', to: 'É imposto de gigante', el: <Big size={120}>PEQUENOS: FORA</Big>},
      {at: 'É imposto de gigante', to: 'Até aqui', el: <><Big size={110}>IMPOSTO DE GIGANTE</Big><Note>NO PAPEL</Note></>, key: true},
      {at: 'Ninguém falou', to: 'Então por que a mensagem', el: <Big size={120}>NINGUÉM FALOU EM VOCÊ</Big>},
      {at: 'ninguém briga', to: 'Se você', el: <><Big size={96}>IMPOSTO QUE NINGUÉM VÊ,</Big><Tag size={88}>NINGUÉM BRIGA CONTRA</Tag></>, key: true},
      {at: 'cobra o deputado', to: 'E a empresa', el: <Tag size={84}>COBRA O DEPUTADO</Tag>},
      {at: 'Cobra o senador', to: 'E a empresa', y: 560, el: <Tag size={84}>COBRA O SENADOR</Tag>},
      {at: 'sobre a comissão', to: 'A mensagem veio', el: <><Big size={90}>O IMPOSTO É</Big><Tag size={90}>SOBRE A COMISSÃO</Tag></>},
      {at: 'coisa de centavos', to: 'A mensagem veio', y: 760, el: <Tag size={80}>CENTAVOS POR COMPRA</Tag>},
      {at: 'por e-mail', to: 'Não tem nada', el: <Tag size={76}>E-MAIL</Tag>},
      {at: 'pelo aplicativo', to: 'Não tem nada', y: 560, el: <Tag size={76}>APLICATIVO</Tag>},
      {at: 'pelo WhatsApp', to: 'Não tem nada', y: 690, el: <Tag size={76}>WHATSAPP</Tag>},
      {at: 'mesmo dia', to: 'Não tem nada', y: 840, el: <Note>NO DIA DA VOTAÇÃO NA CÂMARA (09/12/2026)</Note>},
      {at: 'tem lado', to: 'E o Mercado Livre já disse', el: <><Big size={110}>A MENSAGEM</Big><Tag size={120}>TEM LADO</Tag></>, key: true},
      {at: 'vai cobrar mais', to: 'Numa nota', el: <><Tag size={72}>VAI COBRAR MAIS</Tag><Big size={80}>DE QUEM VENDE</Big></>},
      {at: 'um bilhão e meio', to: 'E a mensagem do Mercado', el: <><Big size={140}>ATÉ R$ 1,5 BI</Big><Note>NÚMERO DA EMPRESA · NINGUÉM DE FORA CONFERIU</Note></>},
      {at: 'É verdade', to: 'Mas ela não contou', el: <><Big size={90}>VERDADE:</Big><Tag size={84}>A CONTA TENDE A CHEGAR</Tag></>},
      {at: 'Mas ela não contou', to: 'E, se você reclamar', el: <><Big size={90}>O QUE NÃO CONTOU:</Big><Tag size={80}>É SOBRE A COMISSÃO</Tag><Tag size={80}>PODE SER POUCO</Tag></>, key: true},
      {at: 'conta política', to: 'E se a mensagem', el: <><Big size={90}>CONTA POLÍTICA:</Big><Tag size={100}>O CONGRESSO</Tag><Note>NÃO A EMPRESA</Note></>, key: true},
      {at: 'conta aqui', to: '@fim', el: <><Big size={100}>CHEGOU PRA VOCÊ?</Big><Tag size={84}>CONTA NOS COMENTÁRIOS</Tag></>},
    ],
  },
  // ── 3 · "Quem perde de verdade" ──
  '3': {
    planos: [
      {at: 'O imposto é das gigantes', ...V('C25.mp4', 8.44, '50% 50%')},
      {at: 'O Mercado Livre', file: 'whatsapp-ml.jpg', print: [120, 330]},
      {at: 'Na Europa', ...F('C22.jpg', '50% 40%', 0.55)},
      {at: 'Quem ganha e quem perde', ...V('D23.mp4', 16.125, '58% 50%', 0.5)},
      {at: 'Quem defende', ...V('A08.mp4', 9.375, '50% 50%', 0.5)},
      {at: 'Muitas têm sede', ...F('A30.jpg', '45% 50%', 0.5)},
      {at: 'Do outro lado', ...V('B27.mp4', 16.8, '35% 50%')},
      {at: 'E no fim escorre', ...V('B04.mp4', 19.52, '40% 50%')},
      {at: 'Quem ganha primeiro', ...F('A14.jpg', '50% 50%', 0.5)},
      {at: 'Pode ganhar também', ...V('C06.mp4', 5.04, '50% 50%')},
      {at: 'Isso pode virar', ...V('A13.mp4', 13.57, '25% 50%')},
      {at: 'E a loja que vende', ...F('D07.jpg', '55% 40%', 0.55)},
      {at: 'Quem perde primeiro', ...V('A34.mp4', 20.37, '50% 50%', 0.55)},
      {at: 'Depois, o vendedor', ...V('B04.mp4', 19.52, '40% 50%')},
      {at: 'Ele não negocia', ...V('B27.mp4', 16.8, '35% 50%')},
      {at: 'E está na mesma', ...V('A05.mp4', 8.88, '50% 50%')},
      {at: 'Subiu o preço', ...V('B24.mp4', 14.64, '55% 50%')},
      {at: 'E no fim da fila', ...V('B07.mp4', 11.96, '30% 50%')},
      {at: 'Se o Brasil repetir', ...V('D17.mp4', 15.52, '40% 50%')},
      {at: 'Mas é você', ...F('D11.jpg', '55% 50%', 0.55)},
      {at: 'O imposto é das gigantes, isso', ...V('D23.mp4', 16.125, '58% 50%')},
      {at: 'Aos poucos', ...V('A16.mp4', 9.78, '50% 50%')},
      {at: 'Agora é com você', ...V('A35.mp4', 15.68, '50% 50%', 0.5)},
    ],
    infos: [
      {at: 'quem paga a conta', to: 'O Mercado Livre', el: <><Big size={120}>QUEM PAGA</Big><Tag size={110}>A CONTA?</Tag></>, key: true},
      {at: 'vai cobrar mais', to: 'Na Europa', el: <><Tag size={72}>VAI COBRAR MAIS</Tag><Big size={80}>DE QUEM VENDE</Big></>},
      {at: 'mais de um euro', to: 'Quem ganha e quem perde', el: <><Big size={100}>+ DE € 1 PAGO</Big><Big size={100} color={ACC}>POR € 1 DE IMPOSTO</Big><Note>LANGENMAYR & MUDDASANI · CESIFO, MAI/2026</Note></>, key: true},
      {at: 'Quem ganha e quem perde', to: 'Quem defende', el: <><Big size={120}>QUEM GANHA?</Big><Big size={120} color={ACC}>QUEM PERDE?</Big><Note>SEM TORCIDA</Note></>},
      {at: 'Quem defende', to: 'Do outro lado', el: <Tag size={80} bg={'#009C3B'} fg={PAPER}>A FAVOR</Tag>},
      {at: 'sede lá fora', to: 'Do outro lado', y: 560, el: <Big size={80}>SEDE LÁ FORA, POUCO IMPOSTO AQUI</Big>},
      {at: 'premia quem gera emprego', to: 'Do outro lado', y: 780, el: <Note>E O DESCONTO PREMIA QUEM EMPREGA AQUI</Note>},
      {at: 'Do outro lado', to: 'Quem resolve', el: <Tag size={80} bg={'#C0392B'} fg={PAPER}>CONTRA</Tag>},
      {at: 'pega a receita', to: 'Quem resolve', y: 560, el: <Big size={80}>PEGA A RECEITA, NÃO O LUCRO</Big>},
      {at: 'escorre até', to: 'Quem resolve', y: 780, el: <Note>E ESCORRE ATÉ O VENDEDOR E O CLIENTE</Note>},
      {at: 'Quem resolve', to: 'Quem ganha primeiro', el: <><Big size={100}>QUEM DECIDE:</Big><Tag size={120}>O REPASSE</Tag></>, key: true},
      {at: 'Quem ganha primeiro', to: 'Quem perde primeiro', el: <Tag size={80} bg={'#009C3B'} fg={PAPER}>GANHA · O GOVERNO</Tag>},
      {at: 'caixa federal', to: 'Pode ganhar também', y: 560, el: <Note>CAIXA FEDERAL A PARTIR DE 2027 · AJUSTE FISCAL</Note>},
      {at: 'Pode ganhar também', to: 'Quem perde primeiro', y: 560, el: <Tag size={80} bg={'#009C3B'} fg={PAPER}>GANHA · QUEM EMPREGA AQUI</Tag>},
      {at: 'paga 1,25%', to: 'E a loja que vende', y: 700, el: <Big size={100}>1,25% × 5%</Big>},
      {at: 'E a loja que vende', to: 'Quem perde primeiro', y: 690, el: <Tag size={80} bg={'#009C3B'} fg={PAPER}>GANHA · QUEM VENDE POR FORA</Tag>},
      {at: 'Quem perde primeiro', to: 'E no fim', el: <Tag size={80}>PERDE 1 · AS PLATAFORMAS</Tag>},
      {at: 'o vendedor pequeno', to: 'E no fim', y: 560, el: <Tag size={80}>PERDE 2 · O VENDEDOR PEQUENO</Tag>},
      {at: 'Subiu o preço', to: 'E no fim', y: 760, el: <Note>SUBIU O PREÇO: PERDE A VENDA</Note>},
      {at: 'Segurou', to: 'E no fim', y: 820, el: <Note>SEGUROU: PERDE A MARGEM</Note>},
      {at: 'quem compra', to: 'Mas é você', el: <><Tag size={80} bg="rgba(3,17,46,0.85)" fg={PAPER}>1 · AS PLATAFORMAS</Tag><Tag size={80} bg="rgba(3,17,46,0.85)" fg={PAPER}>2 · O VENDEDOR PEQUENO</Tag><Tag size={96}>3 · VOCÊ</Tag></>, key: true},
      {at: 'Centavos por pedido', to: 'Mas é você', y: 880, el: <Note>CENTAVOS POR PEDIDO · POUCOS REAIS NAS COMPRAS MAIORES</Note>},
      {at: 'nota fiscal', to: 'O imposto é das gigantes, isso', el: <><Big size={96}>UMA LINHA QUE NÃO</Big><Tag size={88}>APARECE NA NOTA</Tag></>},
      {at: 'quem paga a conta no final', nth: 1, to: 'Aos poucos', el: <><Big size={110}>QUEM PAGA:</Big><Tag size={130}>QUEM COMPRA</Tag></>, key: true},
      {at: 'pode passar', to: 'Agora é com você', el: <><Big size={96}>PODE PASSAR</Big><Tag size={96}>DO TAMANHO DO IMPOSTO</Tag></>},
      {at: 'A: a conta', to: '@fim', el: <Tag size={84}>A · O PREÇO SOBE</Tag>},
      {at: 'B: as plataformas', to: '@fim', y: 560, el: <Tag size={70} bg={'#009C3B'} fg={PAPER}>B · AS PLATAFORMAS ENGOLEM</Tag>},
      {at: 'Comenta A ou B', to: '@fim', y: 720, el: <Big size={120}>COMENTA A OU B</Big>, key: true},
    ],
  },
};

const tlFor = (id: string) => {
  const c = CORTES.find((x) => x.id === id)!;
  const W = finder(c.words);
  const d = DEFS[id];
  const starts = d.planos.map((p, i) => (i === 0 ? 0 : W(p.at, p.nth) - 0.12));
  const shots = d.planos.map((p, i) => ({p, from: starts[i], to: i < starts.length - 1 ? starts[i + 1] + 0.35 : c.end + 0.1, last: i === starts.length - 1}));
  const infos = d.infos.map((f) => {
    const from = W(f.at, f.nth) - 0.08;
    const to = f.to === '@fim' ? c.voiceEnd + 0.15 : f.to ? W(f.to, f.toNth) - 0.15 : from + (f.d ?? 2.5);
    return {...f, from, to};
  });
  return {c, shots, infos};
};

export const corte05Frames = (id: string) => Math.ceil(CORTES.find((x) => x.id === id)!.end * FPS);

export const Spoiler05Corte: React.FC<{id: string}> = ({id}) => {
  const {c, shots, infos} = React.useMemo(() => tlFor(id), [id]);
  const sfx: [string, number, number][] = [
    ...infos.map((f) => [f.key ? 'impacto' : 'swish', f.from + 0.04, f.key ? 0.32 : 0.14] as [string, number, number]),
    ['whoosh', c.voiceEnd + 0.05, 0.3],
    ['impacto', c.voiceEnd + 0.3, 0.42],
  ];
  const t = useCurrentFrame() / FPS;
  const logoO = shots.filter((x) => x.p.print).reduce((o, x) => o * (1 - interpolate(t, [x.from - 0.1, x.from + 0.25, x.to - 0.35, x.to - 0.05], [0, 1, 1, 0], cl)), 1);
  return (
    <AbsoluteFill style={{background: INK}}>
      {shots.map(({p, from, to, last}, i) => (
        <Shot key={i} name={`${p.at} · ${p.file}`} from={from} to={to} fadeIn={i ? 0.3 : 0} fadeOut={!last}>
          {p.print ? (
            <PrintFull y0={p.print[0]} y1={p.print[1]} />
          ) : p.len ? (
            <BRoll file={p.file} len={p.len} pos={p.pos} dim={p.dim} sat={0.85} z={[1.04, 1.12]} seed={i + 7} />
          ) : (
            <Photo file={p.file} pos={p.pos} dim={p.dim} z={[1.04, 1.14]} seed={i + 7} />
          )}
        </Shot>
      ))}
      <Shade />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', opacity: 0.95 * logoO}}>
        <LogoMark scale={0.85} />
      </div>
      {infos.map((f, i) => (
        <Info key={i} from={f.from} to={f.to} y={f.y}>
          {f.el}
        </Info>
      ))}
      <Legenda words={c.words} hideAfter={c.voiceEnd + 0.1} />
      <Fim at={c.voiceEnd + 0.1} />
      <Grain />
      <Audio src={staticFile(`spoiler05/corte${id}.mp3`)} />
      {sfx.map(([f, at, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(2.5 * FPS)} name={`sfx ${f}`}>
          <Audio src={staticFile(`spoiler05/sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
