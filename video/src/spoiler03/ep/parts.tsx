import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import tlEp from './timeline.json';
import {ORDER} from './order';
import {
  ACC,
  BLUE,
  BRoll,
  BigLine,
  COND,
  Cam,
  DarkBg,
  Footer,
  GRAY,
  GREEN,
  HEAD,
  INK,
  Kicker,
  ON_ACC,
  PAPER,
  Photo,
  RedBox,
  SANS,
  Stamp,
  Strike,
  TL,
  Vignette,
  blurIn,
  cl,
  ease3,
  ez,
  makeTime,
  out,
  src,
  useAt,
  usePop,
  useT,
} from '../kit';

// Spoiler do Brasil — EP03 completo: linha do tempo do episódio + "Slide", um plano montado a partir de uma
// configuração (fundo, título, blocos de cartões/números/barras/linha do tempo, ficha de dados e fonte). Cada
// entrada é ancorada numa frase falada (palavras com números por extenso, como a voz diz).

export const ETL = tlEp as unknown as TL & {durationInFrames: number};
// Subcenas por plano (ver order.ts): vão da frase de início do plano até a do próximo plano da mesma cena.
const T0 = makeTime(ETL);
const PLAN = ORDER.filter((r) => r[2] !== null && r[0] !== r[1]).map(([id, parent, ph, nth]) => ({id, parent, start: T0.mk(parent, ph as string, nth ?? 0) - 0.2}));
const ALIAS = PLAN.map((p, i) => {
  const nx = PLAN.slice(i + 1).find((q) => q.parent === p.parent);
  const end = nx ? nx.start : T0.SC[p.parent].end;
  return {id: p.id, start: +p.start.toFixed(3), end: +end.toFixed(3), pauseEnd: +end.toFixed(3)};
});
export const EP = makeTime({...ETL, scenes: [...ETL.scenes, ...ALIAS]});
export const LEAD = 0.1;
/** Tempo absoluto de uma frase (montagem e efeitos). */
export const At = (id: string, phrase: string, d = 0, nth = 0) => EP.mk(id, phrase, nth) - LEAD + d;
export const RED_SOFT = '#E06A5A';
export const COLD = '#8FA3B8';

// ───────────── âncoras ─────────────
/** Frase · [frase, deslocamento] · [frase, deslocamento, ocorrência] · número = segundos do plano. */
export type Anc = string | number | [string, number] | [string, number, number];
export const useR = (id: string) => {
  const at = useAt();
  return (a: Anc | undefined): number => {
    if (a === undefined) return 0;
    if (typeof a === 'number') return a;
    if (typeof a === 'string') return at(id, a) - LEAD;
    return at(id, a[0], a[2] ?? 0) - LEAD + a[1];
  };
};
export const absAt = (id: string, a: Anc, shotFrom: number) => {
  if (typeof a === 'number') return shotFrom + a;
  if (typeof a === 'string') return At(id, a);
  return At(id, a[0], a[1], a[2] ?? 0);
};

// ───────────── peças ─────────────

export const Enter: React.FC<{at: number; leave?: number; dy?: number; dx?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, leave, dy = 40, dx = 0, style, children}) => {
  const t = useT();
  const k = ez(t, at, 0.65);
  const o = leave === undefined ? 1 : out(t, leave);
  return <div style={{opacity: Math.min(1, k * 1.3) * o, filter: blurIn(k, 12), transform: `translate(${(1 - k) * dx}px, ${(1 - k) * dy}px)`, ...style}}>{children}</div>;
};

const fmt = (v: number, dec: number) => v.toLocaleString('pt-BR', {minimumFractionDigits: dec, maximumFractionDigits: dec});
export const Count: React.FC<{to: number; from?: number; at: number; d?: number; dec?: number; pre?: string; suf?: string}> = ({to, from = 0, at, d = 1.1, dec = 0, pre = '', suf = ''}) => {
  const t = useT();
  const k = interpolate(t, [at, at + d], [0, 1], {...cl, easing: ease3});
  return (
    <>
      {pre}
      {fmt(from + (to - from) * k, dec)}
      {suf}
    </>
  );
};

