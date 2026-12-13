import React, {useMemo} from 'react';
import {geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath} from 'd3-geo';
import type {Feature, FeatureCollection, Geometry} from 'geojson';
import {feature} from 'topojson-client';
import type {GeometryCollection, Topology} from 'topojson-specification';
import world from 'world-atlas/countries-50m.json';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// Modelo do globo do mundo (o mesmo do EP02, `src/spoiler02/Globe.tsx`), sem depender do kit do episódio.
// Globo ortográfico com os países do Natural Earth 1:50m (pacote world-atlas, domínio público).
// A câmera viaja entre países por grande círculo e afasta o zoom no meio de viagens longas; o globo
// gira devagar mesmo parado (nunca congela); países acendem com brilho; arcos tracejados ligam dois
// pontos; alfinetes com etiqueta marcam lugares. Tudo é desenhado em SVG, então fica nítido em 4K.

const topo = world as unknown as Topology<{countries: GeometryCollection}>;
export const PAISES = (feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, {name: string}>).features;
const byId = (id: string) => PAISES.find((f) => String(f.id) === id) as Feature<Geometry> | undefined;
const GRAT = geoGraticule10();

/** Países mais usados: `id` é o código numérico ISO 3166-1 (o do world-atlas) e `c` o centro [longitude, latitude]. */
export const C = {
  BR: {id: '076', c: [-53, -11] as [number, number]},
  UK: {id: '826', c: [-2.5, 54] as [number, number]},
  IN: {id: '356', c: [79, 22] as [number, number]},
  NL: {id: '528', c: [5.3, 52.2] as [number, number]},
  US: {id: '840', c: [-98, 39] as [number, number]},
  FR: {id: '250', c: [2.3, 46.6] as [number, number]},
  DE: {id: '276', c: [10.4, 51.2] as [number, number]},
  PT: {id: '620', c: [-8.2, 39.6] as [number, number]},
  AR: {id: '032', c: [-64, -34] as [number, number]},
  CN: {id: '156', c: [104, 35] as [number, number]},
  JP: {id: '392', c: [138, 37] as [number, number]},
  AU: {id: '036', c: [134, -25] as [number, number]},
};

/** Cores do canal. */
export const CORES = {INK: '#0D0D0F', PAPER: '#F5F2EC', RED: '#E3161D', GREEN: '#3CB878', BLUE: '#4A86E8', GOLD: '#F2C94C'};

/** Chave de câmera: em `t` (segundos, tempo local) o globo está centrado em `c` com raio `s` em px. */
export type Key = {t: number; c: [number, number]; s: number};
/** País aceso: acende em `at` e, se tiver `out`, apaga em `out`. `at: -1` = já começa aceso. */
export type Lit = {id: string; color: string; at: number; out?: number};
/** Arco tracejado de `from` a `to`, desenhado de `at` até `at + d`. */
export type Arc = {from: [number, number]; to: [number, number]; at: number; d?: number; color?: string};
/** Alfinete com etiqueta em `c`, aparece em `at`. */
export type Pin = {c: [number, number]; label: string; at: number; dx?: number; dy?: number};

export type GloboProps = {
  keys: Key[];
  lit?: Lit[];
  arcs?: Arc[];
  pins?: Pin[];
  /** Centro do globo na tela (px). */
  cx?: number;
  cy?: number;
  /** Tamanho do SVG (padrão: tamanho da composição). */
  width?: number;
  height?: number;
  /** Graus de longitude por segundo de giro contínuo. */
  spin?: number;
  /** Tempo em segundos; se omitido, usa o quadro atual da composição. */
  t?: number;
  /** Prefixo dos ids do SVG, para usar dois globos na mesma tela. */
  idPrefix?: string;
  /** Cor do halo em volta do globo, como "r,g,b" (padrão: vermelho do canal). */
  halo?: string;
  /** Oceano: centro, meio e borda do degradê. */
  ocean?: [string, string, string];
  /** Cor dos países apagados. */
  land?: string;
};

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease3 = (x: number) => 1 - Math.pow(1 - x, 3);
const smooth = (x: number) => x * x * (3 - 2 * x);

