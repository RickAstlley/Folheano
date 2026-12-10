import React, {useMemo} from 'react';
import {geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath} from 'd3-geo';
import type {Feature, FeatureCollection, Geometry} from 'geojson';
import {feature} from 'topojson-client';
import type {GeometryCollection, Topology} from 'topojson-specification';
import world from 'world-atlas/countries-50m.json';
import {interpolate} from 'remotion';
import {INK, PAPER, cl, ease3, useT} from './kit';

// Globo ortográfico (Natural Earth 1:50m via world-atlas, domínio público). Gira entre países com
// interpolação por grande círculo; países acendem com brilho; arco tracejado entre dois pontos.

const topo = world as unknown as Topology<{countries: GeometryCollection}>;
const COUNTRIES = (feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, {name: string}>).features;
const byId = (id: string) => COUNTRIES.find((f) => String(f.id) === id) as Feature<Geometry>;
const GRAT = geoGraticule10();

export const C = {
  BR: {id: '076', c: [-53, -11] as [number, number]},
  UK: {id: '826', c: [-2.5, 54] as [number, number]},
  IN: {id: '356', c: [79, 22] as [number, number]},
  NL: {id: '528', c: [5.3, 52.2] as [number, number]},
};

/** Chave de câmera: em `t` (s, tempo local) o globo está centrado em `c` com escala `s` (raio em px). */
export type Key = {t: number; c: [number, number]; s: number};
export type Lit = {id: string; color: string; at: number; out?: number};
export type Arc = {from: [number, number]; to: [number, number]; at: number; d?: number; color?: string};
export type Pin = {c: [number, number]; label: string; at: number};

const smooth = (x: number) => x * x * (3 - 2 * x);

export const Globe: React.FC<{keys: Key[]; lit?: Lit[]; arcs?: Arc[]; pins?: Pin[]; cx?: number; cy?: number; spin?: number}> = ({
  keys,
  lit = [],
  arcs = [],
  pins = [],
  cx = 960,
  cy = 540,
  spin = 1.2,
}) => {
  const t = useT();
  // Trecho de câmera atual (com deriva lenta de longitude mesmo parado: o globo nunca congela).
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b === a ? 0 : smooth(interpolate(t, [a.t, b.t], [0, 1], cl));
  // Viagens longas levam mais tempo para "subir" o zoom: afasta no meio do caminho.
  const far = geoDistance(a.c, b.c);
  const center = b === a || far < 1e-6 ? a.c : (geoInterpolate(a.c, b.c)(k) as [number, number]);
  const dip = far > 0.5 && b !== a ? Math.sin(Math.PI * k) * 0.22 : 0;
  const scale = (a.s + (b.s - a.s) * k) * (1 - dip);
  const lon = center[0] + t * spin;
  const proj = useMemo(() => geoOrthographic().clipAngle(90).precision(0.3), []);
  proj.translate([cx, cy]).scale(scale).rotate([-lon, -center[1], 0]);
  const path = geoPath(proj);

  const litNow = lit
    .map((l) => ({...l, k: interpolate(t, [l.at, l.at + 0.6], [0, 1], {...cl, easing: ease3}) * (l.out === undefined ? 1 : interpolate(t, [l.out, l.out + 0.5], [1, 0], cl))}))
    .filter((l) => l.k > 0);

  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id="ocean" cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#25252b" />
          <stop offset="70%" stopColor="#141417" />
          <stop offset="100%" stopColor={INK} />
        </radialGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="78%" stopColor="rgba(227,22,29,0)" />
          <stop offset="90%" stopColor="rgba(227,22,29,0.18)" />
          <stop offset="100%" stopColor="rgba(227,22,29,0)" />
        </radialGradient>
        <radialGradient id="shade" cx="38%" cy="32%" r="75%">
          <stop offset="55%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.55)" />
        </radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx={cx} cy={cy} r={scale * 1.16} fill="url(#halo)" />
      <circle cx={cx} cy={cy} r={scale} fill="url(#ocean)" stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
      <path d={path(GRAT) ?? ''} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={1.2} />
      {COUNTRIES.map((f) => (
        <path key={String(f.id) + f.properties.name} d={path(f) ?? ''} fill="#34343b" stroke="rgba(255,255,255,0.22)" strokeWidth={0.8} />
      ))}
      {litNow.map((l) => (
        <path key={l.id} d={path(byId(l.id)) ?? ''} fill={l.color} fillOpacity={0.35 + 0.6 * l.k} stroke={PAPER} strokeWidth={1.6 * l.k} filter="url(#glow)" opacity={l.k} />
      ))}
      {arcs.map((r, j) => {
        const kk = interpolate(t, [r.at, r.at + (r.d ?? 1)], [0, 1], {...cl, easing: ease3});
        if (kk <= 0) return null;
        const g = geoInterpolate(r.from, r.to);
        const pts = Array.from({length: 48}, (_, q) => g((q / 47) * kk));
        const d = path({type: 'LineString', coordinates: pts}) ?? '';
        return <path key={j} d={d} fill="none" stroke={r.color ?? PAPER} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 50} strokeLinecap="round" />;
      })}
      {pins.map((p, j) => {
        const kk = interpolate(t, [p.at, p.at + 0.5], [0, 1], {...cl, easing: ease3});
        const xy = proj(p.c);
        const vis = geoDistance(p.c, [lon, center[1]]) < Math.PI / 2 - 0.05;
        if (kk <= 0 || !xy || !vis) return null;
        return (
          <g key={j} opacity={kk} transform={`translate(${xy[0]}, ${xy[1]})`}>
            <circle r={26 * (1 + ((t * 1.4) % 1))} fill="none" stroke={PAPER} strokeWidth={3} opacity={1 - ((t * 1.4) % 1)} />
            <circle r={13} fill="#fff" />
            <circle r={7} fill="#E3161D" />
            <g transform={`translate(22, ${-30 - (1 - kk) * 14})`}>
              <rect x={0} y={-30} width={p.label.length * 22 + 36} height={46} rx={8} fill="#0b0b0d" opacity={0.92} />
              <text x={18} y={4} fontFamily="Oswald, sans-serif" fontWeight={600} fontSize={30} letterSpacing={2} fill="#fff">
                {p.label}
              </text>
            </g>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={scale} fill="url(#shade)" pointerEvents="none" />
    </svg>
  );
};
