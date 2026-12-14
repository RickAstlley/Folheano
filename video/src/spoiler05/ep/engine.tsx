import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, useCurrentFrame} from 'remotion';
import tl from './timeline.json';
import {ACC, BRoll, COND, FPS, GRAY, GREEN, HEAD, INK, LogoMark, ON_ACC, PAPER, Photo, SANS, Shot, blurIn, cl, ease3, ez, src, usePop, useT} from '../kit';

// Spoiler do Brasil — EP05 completo: motor de montagem.
// Cada plano começa numa frase da narração (busca em ordem, então frases repetidas não se confundem) e traz um fundo
// da pasta do EP05 (vídeo ou foto, sempre com câmera andando) mais as informações que entram na palavra dita.
// Pedido do dono do canal: cada imagem mostra o que está sendo falado, o mínimo de tela parada, efeitos quase nulos.
// Identidade "Brasil clara" (correções da pasta do EP05): vídeo da pasta em tela cheia e claro, informações em cartões
// brancos com verde e amarelo, legenda em bloco branco, capítulos em tela clara. Só o logo é vermelho.

export const BLUE_T = '#002776'; // texto (azul da bandeira)
export const NOTE_T = '#3A4A66';

export type Wd = {text: string; start: number; end: number};
export const WORDS = (tl as unknown as {words: Wd[]}).words;
export const CHAPTERS = (tl as unknown as {chapters: {n: number; title: string; at: number; wordAt: number}[]}).chapters;
export const END = (tl as unknown as {end: number}).end;
export const VOICE_END = (tl as unknown as {voiceEnd: number}).voiceEnd;

const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9%]/g, '');
/** Índice da primeira palavra da frase a partir de `from` (lança erro se não achar). */
export const findIdx = (phrase: string, from = 0) => {
  const p = phrase.split(/\s+/).map(norm).filter(Boolean);
  for (let i = from; i < WORDS.length; i++) if (p.every((x, k) => WORDS[i + k] && norm(WORDS[i + k].text) === x)) return i;
  throw new Error(`Não achei "${phrase}" depois de ${WORDS[from]?.start?.toFixed(1)} s`);
};

// ───────────────────────── fundos ─────────────────────────

export type Bg =
  | {v: string; len: number; pos?: string; dim?: number; from?: number; rate?: number}
  | {f: string; pos?: string; dim?: number; z?: [number, number]}
  | {print: [number, number]; side?: 'l' | 'r'}
  | {dark: true};

