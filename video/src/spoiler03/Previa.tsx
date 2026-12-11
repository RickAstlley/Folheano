import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {geoAzimuthalEqualArea, geoPath} from 'd3-geo';
import type {Feature, FeatureCollection, Geometry} from 'geojson';
import {feature} from 'topojson-client';
import type {GeometryCollection, Topology} from 'topojson-specification';
import world from 'world-atlas/countries-50m.json';
import {
  ACC,
  BLUE,
  BRoll,
  BigLine,
  Bug,
  COND,
  Cam,
  Captions,
  DarkBg,
  FPS,
  Footer,
  GRAY,
  GREEN,
  Grain,
  HEAD,
  INK,
  Icon,
  Kicker,
  MiniTarja,
  ON_ACC,
  PAPER,
  Panel,
  Photo,
  RedBox,
  SC,
  Shot,
  Stamp,
  Strike,
  Vignette,
  blurIn,
  cl,
  ease3,
  ez,
  mk,
  tl,
  useAt,
  usePop,
  useScene,
  useT,
} from './kit';

// Spoiler do Brasil — EP03, prévia de ~1 min (começo do S01 do roteiro final).
// Montagem LINEAR, como pede o roteiro: sem título de bloco nem vinheta; um plano passa para o outro
// por fusão sobre o mesmo fundo (nada de corte para preto no meio). Ordem da "CENA / MONTAGEM" do S01:
// tela preta com a frase em duas partes + impacto → tarja SPOILER (o final europeu fica escondido) →
// linha do tempo brasileira → 311 × 160 → relator e PL → Cade e o modelo preventivo → portão digital →
// "ainda não é lei" → mapa da UE com aproximação → multa, loja alternativa, tela de escolha (sem resultado)
// → celular e a pergunta sobre quem manda na porta. Modelos do Drive (linha do tempo, mapa) refeitos animados.

const LEAD = 0.1;
/** Marca local (s) de uma frase, um pouco antes da palavra. */
export const useA = () => {
  const at = useAt();
  return (id: string, p: string, d = 0) => at(id, p) - LEAD + d;
};

// ───────────── tarja SPOILER (central) ─────────────

export const Stripes: React.FC<{pos: 'top' | 'bottom'}> = ({pos}) => (
  <div style={{position: 'absolute', left: 0, right: 0, [pos]: 0, height: 22, backgroundImage: `repeating-linear-gradient(-45deg, ${ON_ACC} 0 18px, transparent 18px 36px)`, opacity: 0.85}} />
);

