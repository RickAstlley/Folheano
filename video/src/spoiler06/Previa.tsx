import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import tl from './timeline.json';
import {Shot as Shot3, renderer, shotCalendar, shotCheckout, shotCrowd89, shotDrawer, shotKeys, shotRace, shotRecord, shotSweden} from './three06';

// Spoiler do Brasil EP06 (PIX × Suécia) — prévia do 1º minuto (T01, T04, T05, T06) com a narração do Asty.
// Pedidos do Asty para esta prévia:
// - sem filtro/véu escuro por cima dos vídeos e sem vinheta/grão; vídeo e foto com a cor original
// - nenhuma tela só com fundo liso: todo plano tem vídeo, foto ou cena animada
// - onde não há vídeo que represente a fala, cena animada em Three.js no estilo do CasoFrio (three06.ts)
// - nenhum vídeo repetido dentro do mesmo minuto
// - paleta do Brasil em tudo: azul-marinho, amarelo, verde, branco; nada vermelho, nada preto (nem no logo)

export const FPS = 60;
const NAVY = '#0A1A3F';
const NAVY_T = 'rgba(10,26,63,0.86)';
const YEL = '#FFDF00';
const GRN = '#009C3B';
const WHITE = '#FFFFFF';
const HEAD = 'Anton, Oswald, sans-serif';
const COND = 'Oswald, sans-serif';
const SANS = 'Poppins, sans-serif';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const src = (f: string) => staticFile(`spoiler06/src/${f}`);
const sfx = (f: string) => staticFile(`spoiler05/sfx/${f}.wav`);

type Wd = {text: string; start: number; end: number};
const T = tl as unknown as {end: number; words: Wd[]};
export const previaFrames = Math.ceil(T.end * FPS);

if (typeof document !== 'undefined') {
  const h = delayRender('fontes spoiler06');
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

// ───────── tempo ─────────
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');
/** Início (s) da frase na narração. Falha o render se não achar. */
const at = (phrase: string, nth = 0) => {
  const p = phrase.split(/\s+/).map(norm);
  let hits = 0;
  for (let i = 0; i < T.words.length; i++) {
    if (p.every((x, k) => T.words[i + k] && norm(T.words[i + k].text) === x)) {
      if (hits === nth) return T.words[i].start;
      hits++;
    }
  }
  throw new Error(`Não achei "${phrase}"`);
};
const useT = () => useCurrentFrame() / FPS;
const ease5 = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const ez = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: ease5});
const blurIn = (k: number, px = 14) => (k >= 0.999 ? 'none' : `blur(${((1 - k) * px).toFixed(2)}px)`);
const usePop = (a: number, damping = 13) => {
  const frame = useCurrentFrame();
  return spring({frame: frame - a * FPS, fps: FPS, config: {damping, stiffness: 150, mass: 0.8}});
};

// ───────── plano ─────────
const ShotCtx = React.createContext({t0: 0, dur: 1});
const useShot = () => React.useContext(ShotCtx);
const Shot: React.FC<{from: number; to: number; name: string; children: React.ReactNode; fade?: number}> = ({from, to, name, children, fade = 0.28}) => {
  const f0 = Math.round(from * FPS);
  const d = Math.max(1, Math.round(to * FPS) - f0);
  return (
    <Sequence from={f0} durationInFrames={d} name={name}>
      <ShotCtx.Provider value={{t0: f0 / FPS, dur: d / FPS}}>
        <Fade d={fade}>{children}</Fade>
      </ShotCtx.Provider>
    </Sequence>
  );
};
const Fade: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const t = useT();
  return <AbsoluteFill style={{opacity: d > 0 ? interpolate(t, [0, d], [0, 1], cl) : 1}}>{children}</AbsoluteFill>;
};
/** tempo global → local do plano */
const useLoc = () => {
  const {t0} = useShot();
  return (g: number) => g - t0;
};

