import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SAFE} from '../components/SafeZone';
import {rand} from '../lib/anim';
import {sans} from '../theme';
import tl from './timeline.json';

// Peças 2D e 2,5D do FatoZonia #02: fundo com paralaxe, etiquetas, carimbos, medidores. Tempos em segundos absolutos.

export const M = tl.marks as Record<string, number>;
export const SC = Object.fromEntries(tl.scenes.map((s) => [s.id, s])) as Record<string, {id: string; from: number; to: number}>;
export const INK = '#0B0B14';
export const CREAM = '#FFF6EA';
export const YELLOW = '#FFD23F';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** Interpola no tempo absoluto (s), com easing suave. */
export const ez = (t: number, i: [number, number], o: [number, number], e = Easing.inOut(Easing.cubic)) => interpolate(t, i, o, {...cl, easing: e});
export const lin = (t: number, i: number[], o: number[]) => interpolate(t, i, o, cl);
/** Mola simples a partir de `at` (0..1 com leve passada). */
export const pop = (t: number, at: number, dur = 0.45) => {
  const u = Math.max(0, Math.min(1, (t - at) / dur));
  return u === 0 ? 0 : 1 - Math.cos(u * Math.PI * 2.2) * Math.exp(-u * 5.5);
};

/** Tempo absoluto dentro de uma Sequence que começa em `start` (s). */
export const useT = (start: number) => start + useCurrentFrame() / 30;

/* ---------- Fundo 2,5D ---------- */

const PAL = {
  indigo: ['#2B2F7A', '#121433'],
  teal: ['#14506A', '#0B1B2E'],
  purple: ['#5A2B7A', '#1A1030'],
  sunset: ['#7A2B4E', '#1E1030'],
};