export const Tarja: React.FC<{at: number; sub?: string}> = ({at, sub = 'O FINAL EUROPEU FICA ESCONDIDO'}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 0.3], [0, 1], {...cl, easing: ease3});
  const p = usePop(at + 0.15, 11);
  if (t < at) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 60}}>
      <div
        style={{
          width: 2500,
          position: 'relative',
          transform: `rotate(${-4 + Math.sin(t * 1.6) * 0.4}deg) scale(${0.92 + 0.08 * p})`,
          clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`,
          background: ACC,
          boxShadow: '0 30px 90px rgba(0,0,0,0.75)',
          padding: '44px 0 40px',
          textAlign: 'center',
        }}
      >
        <Stripes pos="top" />
        <Stripes pos="bottom" />
        <div style={{fontFamily: HEAD, fontSize: 200, lineHeight: 1.08, color: ON_ACC, letterSpacing: 10}}>SPOILER</div>
        <div style={{fontFamily: COND, fontWeight: 700, fontSize: 52, letterSpacing: 7, color: ON_ACC, marginTop: 4}}>{sub}</div>
      </div>
    </AbsoluteFill>
  );
};

// ───────────── A01: abertura com vídeo — celular com apps → Parlamento Europeu → tarja ─────────────

/** Etiqueta pequena de lugar no canto (sem nome de cidade: o vídeo do Parlamento é de Estrasburgo). */
export const Lugar: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const t = useT();
  const k = ez(t, at, 0.5);
  return (
    <div style={{position: 'absolute', left: 90, top: 92, opacity: k, transform: `translateX(${(1 - k) * -30}px)`, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{width: 12, height: 12, borderRadius: 6, background: ACC, boxShadow: `0 0 16px ${ACC}`}} />
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: PAPER}}>{children}</div>
    </div>
  );
};

export const Abertura: React.FC = () => {
  const a = useA();
  const t = useT();
  const sc = useScene();
  const tj = sc('A01').end + 0.12;
  const back = interpolate(t, [tj - 0.05, tj + 0.4], [0, 1], cl);
  const x = a('A01', 'já teve', -0.15); // troca celular → Parlamento Europeu
  const eu = interpolate(t, [x, x + 0.55], [0, 1], {...cl, easing: ease3});
  const g1 = 1 - interpolate(t, [x - 0.05, x + 0.3], [0, 1], cl);
  return (
    <AbsoluteFill style={{background: '#050A0B'}}>
      <AbsoluteFill style={{opacity: 1 - 0.75 * back, filter: back > 0 ? `blur(${(back * 7).toFixed(2)}px)` : 'none'}}>
        <BRoll file="v03-celular-loja-apps.mp4" len={57.96} from={6} dim={0.42} sat={0.8} z={[1.06, 1.16]} seed={41} />
        {t > x - 0.1 && (
          <AbsoluteFill style={{opacity: eu}}>
            <BRoll file="v01-parlamento-europeu.mp4" len={8.53} dim={0.4} sat={0.75} z={[1.05, 1.14]} seed={43} />
          </AbsoluteFill>
        )}
        <Vignette k={0.85} />
        <AbsoluteFill style={{opacity: 1 - eu}}>
          <Lugar at={0.2}>MERCADOS DIGITAIS · PL 4.675/2025</Lugar>
        </AbsoluteFill>
        {t > x && <Lugar at={x + 0.25}>PARLAMENTO EUROPEU</Lugar>}
        <Cam push={0.05}>
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', paddingBottom: 150, opacity: g1, filter: g1 < 1 ? blurIn(g1, 10) : 'none'}}>
            <BigLine size={104} at={a('A01', 'A regulação')}>
              A REGULAÇÃO DAS <span style={{color: ACC}}>BIG TECHS</span>
            </BigLine>
            <BigLine size={96} at={a('A01', 'que o Brasil')}>
              QUE O <span style={{color: GREEN}}>BRASIL</span> ESTÁ PROPONDO
            </BigLine>
          </AbsoluteFill>
          {t > x - 0.05 && (
            <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', paddingBottom: 150}}>
              <BigLine size={100} at={x + 0.05}>
                JÁ TEVE UM DESFECHO
              </BigLine>
              <BigLine size={100} at={a('A01', 'em outro lugar')}>
                <span style={{color: BLUE}}>EM OUTRO LUGAR.</span>
              </BigLine>
              <div style={{marginTop: 40}}>
                <RedBox size={104} at={a('A01', 'E eu vou')}>
                  E EU VOU TE MOSTRAR COMO FICOU.
                </RedBox>
              </div>
            </AbsoluteFill>
          )}
        </Cam>
      </AbsoluteFill>
      <Tarja at={tj} />
    </AbsoluteFill>
  );
};

// ───────────── linha do tempo brasileira (modelo do Drive, refeito) ─────────────

export const NX = [400, 960, 1520];
export const LY = 560;
const DONE = GREEN;
const TODO = 'rgba(244,241,232,0.28)';

export const Node: React.FC<{x: number; at: number; done?: boolean; okAt?: number; pulseAt?: number}> = ({x, at, done, okAt = 1e9, pulseAt = 1e9}) => {
  const t = useT();
  const p = usePop(at, 12);
  const ok = usePop(okAt, 12);
  const pulse = t > pulseAt ? (Math.sin((t - pulseAt) * 5) + 1) / 2 : 0;
  const ring = t > pulseAt ? ((t - pulseAt) % 1.1) / 1.1 : 0;
  return (
    <g transform={`translate(${x} ${LY}) scale(${p})`}>
      {t > pulseAt && <circle r={36 + ring * 46} fill="none" stroke={ACC} strokeWidth={5} opacity={(1 - ring) * 0.8} />}
      <circle r={36} fill={INK} stroke={done && t >= okAt ? DONE : t > pulseAt ? ACC : PAPER} strokeWidth={8} />
      <circle r={17 + 19 * ok * (done ? 1 : 0)} fill={done && t >= okAt ? DONE : t > pulseAt ? ACC : PAPER} opacity={t > pulseAt ? 0.55 + 0.45 * pulse : 1} />
      {done && t >= okAt && <path d="M-15 1 L-4 12 L16 -11" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={ok} />}
    </g>
  );
};

export const Label: React.FC<{x: number; at: number; title: string; sub: string; subAt?: number; color?: string}> = ({x, at, title, sub, subAt, color = PAPER}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  const k2 = ez(t, subAt ?? at + 0.2, 0.6);
  return (
    <div style={{position: 'absolute', left: x - 300, width: 600, top: LY + 66, textAlign: 'center'}}>
      <div style={{fontFamily: HEAD, fontSize: 56, lineHeight: 1.16, color, opacity: k, filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 24}px)`}}>{title}</div>
      <div style={{fontFamily: COND, fontWeight: 500, fontSize: 40, color: GRAY, opacity: k2, marginTop: 2}}>{sub}</div>
    </div>
  );
};

