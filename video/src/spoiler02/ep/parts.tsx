import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import tlEp from './timeline.json';
import {COND, FPS, GRAY, HEAD, INK, PAPER, RED, SANS, TL, YEL, blurIn, cl, ease3, ez, makeTime, out, useAt, useT} from '../kit';

// Spoiler do Brasil — EP02 completo: linha do tempo do episódio + peças comuns das cenas novas (S07–S81).

export const EP = makeTime(tlEp as unknown as TL);
export const ETL = tlEp as unknown as TL & {durationInFrames: number};
export const GREEN = '#22B573';
export const BLUE = '#2F7DE1';
// O início das palavras do Scribe chega ~0,1 s atrasado: as entradas saem um pouco antes da palavra.
export const LEAD = 0.1;
export const useW = () => {
  const at = useAt();
  return (id: string, phrase: string, d = 0, nth = 0) => at(id, phrase, nth) - LEAD + d;
};
/** Tempo absoluto de uma frase (para montagem e efeitos). */
export const At = (id: string, phrase: string, d = 0, nth = 0) => EP.mk(id, phrase, nth) - LEAD + d;
export const gone = (t: number, a: number, d = 0.35) => out(t, a, d);
export const smooth = (x: number) => x * x * (3 - 2 * x);

/** Bloco posicionado com entrada (desfoque + subida) e saída opcional. */
export const Box: React.FC<{at?: number; leave?: number; x: number; y: number; w?: number; dy?: number; dx?: number; children: React.ReactNode; style?: React.CSSProperties; center?: boolean}> = ({
  at = 0,
  leave,
  x,
  y,
  w,
  dy = 50,
  dx = 0,
  children,
  style,
  center,
}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  const o = leave === undefined ? 1 : gone(t, leave);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        textAlign: center ? 'center' : undefined,
        opacity: Math.min(1, k * 1.3) * o,
        filter: blurIn(k, 12),
        transform: `translate(${(1 - k) * dx}px, ${(1 - k) * dy}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const fmt = (v: number, dec: number) => v.toLocaleString('pt-BR', {minimumFractionDigits: dec, maximumFractionDigits: dec});
/** Número que conta de `from` até `to` entre at e at+d. */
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

/** Número gigante com rótulo embaixo. */
export const BigNum: React.FC<{children: React.ReactNode; label?: React.ReactNode; at: number; size?: number; color?: string; labelSize?: number}> = ({children, label, at, size = 260, color = RED, labelSize = 50}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  return (
    <div style={{opacity: Math.min(1, k * 1.3), filter: blurIn(k, 14), transform: `translateY(${(1 - k) * 50}px) scale(${0.92 + 0.08 * k})`, transformOrigin: 'left center'}}>
      <div style={{fontFamily: HEAD, fontSize: size, lineHeight: 1.12, color, textShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>{children}</div>
      {label && <div style={{fontFamily: COND, fontWeight: 600, fontSize: labelSize, letterSpacing: 3, color: PAPER, lineHeight: 1.25, marginTop: 4}}>{label}</div>}
    </div>
  );
};

/** Etiqueta pequena (caixa clara). */
export const Tag: React.FC<{children: React.ReactNode; bg?: string; fg?: string; size?: number; style?: React.CSSProperties}> = ({children, bg = PAPER, fg = INK, size = 30, style}) => (
  <span style={{display: 'inline-block', background: bg, color: fg, fontFamily: COND, fontWeight: 700, fontSize: size, letterSpacing: 2, padding: `${size * 0.22}px ${size * 0.5}px ${size * 0.16}px`, lineHeight: 1.2, ...style}}>{children}</span>
);

/** Barra horizontal que cresce até `v` (0–1) de `w` px. */
export const HBar: React.FC<{v: number; at: number; w?: number; h?: number; color?: string; d?: number; label?: React.ReactNode; value?: React.ReactNode}> = ({v, at, w = 1000, h = 56, color = RED, d = 0.9, label, value}) => {
  const t = useT();
  const k = interpolate(t, [at, at + d], [0, 1], {...cl, easing: ease3});
  const show = ez(t, at - 0.2, 0.5);
  return (
    <div style={{opacity: show, marginTop: 22}}>
      {label && <div style={{fontFamily: COND, fontWeight: 600, fontSize: 32, letterSpacing: 3, color: GRAY, marginBottom: 10, lineHeight: 1.25}}>{label}</div>}
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{width: w, height: h, background: 'rgba(255,255,255,0.08)', borderRadius: 8, overflow: 'hidden'}}>
          <div style={{width: `${v * k * 100}%`, height: '100%', background: color, borderRadius: 8, boxShadow: `0 0 24px ${color}66`}} />
        </div>
        {value && <div style={{fontFamily: HEAD, fontSize: h * 1.05, color: PAPER, lineHeight: 1.15, opacity: k}}>{value}</div>}
      </div>
    </div>
  );
};

/** Cartão escuro com filete vermelho. */
export const Card: React.FC<{at?: number; leave?: number; x: number; y: number; w: number; h?: number; children: React.ReactNode; top?: string; light?: boolean; style?: React.CSSProperties}> = ({at = 0, leave, x, y, w, h, children, top = RED, light, style}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  const o = leave === undefined ? 1 : gone(t, leave);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        padding: '34px 44px',
        borderRadius: 14,
        background: light ? PAPER : 'linear-gradient(180deg, #1C1C20, #141417)',
        color: light ? INK : PAPER,
        border: light ? 'none' : '3px solid rgba(255,255,255,0.1)',
        borderTop: `10px solid ${top}`,
        boxShadow: '0 40px 90px rgba(0,0,0,0.6)',
        opacity: Math.min(1, k * 1.3) * o,
        filter: blurIn(k, 10),
        transform: `translateY(${(1 - k) * 60}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Label: React.FC<{children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties}> = ({children, color = GRAY, size = 30, style}) => (
  <div style={{fontFamily: COND, fontWeight: 600, fontSize: size, letterSpacing: 4, color, lineHeight: 1.3, ...style}}>{children}</div>
);
export const Head: React.FC<{children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties}> = ({children, color = PAPER, size = 80, style}) => (
  <div style={{fontFamily: HEAD, fontSize: size, color, lineHeight: 1.16, ...style}}>{children}</div>
);

/** Selo que bate (pop com leve rotação). */
export const Pop: React.FC<{at: number; children: React.ReactNode; rot?: number; style?: React.CSSProperties; damping?: number}> = ({at, children, rot = 0, style, damping = 11}) => {
  const t = useT();
  const p = t < at ? 0 : spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping, stiffness: 180, mass: 0.7}});
  return <div style={{transform: `scale(${interpolate(p, [0, 1], [1.6, 1])}) rotate(${rot * p}deg)`, opacity: Math.min(1, p * 2), ...style}}>{children}</div>;
};

