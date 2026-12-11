import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import tl from './timeline.json';

// Spoiler do Brasil — EP01, prévia de 1 minuto em 16:9 (Bloco 1 + S05 do roteiro final).
// Identidade tirada das artes do canal: preto/grafite, vermelho, branco, letra condensada (Anton).

const FPS = 30;
const RED = '#E3161D';
const INK = '#0D0D0F';
const PAPER = '#F5F2EC';
const GRAY = '#A7A7AD';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const src = (f: string) => staticFile(`spoiler01/src/${f}`);
const HEAD = 'Anton, Oswald, sans-serif';
const COND = 'Oswald, sans-serif';
const SANS = 'Poppins, sans-serif';

// Fontes locais (o Chromium do render não acessa o Google Fonts).
if (typeof document !== 'undefined') {
  const h = delayRender('fontes spoiler01');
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

const SC = Object.fromEntries(tl.scenes.map((s) => [s.id, s])) as Record<string, (typeof tl.scenes)[number]>;
const M = tl.marks as Record<string, number>;

/** Tempo local (s) dentro de uma Sequence. */
const useT = () => useCurrentFrame() / FPS;
const ez = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: (x) => 1 - Math.pow(1 - x, 3)});
const usePop = (at: number, damping = 13) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - at * fps, fps, config: {damping, stiffness: 170, mass: 0.7}});
};

// ───────────────────────── peças comuns ─────────────────────────

const Grain: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.22}}>
    <svg width="100%" height="100%">
      <filter id="gr">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(useCurrentFrame() / 2) % 7} />
      </filter>
      <rect width="100%" height="100%" filter="url(#gr)" />
    </svg>
  </AbsoluteFill>
);

const Vignette: React.FC<{k?: number}> = ({k = 0.75}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,${k}) 100%)`}} />
);

const DarkBg: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #232327 0%, ${INK} 70%)`}}>
    <AbsoluteFill
      style={{
        opacity: 0.06,
        backgroundImage: `repeating-linear-gradient(-45deg, ${PAPER} 0 2px, transparent 2px 26px)`,
      }}
    />
  </AbsoluteFill>
);