/** Linha do tempo Câmara → Senado → Sanção. `full`: já desenhada (volta no "ainda não é lei"). */
export const Linha: React.FC<{draw: number; full?: boolean; date?: number; ok?: number; pl?: number; sen?: number; san?: number}> = ({draw, full, date = 1e9, ok = 1e9, pl = 1e9, sen = 1e9, san = 1e9}) => {
  const t = useT();
  const k = full ? 1 : interpolate(t, [draw, draw + 1.4], [0, 1], {...cl, easing: ease3});
  const x0 = 150;
  const x1 = 1770;
  const xe = x0 + (x1 - x0) * k;
  const dk = ez(t, date, 0.6);
  const rule = full ? 1 : ez(t, draw - 0.2, 0.9);
  const nodeAt = (i: number) => (full ? -1 : draw + ((NX[i] - x0) / (x1 - x0)) * 1.1);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 96}}>
        <Kicker at={full ? -1 : draw - 0.4} color={GREEN}>
          BRASIL · PROJETO DE LEI
        </Kicker>
        <BigLine size={118} at={full ? -1 : draw - 0.3}>
          O PL DAS BIG TECHS
        </BigLine>
      </div>
      <div style={{position: 'absolute', left: 150, top: 342, height: 6, width: 1620 * rule, background: ACC, opacity: 0.9}} />
      {pl < 1e8 && (
        <div style={{position: 'absolute', right: 150, top: 196}}>
          <RedBox size={70} at={pl}>
            PL 4.675/2025
          </RedBox>
        </div>
      )}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={x0} y1={LY} x2={xe} y2={LY} stroke={TODO} strokeWidth={14} strokeLinecap="round" />
        <line x1={x0} y1={LY} x2={Math.min(xe, NX[0])} y2={LY} stroke={DONE} strokeWidth={14} strokeLinecap="round" />
        {[680, 1240].map((x) => xe > x + 30 && <path key={x} d={`M${x - 16} ${LY - 22} L${x + 18} ${LY} L${x - 16} ${LY + 22} Z`} fill={TODO} />)}
        <Node x={NX[0]} at={nodeAt(0)} done okAt={ok} />
        <Node x={NX[1]} at={nodeAt(1)} pulseAt={sen} />
        <Node x={NX[2]} at={nodeAt(2)} pulseAt={san} />
      </svg>
      <div style={{position: 'absolute', left: NX[0] - 300, width: 600, top: LY - 150, textAlign: 'center', fontFamily: HEAD, fontSize: 88, color: ACC, opacity: dk, filter: blurIn(dk, 12), transform: `translateY(${(1 - dk) * 30}px)`, textShadow: '0 8px 24px rgba(0,0,0,0.6)'}}>
        03/12/2026
      </div>
      <Label x={NX[0]} at={nodeAt(0) + 0.1} title="CÂMARA APROVA" sub="(311 × 160)" subAt={full ? -1 : ok} color={t >= ok ? GREEN : PAPER} />
      <Label x={NX[1]} at={nodeAt(1) + 0.1} title="SENADO" sub="(em análise)" color={t > sen ? ACC : PAPER} />
      <Label x={NX[2]} at={nodeAt(2) + 0.1} title="SANÇÃO" sub="(pendente)" color={t > san ? ACC : PAPER} />
    </AbsoluteFill>
  );
};

// ───────────── votação 311 × 160 (hemiciclo) ─────────────

type Seat = {x: number; y: number; c: 'sim' | 'abs' | 'nao'};
const SEATS: Seat[] = (() => {
  const rows = 11;
  const total = 473; // 311 + 160 + 2
  const radii = Array.from({length: rows}, (_, i) => 175 + i * 24);
  const sum = radii.reduce((x, y) => x + y, 0);
  const counts = radii.map((r) => Math.round((total * r) / sum));
  counts[rows - 1] += total - counts.reduce((x, y) => x + y, 0);
  const pts: {x: number; y: number; ang: number}[] = [];
  radii.forEach((r, i) => {
    const n = counts[i];
    for (let j = 0; j < n; j++) {
      const ang = Math.PI * (1 - j / (n - 1));
      pts.push({x: Math.cos(ang) * r, y: -Math.sin(ang) * r, ang});
    }
  });
  pts.sort((p, q) => q.ang - p.ang);
  return pts.map((p, i) => ({x: p.x, y: p.y, c: i < 311 ? 'sim' : i < 313 ? 'abs' : 'nao'}));
})();
const SEAT_C = {sim: GREEN, abs: PAPER, nao: '#4F6365'};

export const Votacao: React.FC<{at: number; rel: number}> = ({at, rel}) => {
  const t = useT();
  const k = interpolate(t, [at + 0.25, at + 1.9], [0, 1], {...cl, easing: (x) => 1 - Math.pow(1 - x, 2)});
  const sim = Math.round(311 * k);
  const nao = Math.round(160 * k);
  const n = Math.floor(k * SEATS.length);
  const done = usePop(at + 1.95, 10);
  const cx = 690;
  const cy = 700;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 120}}>
        <Kicker at={at}>CÂMARA DOS DEPUTADOS · 03/12/2026</Kicker>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {SEATS.map((s, i) => (
          <circle key={i} cx={cx + s.x} cy={cy + s.y} r={8.6} fill={i < n ? SEAT_C[s.c] : 'rgba(244,241,232,0.08)'} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 1180, top: 232}}>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 5, color: GREEN, opacity: ez(t, at + 0.2)}}>A FAVOR</div>
        <div style={{fontFamily: HEAD, fontSize: 210, lineHeight: 1, color: GREEN, transform: `scale(${1 + 0.06 * Math.sin(Math.PI * done)})`, transformOrigin: 'left center', textShadow: '0 14px 40px rgba(0,0,0,0.6)'}}>{sim}</div>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 36, letterSpacing: 5, color: GRAY, marginTop: 18, opacity: ez(t, at + 0.3)}}>CONTRA</div>
        <div style={{fontFamily: HEAD, fontSize: 120, lineHeight: 1, color: '#B9C7C8'}}>{nao}</div>
        <div style={{fontFamily: COND, fontWeight: 500, fontSize: 32, letterSpacing: 3, color: GRAY, marginTop: 12, opacity: ez(t, at + 1.9)}}>+ 2 ABSTENÇÕES</div>
      </div>
      <div style={{position: 'absolute', left: cx - 560, width: 1120, top: cy + 34, textAlign: 'center'}}>
        <RedBox size={60} at={rel}>
          RELATOR: ALIEL MACHADO
        </RedBox>
      </div>
    </AbsoluteFill>
  );
};