/** Seta de tendência (sobe/desce) desenhada. */
export const Trend: React.FC<{up: boolean; at: number; size?: number; color?: string}> = ({up, at, size = 160, color}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  const c = color ?? (up ? '#22B573' : RED);
  const L = 140 * k;
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" style={{display: 'block', overflow: 'visible'}}>
      <g transform={up ? '' : 'scale(1,-1) translate(0,-160)'}>
        <path d="M20 140 L140 20" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${L * 1.2} 400`} fill="none" />
        <path d="M70 20 H140 V90" stroke={c} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={k > 0.6 ? 1 : 0} />
      </g>
    </svg>
  );
};

/** Ícone "proibido" (círculo cortado) sobre o conteúdo. */
export const NoSign: React.FC<{at: number; size?: number}> = ({at, size = 200}) => {
  const t = useT();
  const k = ez(t, at, 0.4);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', left: '50%', top: '50%', marginLeft: -size / 2, marginTop: -size / 2, overflow: 'visible'}}>
      <circle cx={50} cy={50} r={44} stroke={RED} strokeWidth={9} fill="none" strokeDasharray={`${277 * k} 400`} transform="rotate(-90 50 50)" />
      <path d="M19 19 L81 81" stroke={RED} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${88 * ez(t, at + 0.25, 0.3)} 200`} />
    </svg>
  );
};