/** B-roll escurecido com zoom lento. */
const BRoll: React.FC<{file: string; from?: number; dim?: number; sat?: number; z?: [number, number]; dur: number}> = ({
  file,
  from = 0,
  dim = 0.42,
  sat = 0.75,
  z = [1.04, 1.14],
  dur,
}) => {
  const t = useT();
  const s = interpolate(t, [0, dur], z, cl);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <OffthreadVideo
        src={src(file)}
        muted
        startFrom={Math.round(from * FPS)}
        style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s})`, filter: `brightness(${dim}) saturate(${sat})`}}
      />
    </AbsoluteFill>
  );
};

/** Cena com entrada em fade (sobreposição curta com a anterior). */
const Scene: React.FC<{from: number; to: number; fadeIn?: number; children: React.ReactNode; name: string}> = ({
  from,
  to,
  fadeIn = 0.35,
  children,
  name,
}) => {
  const f0 = Math.round(from * FPS);
  const dur = Math.round((to - from) * FPS);
  return (
    <Sequence from={f0} durationInFrames={dur} name={name}>
      <Fade fadeIn={fadeIn}>{children}</Fade>
    </Sequence>
  );
};
const Fade: React.FC<{fadeIn: number; children: React.ReactNode}> = ({fadeIn, children}) => {
  const t = useT();
  const o = fadeIn <= 0 ? 1 : interpolate(t, [0, fadeIn], [0, 1], cl);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

/** Faixa vermelha com texto branco, levemente inclinada. */
const RedBox: React.FC<{children: React.ReactNode; size?: number; at?: number; style?: React.CSSProperties}> = ({
  children,
  size = 84,
  at = 0,
  style,
}) => {
  const p = usePop(at);
  return (
    <div
      style={{
        display: 'inline-block',
        background: RED,
        color: '#fff',
        fontFamily: HEAD,
        fontSize: size,
        lineHeight: 1.05,
        padding: `${size * 0.08}px ${size * 0.28}px ${size * 0.04}px`,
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

const BigLine: React.FC<{children: React.ReactNode; size?: number; at?: number; color?: string; style?: React.CSSProperties}> = ({
  children,
  size = 120,
  at = 0,
  color = PAPER,
  style,
}) => {
  const t = useT();
  const k = ez(t, at, 0.45);
  return (
    <div
      style={{
        fontFamily: HEAD,
        fontSize: size,
        lineHeight: 1.0,
        color,
        textShadow: '0 8px 28px rgba(0,0,0,0.7)',
        opacity: k,
        transform: `translateY(${(1 - k) * 40}px)`,
        letterSpacing: 1,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Bandeira em cartão arredondado. */
const FlagCard: React.FC<{file: string; w: number; style?: React.CSSProperties}> = ({file, w, style}) => (
  <div
    style={{
      width: w,
      height: w * 0.75,
      borderRadius: 18,
      overflow: 'hidden',
      boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
      border: '4px solid rgba(255,255,255,0.9)',
      ...style,
    }}
  >
    <Img src={src(file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  </div>
);

/** Seta desenhada (a Anton não tem o caractere →). */
const Arrow: React.FC = () => (
  <svg width="0.9em" height="0.6em" viewBox="0 0 30 20" style={{verticalAlign: '0.08em', margin: '0 0.1em'}}>
    <path d="M2 10 H24 M17 3 L25 10 L17 17" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ───────────────────────── elementos fixos ─────────────────────────

const FixedChip: React.FC = () => {
  const t = useT();
  const o = ez(t, 0.2, 0.5);
  return (
    <div style={{position: 'absolute', left: 64, top: 52, display: 'flex', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{width: 84, height: 56, borderRadius: 8, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.85)', boxShadow: '0 6px 16px rgba(0,0,0,0.5)'}}>
        <Img src={src('bandeira-uk.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{fontFamily: HEAD, fontSize: 46, color: PAPER, textShadow: '0 3px 10px rgba(0,0,0,0.7)'}}>2022</div>
    </div>
  );
};

const LogoMark: React.FC<{scale?: number; style?: React.CSSProperties}> = ({scale = 1, style}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${scale})`, ...style}}>
    <div style={{position: 'relative', background: RED, padding: '6px 26px 2px', fontFamily: HEAD, fontSize: 64, color: '#fff', lineHeight: 1.05}}>
      SPOILER
      <div style={{position: 'absolute', right: -16, top: 0, width: 0, height: 0, borderTop: '22px solid #111', borderLeft: '16px solid transparent'}} />
    </div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: PAPER, marginTop: 6}}>DO BRASIL</div>
  </div>
);

const Bug: React.FC = () => {
  const t = useT();
  return (
    <div style={{position: 'absolute', right: 70, top: 46, opacity: 0.9 * ez(t, 0.4, 0.5), transformOrigin: 'right top'}}>
      <LogoMark scale={0.62} style={{transformOrigin: 'right top'}} />
    </div>
  );
};

/** Rodapé com a fonte da cena. */
const Footer: React.FC<{text: string}> = ({text}) => {
  const t = useT();
  const k = ez(t, 0.25, 0.4);
  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        bottom: 34,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: k,
        fontFamily: COND,
        fontWeight: 500,
        fontSize: 24,
        letterSpacing: 1,
        color: GRAY,
        textTransform: 'uppercase',
      }}
    >
      <div style={{width: 6, height: 26, background: RED}} />
      {text}
    </div>
  );
};