export const Globo: React.FC<GloboProps> = ({keys, lit = [], arcs = [], pins = [], cx, cy, width, height, spin = 1.2, t: tProp, idPrefix = 'globo', halo = '227,22,29', ocean = ['#25252b', '#141417', CORES.INK], land = '#34343b'}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = tProp ?? frame / fps;
  const w = width ?? W;
  const h = height ?? H;
  const x0 = cx ?? w / 2;
  const y0 = cy ?? h / 2;
  const id = (n: string) => `${idPrefix}-${n}`;

  // Trecho de câmera atual.
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b === a ? 0 : smooth(interpolate(t, [a.t, b.t], [0, 1], cl));
  // Viagens longas afastam o zoom no meio do caminho.
  const far = geoDistance(a.c, b.c);
  const center = b === a || far < 1e-6 ? a.c : (geoInterpolate(a.c, b.c)(k) as [number, number]);
  const dip = far > 0.5 && b !== a ? Math.sin(Math.PI * k) * 0.22 : 0;
  const scale = (a.s + (b.s - a.s) * k) * (1 - dip);
  const lon = center[0] + t * spin;
  const proj = useMemo(() => geoOrthographic().clipAngle(90).precision(0.3), []);
  proj.translate([x0, y0]).scale(scale).rotate([-lon, -center[1], 0]);
  const path = geoPath(proj);

  const litNow = lit
    .map((l) => ({...l, k: interpolate(t, [l.at, l.at + 0.6], [0, 1], {...cl, easing: ease3}) * (l.out === undefined ? 1 : interpolate(t, [l.out, l.out + 0.5], [1, 0], cl))}))
    .filter((l) => l.k > 0);

  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id={id('ocean')} cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor={ocean[0]} />
          <stop offset="70%" stopColor={ocean[1]} />
          <stop offset="100%" stopColor={ocean[2]} />
        </radialGradient>
        <radialGradient id={id('halo')} cx="50%" cy="50%" r="50%">
          <stop offset="78%" stopColor={`rgba(${halo},0)`} />
          <stop offset="90%" stopColor={`rgba(${halo},0.18)`} />
          <stop offset="100%" stopColor={`rgba(${halo},0)`} />
        </radialGradient>
        <radialGradient id={id('shade')} cx="38%" cy="32%" r="75%">
          <stop offset="55%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.55)" />
        </radialGradient>
        <filter id={id('glow')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx={x0} cy={y0} r={scale * 1.16} fill={`url(#${id('halo')})`} />
      <circle cx={x0} cy={y0} r={scale} fill={`url(#${id('ocean')})`} stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
      <path d={path(GRAT) ?? ''} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={1.2} />
      {PAISES.map((f) => (
        <path key={String(f.id) + f.properties.name} d={path(f) ?? ''} fill={land} stroke="rgba(255,255,255,0.22)" strokeWidth={0.8} />
      ))}
      {litNow.map((l) => {
        const f = byId(l.id);
        if (!f) return null;
        return <path key={l.id} d={path(f) ?? ''} fill={l.color} fillOpacity={0.35 + 0.6 * l.k} stroke={CORES.PAPER} strokeWidth={1.6 * l.k} filter={`url(#${id('glow')})`} opacity={l.k} />;
      })}
      {arcs.map((r, j) => {
        const kk = interpolate(t, [r.at, r.at + (r.d ?? 1)], [0, 1], {...cl, easing: ease3});
        if (kk <= 0) return null;
        const g = geoInterpolate(r.from, r.to);
        const pts = Array.from({length: 48}, (_, q) => g((q / 47) * kk));
        const d = path({type: 'LineString', coordinates: pts}) ?? '';
        return <path key={j} d={d} fill="none" stroke={r.color ?? CORES.PAPER} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 50} strokeLinecap="round" />;
      })}
      {pins.map((p, j) => {
        const kk = interpolate(t, [p.at, p.at + 0.5], [0, 1], {...cl, easing: ease3});
        const xy = proj(p.c);
        const vis = geoDistance(p.c, [lon, center[1]]) < Math.PI / 2 - 0.05;
        if (kk <= 0 || !xy || !vis) return null;
        return (
          <g key={j} opacity={kk} transform={`translate(${xy[0]}, ${xy[1]})`}>
            <circle r={26 * (1 + ((t * 1.4) % 1))} fill="none" stroke={CORES.PAPER} strokeWidth={3} opacity={1 - ((t * 1.4) % 1)} />
            <circle r={13} fill="#fff" />
            <circle r={7} fill={CORES.RED} />
            <g transform={`translate(${22 + (p.dx ?? 0)}, ${-30 + (p.dy ?? 0) - (1 - kk) * 14})`}>
              <rect x={0} y={-30} width={p.label.length * 22 + 36} height={46} rx={8} fill="#0b0b0d" opacity={0.92} />
              <text x={18} y={4} fontFamily="Oswald, sans-serif" fontWeight={600} fontSize={30} letterSpacing={2} fill="#fff">
                {p.label}
              </text>
            </g>
          </g>
        );
      })}
      <circle cx={x0} cy={y0} r={scale} fill={`url(#${id('shade')})`} pointerEvents="none" />
    </svg>
  );
};