/** Câmera nos vídeos e fotos: zoom contínuo + deriva lenta, sem escurecer. */
const useDrift = (z: [number, number], seed: number, amp = 24) => {
  const t = useT();
  const {dur} = useShot();
  const k = interpolate(t, [0, Math.max(dur, 0.1)], [0, 1], cl);
  const sc = z[0] + (z[1] - z[0]) * k;
  const ph = random(`d-${seed}`) * Math.PI * 2;
  const dir = random(`r-${seed}`) > 0.5 ? 1 : -1;
  const x = dir * amp * (k - 0.5) * 2 + Math.sin(t * 0.37 + ph) * amp * 0.25;
  const y = Math.cos(t * 0.29 + ph) * amp * 0.35;
  return `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${sc.toFixed(4)})`;
};
const Clip: React.FC<{file: string; from?: number; rate?: number; z?: [number, number]; pos?: string; seed?: number}> = ({file, from = 0, rate = 1, z = [1.04, 1.14], pos = '50% 50%', seed = 1}) => {
  const tr = useDrift(z, seed);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: NAVY}}>
      <AbsoluteFill style={{transform: tr}}>
        <OffthreadVideo src={src(file)} muted playbackRate={rate} startFrom={Math.round(from * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const Photo: React.FC<{file: string; z?: [number, number]; pos?: string; seed?: number}> = ({file, z = [1.04, 1.14], pos = '50% 50%', seed = 2}) => {
  const tr = useDrift(z, seed);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: NAVY}}>
      <Img src={src(file)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: tr}} />
    </AbsoluteFill>
  );
};

/** Cena Three.js: o WebGL é compartilhado; cada quadro é copiado para o canvas deste plano. */
const Three: React.FC<{make: () => Shot3}> = ({make}) => {
  const t = useT();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shot = useMemo(make, []);
  const ref = useRef<HTMLCanvasElement>(null);
  shot.update(t);
  const labels = shot.labels ? shot.labels(t) : [];
  useLayoutEffect(() => {
    const r = renderer();
    r.render(shot.s, shot.c);
    const g = ref.current?.getContext('2d');
    if (g) g.drawImage(r.domElement, 0, 0);
  });
  return (
    <AbsoluteFill>
      <canvas ref={ref} width={1920} height={1080} style={{width: '100%', height: '100%'}} />
      {labels
        .filter((l) => l.text && l.o > 0)
        .map((l, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: l.x,
              top: l.y,
              transform: `translate(-50%, -100%) scale(${0.8 + 0.2 * l.o})`,
              opacity: l.o,
              background: l.big ? YEL : NAVY_T,
              color: l.big ? NAVY : WHITE,
              border: l.big ? 'none' : `3px solid ${YEL}`,
              fontFamily: HEAD,
              fontSize: l.big ? 64 : 40,
              lineHeight: 1.16,
              padding: '4px 18px 0',
              borderRadius: 8,
              whiteSpace: 'nowrap',
              letterSpacing: 1,
            }}
          >
            {l.text}
          </div>
        ))}
    </AbsoluteFill>
  );
};