/** Legenda em blocos curtos, palavra atual em destaque vermelho. */
type W = {text: string; start: number; end: number};
const chunks: W[][] = (() => {
  const out: W[][] = [];
  let cur: W[] = [];
  tl.words.forEach((w, i) => {
    const prev = tl.words[i - 1];
    const gap = prev ? w.start - prev.end : 0;
    if (cur.length && (cur.length >= 5 || /[.?!:,]$/.test(prev.text) || gap > 0.4)) {
      out.push(cur);
      cur = [];
    }
    cur.push(w);
  });
  if (cur.length) out.push(cur);
  return out;
})();
const Captions: React.FC<{hide: [number, number][]}> = ({hide}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const idx = chunks.findIndex((c, i) => t >= c[0].start - 0.05 && (i === chunks.length - 1 ? t < c[c.length - 1].end + 0.6 : t < chunks[i + 1][0].start - 0.05));
  if (idx < 0) return null;
  const c = chunks[idx];
  if (t > c[c.length - 1].end + 0.6) return null;
  const k = interpolate(t, [c[0].start - 0.05, c[0].start + 0.08], [0, 1], cl);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 868,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '0 16px',
        padding: '0 220px',
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: 58,
        lineHeight: 1.25,
        textTransform: 'uppercase',
        transform: `translateY(${(1 - k) * 12}px)`,
        opacity: k,
      }}
    >
      {c.map((w, i) => {
        const on = t >= w.start - 0.03 && t < (c[i + 1]?.start ?? w.end + 0.6);
        return (
          <span
            key={i}
            style={{
              color: '#fff',
              padding: '0 10px',
              borderRadius: 8,
              background: on ? RED : 'transparent',
              WebkitTextStroke: on ? '0px' : '10px #000',
              paintOrder: 'stroke fill',
              textShadow: '0 5px 14px rgba(0,0,0,0.6)',
            }}
          >
            {w.text.replace(/\.\.\.$/, '…')}
          </span>
        );
      })}
    </div>
  );
};

// ───────────────────────── cenas ─────────────────────────

const L = (k: string, sc: string) => M[k] - SC[sc].start; // marca em tempo local da cena

/** S01 — gancho: Big Ben à noite, mapa do Reino Unido, Brasil entrando pela esquerda. */
const S01: React.FC<{dur: number}> = ({dur}) => {
  const t = useT();
  const br = ez(t, 0.6, 0.7);
  const map = ez(t, 0.1, 0.8);
  const arrow = ez(t, 1.6, 0.9);
  return (
    <AbsoluteFill>
      <BRoll file="v01-londres-big-ben.mp4" from={1} dur={dur} dim={0.38} />
      <Vignette k={0.85} />
      <div style={{position: 'absolute', left: 120, top: 250}}>
        <RedBox size={78} at={0}>FIM DA ESCALA 6x1</RedBox>
        <div style={{height: 26}} />
        <BigLine size={128} at={0.15}>O REINO UNIDO</BigLine>
        <BigLine size={128} at={0.35}>JÁ VIU ESSE FILME</BigLine>
      </div>
      <Img
        src={src('mapa-uk-alpha.png')}
        style={{
          position: 'absolute',
          right: 120,
          top: 120 + (1 - map) * 40,
          height: 680,
          opacity: map,
          transform: `scale(${interpolate(t, [0, dur], [1, 1.08])})`,
          filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7))',
        }}
      />
      <div style={{position: 'absolute', left: interpolate(br, [0, 1], [-420, 1010]), top: 640, transform: `rotate(${(1 - br) * -10}deg)`}}>
        <FlagCard file="bandeira-br.png" w={260} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d="M 1290 700 C 1380 640, 1420 600, 1460 540" fill="none" stroke={PAPER} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 40}
          strokeLinecap="round" style={{opacity: arrow}} pathLength={1} />
      </svg>
      <Footer text="Fontes: EC 141/2026; Autonomy" />
    </AbsoluteFill>
  );
};