export const PL: React.FC = () => {
  const a = useA();
  const t = useT();
  const vote = a('A02', 'Foram');
  const z = interpolate(t, [vote - 0.1, vote + 0.5], [0, 1], {...cl, easing: (x) => x * x});
  // "Olha só o que aconteceu aqui": o Congresso aparece limpo; em "três de dezembro" escurece e entra a linha do tempo
  const lt = a('A02', 'Em três', -0.2);
  const d = interpolate(t, [lt, lt + 0.6], [0, 1], {...cl, easing: ease3});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: d > 0 ? `blur(${(d * 3).toFixed(2)}px)` : 'none'}}>
        <BRoll file="v02-congresso-brasilia.mp4" len={10.75} dim={0.55 - 0.35 * d} sat={0.85 - 0.35 * d} z={[1.04, 1.14]} seed={31} />
      </AbsoluteFill>
      <Vignette k={0.8} />
      <AbsoluteFill style={{opacity: 1 - d}}>
        <Lugar at={0.15}>CONGRESSO NACIONAL · BRASÍLIA</Lugar>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: (1 - z) * d, filter: z > 0 ? `blur(${(z * 10).toFixed(2)}px)` : 'none', transform: `scale(${1 + 1.4 * z})`, transformOrigin: `${NX[0]}px ${LY}px`}}>
        <Cam push={0.03}>
          <Linha draw={0.15} date={a('A02', 'três de dezembro')} ok={a('A02', 'aprovou')} pl={a('A02', 'pê éle')} />
        </Cam>
      </AbsoluteFill>
      {t > vote - 0.2 && (
        <AbsoluteFill style={{opacity: ez(t, vote + 0.1, 0.5)}}>
          <Cam push={0.03}>
            <Votacao at={vote + 0.1} rel={a('A02', 'O relator')} />
          </Cam>
        </AbsoluteFill>
      )}
      <Footer text="Fonte: Câmara dos Deputados — votação do PL 4.675/2025 — 03/12/2026" />
    </AbsoluteFill>
  );
};

// ───────────── A03: Cade, designa → obriga, modelo preventivo ─────────────

export const Passo: React.FC<{at: number; subAt: number; n: string; title: string; sub: string}> = ({at, subAt, n, title, sub}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  const k2 = ez(t, subAt, 0.6);
  return (
    <div style={{width: 560, opacity: Math.min(1, k * 1.25), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{width: 70, height: 70, borderRadius: 35, background: ACC, color: ON_ACC, fontFamily: HEAD, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
        <div style={{fontFamily: HEAD, fontSize: 92, lineHeight: 1.14, color: PAPER}}>{title}</div>
      </div>
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 2, lineHeight: 1.3, color: GREEN, marginTop: 8, opacity: k2}}>{sub}</div>
    </div>
  );
};

export const Cade: React.FC = () => {
  const a = useA();
  const t = useT();
  const arrow = ez(t, a('A03', 'impor'), 0.5);
  return (
    <AbsoluteFill>
      <DarkBg tint="#17302F" />
      <Cam push={0.035}>
        <div style={{position: 'absolute', left: 150, top: 110}}>
          <Kicker at={0.1}>PL 4.675/2025 · O QUE O TEXTO CRIA</Kicker>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 34}}>
            <BigLine size={170} at={a('A03', 'Cade')} color={GREEN}>
              CADE
            </BigLine>
            <div style={{paddingBottom: 26}}>
              <RedBox size={62} at={a('A03', 'superintendência')}>
                NOVA SUPERINTENDÊNCIA DE FISCALIZAÇÃO
              </RedBox>
              <BigLine size={44} at={a('A03', 'mercados digitais')} font={COND} color={PAPER} style={{fontWeight: 600, letterSpacing: 4, marginTop: 14}}>
                MERCADOS DIGITAIS
              </BigLine>
            </div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 150, top: 480, display: 'flex', alignItems: 'flex-start', gap: 40}}>
          <Passo n="1" at={a('A03', 'designar')} subAt={a('A03', 'agentes')} title="DESIGNA" sub="AGENTES DE RELEVÂNCIA SISTÊMICA" />
          <svg width={120} height={110} style={{marginTop: 20, opacity: arrow}}>
            <path d={`M6 55 H${6 + 90 * arrow} M${70 + 20 * arrow} 28 L${98 * arrow + 10} 55 L${70 + 20 * arrow} 82`} fill="none" stroke={ACC} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Passo n="2" at={a('A03', 'impor')} subAt={a('A03', 'antes do abuso')} title="OBRIGA" sub="ANTES DO ABUSO" />
        </div>
        <div style={{position: 'absolute', right: 150, top: 470}}>
          <Stamp at={a('A03', 'Modelo preventivo')} size={70} rot={-9}>
            MODELO
            <br />
            PREVENTIVO
          </Stamp>
        </div>
      </Cam>
      <Footer text="Fonte: PL 4.675/2025 — texto aprovado pela Câmara — 03/12/2026" />
    </AbsoluteFill>
  );
};

// ───────────── A04: portão digital (fiscal na porta, antes da briga) ─────────────