/** Fundo chapado com piso em perspectiva desenhado em 2D, bolhas e rabiscos (+, −, raio) em camadas que se movem com paralaxe. */
export const Backdrop: React.FC<{t: number; pal?: keyof typeof PAL; horizon?: number}> = ({t, pal = 'indigo', horizon = 700}) => {
  const [a, b] = PAL[pal];
  const drift = t * 14;
  const lines = [];
  for (let i = -12; i <= 12; i++) lines.push(<line key={`v${i}`} x1={540 + i * 40} y1={horizon} x2={540 + i * 260} y2={1920} />);
  for (let k = 0; k < 14; k++) {
    const u = ((k + (drift / 60) % 1) / 14) ** 2.2;
    const y = horizon + u * (1920 - horizon);
    lines.push(<line key={`h${k}`} x1={0} y1={y} x2={1080} y2={y} opacity={0.3 + u} />);
  }
  const doodles = ['+', '−', '⚡', '+', '−', '✦', '+', '−', '✦', '⚡'];
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, ${a} 0%, ${b} 78%)`, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0} />
            <stop offset="1" stopColor="#fff" stopOpacity={0.16} />
          </linearGradient>
        </defs>
        <rect x={0} y={horizon} width={1080} height={1920 - horizon} fill="url(#floor)" />
        <g stroke="#FFFFFF" strokeOpacity={0.1} strokeWidth={2}>{lines}</g>
      </svg>
      {/* bolhas de luz ao fundo (camada lenta) */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 100 + rand(i) * 800 + Math.sin(t * 0.3 + i) * 30,
            top: 200 + rand(i + 9) * 900 + Math.cos(t * 0.25 + i) * 30,
            width: 300 + rand(i + 3) * 250,
            height: 300 + rand(i + 3) * 250,
            borderRadius: '50%',
            background: i % 2 ? 'rgba(46,196,182,0.16)' : 'rgba(255,138,61,0.14)',
            filter: 'blur(60px)',
          }}
        />
      ))}
      {/* rabiscos (camada rápida) */}
      {doodles.map((d, i) => {
        const x = (rand(i + 40) * 1180 - 50 + t * (8 + rand(i) * 18)) % 1180 - 50;
        const y = 260 + rand(i + 70) * 1400 + Math.sin(t * 1.3 + i) * 16;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: sans, fontWeight: 800, fontSize: 40 + rand(i + 5) * 40, color: d === '+' ? '#FF4F5E' : d === '−' ? '#3D8BFF' : YELLOW, opacity: 0.22, transform: `rotate(${Math.sin(t + i) * 15}deg)`}}>
            {d}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- Textos e etiquetas ---------- */

/** Título grande de gancho/cena, com palavras que pulam. */
export const BigText: React.FC<{t: number; at: number; out?: number; lines: string[]; y?: number; hi?: number[]; size?: number}> = ({t, at, out = 1e9, lines, y = SAFE.top + 40, hi = [], size = 96}) => {
  const o = lin(t, [out - 0.25, out], [1, 0]);
  if (t < at || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: SAFE.left - 60, width: SAFE.right - SAFE.left + 120, top: y, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: -2, opacity: o}}>
      {lines.map((l, i) => {
        const s = pop(t, at + i * 0.12, 0.5);
        const h = hi.includes(i);
        return (
          <div key={i} style={{transform: `translateY(${(1 - s) * 50}px) scale(${0.7 + 0.3 * s}) rotate(${(1 - s) * (i % 2 ? 6 : -6)}deg)`, opacity: Math.min(1, s * 2)}}>
            <span
              style={{
                display: 'inline-block',
                padding: h ? '0 22px' : 0,
                background: h ? YELLOW : 'transparent',
                color: h ? INK : CREAM,
                borderRadius: 16,
                WebkitTextStroke: h ? 0 : `5px ${INK}`,
                paintOrder: 'stroke fill',
                textShadow: h ? `0 10px 0 ${INK}` : `0 8px 0 ${INK}`,
                boxShadow: h ? `0 10px 0 ${INK}` : 'none',
              }}
            >
              {l}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/** Etiqueta adesiva com seta apontando para um ponto (projeção de um item 3D). */
export const Tag: React.FC<{t: number; at: number; out?: number; text: string; x: number; y: number; color: string; dark?: boolean; dx?: number; dy?: number; size?: number; lx?: number; ly?: number}> = ({t, at, out = 1e9, text, x, y, color, dark, dx = 0, dy = -130, size = 54, lx: LX, ly: LY}) => {
  const s = pop(t, at);
  const o = lin(t, [out - 0.2, out], [1, 0]);
  if (s <= 0 || o <= 0) return null;
  const lx = LX ?? x + dx, ly = LY ?? y + dy;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <line x1={lx} y1={ly} x2={lx + (x - lx) * s} y2={ly + (y - ly) * s} stroke={CREAM} strokeWidth={6} strokeLinecap="round" />
        <circle cx={x} cy={y} r={12 * s} fill={CREAM} stroke={INK} strokeWidth={4} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: lx,
          top: ly,
          transform: `translate(-50%, -50%) scale(${s}) rotate(${-3 + Math.sin(t * 2) * 1.5}deg)`,
          background: color,
          color: dark ? INK : CREAM,
          fontFamily: sans,
          fontWeight: 800,
          fontSize: size,
          padding: '10px 30px',
          borderRadius: 22,
          border: `6px solid ${INK}`,
          boxShadow: `0 10px 0 ${INK}`,
          whiteSpace: 'nowrap',
          opacity: o,
          letterSpacing: 0,
        }}
      >
        {text}
      </div>
    </>
  );
};

/** Carimbo grande que bate na tela. */
export const Stamp: React.FC<{t: number; at: number; out?: number; text: string; color?: string; y?: number; rot?: number; size?: number}> = ({t, at, out = 1e9, text, color = '#FF4F5E', y = 560, rot = -8, size = 104}) => {
  if (t < at) return null;
  const u = Math.min(1, (t - at) / 0.22);
  const s = 2.2 - 1.2 * Easing.out(Easing.back(2))(u);
  const o = Math.min(u * 3, 1) * lin(t, [out - 0.2, out], [1, 0]);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{transform: `scale(${s}) rotate(${rot}deg)`, background: color, color: CREAM, fontFamily: sans, fontWeight: 800, fontSize: size, padding: '6px 40px', borderRadius: 26, border: `8px solid ${INK}`, boxShadow: `0 14px 0 ${INK}`, WebkitTextStroke: `4px ${INK}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>
        {text}
      </div>
    </div>
  );
};

