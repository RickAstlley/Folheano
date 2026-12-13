import React, {createContext, useContext} from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  random,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import tl from './timeline.json';

// Spoiler do Brasil — peças visuais do EP05 (CIDE-Digital). Mesmo kit do EP03 (60 fps, fundos sempre em
// movimento, entradas com desfoque), com as cores da bandeira do Brasil: fundo azul bem escuro, amarelo como
// destaque (texto azul por cima), verde e branco de apoio. Só o logo do canal continua vermelho.
// Títulos em Anton, apoio em Oswald, legenda em Poppins.

export const FPS = 60;
export const ACC = '#FFDF00'; // amarelo da bandeira (destaque, texto azul por cima)
export const GREEN = '#009C3B'; // verde da bandeira
export const BLUE = '#2F6FE0'; // azul da bandeira, mais claro para aparecer no fundo
export const LOGO_RED = '#E3161D'; // só no logo
export const INK = '#03112E'; // azul da bandeira bem escuro (fundo)
export const PAPER = '#FFFFFF';
export const GRAY = '#A9B8D6';
/** texto sobre o amarelo */
export const ON_ACC = '#002776';
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const src = (f: string) => staticFile(`spoiler05/src/${f}`);
export const HEAD = 'Anton, Oswald, sans-serif';
export const COND = 'Oswald, sans-serif';
export const SANS = 'Poppins, sans-serif';
export {tl};

if (typeof document !== 'undefined') {
  const h = delayRender('fontes spoiler05');
  const faces = [
    new FontFace('Anton', `url(${staticFile('fonts/Anton-normal-400-latin.woff2')}) format('woff2')`),
    new FontFace('Oswald', `url(${staticFile('fonts/Oswald-variable-latin.woff2')}) format('woff2')`, {weight: '200 700'}),
    new FontFace('Poppins', `url(${staticFile('fonts/Poppins-normal-800-latin.woff2')}) format('woff2')`, {weight: '800'}),
    new FontFace('Poppins', `url(${staticFile('fonts/Poppins-normal-600-latin.woff2')}) format('woff2')`, {weight: '600'}),
  ];
  Promise.all(faces.map((f) => ((document.fonts as unknown as {add: (x: FontFace) => void}).add(f), f.load())))
    .then(() => continueRender(h))
    .catch(() => continueRender(h));
}

// ───────────────────────── tempo ─────────────────────────

type Sc = {id: string; start: number; end: number; pauseEnd: number};
export type TL = {end: number; scenes: Sc[]; stings: {n: number; title: string; from: number; to: number}[]; words: {text: string; raw: string; start: number; end: number}[]};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');

type W = {text: string; start: number; end: number};
/** Tempo de uma linha do tempo: cenas, busca de frase e blocos de legenda. */
export const makeTime = (T: TL) => {
  const SC = Object.fromEntries(T.scenes.map((s) => [s.id, s])) as Record<string, Sc>;
  const tokens = T.words.flatMap((w) => w.raw.split(/\s+/).map((r) => ({n: norm(r), start: w.start})));
  /** Tempo absoluto (s) em que a frase começa dentro da cena `id`. Falha o render se não achar. */
  const mk = (id: string, phrase: string, nth = 0): number => {
    const sc = SC[id];
    if (!sc) throw new Error(`cena ${id}?`);
    const p = phrase.split(/\s+/).map(norm);
    let hits = 0;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].start < sc.start - 0.01 || tokens[i].start > sc.end) continue;
      if (p.every((x, k) => tokens[i + k] && tokens[i + k].n.startsWith(x))) {
        if (hits === nth) return tokens[i].start;
        hits++;
      }
    }
    throw new Error(`Não achei "${phrase}" em ${id}`);
  };
  const chunks: W[][] = [];
  let cur: W[] = [];
  let chars = 0;
  T.words.forEach((w, i) => {
    const prev = T.words[i - 1];
    const gap = prev ? w.start - prev.end : 0;
    if (cur.length && (cur.length >= 5 || chars + w.text.length > 30 || /[.?!:,;]$/.test(prev.text) || gap > 0.4)) {
      chunks.push(cur);
      cur = [];
      chars = 0;
    }
    cur.push(w);
    chars += w.text.length + 1;
  });
  if (cur.length) chunks.push(cur);
  return {SC, mk, chunks, T};
};
type Time = ReturnType<typeof makeTime>;
const PREV = makeTime(tl as unknown as TL);
export const SC = PREV.SC;
export const mk = PREV.mk;
const TimeCtx = createContext<Time>(PREV);
export const TimeProvider: React.FC<{time: Time; children: React.ReactNode}> = ({time, children}) => <TimeCtx.Provider value={time}>{children}</TimeCtx.Provider>;
/** Cenas da linha do tempo em uso (prévia ou episódio). */
export const useSC = () => useContext(TimeCtx).SC;