const PRINT_W = 1080;
/** Celular com o print do WhatsApp (sem a barra de status), o fundo é o próprio print desfocado. */
const PrintBg: React.FC<{y0: number; y1: number; side: 'l' | 'r'}> = ({y0, y1, side}) => {
  const t = useT();
  const k = interpolate(t, [0, 7], [0, 1], {...cl, easing: (x) => x * (2 - x)});
  const w = 470;
  const s = (w - 28) / PRINT_W;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: INK}}>
      <Photo file="whatsapp-ml.jpg" dim={0.7} z={[1.35, 1.45]} pos="50% 25%" blur={22} seed={91} />
      <AbsoluteFill style={{background: 'rgba(255,255,255,0.3)'}} />
      <div
        style={{
          position: 'absolute',
          left: side === 'r' ? 1180 : 190,
          top: 40,
          width: w,
          height: w * 2.08,
          borderRadius: 60,
          background: '#0b0b0e',
          padding: 14,
          boxShadow: '0 50px 120px rgba(0,0,0,0.65), 0 0 0 3px rgba(255,255,255,0.12)',
          transform: `rotate(${side === 'r' ? 2.5 : -2.5}deg) translateY(${(1 - ez(t, 0, 0.8)) * 120 - t * 3}px) scale(${1 + t * 0.006})`,
          opacity: ez(t, 0, 0.6),
        }}
      >
        <div style={{width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', position: 'relative'}}>
          <Img src={src('whatsapp-ml.jpg')} style={{position: 'absolute', left: 0, top: -(y0 + (y1 - y0) * k) * s, width: PRINT_W * s}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BgView: React.FC<{bg: Bg; seed: number}> = ({bg, seed}) => {
  if ('v' in bg) return <BRoll file={bg.v} len={bg.len} from={bg.from ?? 0} rate={bg.rate ?? 1} pos={bg.pos} dim={bg.dim ?? 0.9} sat={1} z={[1.05, 1.15]} seed={seed} />;
  if ('f' in bg) return <Photo file={bg.f} pos={bg.pos} dim={bg.dim ?? 0.9} z={bg.z ?? [1.05, 1.17]} seed={seed} />;
  if ('print' in bg) return <PrintBg y0={bg.print[0]} y1={bg.print[1]} side={bg.side ?? 'r'} />;
  return <AbsoluteFill style={{background: INK}} />;
};

// ───────────────────────── informação na tela ─────────────────────────

/** Título do cartão. `color={ACC}` vira marca-texto amarelo (texto azul), legível no cartão branco. */
export const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 110, color = BLUE_T}) =>
  color === ACC ? (
    <div style={{fontFamily: HEAD, fontSize: size, lineHeight: 1.15, letterSpacing: 1, marginTop: 18}}>
      <span style={{background: ACC, color: BLUE_T, padding: '0 0.18em', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
    </div>
  ) : (
    <div style={{fontFamily: HEAD, fontSize: size, lineHeight: 1.15, color: color === PAPER ? BLUE_T : color, letterSpacing: 1}}>{children}</div>
  );
export const Tag: React.FC<{children: React.ReactNode; size?: number; bg?: string; fg?: string}> = ({children, size = 70, bg = ACC, fg = ON_ACC}) => (
  <div style={{display: 'inline-block', background: bg, color: fg, fontFamily: HEAD, fontSize: size, lineHeight: 1.16, padding: `${size * 0.08}px ${size * 0.32}px ${size * 0.02}px`, transform: 'skewX(-6deg)', boxShadow: '0 14px 34px rgba(0,0,0,0.5)', marginTop: 12}}>
    <div style={{transform: 'skewX(6deg)'}}>{children}</div>
  </div>
);
export const Note: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: NOTE_T, marginTop: 10, letterSpacing: 1}}>{children}</div>
);
export const NO = {bg: '#002776', fg: PAPER};
export const YES = {bg: GREEN, fg: PAPER};