/** Medidor horizontal (carga, bateria). */
export const Meter: React.FC<{t: number; at: number; out?: number; label: string; value: number; color: string; y?: number; icon?: 'battery'}> = ({t, at, out = 1e9, label, value, color, y = 300, icon}) => {
  const s = pop(t, at);
  const o = lin(t, [out - 0.2, out], [1, 0]);
  if (s <= 0 || o <= 0) return null;
  const v = Math.max(0, Math.min(1, value));
  const bar = v < 0.25 ? '#FF4F5E' : color;
  return (
    <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: y, transform: `scale(${s})`, opacity: o, fontFamily: sans}}>
      <div style={{fontWeight: 800, fontSize: 44, color: CREAM, marginBottom: 10, textShadow: `0 4px 0 ${INK}`, display: 'flex', justifyContent: 'space-between'}}>
        <span>{label}</span>
        <span style={{color: bar}}>{Math.round(v * 100)}%</span>
      </div>
      <div style={{height: 70, borderRadius: icon ? 16 : 40, border: `7px solid ${INK}`, background: 'rgba(255,255,255,0.18)', overflow: 'hidden', position: 'relative', boxShadow: `0 8px 0 ${INK}`}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${v * 100}%`, background: bar, borderRight: `5px solid ${INK}`}} />
        {icon && <div style={{position: 'absolute', right: -2, top: 14, width: 0}} />}
      </div>
      {icon && <div style={{position: 'absolute', right: -26, top: 78, width: 20, height: 34, background: INK, borderRadius: 6}} />}
    </div>
  );
};

/** Contador grande "de → para". */
export const Counter: React.FC<{t: number; at: number; out?: number; label: string; from: number; to: number; y?: number; t0: number; t1: number}> = ({t, at, out = 1e9, label, from, to, y = 290, t0, t1}) => {
  const s = pop(t, at);
  const o = lin(t, [out - 0.2, out], [1, 0]);
  if (s <= 0 || o <= 0) return null;
  const v = Math.round(ez(t, [t0, t1], [from, to]));
  const done = t >= t1;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: sans, transform: `scale(${s})`, opacity: o}}>
      <span style={{display: 'inline-block', background: CREAM, border: `7px solid ${INK}`, borderRadius: 30, padding: '8px 36px', boxShadow: `0 10px 0 ${INK}`, fontWeight: 800, fontSize: 56, color: INK}}>
        {label}{' '}
        <span style={{color: done ? '#13A89A' : '#FF4F5E', fontSize: 84, display: 'inline-block', transform: `scale(${done ? 1 + 0.15 * pop(t, t1, 0.4) : 1})`}}>{v}</span>
      </span>
    </div>
  );
};

/** Confete 2D. */
export const Confetti: React.FC<{t: number; at: number}> = ({t, at}) => {
  const u = t - at;
  if (u < 0 || u > 3.5) return null;
  const cols = [YELLOW, '#FF4F8B', '#2EC4B6', '#FF8A3D', '#7CE26B', CREAM];
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 70}).map((_, i) => {
        const ang = rand(i) * Math.PI - Math.PI;
        const sp = 900 + rand(i + 1) * 1100;
        const x = 540 + Math.cos(ang) * sp * u * 0.7;
        const y = 900 + Math.sin(ang) * sp * u + 1300 * u * u;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 22, height: 36, background: cols[i % cols.length], border: `3px solid ${INK}`, borderRadius: 5, transform: `rotate(${u * 600 * (rand(i + 2) - 0.5)}deg)`, opacity: lin(u, [2.6, 3.5], [1, 0])}} />;
      })}
    </AbsoluteFill>
  );
};

/** Interrogação que pula num ponto da tela. */
export const Question: React.FC<{t: number; at: number; out?: number; x: number; y: number; size?: number}> = ({t, at, out = 1e9, x, y, size = 150}) => {
  const s = pop(t, at, 0.5);
  const o = lin(t, [out - 0.2, out], [1, 0]);
  if (s <= 0 || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${s}) rotate(${Math.sin(t * 5) * 8}deg)`, fontFamily: sans, fontWeight: 800, fontSize: size, color: YELLOW, WebkitTextStroke: `7px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 10px 0 ${INK}`, opacity: o}}>
      ?
    </div>
  );
};