/** Ficha de dados (camada informativa): título pequeno + linhas que entram uma a uma. */
export const Ficha: React.FC<{at: number; title: string; lines: {at: number; t: React.ReactNode}[]; x?: number; y?: number; w?: number; leave?: number; color?: string}> = ({
  at,
  title,
  lines,
  x = 1330,
  y = 170,
  w = 520,
  leave,
  color = ACC,
}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  const o = leave === undefined ? 1 : out(t, leave);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        opacity: Math.min(1, k * 1.3) * o,
        filter: blurIn(k, 10),
        transform: `translateX(${(1 - k) * 40}px)`,
        background: 'rgba(8,18,20,0.78)',
        borderLeft: `8px solid ${color}`,
        borderRadius: 10,
        padding: '22px 28px 24px',
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 26, letterSpacing: 5, color}}>{title}</div>
      {lines.map((l, i) => {
        const kk = ez(t, l.at, 0.5);
        return (
          <div key={i} style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: 1.4, color: PAPER, marginTop: 10, opacity: kk, transform: `translateY(${(1 - kk) * 12}px)`}}>
            {l.t}
          </div>
        );
      })}
    </div>
  );
};

/** Cartão com filete colorido no topo. */
export const CardBox: React.FC<{c?: string; w: number; h?: number; children: React.ReactNode; dim?: number; style?: React.CSSProperties}> = ({c = ACC, w, h, children, dim = 0, style}) => (
  <div
    style={{
      width: w,
      height: h,
      background: 'linear-gradient(180deg, rgba(23,41,44,0.94), rgba(13,25,27,0.94))',
      border: '2px solid rgba(255,255,255,0.09)',
      borderTop: `8px solid ${c}`,
      borderRadius: 12,
      boxShadow: '0 26px 60px rgba(0,0,0,0.5)',
      padding: '22px 26px 24px',
      opacity: 1 - dim,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Flag: React.FC<{c: 'br' | 'ue' | 'se'; w?: number}> = ({c, w = 90}) => {
  const h = w * 0.68;
  if (c === 'br')
    return (
      <div style={{width: w, height: h, borderRadius: 8, overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
        <Img src={src('bandeira-br.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
    );
  if (c === 'se')
    return (
      <svg width={w} height={h} viewBox="0 0 16 10" style={{borderRadius: 8, boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
        <rect width={16} height={10} fill="#006AA7" />
        <rect x={5} width={2} height={10} fill="#FECC00" />
        <rect y={4} width={16} height={2} fill="#FECC00" />
      </svg>
    );
  return (
    <svg width={w} height={h} viewBox="0 0 30 20" style={{borderRadius: 8, boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
      <rect width={30} height={20} fill="#003399" />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={15 + Math.cos(a) * 6} cy={10 + Math.sin(a) * 6} r={0.8} fill="#FFCC00" />;
      })}
    </svg>
  );
};

// ───────────── Slide ─────────────

type Pos = {x: number; y: number; w?: number; center?: boolean};
type TagItem = {at: Anc; t: React.ReactNode; s?: React.ReactNode; c?: string; strike?: Anc; icon?: React.ReactNode};
export type Block =
  | {kind: 'tags'; pos: Pos; cols: number; gap?: number; ts?: number; ss?: number; h?: number; items: TagItem[]; out?: Anc}
  | {kind: 'steps'; pos: Pos; items: {at: Anc; t: React.ReactNode; s?: React.ReactNode; c?: string}[]; ts?: number; out?: Anc}
  | {kind: 'stats'; pos: Pos; gap?: number; items: {at: Anc; v?: number; dec?: number; pre?: string; suf?: string; txt?: React.ReactNode; label: React.ReactNode; c?: string; size?: number}[]; out?: Anc}
  | {kind: 'waffle'; pos: Pos; at: Anc; n: number; total?: number; c?: string; big?: React.ReactNode; label?: React.ReactNode; out?: Anc}
  | {kind: 'bars'; pos: Pos; max: number; lw?: number; bh?: number; items: {at: Anc; label: React.ReactNode; v: number; txt: React.ReactNode; c?: string; sub?: React.ReactNode}[]; out?: Anc}
  | {kind: 'ruler'; pos: Pos; at?: Anc; items: {at: Anc; f: number; t: React.ReactNode; s?: React.ReactNode; c?: string; up?: boolean}[]; now?: number; out?: Anc}
  | {kind: 'big'; pos: Pos; lines: {at: Anc; t: React.ReactNode; size?: number; c?: string; cond?: boolean}[]; out?: Anc}
  | {kind: 'box'; pos: Pos; at: Anc; t: React.ReactNode; size?: number; bg?: string; fg?: string; out?: Anc}
  | {kind: 'stamp'; pos: Pos; at: Anc; t: React.ReactNode; size?: number; rot?: number; c?: string; out?: Anc}
  | {kind: 'list'; pos: Pos; size?: number; items: {at: Anc; t: React.ReactNode; mark?: React.ReactNode; c?: string; markBg?: string; strike?: Anc}[]; out?: Anc}
  | {kind: 'node'; pos?: Pos; at?: Anc; render: (r: (a: Anc | undefined) => number) => React.ReactNode; out?: Anc};

export type SlideCfg = {
  id: string;
  bg?: {tint?: string; v?: string; len?: number; from?: number; dim?: number; blur?: number; sat?: number; img?: string};
  k?: [Anc, React.ReactNode, string?];
  t?: [Anc, React.ReactNode, number?, string?][];
  head?: Pos;
  blocks?: Block[];
  ficha?: {at: Anc; title: string; lines: [Anc, React.ReactNode][]; x?: number; y?: number; w?: number; c?: string; leave?: Anc};
  src?: string;
  push?: number;
  overlay?: (r: (a: Anc | undefined) => number) => React.ReactNode;
};

const Bg: React.FC<{bg: NonNullable<SlideCfg['bg']>}> = ({bg}) => {
  if (bg.v)
    return (
      <>
        <BRoll file={bg.v} len={bg.len ?? 10} from={bg.from ?? 0} dim={bg.dim ?? 0.32} blur={bg.blur ?? 0} sat={bg.sat ?? 0.7} seed={bg.v.length + (bg.from ?? 0)} />
        <Vignette k={0.8} />
      </>
    );
  if (bg.img)
    return (
      <>
        <Photo file={bg.img} dim={bg.dim ?? 0.3} blur={bg.blur ?? 0} />
        <Vignette k={0.8} />
      </>
    );
  return <DarkBg tint={bg.tint ?? '#16282B'} />;
};

const Tags: React.FC<{b: Extract<Block, {kind: 'tags'}>; r: (a: Anc | undefined) => number}> = ({b, r}) => {
  const gap = b.gap ?? 24;
  const W = b.pos.w ?? 1620;
  const cw = (W - gap * (b.cols - 1)) / b.cols;
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap, width: W, justifyContent: b.pos.center ? 'center' : 'flex-start'}}>
      {b.items.map((it, i) => {
        const st = it.strike !== undefined ? r(it.strike) : 1e9;
        return (
          <Enter key={i} at={r(it.at)}>
            <CardBox w={cw} h={b.h} c={it.c ?? ACC}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                {it.icon}
                <div style={{fontFamily: HEAD, fontSize: b.ts ?? 46, lineHeight: 1.16, color: PAPER}}>{it.strike !== undefined ? <Strike at={st}>{it.t}</Strike> : it.t}</div>
              </div>
              {it.s && <div style={{fontFamily: COND, fontWeight: 500, fontSize: b.ss ?? 30, lineHeight: 1.3, color: GRAY, marginTop: 8}}>{it.s}</div>}
            </CardBox>
          </Enter>
        );
      })}
    </div>
  );
};

const Steps: React.FC<{b: Extract<Block, {kind: 'steps'}>; r: (a: Anc | undefined) => number}> = ({b, r}) => {
  const t = useT();
  const n = b.items.length;
  const W = b.pos.w ?? 1620;
  const cw = (W - (n - 1) * 70) / n;
  return (
    <div style={{display: 'flex', alignItems: 'flex-start', width: W}}>
      {b.items.map((it, i) => {
        const a = r(it.at);
        const k = ez(t, a, 0.6);
        const ar = i < n - 1 ? ez(t, r(b.items[i + 1].at) - 0.35, 0.4) : 0;
        return (
          <React.Fragment key={i}>
            <div style={{width: cw, opacity: 0.18 + 0.82 * Math.min(1, k * 1.3), filter: blurIn(k, 8), transform: `translateY(${(1 - k) * 24}px)`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{minWidth: 64, height: 64, borderRadius: 32, background: it.c ?? ACC, color: ON_ACC, fontFamily: HEAD, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
                <div style={{fontFamily: HEAD, fontSize: b.ts ?? 52, lineHeight: 1.14, color: PAPER}}>{it.t}</div>
              </div>
              {it.s && <div style={{fontFamily: COND, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: GRAY, marginTop: 10, paddingLeft: 80}}>{it.s}</div>}
            </div>
            {i < n - 1 && (
              <svg width={70} height={64} style={{flex: 'none', opacity: ar}}>
                <path d={`M8 32 H${8 + 46 * ar} M${36 + 12 * ar} 16 L${54 * ar + 6} 32 L${36 + 12 * ar} 48`} fill="none" stroke={ACC} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const Stats: React.FC<{b: Extract<Block, {kind: 'stats'}>; r: (a: Anc | undefined) => number}> = ({b, r}) => (
  <div style={{display: 'flex', gap: b.gap ?? 90, justifyContent: b.pos.center ? 'center' : 'flex-start', width: b.pos.w}}>
    {b.items.map((it, i) => {
      const a = r(it.at);
      return (
        <Enter key={i} at={a}>
          <div style={{fontFamily: HEAD, fontSize: it.size ?? 170, lineHeight: 1.1, color: it.c ?? ACC, textShadow: '0 16px 50px rgba(0,0,0,0.6)', whiteSpace: 'nowrap'}}>
            {it.txt ?? <Count to={it.v ?? 0} at={a} d={0.7} dec={it.dec ?? 0} pre={it.pre} suf={it.suf} />}
          </div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 34, letterSpacing: 2, lineHeight: 1.3, color: PAPER, maxWidth: 560}}>{it.label}</div>
        </Enter>
      );
    })}
  </div>
);

export const Waffle: React.FC<{at: number; n: number; total?: number; c?: string; size?: number}> = ({at, n, total = 100, c = ACC, size = 30}) => {
  const t = useT();
  const lit = Math.round(interpolate(t, [at + 0.2, at + 1.4], [0, n], {...cl, easing: ease3}));
  const cols = total === 3 ? 3 : 10;
  return (
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: size * 0.28}}>
      {Array.from({length: total}, (_, i) => (
        <div key={i} style={{height: size, borderRadius: size * 0.2, background: i < lit ? c : 'rgba(244,241,232,0.10)', transform: `scale(${i < lit ? 1 : 0.86})`}} />
      ))}
    </div>
  );
};

const Bars: React.FC<{b: Extract<Block, {kind: 'bars'}>; r: (a: Anc | undefined) => number}> = ({b, r}) => {
  const t = useT();
  const lw = b.lw ?? 380;
  const W = (b.pos.w ?? 1620) - lw - 260;
  return (
    <div>
      {b.items.map((it, i) => {
        const a = r(it.at);
        const k = interpolate(t, [a + 0.1, a + 1.0], [0, 1], {...cl, easing: ease3});
        const e = ez(t, a, 0.5);
        const bw = Math.max(6, (it.v / b.max) * W) * k;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', marginBottom: it.sub ? 4 : 26, opacity: Math.min(1, e * 1.4), filter: blurIn(e, 8)}}>
            <div style={{width: lw, fontFamily: HEAD, fontSize: 48, color: PAPER, lineHeight: 1.15}}>{it.label}</div>
            <div>
              <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                <div style={{width: bw, height: b.bh ?? 64, background: it.c ?? ACC, borderRadius: 6, boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}} />
                <div style={{fontFamily: HEAD, fontSize: 56, color: it.c ?? ACC, opacity: k}}>{it.txt}</div>
              </div>
              {it.sub && <div style={{fontFamily: COND, fontWeight: 500, fontSize: 28, color: GRAY, marginTop: 4, marginBottom: 8, opacity: k}}>{it.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Ruler: React.FC<{b: Extract<Block, {kind: 'ruler'}>; r: (a: Anc | undefined) => number}> = ({b, r}) => {
  const t = useT();
  const W = b.pos.w ?? 1620;
  const a0 = r(b.at ?? 0.1);
  const k = interpolate(t, [a0, a0 + 1.2], [0, 1], {...cl, easing: ease3});
  return (
    <div style={{position: 'relative', width: W, height: 320}}>
      <div style={{position: 'absolute', left: 0, top: 150, height: 10, width: W * k, background: 'rgba(244,241,232,0.25)', borderRadius: 5}} />
      {b.now !== undefined && <div style={{position: 'absolute', left: 0, top: 150, height: 10, width: W * Math.min(k, b.now), background: GREEN, borderRadius: 5}} />}
      {b.items.map((it, i) => {
        const a = r(it.at);
        const p = usePop(a, 12);
        const e = ez(t, a + 0.05, 0.5);
        const up = it.up ?? i % 2 === 0;
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: it.f * W - 22, top: 133, width: 44, height: 44, borderRadius: 22, background: INK, border: `8px solid ${it.c ?? ACC}`, transform: `scale(${p})`}} />
            <div style={{position: 'absolute', left: it.f * W - 230, width: 460, textAlign: 'center', top: up ? 0 : 200, opacity: e, transform: `translateY(${(1 - e) * (up ? 20 : -20)}px)`}}>
              <div style={{fontFamily: HEAD, fontSize: 50, lineHeight: 1.12, color: it.c ?? ACC}}>{it.t}</div>
              {it.s && <div style={{fontFamily: COND, fontWeight: 500, fontSize: 28, lineHeight: 1.25, color: PAPER}}>{it.s}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const BlockView: React.FC<{b: Block; r: (a: Anc | undefined) => number}> = ({b, r}) => {
  const t = useT();
  const o = b.out !== undefined ? out(t, r(b.out)) : 1;
  const pos = b.pos ?? {x: 0, y: 0};
  let el: React.ReactNode = null;
  if (b.kind === 'tags') el = <Tags b={b} r={r} />;
  else if (b.kind === 'steps') el = <Steps b={b} r={r} />;
  else if (b.kind === 'stats') el = <Stats b={b} r={r} />;
  else if (b.kind === 'waffle')
    el = (
      <Enter at={r(b.at)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 60}}>
          <Waffle at={r(b.at)} n={b.n} total={b.total} c={b.c} />
          <div style={{maxWidth: 760}}>
            {b.big && <div style={{fontFamily: HEAD, fontSize: 190, lineHeight: 1.05, color: b.c ?? ACC}}>{b.big}</div>}
            {b.label && <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, lineHeight: 1.3, color: PAPER}}>{b.label}</div>}
          </div>
        </div>
      </Enter>
    );
  else if (b.kind === 'bars') el = <Bars b={b} r={r} />;
  else if (b.kind === 'ruler') el = <Ruler b={b} r={r} />;
  else if (b.kind === 'big')
    el = (
      <div style={{textAlign: pos.center ? 'center' : 'left'}}>
        {b.lines.map((l, i) => (
          <BigLine key={i} at={r(l.at)} size={l.size ?? 110} color={l.c ?? PAPER} font={l.cond ? COND : HEAD} style={l.cond ? {fontWeight: 600, letterSpacing: 3} : undefined}>
            {l.t}
          </BigLine>
        ))}
      </div>
    );
  else if (b.kind === 'box')
    el = (
      <RedBox at={r(b.at)} size={b.size ?? 64} bg={b.bg} fg={b.fg}>
        {b.t}
      </RedBox>
    );
  else if (b.kind === 'stamp')
    el = (
      <Stamp at={r(b.at)} size={b.size ?? 64} rot={b.rot ?? -8} color={b.c ?? ACC}>
        {b.t}
      </Stamp>
    );
  else if (b.kind === 'list')
    el = (
      <div>
        {b.items.map((it, i) => {
          const a = r(it.at);
          const k = ez(t, a, 0.6);
          const sz = b.size ?? 58;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 16, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateX(${(1 - k) * -50}px)`}}>
              <div style={{minWidth: sz * 0.92, height: sz * 0.92, borderRadius: 8, background: it.markBg ?? it.c ?? ACC, color: ON_ACC, fontFamily: HEAD, fontSize: sz * 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{it.mark ?? '✓'}</div>
              <div style={{fontFamily: HEAD, fontSize: sz, lineHeight: 1.16, color: it.c && it.markBg ? it.c : PAPER}}>{it.strike !== undefined ? <Strike at={r(it.strike)}>{it.t}</Strike> : it.t}</div>
            </div>
          );
        })}
      </div>
    );
  else if (b.kind === 'node') el = b.render(r);
  if (b.kind === 'node' && !b.pos) return <AbsoluteFill style={{opacity: o}}>{el}</AbsoluteFill>;
  return (
    <div style={{position: 'absolute', left: pos.center ? 0 : pos.x, right: pos.center ? 0 : undefined, top: pos.y, width: pos.center ? undefined : pos.w, display: pos.center ? 'flex' : undefined, justifyContent: 'center', opacity: o}}>
      {el}
    </div>
  );
};

export const Slide: React.FC<{c: SlideCfg}> = ({c}) => {
  const r = useR(c.id);
  const h = c.head ?? {x: 150, y: 96};
  return (
    <AbsoluteFill>
      <Bg bg={c.bg ?? {}} />
      <Cam push={c.push ?? 0.03}>
        {(c.k || c.t) && (
          <div style={{position: 'absolute', left: h.center ? 0 : h.x, right: h.center ? 0 : undefined, top: h.y, textAlign: h.center ? 'center' : 'left', maxWidth: h.center ? undefined : 1200}}>
            {c.k && (
              <Kicker at={r(c.k[0])} color={c.k[2] ?? GRAY}>
                {c.k[1]}
              </Kicker>
            )}
            {c.t?.map(([a, txt, size, col], i) => (
              <BigLine key={i} at={r(a)} size={size ?? 100} color={col ?? PAPER}>
                {txt}
              </BigLine>
            ))}
          </div>
        )}
        {c.blocks?.map((b, i) => <BlockView key={i} b={b} r={r} />)}
        {c.overlay?.(r)}
      </Cam>
      {c.ficha && <Ficha at={r(c.ficha.at)} title={c.ficha.title} lines={c.ficha.lines.map(([a, tx]) => ({at: r(a), t: tx}))} x={c.ficha.x} y={c.ficha.y} w={c.ficha.w} color={c.ficha.c} leave={c.ficha.leave !== undefined ? r(c.ficha.leave) : undefined} />}
      {c.src && <Footer text={c.src} />}
    </AbsoluteFill>
  );
};

/** Efeitos automáticos a partir da configuração de um plano: [arquivo, tempo absoluto, volume]. */
export const slideSfx = (c: SlideCfg, shotFrom: number): [string, number, number][] => {
  const A = (a: Anc) => absAt(c.id, a, shotFrom);
  const fx: [string, number, number][] = [];
  for (const b of c.blocks ?? []) {
    if (b.kind === 'tags' || b.kind === 'list') {
      b.items.forEach((it) => {
        fx.push(['tick', A(it.at) + 0.15, b.items.length > 8 ? 0.13 : 0.2]);
        if (it.strike !== undefined) fx.push(['risco', A(it.strike) + 0.1, 0.22]);
      });
    } else if (b.kind === 'steps') b.items.forEach((it) => fx.push(['tick', A(it.at) + 0.15, 0.24]));
    else if (b.kind === 'stats')
      b.items.forEach((it) => {
        fx.push(['swish', A(it.at), 0.18]);
        if (it.v !== undefined) for (let i = 0; i < 3; i++) fx.push(['pulso', A(it.at) + 0.1 + i * 0.22, 0.1]);
      });
    else if (b.kind === 'waffle') for (let i = 0; i < 4; i++) fx.push(['pulso', A(b.at) + 0.2 + i * 0.22, 0.1]);
    else if (b.kind === 'bars') b.items.forEach((it) => fx.push(['swish', A(it.at), 0.22]));
    else if (b.kind === 'ruler') b.items.forEach((it) => fx.push(['tick', A(it.at) + 0.15, 0.24]));
    else if (b.kind === 'box') fx.push(['swish', A(b.at), 0.16]);
    else if (b.kind === 'stamp') fx.push(['carimbo', A(b.at), 0.4]);
  }
  return fx;
};

export {ACC, BLUE, GREEN, GRAY, PAPER, INK, ON_ACC, HEAD, COND, SANS};