/** Bloco de informação: entra com escala, desfoque e deslize; sai com fade. `pos`: c centro, l esquerda, r direita. */
const InfoView: React.FC<{from: number; to: number; pos: 'c' | 'l' | 'r'; y: number; children: React.ReactNode}> = ({from, to, pos, y, children}) => {
  const t = useT();
  const p = usePop(from, 12);
  const k = ez(t, from, 0.55);
  const o = 1 - interpolate(t, [to - 0.3, to], [0, 1], cl);
  if (t < from - 0.05 || t > to + 0.05) return null;
  const dx = pos === 'l' ? -60 : pos === 'r' ? 60 : 0;
  return (
    <div
      style={{
        position: 'absolute',
        top: y,
        left: pos === 'r' ? 960 : pos === 'l' ? 110 : 160,
        right: pos === 'l' ? 960 : pos === 'r' ? 110 : 160,
        display: 'flex',
        flexDirection: 'column',
        alignItems: pos === 'c' ? 'center' : pos === 'l' ? 'flex-start' : 'flex-end',
        textAlign: pos === 'c' ? 'center' : pos === 'l' ? 'left' : 'right',
        opacity: Math.min(1, k * 1.4) * o,
        filter: blurIn(k, 14),
        transform: `translate(${(1 - k) * dx}px, ${(1 - k) * 26}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
      }}
    >
      <div style={{background: 'rgba(255,255,255,0.96)', borderRadius: 20, padding: '22px 40px 20px', borderTop: `10px solid ${GREEN}`, boxShadow: '0 24px 60px rgba(0,30,80,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'inherit', maxWidth: '100%'}}>{children}</div>
    </div>
  );
};

/** Degradê para texto em cima e legenda embaixo legíveis sobre qualquer vídeo. */
const Shade: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(180deg, rgba(0,20,60,0.28) 0%, rgba(0,20,60,0) 16%, rgba(0,20,60,0) 80%, rgba(0,20,60,0.25) 100%)',
    }}
  />
);

/** Legenda palavra por palavra, embaixo; palavra dita em amarelo. */
const Legenda: React.FC<{hide: [number, number][]}> = ({hide}) => {
  const t = useCurrentFrame() / FPS;
  const chunks = React.useMemo(() => {
    const out: Wd[][] = [];
    let cur: Wd[] = [];
    let chars = 0;
    WORDS.forEach((w, i) => {
      const prev = WORDS[i - 1];
      if (cur.length && (cur.length >= 5 || chars + w.text.length > 30 || /[.?!:,;]["”]?$/.test(prev.text) || w.start - prev.end > 0.35)) {
        out.push(cur);
        cur = [];
        chars = 0;
      }
      cur.push(w);
      chars += w.text.length + 1;
    });
    if (cur.length) out.push(cur);
    return out;
  }, []);
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  let lo = 0;
  let hi = chunks.length - 1;
  let idx = -1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (chunks[m][0].start - 0.05 <= t) {
      idx = m;
      lo = m + 1;
    } else hi = m - 1;
  }
  if (idx < 0) return null;
  const c = chunks[idx];
  if (t > c[c.length - 1].end + 0.45) return null;
  const k = interpolate(t, [c[0].start - 0.05, c[0].start + 0.1], [0, 1], cl);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
     <div style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 12px', maxWidth: 1400, background: 'rgba(255,255,255,0.96)', borderRadius: 16, padding: '4px 22px', boxShadow: '0 14px 40px rgba(0,30,80,0.35)', fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.5, textTransform: 'uppercase'}}>
      {c.map((w, i) => {
        const on = t >= w.start - 0.03 && t < (c[i + 1]?.start ?? w.end + 0.45);
        const txt = w.text.replace(/["“”]/g, '');
        return (
          <span key={i} style={{color: BLUE_T, background: on ? ACC : 'transparent', borderRadius: 8, padding: '0 8px'}}>
            {txt}
          </span>
        );
      })}
     </div>
    </div>
  );
};

/** Cartão de capítulo: entra da esquerda durante a pausa antes do capítulo. */
const Capitulo: React.FC<{n: number; title: string; at: number; d: number}> = ({n, title, at, d}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  const o = 1 - interpolate(t, [at + d - 0.4, at + d], [0, 1], cl);
  if (t < at - 0.05 || t > at + d + 0.05) return null;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: '#FFFFFF', clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>
        <AbsoluteFill style={{opacity: 0.08, backgroundImage: `repeating-linear-gradient(-45deg, ${GREEN} 0 3px, transparent 3px 36px)`, backgroundPosition: `${t * 14}px 0`}} />
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 26, background: GREEN}} />
        <div style={{position: 'absolute', left: 26, top: 0, bottom: 0, width: 14, background: ACC}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 340, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 14), transform: `translateX(${(1 - k) * -80}px)`}}>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 42, letterSpacing: 10, color: GREEN}}>CAPÍTULO {n}</div>
        <div style={{width: 140 * ez(t, at + 0.15, 0.5), height: 10, background: ACC, margin: '14px 0 20px'}} />
        <div style={{fontFamily: HEAD, fontSize: 124, lineHeight: 1.15, color: BLUE_T, maxWidth: 1550}}>{title.toUpperCase().replace(/ (\S) /g, ' $1\u00a0')}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Tarja SPOILER: bate na frase e, se `rip`, é arrancada (as duas metades voam). */
export const Tarja: React.FC<{at: number; rip?: number; until: number}> = ({at, rip, until}) => {
  const t = useT();
  const p = usePop(at, 11);
  if (t < at || t > until) return null;
  const r = rip === undefined ? 0 : interpolate(t, [rip, rip + 0.7], [0, 1], {...cl, easing: ease3});
  const o = rip === undefined ? 1 - interpolate(t, [until - 0.35, until], [0, 1], cl) : 1 - r;
  const half = (side: -1 | 1) => (
    <div
      style={{
        position: 'absolute',
        left: side < 0 ? -240 : 960,
        width: 1200,
        height: 230,
        overflow: 'hidden',
        transform: `translate(${side * r * 900}px, ${r * (side < 0 ? -260 : 240)}px) rotate(${side * r * 14}deg)`,
      }}
    >
      <div style={{position: 'absolute', left: side < 0 ? 0 : -1200, width: 2400, height: 230, background: `repeating-linear-gradient(-45deg, ${ACC} 0 60px, #F2C200 60px 120px)`, borderTop: `12px solid ${ON_ACC}`, borderBottom: `12px solid ${ON_ACC}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 176, color: ON_ACC, letterSpacing: 18, lineHeight: 1.14, paddingTop: 8}}>SPOILER</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 2) * o}}>
      <div style={{position: 'relative', width: 1920, height: 230, transform: `rotate(-7deg) scale(${interpolate(p, [0, 1], [1.5, 1])})`}}>
        {half(-1)}
        {half(1)}
      </div>
    </AbsoluteFill>
  );
};

// ───────────────────────── sequência ─────────────────────────

export type Inf = {at: string; to?: string; hold?: boolean; d?: number; pos?: 'c' | 'l' | 'r'; y?: number; key?: boolean; el: React.ReactNode};
/** `cuts`: troca só o fundo na frase dada (os cartões e a fonte seguem o plano inteiro). */
export type Plano = {at: string; bg: Bg; cuts?: [string, Bg][]; infos?: Inf[]; src?: string; over?: (t0: number, t1: number, at: (phrase: string) => number) => React.ReactNode};

export type Built = {shots: {p: Plano; from: number; to: number; seed: number}[]; infos: {i: Inf; from: number; to: number}[]; overs: {node: React.ReactNode}[]; srcs: {text: string; from: number; to: number}[]};

/** Resolve os tempos: planos em ordem; informações dentro do plano. */
export const build = (seq: Plano[]): Built => {
  let cur = 0;
  const idx = seq.map((p) => {
    const i = findIdx(p.at, cur);
    cur = i;
    return i;
  });
  const starts = idx.map((i, n) => (n === 0 ? 0 : WORDS[i].start - 0.15));
  const shots: Built['shots'] = [];
  seq.forEach((p, n) => {
    const end = n < seq.length - 1 ? starts[n + 1] : END - 0.25;
    let c = idx[n];
    const segs: {bg: Bg; at: string; from: number}[] = [{bg: p.bg, at: p.at, from: starts[n]}];
    (p.cuts ?? []).forEach(([ph, bg]) => {
      c = findIdx(ph, c);
      segs.push({bg, at: ph, from: WORDS[c].start - 0.15});
    });
    segs.forEach((g, m) => {
      const to = m < segs.length - 1 ? segs[m + 1].from : end;
      shots.push({p: {...p, at: g.at, bg: g.bg}, from: g.from, to: to + 0.35, seed: n * 3 + 11 + m * 7});
    });
  });
  const infos: Built['infos'] = [];
  const overs: Built['overs'] = [];
  const srcs: Built['srcs'] = [];
  seq.forEach((p, n) => {
    const shotEnd = n < seq.length - 1 ? starts[n + 1] : VOICE_END + 0.2;
    let c = idx[n];
    const list = (p.infos ?? []).map((i) => {
      const k = findIdx(i.at, c);
      c = k;
      return {i, k};
    });
    list.forEach(({i, k}, m) => {
      const from = WORDS[k].start - 0.08;
      let to: number;
      if (i.to) to = WORDS[findIdx(i.to, k)].start - 0.12;
      else if (i.hold) to = shotEnd - 0.05;
      else if (i.d) to = Math.min(from + i.d, shotEnd - 0.05);
      else to = m < list.length - 1 ? WORDS[list[m + 1].k].start - 0.12 : shotEnd - 0.05;
      infos.push({i, from, to});
    });
    if (p.src) srcs.push({text: p.src, from: starts[n], to: shotEnd});
    if (p.over) overs.push({node: p.over(starts[n], shotEnd, (ph: string) => WORDS[findIdx(ph, idx[n])].start)});
  });
  return {shots, infos, overs, srcs};
};

/** Rodapé de fonte que acompanha o plano. */
const Fonte: React.FC<{text: string; from: number; to: number}> = ({text, from, to}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const o = interpolate(t, [from + 0.3, from + 0.9, to - 0.3, to], [0, 1, 1, 0], cl);
  return (
    <div style={{position: 'absolute', left: 60, bottom: 28, opacity: o, background: 'rgba(255,255,255,0.92)', borderRadius: 10, padding: '6px 16px', display: 'flex', alignItems: 'center', gap: 10, fontFamily: COND, fontWeight: 600, fontSize: 26, letterSpacing: 1, color: NOTE_T, textTransform: 'uppercase'}}>
      <div style={{width: 6, height: 22, background: GREEN}} />
      {text}
    </div>
  );
};

export const EpisodeView: React.FC<{b: Built}> = ({b}) => {
  const tarjaHide: [number, number][] = CHAPTERS.filter((c) => c.n > 1).map((c) => [c.at - 0.05, c.wordAt - 0.05]);
  return (
    <AbsoluteFill style={{background: INK}}>
      {b.shots.map(({p, from, to, seed}, i) => (
        <Shot key={i} name={`${p.at}`} from={from} to={to} fadeIn={i ? 0.3 : 0} fadeOut={false}>
          <BgView bg={p.bg} seed={seed} />
        </Shot>
      ))}
      <Shade />
      {b.overs.map((o, i) => (
        <React.Fragment key={i}>{o.node}</React.Fragment>
      ))}
      {b.infos.map(({i, from, to}, n) => (
        <InfoView key={n} from={from} to={to} pos={i.pos ?? 'c'} y={i.y ?? 150}>
          {i.el}
        </InfoView>
      ))}
      {b.srcs.map((s, i) => (
        <Fonte key={i} {...s} />
      ))}
      <div style={{position: 'absolute', right: 70, top: 46, opacity: 0.9}}>
        <LogoMark scale={0.62} style={{transformOrigin: 'right top'}} />
      </div>
      {CHAPTERS.filter((c) => c.n > 1).map((c) => (
        <Capitulo key={c.n} n={c.n} title={c.title} at={c.at - 0.05} d={c.wordAt - c.at + 1.3} />
      ))}
      <Legenda hide={tarjaHide} />
      <Fim />
    </AbsoluteFill>
  );
};

/** Fecho: logo grande depois da última frase. */
const Fim: React.FC = () => {
  const t = useT();
  const at = VOICE_END + 0.4;
  const k = ez(t, at, 0.7);
  if (t < at - 0.05) return null;
  return (
    <AbsoluteFill style={{background: `rgba(3,17,46,${0.9 * k})`, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: k, filter: blurIn(k, 12), transform: `scale(${0.9 + 0.1 * k + 0.012 * Math.max(0, t - at)})`}}>
        <LogoMark scale={2.2} />
      </div>
    </AbsoluteFill>
  );
};

export {GRAY, Sequence};