const ShotCtx = createContext<{t0: number; dur: number}>({t0: 0, dur: 1});
/** Marca no tempo local do plano atual. */
export const useAt = () => {
  const {t0} = useContext(ShotCtx);
  const {mk: m} = useContext(TimeCtx);
  return (id: string, phrase: string, nth = 0) => m(id, phrase, nth) - t0;
};
export const useShot = () => useContext(ShotCtx);
/** Início/fim de uma cena em tempo local. */
export const useScene = () => {
  const {t0} = useContext(ShotCtx);
  const {SC} = useContext(TimeCtx);
  return (id: string) => ({start: SC[id].start - t0, end: SC[id].end - t0, pauseEnd: SC[id].pauseEnd - t0});
};

export const useT = () => useCurrentFrame() / FPS;
export const ease3 = (x: number) => 1 - Math.pow(1 - x, 3);
// Entradas: curva expo-out (desacelera longo, sem parar seco) e duração padrão maior que no EP01.
export const ease5 = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
export const ez = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: ease5});
/** Desfoque de entrada (px) a partir do progresso k (0→1). */
export const blurIn = (k: number, px = 14) => (k >= 0.999 ? 'none' : `blur(${((1 - k) * px).toFixed(2)}px)`);
/** Sai (1→0) no fim de um intervalo. */
export const out = (t: number, a: number, d = 0.35) => 1 - interpolate(t, [a, a + d], [0, 1], {...cl, easing: (x) => x * x});
export const usePop = (at: number, damping = 13) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - at * fps, fps, config: {damping, stiffness: 150, mass: 0.8}});
};

/** Plano: Sequence com fade de entrada e contexto de tempo. */
// Troca de plano: o plano que sai some antes de o novo aparecer por inteiro (sem texto sobre texto).
// fadeOut = o plano termina com saída rápida (≈0,2 s) dentro dos 0,35 s de sobreposição.
export const Shot: React.FC<{from: number; to: number; fadeIn?: number; fadeOut?: boolean; name: string; children: React.ReactNode}> = ({
  from,
  to,
  fadeIn = 0.3,
  fadeOut = false,
  name,
  children,
}) => {
  const f0 = Math.round(from * FPS);
  const d = Math.max(1, Math.round(to * FPS) - f0);
  return (
    <Sequence from={f0} durationInFrames={d} name={name}>
      <ShotCtx.Provider value={{t0: f0 / FPS, dur: d / FPS}}>
        <FadeIn d={fadeIn} out={fadeOut ? d / FPS : 0}>
          {children}
        </FadeIn>
      </ShotCtx.Provider>
    </Sequence>
  );
};
const FadeIn: React.FC<{d: number; out: number; children: React.ReactNode}> = ({d, out: dur, children}) => {
  const t = useT();
  // Entrada curta (≤0,3 s) começa 0,1 s depois, quando o plano anterior já está saindo.
  const delay = d > 0 && d <= 0.3 ? 0.1 : 0;
  const len = d <= 0.3 ? Math.min(d, 0.24) : d;
  const inn = d <= 0 ? 1 : interpolate(t, [delay, delay + len], [0, 1], cl);
  const o = dur > 0 ? interpolate(t, [dur - 0.35, dur - 0.16], [1, 0], cl) : 1;
  return <AbsoluteFill style={{opacity: inn * o}}>{children}</AbsoluteFill>;
};

// ───────────────────────── fundos ─────────────────────────

export const Grain: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.2}}>
    <svg width="100%" height="100%">
      <filter id="gr">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(useCurrentFrame() / 2) % 7} />
      </filter>
      <rect width="100%" height="100%" filter="url(#gr)" />
    </svg>
  </AbsoluteFill>
);