/** S02 — ficha do teste e contador 56 de 61. */
const S02: React.FC<{dur: number}> = ({dur}) => {
  const t = useT();
  const cont = L('S02.continuar', 'S02');
  const prova = L('S02.prova', 'S02');
  const lit = Math.round(interpolate(t, [0.4, cont + 0.3], [0, 56], cl));
  const pan = interpolate(t, [0.3, dur - 0.5], [0, -1240], {...cl, easing: (x) => x * x * (3 - 2 * x)});
  const card = ez(t, 0.05, 0.5);
  const q = usePop(prova, 11);
  return (
    <AbsoluteFill>
      <BRoll file="v03-escritorio.mp4" dur={dur} dim={0.25} sat={0.4} />
      <Vignette />
      {/* ficha (Forbes) rolando */}
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 130,
          width: 470,
          height: 700,
          overflow: 'hidden',
          borderRadius: 14,
          boxShadow: '0 30px 70px rgba(0,0,0,0.7)',
          border: '4px solid #fff',
          opacity: card,
          transform: `translateY(${(1 - card) * 50}px) rotate(-2deg)`,
          background: '#fff',
        }}
      >
        <Img src={src('ficha-forbes.jpg')} style={{width: 470, transform: `translateY(${pan}px)`}} />
      </div>
      {/* contador */}
      <div style={{position: 'absolute', left: 760, top: 150, width: 1020}}>
        <div style={{fontFamily: HEAD, fontSize: 210, lineHeight: 0.95, color: PAPER, opacity: ez(t, 0.1, 0.3)}}>
          <span style={{color: RED}}>{lit}</span> DE 61
        </div>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 46, color: PAPER, letterSpacing: 2, opacity: ez(t, 0.4, 0.4)}}>EMPRESAS CONTINUARAM</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(16, 44px)', gap: 12, marginTop: 30}}>
          {Array.from({length: 61}, (_, i) => (
            <div
              key={i}
              style={{
                height: 44,
                borderRadius: 6,
                background: i < lit ? RED : 'rgba(255,255,255,0.12)',
                border: i < lit ? 'none' : '2px solid rgba(255,255,255,0.25)',
                boxShadow: i < lit ? '0 0 14px rgba(227,22,29,0.6)' : 'none',
                transform: `scale(${i < lit ? 1 : 0.85})`,
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 655,
          transform: `scale(${0.6 + 0.4 * q}) rotate(${(1 - q) * 6 - 2}deg)`,
          transformOrigin: 'left center',
          opacity: Math.min(1, q * 1.5),
        }}
      >
        <div style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 76, padding: '6px 26px 2px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
          ISSO PROVA QUE <span style={{color: RED}}>FUNCIONA?</span>
        </div>
      </div>
      <Footer text="Autonomy / 4 Day Week Global, fev/2023" />
    </AbsoluteFill>
  );
};

/** S03 — "um ano depois: ___" e a tarja SPOILER caindo por cima. */
const S03: React.FC<{dur: number}> = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tarja = L('S03.tarja', 'S03') - 0.1;
  const hit = spring({frame: frame - tarja * fps, fps, config: {damping: 9, stiffness: 260, mass: 0.6}});
  const since = t - tarja;
  const shake = since > 0 && since < 0.45 ? Math.sin(since * 90) * 14 * (1 - since / 0.45) : 0;
  const flash = since > 0 ? interpolate(since, [0, 0.12, 0.35], [0, 0.55, 0], cl) : 0;
  const ptr = ez(t, L('S03.aqui', 'S03'), 0.3) * (since > 0 ? 0 : 1);
  return (
    <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.4}px)`}}>
      <DarkBg />
      <Vignette k={0.6} />
      <div
        style={{
          position: 'absolute',
          left: 260,
          right: 260,
          top: 170,
          height: 600,
          background: 'linear-gradient(180deg, #1C1C20, #141417)',
          border: `3px solid rgba(255,255,255,0.12)`,
          borderTop: `10px solid ${RED}`,
          borderRadius: 10,
          boxShadow: '0 40px 90px rgba(0,0,0,0.6)',
          padding: '60px 80px',
          opacity: ez(t, 0.0, 0.4),
        }}
      >
        <BigLine size={50} at={L('S03.final', 'S03') - 1.4} color={GRAY} style={{fontFamily: COND, fontWeight: 600, letterSpacing: 4}}>
          O FINAL DE VERDADE:
        </BigLine>
        <BigLine size={150} at={L('S03.ano', 'S03') - 0.2} style={{marginTop: 18}}>
          UM ANO DEPOIS:
        </BigLine>
        <div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 30, opacity: ez(t, L('S03.ano', 'S03') + 0.3, 0.4)}}>
          <div style={{width: 820, height: 150, borderBottom: `10px solid ${RED}`, background: 'rgba(255,255,255,0.04)'}} />
          <div style={{fontFamily: HEAD, fontSize: 120, color: RED, opacity: ptr, transform: `translateX(${Math.sin(t * 9) * 10}px)`}}>◀</div>
        </div>
      </div>
      {since > -0.05 && (
        <Img
          src={src('tarja-spoiler.png')}
          style={{
            position: 'absolute',
            left: 400,
            top: 455,
            width: 1150,
            transform: `scale(${interpolate(hit, [0, 1], [1.9, 1])}) rotate(${interpolate(hit, [0, 1], [-14, -4])}deg)`,
            opacity: Math.min(1, hit * 3),
            filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.75))',
          }}
        />
      )}
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <Footer text="Autonomy, fev/2024" />
    </AbsoluteFill>
  );
};

/** S04a — Brasil: calendário de dezembro com o dia 16 marcado. */
const S04a: React.FC<{dur: number}> = ({dur}) => {
  const t = useT();
  const circle = ez(t, L('S04a.dezembro', 'S04a') - 0.1, 0.6);
  const flag = ez(t, 0.05, 0.6);
  // dezembro de 2026 começa numa terça-feira
  const cells = [...Array(2).fill(0), ...Array.from({length: 31}, (_, i) => i + 1)];
  return (
    <AbsoluteFill>
      <BRoll file="v05-paulista.mp4" dur={dur} dim={0.33} sat={0.8} />
      <Vignette />
      <div style={{position: 'absolute', left: 150, top: 170, transform: `translateX(${(1 - flag) * -80}px)`, opacity: flag}}>
        <FlagCard file="bandeira-br.png" w={420} />
        <div style={{marginTop: 34}}>
          <RedBox size={70} at={L('S04a.dezembro', 'S04a')}>16/12/2026</RedBox>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 120,
          width: 1000,
          padding: '30px 40px 36px',
          background: PAPER,
          borderRadius: 16,
          boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
          opacity: ez(t, 0.2, 0.5),
          transform: `translateY(${(1 - ez(t, 0.2, 0.5)) * 40}px)`,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontFamily: HEAD, fontSize: 64, color: INK}}>DEZEMBRO</div>
          <div style={{fontFamily: HEAD, fontSize: 48, color: RED}}>2026</div>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginTop: 12, rowGap: 6}}>
          {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
            <div key={`h${i}`} style={{textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 26, color: GRAY}}>
              {d}
            </div>
          ))}
          {cells.map((d, i) => (
            <div key={i} style={{position: 'relative', textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 40, color: d === 16 ? RED : INK, height: 62, lineHeight: '62px'}}>
              {d || ''}
              {d === 16 && (
                <svg width={110} height={84} style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)'}}>
                  <ellipse cx={55} cy={42} rx={48} ry={34} fill="none" stroke={RED} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circle} transform="rotate(-8 55 42)" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 760, top: 700, display: 'flex', gap: 22}}>
        <RedBox size={50} at={L('S04a.folga', 'S04a')}>2 FOLGAS POR SEMANA</RedBox>
        <RedBox size={50} at={L('S04a.salario', 'S04a')} style={{background: PAPER, color: INK}}>
          SEM CORTE DE SALÁRIO
        </RedBox>
      </div>
      <Footer text="EC 141/2026, art. 10, I" />
    </AbsoluteFill>
  );
};

/** S04b — tela dividida Brasil x Reino Unido. */
const S04b: React.FC<{dur: number}> = ({dur}) => {
  const t = useT();
  const inL = ez(t, 0.0, 0.6);
  const inR = ez(t, 0.15, 0.6);
  const badge = usePop(0.6, 12);
  const neq = usePop(L('S04b.igual', 'S04b') - 0.05, 10);
  const z = interpolate(t, [0, dur], [1.02, 1.1]);
  return (
    <AbsoluteFill style={{background: INK}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, overflow: 'hidden', transform: `translateX(${(1 - inL) * -960}px)`}}>
        <Img src={src('trabalhadores-br-9x16.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 60%', transform: `scale(${z})`, filter: 'brightness(0.55)'}} />
        <div style={{position: 'absolute', left: 110, top: 190}}>
          <FlagCard file="bandeira-br.png" w={200} />
          <BigLine size={110} at={0.3} style={{marginTop: 22}}>BRASIL</BigLine>
          <div style={{marginTop: 14}}>
            <RedBox size={46} at={L('S04b.longe', 'S04b')}>6 <Arrow /> 5 DIAS • LEI</RedBox>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, overflow: 'hidden', transform: `translateX(${(1 - inR) * 960}px)`}}>
        <Img src={src('trabalhadores-4-dias.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%', transform: `scale(${z})`, filter: 'brightness(0.55)'}} />
        <Img src={src('mapa-uk-alpha.png')} style={{position: 'absolute', right: 50, top: 120, height: 340, opacity: 0.9, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,0.6))'}} />
        <div style={{position: 'absolute', left: 130, top: 190}}>
          <BigLine size={110} at={0.45} style={{marginTop: 172}}>REINO UNIDO</BigLine>
          <div style={{marginTop: 14}}>
            <RedBox size={46} at={L('S04b.longe', 'S04b') + 0.25}>5 <Arrow /> 4 DIAS • TESTE</RedBox>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 957, top: 0, width: 6, height: 1080, background: PAPER, opacity: inR}} />
      <div
        style={{
          position: 'absolute',
          left: 960 - 85,
          top: 380 - 85,
          width: 170,
          height: 170,
          borderRadius: '50%',
          background: RED,
          border: `6px solid ${PAPER}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${badge})`,
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          fontFamily: HEAD,
          fontSize: 110,
          color: '#fff',
        }}
      >
        <span style={{position: 'absolute', opacity: 1 - neq, transform: `scale(${1 - neq})`}}>x</span>
        <span style={{position: 'absolute', opacity: neq, transform: `scale(${neq}) translateY(-4px)`}}>≠</span>
      </div>
      <Vignette k={0.5} />
      <Footer text="EC 141/2026; Autonomy" />
    </AbsoluteFill>
  );
};

/** Vinheta entre blocos: cortina vermelha com a marca e o nome do bloco. */
const Sting: React.FC<{dur: number}> = ({dur}) => {
  const t = useT();
  const a = interpolate(t, [0, 0.28], [0, 1], {...cl, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const b = interpolate(t, [dur - 0.05, dur + 0.3], [0, 1], cl);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: RED, clipPath: `polygon(${-20 + a * 140}% 0, ${a * 140}% 0, ${a * 140 - 20}% 100%, ${-40 + a * 140}% 100%)`, transform: `translateX(${b * 2000}px)`}} />
      <AbsoluteFill style={{background: RED, opacity: a >= 1 ? 1 : 0, transform: `translateX(${b * 2000}px)`, alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 10, color: 'rgba(255,255,255,0.8)'}}>BLOCO 2</div>
        <div style={{fontFamily: HEAD, fontSize: 170, color: '#fff', lineHeight: 1, transform: `scale(${0.9 + 0.1 * ez(t, 0.2, 0.5)})`}}>BRASIL AGORA</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** S05 — manchete da promulgação, depois o cartão da EC 141. */
const S05: React.FC<{dur: number}> = ({dur}) => {
  const t = useT();
  const art = L('S05.artigo', 'S05') - 0.4;
  const toCard = ez(t, art, 0.5);
  const zoom = interpolate(t, [0, art], [1.0, 1.18], cl);
  return (
    <AbsoluteFill style={{background: INK}}>
      {/* parte A: manchete */}
      <AbsoluteFill style={{opacity: 1 - toCard}}>
        <BRoll file="v10-timelapse.mp4" dur={dur} dim={0.25} sat={0.5} />
        <div
          style={{
            position: 'absolute',
            left: 340,
            top: 120,
            width: 1240,
            height: 698,
            overflow: 'hidden',
            borderRadius: 12,
            boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
            transform: `rotate(-1deg) translateY(${(1 - ez(t, 0, 0.5)) * 50}px)`,
          }}
        >
          <Img src={src('manchete-g1.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: '30% 45%'}} />
        </div>
        <div style={{position: 'absolute', left: 1310, top: 765, transform: 'rotate(-3deg)'}}>
          <RedBox size={60} at={L('S05.data', 'S05')}>16/10/2026</RedBox>
        </div>
      </AbsoluteFill>
      {/* parte B: cartão da emenda */}
      <AbsoluteFill style={{opacity: toCard}}>
        <DarkBg />
        <div style={{position: 'absolute', left: 200, top: 150, transform: `translateY(${(1 - toCard) * 40}px)`}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 30}}>
            <div style={{fontFamily: HEAD, fontSize: 200, color: RED, lineHeight: 0.95}}>EC 141</div>
            <div style={{fontFamily: HEAD, fontSize: 90, color: PAPER}}>/2026</div>
          </div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 44, letterSpacing: 3, color: GRAY, marginBottom: 34}}>PROMULGADA EM 16/10/2026</div>
          {[
            ['ALTERA O ART. 7º DA CONSTITUIÇÃO', art + 0.3],
            ['SEM SANÇÃO DO PRESIDENTE', L('S05.sancao', 'S05')],
            ['PROMULGADA E PUBLICADA NO MESMO DIA', L('S05.mesmo', 'S05')],
          ].map(([txt, at], i) => {
            const k = ez(t, at as number, 0.4);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 18, opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
                <div style={{width: 52, height: 52, borderRadius: 8, background: RED, color: '#fff', fontFamily: HEAD, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
                <div style={{fontFamily: HEAD, fontSize: 64, color: PAPER}}>{txt as string}</div>
              </div>
            );
          })}
        </div>
        {/* documento estilizado */}
        <div
          style={{
            position: 'absolute',
            right: 170,
            top: 160,
            width: 380,
            height: 500,
            background: PAPER,
            borderRadius: 10,
            transform: `rotate(5deg) translateY(${(1 - toCard) * 60}px)`,
            boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
            padding: 36,
          }}
        >
          <div style={{fontFamily: HEAD, fontSize: 40, color: INK}}>CONSTITUIÇÃO</div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, color: RED, marginTop: 6}}>ART. 7º</div>
          {Array.from({length: 9}, (_, i) => (
            <div key={i} style={{height: 12, borderRadius: 6, background: 'rgba(0,0,0,0.14)', marginTop: 20, width: `${[100, 92, 96, 70, 100, 88, 94, 60, 80][i]}%`}} />
          ))}
          <div style={{position: 'absolute', right: 26, bottom: 30, border: `5px solid ${RED}`, color: RED, fontFamily: HEAD, fontSize: 38, padding: '2px 14px', transform: 'rotate(-12deg)', opacity: ez(t, L('S05.mesmo', 'S05') + 0.3, 0.25)}}>
            PUBLICADA
          </div>
        </div>
      </AbsoluteFill>
      <Footer text={t < art ? 'G1, 16/10/2026' : 'DOU, 16/10/2026'} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: INK, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: ez(t, 0.1, 0.5), transform: `scale(${0.9 + 0.1 * ez(t, 0.1, 0.6)})`}}>
        <LogoMark scale={1.8} />
      </div>
      <div style={{position: 'absolute', bottom: 200, fontFamily: COND, fontWeight: 500, fontSize: 36, letterSpacing: 8, color: GRAY, opacity: ez(t, 0.5, 0.5)}}>
        PRÉVIA • CONTINUA NO VÍDEO COMPLETO
      </div>
    </AbsoluteFill>
  );
};

// ───────────────────────── composição ─────────────────────────

export const Spoiler01: React.FC = () => {
  const s = SC;
  const stingFrom = s.S04b.end;
  const stingTo = s.S05.start;
  const outroFrom = s.S05.end + 0.2;
  const edges = {
    S01: [0, s.S02.start],
    S02: [s.S02.start - 0.2, s.S03.start],
    S03: [s.S03.start - 0.2, s.S04a.start],
    S04a: [s.S04a.start - 0.25, s.S04b.start],
    S04b: [s.S04b.start - 0.25, stingTo],
    S05: [stingTo - 0.1, outroFrom + 0.4],
  } as const;
  const dur = (k: keyof typeof edges) => edges[k][1] - edges[k][0];
  return (
    <AbsoluteFill style={{background: INK}}>
      <Scene name="S01" from={edges.S01[0]} to={edges.S01[1] + 0.2} fadeIn={0}>
        <S01 dur={dur('S01')} />
      </Scene>
      <Scene name="S02" from={edges.S02[0]} to={edges.S02[1] + 0.2}>
        <S02 dur={dur('S02')} />
      </Scene>
      <Scene name="S03" from={edges.S03[0]} to={edges.S03[1] + 0.25}>
        <S03 dur={dur('S03')} />
      </Scene>
      <Scene name="S04a" from={edges.S04a[0]} to={edges.S04a[1] + 0.25}>
        <S04a dur={dur('S04a')} />
      </Scene>
      <Scene name="S04b" from={edges.S04b[0]} to={edges.S04b[1]} fadeIn={0.15}>
        <S04b dur={dur('S04b')} />
      </Scene>
      <Scene name="S05" from={edges.S05[0]} to={edges.S05[1]} fadeIn={0}>
        <S05 dur={dur('S05')} />
      </Scene>
      <Scene name="Vinheta" from={stingFrom - 0.05} to={stingTo + 0.35} fadeIn={0}>
        <Sting dur={stingTo - stingFrom} />
      </Scene>
      <Scene name="Fim" from={outroFrom} to={tl.end + 0.1} fadeIn={0.4}>
        <Outro />
      </Scene>

      <Sequence from={0} durationInFrames={Math.round(outroFrom * FPS)} name="Fixos">
        <FixedChip />
        <Bug />
      </Sequence>
      <Captions hide={[[stingFrom - 0.05, stingTo + 0.3], [outroFrom, 999]]} />
      <Grain />

      <Audio src={staticFile('spoiler01/narracao.mp3')} />
      <Sequence from={Math.round((M['S03.tarja'] - 0.1) * FPS)} name="sfx impacto">
        <Audio src={staticFile('spoiler01/sfx/impacto.wav')} volume={0.9} />
      </Sequence>
      <Sequence from={Math.round((stingFrom - 0.15) * FPS)} name="sfx whoosh">
        <Audio src={staticFile('spoiler01/sfx/whoosh.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={Math.round((s.S04b.start - 0.3) * FPS)} name="sfx whoosh 2">
        <Audio src={staticFile('spoiler01/sfx/whoosh.wav')} volume={0.25} />
      </Sequence>
    </AbsoluteFill>
  );
};