const GX = 960;
const GTOP = 340;
const GBOT = 730;
export const Portao: React.FC = () => {
  const a = useA();
  const t = useT();
  const fiscal = usePop(a('A04', 'fiscal'), 11);
  const antes = a('A04', 'antes da briga');
  const depois = a('A04', 'não depois');
  const scan = ((t * 0.9) % 1) * (GBOT - GTOP - 40) + GTOP + 20;
  const build = interpolate(t, [0.1, 1.1], [0, 1], {...cl, easing: ease3});
  // Fluxo de "pacotes" (gente/dados) atravessando o portão, da esquerda para a direita.
  const dots = Array.from({length: 26}, (_, i) => {
    const sp = 120 + (i % 5) * 18;
    const x = ((t * sp + i * 97) % 2100) - 90;
    const y = GBOT - 40 - ((i * 53) % 330);
    const through = x > GX - 200 && x < GX + 200;
    return {x, y, through, i};
  });
  return (
    <AbsoluteFill>
      <DarkBg tint="#132A3A" />
      <AbsoluteFill style={{opacity: 0.12, backgroundImage: `linear-gradient(${BLUE} 1px, transparent 1px), linear-gradient(90deg, ${BLUE} 1px, transparent 1px)`, backgroundSize: '60px 60px', backgroundPosition: `${-t * 20}px 0`}} />
      <Cam push={0.04}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center'}}>
          <Kicker at={a('A04', 'Pensa')} color={ACC}>
            PENSA COMIGO
          </Kicker>
          <BigLine size={84} at={a('A04', 'É como')}>
            UM FISCAL NA PORTA DO ESTÁDIO
          </BigLine>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <defs>
            <filter id="glow3" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <line x1={0} y1={GBOT} x2={1920} y2={GBOT} stroke="rgba(244,241,232,0.18)" strokeWidth={4} />
          {dots.map((d) => (
            <circle key={d.i} cx={d.x} cy={d.y} r={d.through ? 9 : 7} fill={d.through ? ACC : 'rgba(244,241,232,0.5)'} opacity={0.85} />
          ))}
          <g filter="url(#glow3)" opacity={build}>
            {/* pilares */}
            <rect x={GX - 250} y={GTOP + (1 - build) * 200} width={44} height={(GBOT - GTOP) * build} rx={6} fill="none" stroke={BLUE} strokeWidth={7} />
            <rect x={GX + 206} y={GTOP + (1 - build) * 200} width={44} height={(GBOT - GTOP) * build} rx={6} fill="none" stroke={BLUE} strokeWidth={7} />
            {/* viga */}
            <rect x={GX - 270} y={GTOP - 50} width={540 * build} height={50} rx={8} fill="none" stroke={BLUE} strokeWidth={7} />
            {/* grade aberta (folhas recolhidas nos pilares) */}
            {Array.from({length: 4}, (_, i) => (
              <line key={`l${i}`} x1={GX - 196 + i * 10} y1={GTOP + 10} x2={GX - 196 + i * 10} y2={GBOT - 10} stroke={BLUE} strokeWidth={3} opacity={0.6} />
            ))}
            {Array.from({length: 4}, (_, i) => (
              <line key={`r${i}`} x1={GX + 166 + i * 10} y1={GTOP + 10} x2={GX + 166 + i * 10} y2={GBOT - 10} stroke={BLUE} strokeWidth={3} opacity={0.6} />
            ))}
            {/* feixe de checagem */}
            <line x1={GX - 150} y1={scan} x2={GX + 150} y2={scan} stroke={ACC} strokeWidth={5} opacity={0.75} />
          </g>
          <text x={GX} y={GTOP - 14} textAnchor="middle" fontFamily={HEAD} fontSize={34} fill={PAPER} opacity={build}>
            ENTRADA
          </text>
        </svg>
        {/* fiscal */}
        <div style={{position: 'absolute', left: GX + 280, top: GBOT - 190, transform: `scale(${fiscal})`, transformOrigin: 'bottom center', opacity: Math.min(1, fiscal * 2)}}>
          <Icon name="pessoa" size={190} color={ACC} />
          <div style={{position: 'absolute', left: 30, top: -50, background: ACC, color: ON_ACC, fontFamily: HEAD, fontSize: 34, padding: '2px 14px 0', borderRadius: 6}}>FISCAL</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: GBOT + 18, display: 'flex', justifyContent: 'center', gap: 90}}>
          <div style={{opacity: ez(t, antes, 0.5), filter: blurIn(ez(t, antes, 0.5), 10), display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 64, height: 64, borderRadius: 32, background: GREEN, color: INK, fontFamily: HEAD, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
            <div style={{fontFamily: HEAD, fontSize: 70, color: GREEN}}>ANTES DA BRIGA</div>
          </div>
          <div style={{opacity: ez(t, depois, 0.5), fontFamily: HEAD, fontSize: 70, color: GRAY}}>
            <Strike at={depois + 0.25}>DEPOIS</Strike>
          </div>
        </div>
      </Cam>
      <Footer text="Fonte: PL 4.675/2025 — texto aprovado pela Câmara — 03/12/2026" />
    </AbsoluteFill>
  );
};

// ───────────── A05: ainda não é lei (volta a linha do tempo) ─────────────