export const Vignette: React.FC<{k?: number}> = ({k = 0.75}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,${k}) 100%)`}} />
);

export const DarkBg: React.FC<{tint?: string}> = ({tint = '#0B2A6E'}) => {
  const t = useT();
  const drift = useDrift([1.04, 1.12], tint.length + tint.charCodeAt(1), 30);
  return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
     <AbsoluteFill style={{transform: drift, background: `radial-gradient(ellipse at 50% 40%, ${tint} 0%, ${INK} 70%)`}}>
      <AbsoluteFill
        style={{
          opacity: 0.06,
          backgroundImage: `repeating-linear-gradient(-45deg, ${PAPER} 0 2px, transparent 2px 26px)`,
          backgroundPosition: `${t * 12}px 0`,
        }}
      />
    </AbsoluteFill>
     </AbsoluteFill>
  );
};

/** Câmera do fundo: zoom contínuo + deriva lateral/vertical lenta (nunca parado). */
export const useDrift = (z: [number, number], seed: number, amp = 26) => {
  const t = useT();
  const {dur} = useShot();
  const k = interpolate(t, [0, Math.max(dur, 0.1)], [0, 1], cl);
  const sc = z[0] + (z[1] - z[0]) * k;
  const ph = random(`drift-${seed}`) * Math.PI * 2;
  const dir = random(`dir-${seed}`) > 0.5 ? 1 : -1;
  const x = dir * amp * (k - 0.5) * 2 + Math.sin(t * 0.37 + ph) * amp * 0.25;
  const y = Math.cos(t * 0.29 + ph) * amp * 0.35;
  return `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${sc.toFixed(4)})`;
};

/** B-roll escurecido. Câmera sempre andando; se o plano for mais longo que o clipe, o clipe repete com fusão de 0,5 s
 * (o vídeo nunca congela no último quadro). `len` = duração do arquivo (s). */
export const BRoll: React.FC<{file: string; len: number; from?: number; rate?: number; dim?: number; sat?: number; z?: [number, number]; blur?: number; pos?: string; seed?: number}> = ({
  file,
  len,
  from = 0,
  rate = 1,
  dim = 0.4,
  sat = 0.75,
  z = [1.08, 1.2],
  blur = 0,
  pos = '50% 50%',
  seed = 1,
}) => {
  const {dur} = useShot();
  const tr = useDrift(z, seed);
  const t = useT();
  const usable = (len - from) / rate - 0.15;
  const step = Math.max(1, usable - 0.5);
  const n = Math.max(1, Math.ceil((dur - usable) / step) + 1);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: tr, filter: `brightness(${dim}) saturate(${sat})${blur ? ` blur(${blur}px)` : ''}`}}>
        {Array.from({length: n}, (_, i) => {
          const f0 = Math.round(i * step * FPS);
          const o = i === 0 ? 1 : interpolate(t, [i * step, i * step + 0.5], [0, 1], cl);
          return (
            <Sequence key={i} from={f0} durationInFrames={Math.round(usable * FPS)} layout="none">
              <AbsoluteFill style={{opacity: o}}>
                <OffthreadVideo src={src(file)} muted playbackRate={rate} startFrom={Math.round(from * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
              </AbsoluteFill>
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Foto com zoom + deriva lenta. */
export const Photo: React.FC<{file: string; dim?: number; z?: [number, number]; pos?: string; style?: React.CSSProperties; seed?: number; blur?: number}> = ({
  file,
  dim = 0.5,
  z = [1.06, 1.16],
  pos = '50% 50%',
  style,
  seed = 2,
  blur = 0,
}) => {
  const tr = useDrift(z, seed);
  return (
    <AbsoluteFill style={{overflow: 'hidden', ...style}}>
      <Img src={src(file)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: tr, filter: `brightness(${dim})${blur ? ` blur(${blur}px)` : ''}`}} />
    </AbsoluteFill>
  );
};

/** Leve empurrão de câmera no primeiro plano (texto/cartões), bem menor que o do fundo. */
export const Cam: React.FC<{children: React.ReactNode; push?: number}> = ({children, push = 0.03}) => {
  const t = useT();
  const {dur} = useShot();
  const k = interpolate(t, [0, Math.max(dur, 0.1)], [0, 1], cl);
  return <AbsoluteFill style={{transform: `scale(${1 + push * k})`, transformOrigin: '50% 48%'}}>{children}</AbsoluteFill>;
};

// ───────────────────────── texto ─────────────────────────

export const RedBox: React.FC<{children: React.ReactNode; size?: number; at?: number; style?: React.CSSProperties; bg?: string; fg?: string}> = ({
  children,
  size = 84,
  at = 0,
  style,
  bg = ACC,
  fg = ON_ACC,
}) => {
  const p = usePop(at);
  return (
    <div
      style={{
        display: 'inline-block',
        background: bg,
        color: fg,
        fontFamily: HEAD,
        fontSize: size,
        lineHeight: 1.14,
        padding: `${size * 0.1}px ${size * 0.28}px ${size * 0.04}px`,
        transform: `skewX(-6deg) scaleX(${p})`,
        transformOrigin: 'left center',
        boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
        letterSpacing: 1,
        ...style,
      }}
    >
      <div style={{transform: 'skewX(6deg)', opacity: Math.min(1, p * 1.4)}}>{children}</div>
    </div>
  );
};

export const BigLine: React.FC<{children: React.ReactNode; size?: number; at?: number; color?: string; style?: React.CSSProperties; font?: string}> = ({
  children,
  size = 120,
  at = 0,
  color = PAPER,
  style,
  font = HEAD,
}) => {
  const t = useT();
  const k = ez(t, at, 0.65);
  return (
    <div
      style={{
        fontFamily: font,
        fontSize: size,
        // Anton: o acento da maiúscula sobe além da altura da caixa; 1.16 dá folga entre linhas empilhadas
        lineHeight: 1.16,
        color,
        textShadow: '0 8px 28px rgba(0,0,0,0.7)',
        opacity: Math.min(1, k * 1.25),
        filter: blurIn(k, 12),
        transform: `translateY(${(1 - k) * 48}px)`,
        letterSpacing: 1,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Rótulo pequeno em caixa alta (sobretítulo). */
export const Kicker: React.FC<{children: React.ReactNode; at?: number; color?: string; style?: React.CSSProperties}> = ({children, at = 0, color = GRAY, style}) => (
  <BigLine size={40} at={at} color={color} font={COND} style={{fontWeight: 600, letterSpacing: 6, textShadow: 'none', marginBottom: 12, ...style}}>
    {children}
  </BigLine>
);

export const Arrow: React.FC<{w?: string}> = ({w = '0.9em'}) => (
  <svg width={w} height="0.6em" viewBox="0 0 30 20" style={{verticalAlign: '0.08em', margin: '0 0.1em'}}>
    <path d="M2 10 H24 M17 3 L25 10 L17 17" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Texto riscado com traço vermelho que se desenha em `at`. */
export const Strike: React.FC<{children: React.ReactNode; at: number; color?: string}> = ({children, at, color = ACC}) => {
  const t = useT();
  const k = ez(t, at, 0.3);
  return (
    <span style={{position: 'relative', display: 'inline-block'}}>
      <span style={{opacity: 1 - 0.45 * k}}>{children}</span>
      <span style={{position: 'absolute', left: '-6%', top: '48%', height: '0.11em', width: `${112 * k}%`, background: color, transform: 'rotate(-6deg)', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.5)'}} />
    </span>
  );
};

/** Carimbo que bate e fica levemente torto. */
export const Stamp: React.FC<{children: React.ReactNode; at: number; size?: number; color?: string; rot?: number; style?: React.CSSProperties}> = ({
  children,
  at,
  size = 60,
  color = ACC,
  rot = -10,
  style,
}) => {
  const p = usePop(at, 10);
  const t = useT();
  return (
    <div
      style={{
        display: 'inline-block',
        border: `${size * 0.09}px solid ${color}`,
        color,
        fontFamily: HEAD,
        fontSize: size,
        lineHeight: 1.05,
        padding: `${size * 0.06}px ${size * 0.25}px 0`,
        borderRadius: size * 0.12,
        transform: `rotate(${rot}deg) scale(${t < at ? 0 : interpolate(p, [0, 1], [2.2, 1])})`,
        opacity: t < at ? 0 : Math.min(1, p * 2),
        mixBlendMode: 'normal',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Item de lista que entra deslizando, com marcador. */
export const Item: React.FC<{at: number; mark?: React.ReactNode; children: React.ReactNode; size?: number; color?: string; markBg?: string; markFg?: string}> = ({
  at,
  mark = '✓',
  children,
  size = 60,
  color = PAPER,
  markBg = ACC,
  markFg = ON_ACC,
}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 18, opacity: Math.min(1, k * 1.25), filter: blurIn(k, 10), transform: `translateX(${(1 - k) * -60}px)`}}>
      <div
        style={{
          minWidth: size * 0.9,
          height: size * 0.9,
          borderRadius: 8,
          background: markBg,
          color: markFg,
          fontFamily: HEAD,
          fontSize: size * 0.62,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
        }}
      >
        {mark}
      </div>
      <div style={{fontFamily: HEAD, fontSize: size, color, lineHeight: 1.14, textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>{children}</div>
    </div>
  );
};

/** Painel escuro com filete vermelho no topo. */
export const Panel: React.FC<{at?: number; style?: React.CSSProperties; children: React.ReactNode; light?: boolean}> = ({at = 0, style, children, light}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  return (
    <div
      style={{
        position: 'absolute',
        filter: blurIn(k, 10),
        background: light ? PAPER : 'linear-gradient(180deg, #0D2A66, #071B45)',
        border: light ? 'none' : '3px solid rgba(255,255,255,0.1)',
        borderTop: `10px solid ${ACC}`,
        borderRadius: 12,
        boxShadow: '0 40px 90px rgba(0,0,0,0.6)',
        opacity: Math.min(1, k * 1.25),
        transform: `translateY(${(1 - k) * 60}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Cartão de citação: fonte + manchete resumida (não é print do site). */
export const CiteCard: React.FC<{source: string; date: string; headline: string; note?: string; at?: number; style?: React.CSSProperties; w?: number}> = ({
  source,
  date,
  headline,
  note = 'MANCHETE RESUMIDA PELO CANAL',
  at = 0,
  style,
  w = 1100,
}) => {
  const t = useT();
  const k = ez(t, at, 0.75);
  return (
    <div
      style={{
        position: 'absolute',
        filter: blurIn(k, 10),
        width: w,
        background: PAPER,
        borderRadius: 10,
        padding: '40px 56px 44px',
        boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
        opacity: Math.min(1, k * 1.25),
        transform: `translateY(${(1 - k) * 70}px) rotate(${-1.2 + (1 - k) * -3}deg)`,
        ...style,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `3px solid ${INK}`, paddingBottom: 14}}>
        <div style={{fontFamily: COND, fontWeight: 700, fontSize: 38, letterSpacing: 4, color: INK}}>{source}</div>
        <div style={{fontFamily: COND, fontWeight: 500, fontSize: 30, color: '#55555c'}}>{date}</div>
      </div>
      <div style={{fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: 62, lineHeight: 1.12, color: INK, marginTop: 26}}>{headline}</div>
      <div style={{marginTop: 22, fontFamily: COND, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: '#77777e'}}>{note}</div>
    </div>
  );
};

/** Grade de quadradinhos (N acesos de M). */
export const Squares: React.FC<{total: number; lit: number; cols: number; size?: number; gap?: number; hi?: number; hiColor?: string}> = ({
  total,
  lit,
  cols,
  size = 44,
  gap = 12,
  hi = 0,
  hiColor = PAPER,
}) => (
  <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap}}>
    {Array.from({length: total}, (_, i) => {
      const on = i < lit;
      const h = i < hi;
      return (
        <div
          key={i}
          style={{
            height: size,
            borderRadius: 6,
            background: on ? ACC : 'rgba(255,255,255,0.10)',
            border: h ? `4px solid ${hiColor}` : on ? 'none' : '2px solid rgba(255,255,255,0.25)',
            boxShadow: on ? '0 0 14px rgba(227,22,29,0.55)' : 'none',
            transform: `scale(${on ? 1 : 0.85})`,
          }}
        />
      );
    })}
  </div>
);