/** Linha do tempo do Brasil no topo (bloco 3): os marcos acendem conforme a narração chega neles. */
const MARKS: [string, string][] = [
  ['29/12/2023', 'LEI 14.790'],
  ['01/01/2025', 'MERCADO ABRE'],
  ['10/12/2025', 'AUTOEXCLUSÃO'],
  ['25/09/2026', 'MP 1.394'],
];
export const TimeStrip: React.FC<{on: number; at?: number}> = ({on, at = 0}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  return (
    <div style={{position: 'absolute', left: 110, top: 70, width: 1440, opacity: k * 0.95, filter: blurIn(k, 8)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 13, height: 3, background: 'rgba(255,255,255,0.25)'}} />
      <div style={{position: 'absolute', left: 0, top: 13, height: 3, width: `${(on / (MARKS.length - 1)) * 100}%`, background: RED}} />
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        {MARKS.map(([d, l], i) => {
          const lit = i <= on;
          const cur = i === on;
          // o fim (25/09/2026) pisca em vermelho na ponta enquanto não chega
          const warn = i === MARKS.length - 1 && !lit ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * Math.PI * 2 * 0.8)) : 0;
          return (
            <div key={d} style={{display: 'flex', flexDirection: 'column', alignItems: i === 0 ? 'flex-start' : i === MARKS.length - 1 ? 'flex-end' : 'center', width: 260}}>
              <div style={{width: 28, height: 28, borderRadius: 14, background: lit ? RED : warn ? `rgba(227,22,29,${warn})` : '#2a2a30', border: `3px solid ${cur ? PAPER : warn ? RED : 'rgba(255,255,255,0.35)'}`, boxShadow: cur ? '0 0 18px rgba(227,22,29,0.9)' : warn ? `0 0 ${16 * warn}px rgba(227,22,29,${warn})` : 'none'}} />
              <div style={{fontFamily: COND, fontWeight: 600, fontSize: 22, letterSpacing: 2, color: lit ? PAPER : warn ? RED : GRAY, opacity: warn ? 0.55 + 0.45 * warn : 1, marginTop: 8, lineHeight: 1.3}}>{d}</div>
              <div style={{fontFamily: COND, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: cur || warn ? RED : lit ? PAPER : GRAY, lineHeight: 1.3}}>{l}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Pessoas em linha (n acesas de total). */
export const People: React.FC<{total: number; lit: number; at: number; size?: number; color?: string; step?: number}> = ({total, lit, at, size = 70, color = RED, step = 0.08}) => {
  const t = useT();
  return (
    <div style={{display: 'flex', gap: size * 0.2}}>
      {Array.from({length: total}, (_, i) => {
        const k = ez(t, at + i * 0.05, 0.45);
        const on = i < lit && t >= at + 0.4 + i * step;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 80 80" style={{opacity: Math.min(1, k * 1.3), transform: `translateY(${(1 - k) * 24}px)`, filter: on ? `drop-shadow(0 0 10px ${color})` : 'none'}}>
            <circle cx={40} cy={24} r={14} fill={on ? color : 'rgba(255,255,255,0.3)'} />
            <path d="M14 78 C14 50, 66 50, 66 78 Z" fill={on ? color : 'rgba(255,255,255,0.3)'} />
          </svg>
        );
      })}
    </div>
  );
};

/** Moldura de navegador com endereço. */
export const Browser: React.FC<{url: React.ReactNode; w?: number; children?: React.ReactNode}> = ({url, w = 900, children}) => (
  <div style={{width: w, borderRadius: 16, overflow: 'hidden', background: '#1b1b20', border: '3px solid rgba(255,255,255,0.14)', boxShadow: '0 40px 90px rgba(0,0,0,0.6)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', background: '#26262c'}}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
        <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />
      ))}
      <div style={{marginLeft: 16, flex: 1, background: '#111114', borderRadius: 10, padding: '10px 20px', fontFamily: SANS, fontWeight: 600, fontSize: 34, color: PAPER, lineHeight: 1.3}}>{url}</div>
    </div>
    {children}
  </div>
);

/** Quadro de "fonte" no rodapé do cartão. */
export const Note: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: COND, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: '#8a8a90', marginTop: 16, lineHeight: 1.3, ...style}}>{children}</div>
);

/** Fundo com lavagem colorida (para telas BR/UK). */
export const Wash: React.FC<{color: string; side?: 'left' | 'right' | 'full'; k?: number}> = ({color, side = 'full', k = 0.22}) => (
  <AbsoluteFill
    style={{
      background:
        side === 'full'
          ? `radial-gradient(ellipse at 50% 40%, ${color}${Math.round(k * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`
          : `linear-gradient(${side === 'left' ? 90 : 270}deg, ${color}${Math.round(k * 255).toString(16).padStart(2, '0')} 0%, transparent 50%)`,
    }}
  />
);

export {YEL};