export const NaoELei: React.FC = () => {
  const a = useA();
  const t = useT();
  const sinal = a('A05', 'Mas o sinal');
  const k = interpolate(t, [0, 7], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Photo file="congresso.jpg" dim={0.22} blur={4} seed={35} />
      <Vignette k={0.8} />
      <AbsoluteFill style={{transform: `translateX(${-90 * k}px) scale(${1 + 0.05 * k})`}}>
        <Linha draw={0} full ok={-1} sen={a('A05', 'Falta o Senado')} san={a('A05', 'Falta sanção')} />
      </AbsoluteFill>
      <div style={{position: 'absolute', right: 170, top: 172}}>
        <Stamp at={a('A05', 'ainda não é lei')} size={74} rot={-7}>
          AINDA NÃO É LEI
        </Stamp>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 780, textAlign: 'center', opacity: ez(t, sinal, 0.5)}}>
        <RedBox size={52} at={sinal} bg={GREEN} fg={INK}>
          SENADO + SANÇÃO · O SINAL JÁ ESTÁ NA MESA
        </RedBox>
      </div>
      <Footer text="Fonte: Câmara dos Deputados — PL 4.675/2025 — 03/12/2026" />
    </AbsoluteFill>
  );
};

// ───────────── A06: mapa da União Europeia, aproximação gradual ─────────────

const topo = world as unknown as Topology<{countries: GeometryCollection}>;
const COUNTRIES = (feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, {name: string}>).features;
// UE-27 (ISO numérico). Reino Unido fora (Brexit); Irlanda dentro.
const EU = ['040', '056', '100', '191', '196', '203', '208', '233', '246', '250', '276', '300', '348', '372', '380', '428', '440', '442', '470', '528', '616', '620', '642', '703', '705', '724', '752'];
export const EUSET = new Set(EU);
const BRU: [number, number] = [4.35, 50.85];
export const PROJ = geoAzimuthalEqualArea()
  .rotate([-12, -52])
  .fitExtent(
    [
      [590, 150],
      [1330, 840],
    ],
    {type: 'MultiPoint', coordinates: [[-10, 35], [30, 35], [32, 70], [-9, 64], [22, 71]]} as never,
  );
export const PATH = geoPath(PROJ);
export const D = COUNTRIES.map((f) => ({id: String(f.id), d: PATH(f as Feature<Geometry>) ?? '', c: PATH.centroid(f as Feature<Geometry>)}));
export const BRU_XY = PROJ(BRU) as [number, number];
export const EU_ORDER = D.filter((f) => EUSET.has(f.id))
  .map((f) => ({...f, r: Math.hypot(f.c[0] - BRU_XY[0], f.c[1] - BRU_XY[1])}))
  .sort((p, q) => p.r - q.r);

export const MapaUE: React.FC = () => {
  const a = useA();
  const t = useT();
  const nome = a('A06', 'Lá');
  const dma = a('A06', 'Digital');
  const shift = interpolate(t, [nome - 0.1, nome + 0.8], [0, 1], {...cl, easing: ease3});
  const zoom = interpolate(t, [0, 7.5], [1, 1.22], cl);
  return (
    <AbsoluteFill>
      <DarkBg tint="#152943" />
      <AbsoluteFill style={{transform: `translateX(${330 * shift}px) scale(${zoom - 0.1 * shift})`, transformOrigin: `${BRU_XY[0]}px ${BRU_XY[1]}px`}}>
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))'}}>
          {D.filter((f) => !EUSET.has(f.id)).map((f) => (
            <path key={f.id} d={f.d} fill="#1B3033" stroke="#2B4649" strokeWidth={1} />
          ))}
          {EU_ORDER.map((f, i) => {
            const k = interpolate(t, [0.2 + i * 0.045, 0.7 + i * 0.045], [0, 1], cl);
            return <path key={f.id} d={f.d} fill={BLUE} fillOpacity={0.15 + 0.75 * k} stroke={k > 0.5 ? ACC : '#2B4649'} strokeOpacity={0.55} strokeWidth={1.2} />;
          })}
          <circle cx={BRU_XY[0]} cy={BRU_XY[1]} r={9} fill={ACC} />
          <circle cx={BRU_XY[0]} cy={BRU_XY[1]} r={9 + ((t * 0.8) % 1) * 30} fill="none" stroke={ACC} strokeWidth={3} opacity={1 - ((t * 0.8) % 1)} />
        </svg>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 120}}>
        <Kicker at={0.3} color={BLUE}>
          UNIÃO EUROPEIA · 27 PAÍSES
        </Kicker>
        <BigLine size={72} at={a('A06', 'testou')} font={COND} style={{fontWeight: 600, letterSpacing: 2}}>
          JÁ TESTOU ESSE MODELO
        </BigLine>
      </div>
      <div style={{position: 'absolute', left: 150, top: 360}}>
        <Kicker at={nome} color={ACC}>
          A LEI TEM NOME
        </Kicker>
        <BigLine size={140} at={dma}>
          DIGITAL
        </BigLine>
        <BigLine size={140} at={dma + 0.15}>
          MARKETS ACT
        </BigLine>
        <div style={{marginTop: 18}}>
          <RedBox size={48} at={dma + 0.5}>
            REGULAMENTO (UE) 2022/1925
          </RedBox>
        </div>
      </div>
      <Footer text="Fonte: Regulamento (UE) 2022/1925 — Digital Markets Act — 14/09/2022" />
    </AbsoluteFill>
  );
};