export const FlagCard: React.FC<{file: string; w: number; style?: React.CSSProperties}> = ({file, w, style}) => (
  <div style={{width: w, height: w * 0.75, borderRadius: 16, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', border: '4px solid rgba(255,255,255,0.9)', ...style}}>
    <Img src={src(file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  </div>
);

// ───────────────────────── ícones (SVG simples) ─────────────────────────

export const Icon: React.FC<{name: 'predio' | 'pessoa' | 'chat' | 'mao' | 'alerta' | 'lupa' | 'relogio' | 'reuniao' | 'repete' | 'engrenagem' | 'dado'; size?: number; color?: string}> = ({
  name,
  size = 80,
  color = PAPER,
}) => {
  const s = {fill: 'none', stroke: color, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
  const p: Record<string, React.ReactNode> = {
    predio: (
      <>
        <rect x={18} y={14} width={44} height={70} rx={3} {...s} />
        {[26, 40, 54].map((y) => [28, 46].map((x) => <rect key={`${x}${y}`} x={x} y={y} width={8} height={8} fill={color} />))}
        <rect x={34} y={68} width={12} height={16} fill={color} />
      </>
    ),
    pessoa: (
      <>
        <circle cx={40} cy={26} r={13} {...s} />
        <path d="M16 80 C16 56, 64 56, 64 80" {...s} />
      </>
    ),
    chat: (
      <>
        <path d="M10 16 H70 V58 H34 L18 72 V58 H10 Z" {...s} />
        <path d="M22 32 H58 M22 44 H48" {...s} />
      </>
    ),
    mao: (
      <>
        <path d="M30 78 V40 M30 40 V16 a5 5 0 0 1 10 0 V40 M40 36 V12 a5 5 0 0 1 10 0 V38 M50 38 V18 a5 5 0 0 1 10 0 V52 C60 70, 50 78, 40 78 H34 C26 78, 20 70, 16 60 L10 46 a5 5 0 0 1 9 -4 L30 56" {...s} />
      </>
    ),
    alerta: (
      <>
        <path d="M40 8 L76 72 H4 Z" {...s} />
        <path d="M40 30 V50" {...s} />
        <circle cx={40} cy={61} r={3.5} fill={color} />
      </>
    ),
    lupa: (
      <>
        <circle cx={34} cy={34} r={22} {...s} />
        <path d="M50 50 L72 72" {...s} strokeWidth={8} />
      </>
    ),
    relogio: (
      <>
        <circle cx={40} cy={42} r={32} {...s} />
        <path d="M40 22 V42 L54 50" {...s} />
      </>
    ),
    reuniao: (
      <>
        <rect x={10} y={46} width={60} height={10} rx={3} {...s} />
        <circle cx={22} cy={30} r={8} {...s} />
        <circle cx={40} cy={26} r={8} {...s} />
        <circle cx={58} cy={30} r={8} {...s} />
        <path d="M20 56 V74 M60 56 V74" {...s} />
      </>
    ),
    repete: (
      <>
        <path d="M16 36 a24 24 0 0 1 44 -10 M64 44 a24 24 0 0 1 -44 10" {...s} />
        <path d="M60 12 V28 H44 M20 68 V52 H36" {...s} />
      </>
    ),
    engrenagem: (
      <>
        <circle cx={40} cy={40} r={12} {...s} />
        <path d="M40 8 V18 M40 62 V72 M8 40 H18 M62 40 H72 M17 17 L24 24 M56 56 L63 63 M17 63 L24 56 M56 24 L63 17" {...s} />
        <circle cx={40} cy={40} r={24} {...s} />
      </>
    ),
    dado: (
      <>
        <rect x={12} y={12} width={56} height={56} rx={10} {...s} />
        {[
          [28, 28],
          [52, 28],
          [40, 40],
          [28, 52],
          [52, 52],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={4.5} fill={color} />
        ))}
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{display: 'block'}}>
      {p[name]}
    </svg>
  );
};

// ───────────────────────── elementos fixos ─────────────────────────

export const LogoMark: React.FC<{scale?: number; style?: React.CSSProperties}> = ({scale = 1, style}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${scale})`, ...style}}>
    <div style={{position: 'relative', background: LOGO_RED, padding: '6px 26px 2px', fontFamily: HEAD, fontSize: 64, color: '#fff', lineHeight: 1.05}}>
      SPOILER
      <div style={{position: 'absolute', right: -16, top: 0, width: 0, height: 0, borderTop: '22px solid #111', borderLeft: '16px solid transparent'}} />
    </div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: PAPER, marginTop: 6}}>DO BRASIL</div>
  </div>
);

export const Bug: React.FC<{dy?: number}> = ({dy = 0}) => (
  <div style={{position: 'absolute', right: 70, top: 46 + dy, opacity: 0.9}}>
    <LogoMark scale={0.62} style={{transformOrigin: 'right top'}} />
  </div>
);

/** Rodapé com a fonte da cena. */
export const Footer: React.FC<{text: string; at?: number}> = ({text, at = 0.25}) => {
  const t = useT();
  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        bottom: 34,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: ez(t, at, 0.6),
        fontFamily: COND,
        fontWeight: 500,
        fontSize: 24,
        letterSpacing: 1,
        color: GRAY,
        textTransform: 'uppercase',
      }}
    >
      <div style={{width: 6, height: 26, background: GREEN}} />
      {text}
    </div>
  );
};

/** Mini tarja SPOILER no canto (lembrete do final escondido). Feita em CSS, amarela, sem o vermelho do EP01/02. */
export const MiniTarja: React.FC<{at?: number; style?: React.CSSProperties; size?: number}> = ({at = 0.4, style, size = 46}) => {
  const t = useT();
  const p = usePop(at, 12);
  return (
    <div
      style={{
        position: 'absolute',
        right: 56,
        bottom: 26,
        transform: `rotate(${-5 + Math.sin(t * 2.2) * 1.2}deg) scale(${p})`,
        opacity: Math.min(1, p * 2),
        background: ACC,
        color: ON_ACC,
        fontFamily: HEAD,
        fontSize: size,
        letterSpacing: 4,
        lineHeight: 1.1,
        padding: `${size * 0.12}px ${size * 0.5}px ${size * 0.04}px`,
        boxShadow: '0 10px 18px rgba(0,0,0,0.6)',
        ...style,
      }}
    >
      SPOILER
    </div>
  );
};

/** Vinheta entre blocos: cortina vermelha com número e nome do bloco. */
export const Sting: React.FC<{n: number; title: string; dur: number}> = ({n, title, dur}) => {
  const t = useT();
  const a = interpolate(t, [0, 0.3], [0, 1], {...cl, easing: ease3});
  const b = interpolate(t, [dur - 0.3, dur], [0, 1], {...cl, easing: (x) => x * x});
  const ttl = ez(t, 0.22, 0.45);
  return (
    <AbsoluteFill style={{transform: `translateX(${b * 2100}px)`}}>
      <AbsoluteFill style={{background: GREEN, clipPath: `polygon(${-20 + a * 140}% 0, ${a * 140}% 0, ${a * 140 - 20}% 100%, ${-40 + a * 140}% 100%)`}} />
      <AbsoluteFill style={{background: GREEN, opacity: a >= 1 ? 1 : 0, alignItems: 'center', justifyContent: 'center'}}>
        <AbsoluteFill style={{opacity: 0.1, backgroundImage: `repeating-linear-gradient(-45deg, #000 0 3px, transparent 3px 30px)`}} />
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 10, color: 'rgba(255,255,255,0.85)', opacity: ttl}}>BLOCO {n}</div>
        <div style={{fontFamily: HEAD, fontSize: title.length > 18 ? 140 : 170, color: '#fff', lineHeight: 1, opacity: ttl, transform: `translateY(${(1 - ttl) * 30}px)`}}>{title}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────────────── legenda ─────────────────────────

export const Captions: React.FC<{hide: [number, number][]}> = ({hide}) => {
  const {chunks} = useContext(TimeCtx);
  const frame = useCurrentFrame();
  const t = frame / FPS;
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
  if (t > c[c.length - 1].end + 0.5) return null;
  const k = interpolate(t, [c[0].start - 0.05, c[0].start + 0.08], [0, 1], cl);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 880,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '0 14px',
        padding: '0 300px',
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: 56,
        // entrelinha folgada: acento de maiúscula (Ã, É, Í) não encosta na linha de cima
        lineHeight: 1.5,
        textTransform: 'uppercase',
        transform: `translateY(${(1 - k) * 12}px)`,
        opacity: k,
      }}
    >
      {c.map((w, i) => {
        const on = t >= w.start - 0.03 && t < (c[i + 1]?.start ?? w.end + 0.5);
        const txt = w.text.replace(/\.\.\.$/, '…');
        return (
          <span
            key={i}
            style={{
              color: on ? ON_ACC : '#fff',
              padding: '0 10px',
              borderRadius: 8,
              background: on ? ACC : 'transparent',
              WebkitTextStroke: on ? '0px' : '10px #000',
              paintOrder: 'stroke fill',
              textShadow: '0 5px 14px rgba(0,0,0,0.6)',
              textTransform: /[a-z][A-Z]/.test(txt) ? 'none' : 'uppercase',
            }}
          >
            {/[a-z][A-Z]/.test(txt) ? txt.toUpperCase().replace('ESOCIAL', 'eSOCIAL') : txt}
          </span>
        );
      })}
    </div>
  );
};