/** Cartão de fato (ITO). */
export const Card: React.FC<{t: number; at: number; out?: number; title: string; sub: string; checks: [string, number][]; y?: number}> = ({t, at, out = 1e9, title, sub, checks, y = 250}) => {
  const s = pop(t, at, 0.55);
  const o = lin(t, [out - 0.25, out], [1, 0]);
  if (s <= 0 || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: SAFE.left - 20, width: SAFE.right - SAFE.left + 40, top: y, transform: `scale(${s}) rotate(${-2 + Math.sin(t * 1.5)}deg)`, opacity: o, background: CREAM, border: `8px solid ${INK}`, borderRadius: 36, boxShadow: `0 14px 0 ${INK}`, padding: '26px 34px', fontFamily: sans, color: INK}}>
      <div style={{fontWeight: 800, fontSize: 112, lineHeight: 1, color: '#13A89A', WebkitTextStroke: `4px ${INK}`, paintOrder: 'stroke fill'}}>{title}</div>
      <div style={{fontWeight: 700, fontSize: 40, lineHeight: 1.15, marginTop: 6}}>{sub}</div>
      {checks.map(([c, ct], i) => {
        const k = pop(t, ct, 0.4);
        return k <= 0 ? null : (
          <div key={i} style={{fontWeight: 800, fontSize: 44, marginTop: 12, transform: `translateX(${(1 - k) * -40}px)`, opacity: Math.min(1, k * 2)}}>
            <span style={{display: 'inline-block', width: 56, height: 56, lineHeight: '52px', textAlign: 'center', background: '#7CE26B', border: `5px solid ${INK}`, borderRadius: 14, marginRight: 16, fontSize: 38}}>✓</span>
            {c}
          </div>
        );
      })}
    </div>
  );
};

/** Corações subindo (curtida). */
export const Hearts: React.FC<{t: number; at: number; x?: number; y?: number}> = ({t, at, x = 540, y = 1000}) => {
  const u = t - at;
  if (u < 0 || u > 3) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 16}).map((_, i) => {
        const d = Math.max(0, u - i * 0.06);
        const hx = x + (rand(i) - 0.5) * 500 * d + Math.sin(d * 6 + i) * 30;
        const hy = y - 700 * d;
        return (
          <div key={i} style={{position: 'absolute', left: hx, top: hy, fontSize: 70 + rand(i + 3) * 60, transform: `translate(-50%,-50%) scale(${Math.min(1, d * 5)})`, opacity: lin(d, [1.6, 2.4], [1, 0]), color: '#FF4F8B', WebkitTextStroke: `4px ${INK}`, fontFamily: sans}}>
            ❤
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Transição: círculo amarelo que cobre e revela (dura 0,5 s centrado em `at`). */
export const Wipe: React.FC<{t: number; at: number}> = ({t, at}) => {
  const u = (t - at + 0.25) / 0.5;
  if (u < 0 || u > 1) return null;
  const r = u < 0.5 ? Easing.in(Easing.cubic)(u * 2) : 1 - Easing.out(Easing.cubic)((u - 0.5) * 2);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 540 - 1200 * r, top: 960 - 1200 * r, width: 2400 * r, height: 2400 * r, borderRadius: '50%', background: YELLOW, border: `${12 * r}px solid ${INK}`}} />
    </AbsoluteFill>
  );
};