// ───────────── A07: o final europeu (sem resultado) ─────────────

export const IcoMulta: React.FC = () => (
  <svg width={150} height={150} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={40} fill="none" stroke={ACC} strokeWidth={6} />
    <text x={50} y={66} textAnchor="middle" fontFamily={HEAD} fontSize={48} fill={ACC}>
      €
    </text>
  </svg>
);
export const IcoLoja: React.FC = () => (
  <svg width={150} height={150} viewBox="0 0 100 100">
    <rect x={26} y={8} width={48} height={84} rx={8} fill="none" stroke={ACC} strokeWidth={6} />
    {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={34 + c * 18} y={22 + r * 18} width={13} height={13} rx={3} fill={ACC} />))}
    <path d="M38 70 H62 M54 63 L62 70 L54 77" fill="none" stroke={ACC} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const IcoEscolha: React.FC = () => (
  <svg width={150} height={150} viewBox="0 0 100 100">
    <rect x={10} y={12} width={80} height={76} rx={8} fill="none" stroke={ACC} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <circle cx={26} cy={32 + i * 18} r={5.5} fill={i === 1 ? ACC : 'none'} stroke={ACC} strokeWidth={3.5} />
        <rect x={38} y={29 + i * 18} width={40} height={6} rx={3} fill={ACC} opacity={0.6} />
      </g>
    ))}
  </svg>
);

export const Card: React.FC<{x: number; at: number; title: string; icon: React.ReactNode}> = ({x, at, title, icon}) => {
  const t = useT();
  return (
    <Panel at={at} style={{left: x, top: 260, width: 470, height: 440, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 44}}>
      <div style={{transform: `scale(${0.8 + 0.2 * usePop(at + 0.1, 11)})`}}>{icon}</div>
      <div style={{fontFamily: HEAD, fontSize: 60, lineHeight: 1.16, color: PAPER, marginTop: 20, textAlign: 'center'}}>{title}</div>
      {/* resultado escondido: a tarja cobre o que aconteceu */}
      <div style={{position: 'relative', marginTop: 26, width: 340, height: 58, borderRadius: 8, background: 'rgba(244,241,232,0.1)'}}>
        <MiniTarja at={at + 0.35} size={40} style={{right: 70, bottom: 4, transform: `rotate(${-4 + Math.sin(t * 2 + x) * 1.2}deg)`}} />
      </div>
    </Panel>
  );
};

export const FinalEuropeu: React.FC = () => {
  const a = useA();
  return (
    <AbsoluteFill>
      <DarkBg tint="#152943" />
      <Cam push={0.035}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}>
          <Kicker at={a('A07', 'E o final')} color={ACC}>
            O FINAL EUROPEU TEM…
          </Kicker>
        </div>
        <Card x={170} at={a('A07', 'multa')} title="MULTA" icon={<IcoMulta />} />
        <Card x={725} at={a('A07', 'loja alternativa')} title="LOJA ALTERNATIVA" icon={<IcoLoja />} />
        <Card x={1280} at={a('A07', 'tela de escolha')} title="TELA DE ESCOLHA" icon={<IcoEscolha />} />
      </Cam>
      <Footer text="Fonte: Comissão Europeia — designações e aplicação do DMA — 2023–2025" />
    </AbsoluteFill>
  );
};

export const Celular: React.FC = () => {
  const a = useA();
  const t = useT();
  const sc = useScene();
  const q = sc('A07').end + 0.35;
  const o1 = 1 - interpolate(t, [q - 0.1, q + 0.3], [0, 1], cl);
  return (
    <AbsoluteFill>
      <BRoll file="celular-rua.mp4" len={31.948} from={4} dim={0.42} sat={0.7} seed={37} />
      <Vignette k={0.7} />
      <Cam push={0.04}>
        <div style={{position: 'absolute', left: 150, top: 230, opacity: o1}}>
          <Kicker at={0.15} color={ACC}>
            MAS TAMBÉM TEM
          </Kicker>
          <BigLine size={80} at={a('A07', 'pesquisa')} font={COND} style={{fontWeight: 600, letterSpacing: 2}}>
            PESQUISA MOSTRANDO
          </BigLine>
          <div style={{marginTop: 16}}>
            <RedBox size={120} at={a('A07', 'usuário perdido')}>
              USUÁRIO PERDIDO
            </RedBox>
          </div>
        </div>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingBottom: 120}}>
          <BigLine size={70} at={q} font={COND} color={GRAY} style={{fontWeight: 600, letterSpacing: 6}}>
            NO FIM, A PERGUNTA É
          </BigLine>
          <BigLine size={150} at={q + 0.25}>
            QUEM MANDA <span style={{color: ACC}}>NA PORTA?</span>
          </BigLine>
        </AbsoluteFill>
      </Cam>
      <Footer text="Fontes: Comissão Europeia (2023–2025) · Nextrade (2025) · ECIPE/Ipsos (jul/2025)" />
    </AbsoluteFill>
  );
};

// ───────────── montagem ─────────────