// ───────── texto ─────────
const shadow = `0 4px 0 ${NAVY}, 0 0 26px rgba(10,26,63,0.85)`;
const Big: React.FC<{children: React.ReactNode; a: number; size?: number; color?: string; style?: React.CSSProperties}> = ({children, a, size = 150, color = WHITE, style}) => {
  const t = useT();
  const k = ez(t, a, 0.6);
  return (
    <div
      style={{
        fontFamily: HEAD,
        fontSize: size,
        lineHeight: 1.16,
        color,
        WebkitTextStroke: `${Math.round(size / 22)}px ${NAVY}`,
        paintOrder: 'stroke fill',
        textShadow: shadow,
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 12),
        transform: `translateY(${(1 - k) * 40}px)`,
        letterSpacing: 1,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
const Tag: React.FC<{children: React.ReactNode; a: number; size?: number; bg?: string; fg?: string; style?: React.CSSProperties}> = ({children, a, size = 64, bg = YEL, fg = NAVY, style}) => {
  const p = usePop(a);
  const t = useT();
  return (
    <div
      style={{
        display: 'inline-block',
        background: bg,
        color: fg,
        fontFamily: HEAD,
        fontSize: size,
        lineHeight: 1.16,
        padding: `${size * 0.08}px ${size * 0.3}px ${size * 0.02}px`,
        transform: `skewX(-6deg) scaleX(${t < a ? 0 : p})`,
        transformOrigin: 'left center',
        boxShadow: '0 12px 30px rgba(10,26,63,0.55)',
        letterSpacing: 1,
        ...style,
      }}
    >
      <div style={{transform: 'skewX(6deg)', opacity: Math.min(1, p * 1.4)}}>{children}</div>
    </div>
  );
};
const Stamp: React.FC<{children: React.ReactNode; a: number; size?: number; style?: React.CSSProperties}> = ({children, a, size = 110, style}) => {
  const p = usePop(a, 10);
  const t = useT();
  return (
    <div
      style={{
        display: 'inline-block',
        border: `${size * 0.09}px solid ${YEL}`,
        color: YEL,
        background: 'rgba(10,26,63,0.55)',
        fontFamily: HEAD,
        fontSize: size,
        lineHeight: 1.1,
        padding: `${size * 0.06}px ${size * 0.25}px 0`,
        borderRadius: size * 0.12,
        transform: `rotate(-8deg) scale(${t < a ? 0 : interpolate(p, [0, 1], [2.2, 1])})`,
        opacity: t < a ? 0 : Math.min(1, p * 2),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
/** Contador que sobe até o valor (formato pt-BR). */
const Count: React.FC<{a: number; d: number; to: number; dec?: number; pre?: string; suf?: string}> = ({a, d, to, dec = 0, pre = '', suf = ''}) => {
  const t = useT();
  const k = interpolate(t, [a, a + d], [0, 1], {...cl, easing: (x) => 1 - Math.pow(1 - x, 3)});
  return (
    <>
      {pre}
      {(to * k).toFixed(dec).replace('.', ',')}
      {suf}
    </>
  );
};
const Footer: React.FC<{text: string}> = ({text}) => {
  const t = useT();
  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        bottom: 30,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: ez(t, 0.3, 0.6),
        fontFamily: COND,
        fontWeight: 600,
        fontSize: 24,
        letterSpacing: 1.5,
        color: WHITE,
        textTransform: 'uppercase',
        background: NAVY_T,
        padding: '6px 16px 6px 10px',
        borderRadius: 6,
      }}
    >
      <div style={{width: 6, height: 24, background: GRN}} />
      {text}
    </div>
  );
};
const Center: React.FC<{children: React.ReactNode; top?: number}> = ({children, top = 230}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>{children}</div>
);
const Left: React.FC<{children: React.ReactNode; top?: number; left?: number}> = ({children, top = 200, left = 120}) => (
  <div style={{position: 'absolute', left, top, display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>{children}</div>
);

// ───────── fixos ─────────
const Logo: React.FC = () => (
  <div style={{position: 'absolute', right: 56, top: 40, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{background: YEL, color: NAVY, fontFamily: HEAD, fontSize: 40, lineHeight: 1.1, padding: '4px 16px 0', boxShadow: '0 6px 16px rgba(10,26,63,0.5)'}}>SPOILER</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 15, letterSpacing: 2, color: WHITE, marginTop: 4, textShadow: `0 2px 6px ${NAVY}`}}>DO BRASIL</div>
  </div>
);

const CHUNKS: Wd[][] = (() => {
  const out: Wd[][] = [];
  let cur: Wd[] = [];
  let chars = 0;
  T.words.forEach((w, i) => {
    const prev = T.words[i - 1];
    if (cur.length && (cur.length >= 5 || chars + w.text.length > 28 || /[.?!:,;]$/.test(prev.text) || w.start - prev.end > 0.45)) {
      out.push(cur);
      cur = [];
      chars = 0;
    }
    cur.push(w);
    chars += w.text.length + 1;
  });
  if (cur.length) out.push(cur);
  return out;
})();
const Captions: React.FC = () => {
  const t = useT();
  let idx = -1;
  for (let i = 0; i < CHUNKS.length; i++) if (CHUNKS[i][0].start - 0.05 <= t) idx = i;
  if (idx < 0) return null;
  const c = CHUNKS[idx];
  if (t > c[c.length - 1].end + 0.5) return null;
  const k = interpolate(t, [c[0].start - 0.05, c[0].start + 0.08], [0, 1], cl);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 92, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0 12px',
          maxWidth: 1300,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 50,
          lineHeight: 1.5,
          textTransform: 'uppercase',
        }}
      >
        {c.map((w, i) => {
          const on = t >= w.start - 0.03 && t < (c[i + 1]?.start ?? w.end + 0.5);
          return (
            <span
              key={i}
              style={{
                color: on ? NAVY : WHITE,
                padding: '0 10px',
                borderRadius: 8,
                background: on ? YEL : 'transparent',
                WebkitTextStroke: on ? '0px' : `9px ${NAVY}`,
                paintOrder: 'stroke fill',
              }}
            >
              {w.text.replace(/^Pix$/, 'PIX')}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ───────── montagem ─────────
// cortes de plano (s globais), ancorados na fala
const A = {
  pix: at('O Pix travou') - 0.12,
  suecia: at('A Suécia') - 0.12,
  comeca: at('Começa por aqui') - 0.15,
  n154: at('154'),
  d89: at('dá') - 0.1,
  bilhao: at('1 bilhão'),
  faz: at('Faz a conta'),
  seis: at('6 chaves'),
  em2025: at('Em 2025') - 0.15,
  n80: at('80'),
  n35: at('35'),
  numero: at('Número desse') - 0.15,
  seisNov: at('6 de novembro'),
  r319: 42.98, // o Whisper marca o número tarde; aqui é o fim real do silêncio antes de "319,7"
  recorde: at('recorde'),
  da2: at('Dá uns dois') - 0.12,
  pastel: at('O pastel') - 0.1,
  vaquinha: at('a vaquinha') - 0.05,
  aluguel: at('o aluguel') - 0.05,
  no2024: at('No fim de') - 0.15,
  n689: 61.02,
  para22: at('Para') - 0.12,
  n46: at('46,1%.') - 0.25,
  ganhou: at('O PIX ganhou') - 0.08,
  mas: at('Mas a cédula') - 0.12,
  sete: at('7 em cada'),
};

const Montage: React.FC = () => {
  return (
    <>
      {/* T01 — gancho animado */}
      <Shot from={0} to={A.pix + 0.15} name="A gaveta" fade={0}>
        <Three make={() => shotDrawer(A.pix)} />
        <G>{(l) => <Center top={120}><Big a={l(0.2)} size={120}>SEM CARTEIRA.</Big></Center>}</G>
      </Shot>
      <Shot from={A.pix} to={A.suecia + 0.15} name="A caixa (PIX travou)">
        <Three make={() => shotCheckout(at('travou') - A.pix + 0.25, A.suecia - A.pix)} />
        <G>
          {(l) => (
            <Left top={120} left={110}>
              <Big a={l(at('travou') + 0.1)} size={120}>O PIX TRAVOU.</Big>
              <Tag a={l(at('E agora'))} size={74} style={{marginTop: 12}}>E AGORA?</Tag>
            </Left>
          )}
        </G>
      </Shot>
      <Shot from={A.suecia} to={A.comeca + 0.15} name="Estocolmo">
        <Three make={() => shotSweden(at('voltar atrás') - A.suecia - 0.1, A.comeca - A.suecia)} />
        <G>
          {(l) => (
            <Center top={130}>
              <Big a={l(A.suecia + 0.2)} size={150}>
                PIX <span style={{color: YEL}}>×</span> SUÉCIA
              </Big>
              <Tag a={l(at('voltar atrás'))} size={60} bg={GRN} fg={WHITE} style={{marginTop: 14}}>
                E TEVE QUE VOLTAR ATRÁS
              </Tag>
            </Center>
          )}
        </G>
      </Shot>

      {/* T04 — o Brasil hoje */}
      <Shot from={A.comeca} to={A.d89 + 0.15} name="A10 multidão">
        <Clip file="A10-multidao-celular.mp4" from={4} seed={10} />
        <G>
          {(l) => (
            <Left top={170}>
              <Big a={l(A.n154 - 0.05)} size={190} color={YEL}>
                <Count a={l(A.n154 - 0.05)} d={1.1} to={154} /> MILHÕES
              </Big>
              <Tag a={l(at('usuários'))} size={58} bg={NAVY} fg={WHITE}>DE USUÁRIOS DO PIX</Tag>
            </Left>
          )}
        </G>
        <Footer text="Banco Central · nov/2026" />
      </Shot>
      <Shot from={A.d89} to={A.bilhao - 0.1} name="89% (bonecos)">
        <Three make={() => shotCrowd89(0.25, 1.7)} />
        <G>
          {(l) => (
            <Left top={180} left={120}>
              <Big a={l(A.d89 + 0.1)} size={230} color={YEL}>
                <Count a={l(A.d89 + 0.25)} d={1.7} to={89} suf="%" />
              </Big>
              <Tag a={l(at('adultos'))} size={58} bg={NAVY} fg={WHITE}>DOS ADULTOS DO PAÍS</Tag>
            </Left>
          )}
        </G>
        <Footer text="Banco Central · nov/2026" />
      </Shot>
      <Shot from={A.bilhao - 0.1} to={A.em2025 + 0.15} name="Chaves">
        <Three
          make={() =>
            shotKeys(A.faz - (A.bilhao - 0.1), A.seis - (A.bilhao - 0.1), [
              {text: 'CPF', at: at('CPF') - (A.bilhao - 0.1)},
              {text: 'CELULAR', at: at('celular') - (A.bilhao - 0.1)},
              {text: 'E-MAIL', at: at('e-mail') - (A.bilhao - 0.1)},
              {text: 'ALEATÓRIA', at: at('aleatória') - (A.bilhao - 0.1)},
              {text: '', at: 999},
              {text: '', at: 999},
            ])
          }
        />
        <G>
          {(l) => (
            <>
              <Out a={l(A.faz - 0.2)}>
                <Center top={160}>
                  <Big a={l(A.bilhao)} size={170} color={YEL}>+ DE 1 BILHÃO</Big>
                  <Tag a={l(at('chaves cadastradas'))} size={60} bg={NAVY} fg={WHITE}>DE CHAVES CADASTRADAS</Tag>
                </Center>
              </Out>
              <Left top={110} left={110}>
                <Big a={l(A.seis)} size={130}>
                  ≈ <span style={{color: YEL}}>6</span> CHAVES
                </Big>
                <Tag a={l(at('por pessoa'))} size={52} bg={NAVY} fg={WHITE}>POR PESSOA QUE USA</Tag>
              </Left>
            </>
          )}
        </G>
        <Footer text="Banco Central · nov/2026 · conta do canal: 1 bi ÷ 154 mi" />
      </Shot>

      {/* T05 */}
      <Shot from={A.em2025} to={A.numero + 0.15} name="A05 maquininha">
        <Clip file="A05-celular-maquininha-mercado.mp4" from={0.5} seed={5} />
        <G>
          {(l) => (
            <Left top={150}>
              <Tag a={l(A.em2025 + 0.2)} size={48} bg={GRN} fg={WHITE}>PIX EM 2025</Tag>
              <Big a={l(A.n80)} size={160} style={{marginTop: 10}}>
                <span style={{color: YEL}}>80 BI</span> DE TRANSAÇÕES
              </Big>
              <Big a={l(A.n35)} size={160}>
                <span style={{color: YEL}}>R$ 35 TRI</span>
              </Big>
            </Left>
          )}
        </G>
        <Footer text="Banco Central · 2025" />
      </Shot>
      <Shot from={A.numero} to={A.r319 - 0.45} name="Calendário">
        <Three make={() => shotCalendar(A.seisNov - A.numero + 0.05, A.r319 - 0.45 - A.numero)} />
        <G>
          {(l) => (
            <Left top={150} left={110}>
              <Big a={l(at('dia só') - 0.2)} size={110}>UM DIA SÓ</Big>
            </Left>
          )}
        </G>
      </Shot>
      <Shot from={A.r319 - 0.45} to={A.da2 + 0.15} name="Recorde">
        <Three make={() => shotRecord(A.recorde - A.r319, A.recorde - (A.r319 - 0.45))} />
        <G>
          {(l) => (
            <div style={{position: 'absolute', right: 110, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
              <Tag a={l(A.r319 - 0.3)} size={46} bg={GRN} fg={WHITE}>06/11/2026</Tag>
              <Big a={l(A.r319)} size={170} color={YEL} style={{marginTop: 8}}>
                <Count a={l(A.r319)} d={A.recorde - A.r319} to={319.7} dec={1} /> MI
              </Big>
              <Big a={l(at('24 horas') - 0.3)} size={70}>DE PIX EM 24 HORAS</Big>
              <Stamp a={l(A.recorde)} style={{marginTop: 26}}>RECORDE</Stamp>
            </div>
          )}
        </G>
        <Footer text="Banco Central · 06/11/2026" />
      </Shot>
      <Shot from={A.da2} to={A.pastel + 0.12} name="A03 QR">
        <Clip file="A03-qr-code-scan-celular.mp4" rate={0.95} seed={3} />
        <G>
          {(l) => (
            <Left top={170}>
              <Big a={l(A.da2 + 0.15)} size={150}>
                ≈ <span style={{color: YEL}}>2 PIX</span>
              </Big>
              <Tag a={l(at('por usuário'))} size={56} bg={NAVY} fg={WHITE}>POR USUÁRIO, NO MESMO DIA</Tag>
            </Left>
          )}
        </G>
        <Footer text="conta do canal: 319,7 mi ÷ 154 mi" />
      </Shot>
      <Shot from={A.pastel} to={A.vaquinha + 0.12} name="A11 pastel" fade={0.2}>
        <Photo file="A11-pastel-feira-sp.jpg" seed={11} />
        <G>{(l) => <Left top={760} left={110}><Tag a={l(at('pastel'))} size={60}>O PASTEL DA FEIRA</Tag></Left>}</G>
      </Shot>
      <Shot from={A.vaquinha} to={A.aluguel + 0.12} name="A15 aniversário" fade={0.2}>
        <Photo file="A15-aniversario-brigadeiro-brasil.jpg" seed={15} />
        <G>{(l) => <Left top={760} left={110}><Tag a={l(A.vaquinha + 0.1)} size={60}>A VAQUINHA DA FIRMA</Tag></Left>}</G>
      </Shot>
      <Shot from={A.aluguel} to={A.no2024 + 0.15} name="A17 aluguel" fade={0.2}>
        <Photo file="A17-aluguel-chaves-casa.jpg" seed={17} pos="50% 40%" />
        <G>{(l) => <Left top={760} left={110}><Tag a={l(A.aluguel + 0.1)} size={60}>O ALUGUEL</Tag></Left>}</G>
      </Shot>

      {/* T06 */}
      <Shot from={A.no2024} to={A.n689 - 0.15} name="A13 feira">
        <Clip file="A13-feira-brasileira-mulher.mp4" seed={13} />
        <G>
          {(l) => (
            <Left top={170}>
              <Tag a={l(A.no2024 + 0.2)} size={46} bg={GRN} fg={WHITE}>PESQUISA DO BANCO CENTRAL · DEZ/2024</Tag>
              <Big a={l(at('perguntar') - 0.1)} size={130} style={{marginTop: 12}}>
                COMO O BRASILEIRO
                <br />
                <span style={{color: YEL}}>PAGA AS COISAS?</span>
              </Big>
            </Left>
          )}
        </G>
      </Shot>
      <Shot from={A.n689 - 0.15} to={A.para22 + 0.12} name="A21 espécie">
        <Photo file="A21-pagando-especie-caixa.jpg" seed={21} />
        <G>
          {(l) => (
            <Left top={170}>
              <Big a={l(A.n689)} size={220} color={YEL}>
                <Count a={l(A.n689)} d={1.4} to={68.9} dec={1} suf="%" />
              </Big>
              <Tag a={l(at('ainda usam'))} size={56} bg={NAVY} fg={WHITE}>AINDA USAM DINHEIRO EM ESPÉCIE</Tag>
            </Left>
          )}
        </G>
        <Footer text="Banco Central · O brasileiro e sua relação com o dinheiro · dez/2024" />
      </Shot>
      <Shot from={A.para22} to={A.mas + 0.12} name="Corrida PIX × dinheiro">
        <Three make={() => shotRace(at('22%,') - A.para22 - 0.3, A.n46 - A.para22, A.ganhou - A.para22 + 0.5, A.mas - A.para22)} />
        <G>
          {(l) => (
            <Center top={110}>
              <Big a={l(A.para22 + 0.25)} size={80}>MEIO PRINCIPAL DE PAGAMENTO</Big>
              <Tag a={l(A.ganhou + 0.2)} size={70} bg={GRN} fg={WHITE} style={{marginTop: 12}}>O PIX GANHOU A CORRIDA</Tag>
            </Center>
          )}
        </G>
        <Footer text="Banco Central · dez/2024" />
      </Shot>
      <Shot from={A.mas} to={T.end} name="A25 mercadinho">
        <Clip file="A25-mercadinho-interior.mp4" seed={25} />
        <G>
          {(l) => (
            <Left top={150}>
              <Big a={l(A.sete - 0.1)} size={170}>
                <span style={{color: YEL}}>7</span> EM CADA <span style={{color: YEL}}>10</span>
              </Big>
              <People a={l(A.sete)} />
              <Tag a={l(at('pessoas'))} size={52} bg={NAVY} fg={WHITE} style={{marginTop: 18}}>AINDA TÊM CÉDULA NO BOLSO</Tag>
            </Left>
          )}
        </G>
        <Footer text="Banco Central · dez/2024 (68,9%)" />
      </Shot>
    </>
  );
};

/** Render-prop com o conversor de tempo global → local do plano. */
const G: React.FC<{children: (l: (g: number) => number) => React.ReactNode}> = ({children}) => {
  const l = useLoc();
  return <>{children(l)}</>;
};
/** Some (com desfoque) a partir de `a`. */
const Out: React.FC<{a: number; children: React.ReactNode}> = ({a, children}) => {
  const t = useT();
  const k = interpolate(t, [a, a + 0.35], [1, 0], cl);
  return <div style={{opacity: k, filter: k < 1 ? `blur(${(1 - k) * 10}px)` : 'none'}}>{children}</div>;
};
/** 10 bonequinhos, 7 acendem em amarelo. */
const People: React.FC<{a: number}> = ({a}) => {
  const t = useT();
  return (
    <div style={{display: 'flex', gap: 14, marginTop: 10}}>
      {Array.from({length: 10}, (_, i) => {
        const k = ez(t, a + i * 0.06, 0.4);
        const on = i < 7 && t > a + i * 0.06;
        return (
          <svg key={i} width={62} height={96} viewBox="0 0 62 96" style={{opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
            <circle cx={31} cy={20} r={15} fill={on ? YEL : '#C9D2E8'} stroke={NAVY} strokeWidth={4} />
            <path d="M6 94 C6 52, 56 52, 56 94 Z" fill={on ? YEL : '#C9D2E8'} stroke={NAVY} strokeWidth={4} />
          </svg>
        );
      })}
    </div>
  );
};

const SFX: [string, number, number][] = [
  ['seco', A.pix + 0.2, 0.35],
  ['whoosh', A.suecia - 0.05, 0.3],
  ['swish', at('voltar atrás') - 0.1, 0.3],
  ['pulso', A.n154, 0.3],
  ['tick', A.d89 + 0.3, 0.25],
  ['whoosh', A.faz - 0.1, 0.25],
  ['ding', A.seis + 0.05, 0.25],
  ['pulso', A.n80, 0.28],
  ['pulso', A.n35, 0.28],
  ['pagina', A.numero + 0.1, 0.3],
  ['impacto', A.r319, 0.35],
  ['carimbo', A.recorde, 0.4],
  ['pulso', A.n689, 0.3],
  ['tick', at('22%,'), 0.25],
  ['ding', A.ganhou + 0.5, 0.3],
  ['tick', A.sete, 0.25],
];

export const Spoiler06Previa: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Montage />
    <Logo />
    <Captions />
    <Audio src={staticFile('spoiler06/previa_narracao.wav')} />
    {SFX.map(([f, a, v], i) => (
      <Sequence key={i} from={Math.max(0, Math.round(a * FPS))} durationInFrames={Math.round(2.5 * FPS)} name={`sfx ${f}`}>
        <Audio src={sfx(f)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