const W0 = (id: string, phrase: string) => mk(id, phrase) - LEAD;
type ShotDef = {name: string; C: React.FC; from: number; to: number; fadeIn?: number; fadeOut?: boolean};
const X = 0.35; // sobreposição na troca (fusão, sem preto no meio)
const b1 = SC.A02.start + 0.2;
const b2 = SC.A03.start - 0.05;
const b3 = SC.A04.start - 0.05;
const b4 = SC.A05.start - 0.05;
const b5 = SC.A06.start - 0.05;
const b6 = SC.A07.start - 0.05;
const b7 = W0('A07', 'Mas também') - 0.15;
export const SHOTS: ShotDef[] = [
  {name: 'A01 abertura + tarja', C: Abertura, from: 0, to: b1 + X, fadeIn: 0, fadeOut: true},
  {name: 'A02 linha do tempo + votação', C: PL, from: b1, to: b2 + X, fadeOut: true},
  {name: 'A03 Cade', C: Cade, from: b2, to: b3 + X, fadeOut: true},
  {name: 'A04 portão', C: Portao, from: b3, to: b4 + X, fadeOut: true},
  {name: 'A05 ainda não é lei', C: NaoELei, from: b4, to: b5 + X, fadeOut: true},
  {name: 'A06 mapa UE', C: MapaUE, from: b5, to: b6 + X, fadeOut: true},
  {name: 'A07 final europeu', C: FinalEuropeu, from: b6, to: b7 + X, fadeOut: true},
  {name: 'A07 celular', C: Celular, from: b7, to: tl.end + 0.5},
];

// Efeitos: [arquivo, tempo absoluto (s), volume]. Sem trilha.
const A = (id: string, phrase: string, d = 0) => W0(id, phrase) + d;
export const SFX: [string, number, number][] = [
  ['impacto', A('A01', 'A regulação'), 0.42],
  ['whoosh', A('A01', 'já teve', -0.2), 0.3],
  ['impacto', A('A01', 'E eu vou'), 0.5],
  ['whoosh', SC.A01.end + 0.05, 0.4],
  ['rasgo', SC.A01.end + 0.15, 0.35],
  ['carimbo', SC.A01.end + 0.3, 0.4],
  ['swish', b1 + 0.05, 0.26],
  ['tick', A('A02', 'três de dezembro'), 0.3],
  ['ding', A('A02', 'aprovou', 0.1), 0.3],
  ['carimbo', A('A02', 'pê éle'), 0.35],
  ['whoosh', A('A02', 'Foram', -0.1), 0.26],
  ...Array.from({length: 12}, (_, i) => ['pulso', A('A02', 'Foram', 0.35) + i * 0.13, 0.15] as [string, number, number]),
  ['seco', A('A02', 'Foram', 2.05), 0.6],
  ['swish', A('A02', 'O relator'), 0.24],
  ['swish', b2 + 0.05, 0.24],
  ['impacto', A('A03', 'Cade'), 0.32],
  ['tick', A('A03', 'designar'), 0.3],
  ['tick', A('A03', 'impor'), 0.3],
  ['carimbo', A('A03', 'Modelo preventivo'), 0.45],
  ['whoosh', b3 + 0.02, 0.26],
  ['ding', A('A04', 'antes da briga'), 0.3],
  ['risco', A('A04', 'não depois', 0.25), 0.4],
  ['swish', b4 + 0.05, 0.24],
  ['carimbo', A('A05', 'ainda não é lei'), 0.45],
  ['tick', A('A05', 'Falta o Senado'), 0.3],
  ['tick', A('A05', 'Falta sanção'), 0.3],
  ['whoosh', b5 + 0.02, 0.3],
  ['impacto', A('A06', 'Digital'), 0.4],
  ['swish', b6 + 0.05, 0.24],
  ['carimbo', A('A07', 'multa', 0.35), 0.35],
  ['carimbo', A('A07', 'loja alternativa', 0.35), 0.35],
  ['carimbo', A('A07', 'tela de escolha', 0.35), 0.35],
  ['whoosh', b7 + 0.02, 0.28],
  ['impacto', A('A07', 'usuário perdido'), 0.45],
  ['impacto', SC.A07.end + 0.55, 0.5],
];

export const previaFrames = Math.ceil(tl.end * FPS);
const VOZ = !(tl as {estimated?: boolean}).estimated;

export const Spoiler03Previa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const endFade = interpolate(t, [tl.end - 0.5, tl.end - 0.05], [0, 1], cl);
  const fixedO = interpolate(t, [SC.A01.end + 0.4, SC.A01.end + 1], [0, 1], cl);
  return (
    <AbsoluteFill style={{background: INK}}>
      {/* fundo contínuo: as fusões entre planos passam por ele, não pelo preto */}
      <DarkBg />
      {SHOTS.map((s) => (
        <Shot key={s.name} name={s.name} from={s.from} to={s.to} fadeIn={s.fadeIn ?? 0.3} fadeOut={s.fadeOut}>
          <s.C />
        </Shot>
      ))}
      <AbsoluteFill style={{opacity: fixedO}}>
        <Bug />
      </AbsoluteFill>
      {/* abertura já tem a frase grande na tela: sem legenda duplicada ali */}
      <Captions hide={[[0, SC.A02.start - 0.05]]} />
      <Grain />
      <AbsoluteFill style={{background: '#000', opacity: endFade}} />
      {VOZ && <Audio src={staticFile('spoiler03/previa_narracao.mp3')} />}
      {SFX.map(([f, at, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3.2 * FPS)} name={`sfx ${f}`}>
          <Audio src={staticFile(`spoiler03/sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
