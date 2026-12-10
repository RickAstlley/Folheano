import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Globe} from './Globe';
import {
  BRoll,
  BigLine,
  Bug,
  COND,
  Cam,
  Captions,
  CiteCard,
  DarkBg,
  FPS,
  Footer,
  GRAY,
  Grain,
  HEAD,
  INK,
  Icon,
  Kicker,
  PAPER,
  RED,
  RedBox,
  SANS,
  SC,
  Shot,
  Stamp,
  Sting,
  Vignette,
  blurIn,
  cl,
  ease3,
  ez,
  mk,
  out,
  src,
  tl,
  useAt,
  usePop,
  useShot,
  useT,
} from './kit';

// Spoiler do Brasil — EP02 (bets), prévia S01–S06 (bloco 1 inteiro + entrada do bloco 2), 16:9 a 60 fps.
// Narração: public/spoiler02/previa_narracao.mp3 (scripts/build-spoiler02.mjs).
// Telas de S02 e S06 seguem os modelos do Drive (mapa-india-16x9, preco-bc-bolsa-familia-16x9), animadas.

const GREEN = '#22B573';
const BLUE = '#2F7DE1';
// O início das palavras do Scribe chega ~0,1 s atrasado: as entradas saem um pouco antes da palavra.
const LEAD = 0.1;
const useW = () => {
  const at = useAt();
  return (id: string, phrase: string, d = 0, nth = 0) => at(id, phrase, nth) - LEAD + d;
};

/** Some (1→0) no intervalo [a, a+d]. */
const gone = (t: number, a: number, d = 0.35) => out(t, a, d);

const IndiaFlag: React.FC<{w: number}> = ({w}) => {
  const h = w * (2 / 3);
  const r = h / 6;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
      <rect width={w} height={h / 3} fill="#FF9933" />
      <rect y={h / 3} width={w} height={h / 3} fill="#FFFFFF" />
      <rect y={(2 * h) / 3} width={w} height={h / 3} fill="#138808" />
      <circle cx={w / 2} cy={h / 2} r={r} fill="none" stroke="#000080" strokeWidth={r * 0.14} />
      {Array.from({length: 24}, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <line key={i} x1={w / 2} y1={h / 2} x2={w / 2 + Math.cos(a) * r} y2={h / 2 + Math.sin(a) * r} stroke="#000080" strokeWidth={r * 0.06} />;
      })}
      <circle cx={w / 2} cy={h / 2} r={r * 0.18} fill="#000080" />
    </svg>
  );
};

const Flag: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  return (
    <div
      style={{
        position: 'absolute',
        borderRadius: 10,
        overflow: 'hidden',
        border: '4px solid rgba(255,255,255,0.92)',
        boxShadow: '0 18px 40px rgba(0,0,0,0.6)',
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 10),
        transform: `translateY(${(1 - k) * 40}px) rotate(${(1 - k) * -8 + 3}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ───────────── S01 + S02 (globo) ─────────────

/** S01 — Brasil e Reino Unido acendem; S02 (1ª parte) — o globo gira até a Índia. */
const GloboAbertura: React.FC = () => {
  const t = useT();
  const w = useW();
  const br = w('S01', 'Brasil');
  const uk = w('S01', 'Reino');
  const sei = w('S01', 'E eu sei');
  const s02 = SC.S02.start;
  const naoFoi = w('S02', 'não foi');
  const agosto = w('S02', 'Em agosto');
  const india = w('S02', 'Índia');
  const populoso = w('S02', 'país mais');
  const proibiu = w('S02', 'proibiu todo');
  const jogo = w('S02', 'jogo online');
  const soAposta = w('S02', 'Não foi só');
  const seiP = usePop(sei, 12);
  // Bloco de texto 1 (S01) sai quando começa S02; bloco 2 sai quando a Índia entra.
  const o1 = gone(t, s02 - 0.05, 0.35);
  const o2 = gone(t, agosto - 0.2, 0.35);
  const footA = ez(t, 0.4, 0.6) * gone(t, s02, 0.4);
  const footB = ez(t, agosto + 0.2, 0.6);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Globe
        cx={1290}
        keys={[
          {t: 0, c: [-30, 16], s: 390},
          {t: s02 + 0.3, c: [-24, 20], s: 420},
          {t: agosto, c: [-10, 22], s: 430},
          {t: india + 0.2, c: C.IN.c, s: 560},
          {t: proibiu + 0.4, c: [80, 22], s: 1050},
        ]}
        lit={[
          {id: C.BR.id, color: GREEN, at: br - 0.1, out: agosto - 0.1},
          {id: C.UK.id, color: BLUE, at: uk - 0.1, out: agosto - 0.1},
          {id: C.IN.id, color: RED, at: india - 0.15},
        ]}
        arcs={[{from: [-47, -15], to: [-1.5, 52.5], at: uk + 0.2, d: 1.1}]}
        pins={[{c: [77.2, 28.6], label: 'NOVA DÉLHI', at: populoso}]}
        spin={0.9}
      />
      <Vignette k={0.55} />
      <Cam push={0.025}>
        {/* S01 */}
        <div style={{position: 'absolute', left: 110, top: 300, opacity: o1}}>
          <BigLine size={126} at={br + 0.4}>
            JÁ ACONTECEU
          </BigLine>
          <BigLine size={126} at={uk}>
            NO <span style={{color: BLUE}}>REINO UNIDO.</span>
          </BigLine>
          <div style={{marginTop: 34, transform: `scale(${seiP})`, transformOrigin: 'left center', opacity: Math.min(1, seiP * 2)}}>
            <span style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 58, padding: '6px 22px 0'}}>
              E EU SEI COMO <span style={{color: RED}}>TERMINA</span>
            </span>
          </div>
        </div>
        {/* S02 — o Brasil não foi o primeiro */}
        <div style={{position: 'absolute', left: 110, top: 300, opacity: o2}}>
          <Kicker at={s02 + 0.5}>O QUE QUASE NINGUÉM CONTOU</Kicker>
          <BigLine size={118} at={naoFoi - 0.5}>
            O <span style={{color: GREEN}}>BRASIL</span>
          </BigLine>
          <BigLine size={118} at={naoFoi}>
            NÃO FOI
          </BigLine>
          <BigLine size={118} at={naoFoi + 0.5}>
            O PRIMEIRO.
          </BigLine>
        </div>
        {/* S02 — Índia (modelo mapa-india-16x9) */}
        <div style={{position: 'absolute', left: 110, top: 150}}>
          <RedBox size={54} at={agosto + 0.4}>
            AGO / 2025
          </RedBox>
          <BigLine size={230} at={india} style={{marginTop: 10}}>
            ÍNDIA
          </BigLine>
          <BigLine size={44} at={populoso} font={COND} style={{fontWeight: 600, letterSpacing: 3, marginTop: -6}}>
            O PAÍS MAIS POPULOSO DO MUNDO
          </BigLine>
          <BigLine size={132} at={proibiu} color={RED} style={{marginTop: 22}}>
            PROIBIU TUDO
          </BigLine>
          <div style={{width: interpolate(ez(t, proibiu + 0.3, 0.8), [0, 1], [0, 760]), height: 7, background: RED, marginTop: 12}} />
          <BigLine size={54} at={jogo} font={COND} style={{fontWeight: 600, marginTop: 18}}>
            TODO JOGO ONLINE COM DINHEIRO
          </BigLine>
        </div>
        <Flag at={india + 0.15} style={{left: 1630, top: 190}}>
          <IndiaFlag w={170} />
        </Flag>
        <LawChip at={soAposta - 0.2} />
      </Cam>
      <div style={{opacity: footA}}>
        <Footer text="Conteúdo informativo. Não incentiva apostas." at={0} />
      </div>
      <div style={{opacity: footB}}>
        <Footer text="Fonte: Promotion and Regulation of Online Gaming Act, 2025 · Índia · 22/08/2025" at={0} />
      </div>
    </AbsoluteFill>
  );
};

/** A lei, como documento (nome oficial em inglês). */
const LawChip: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  return (
    <div
      style={{
        position: 'absolute',
        left: 1080,
        top: 720,
        width: 720,
        background: PAPER,
        color: INK,
        borderLeft: `14px solid ${RED}`,
        padding: '16px 26px 14px',
        boxShadow: '0 18px 40px rgba(0,0,0,0.6)',
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 10),
        transform: `translateX(${(1 - k) * 80}px)`,
      }}
    >
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 22, letterSpacing: 4, color: '#66666d'}}>A LEI · ÍNDIA · 22/08/2025</div>
      <div style={{fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: 32, lineHeight: 1.15, marginTop: 4}}>Promotion and Regulation of Online Gaming Act, 2025</div>
    </div>
  );
};

// ───────────── S02b — celular com os jogos riscados ─────────────

const Tile: React.FC<{label: string; icon: React.ReactNode; at: number; strike: number}> = ({label, icon, at, strike}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  const x = ez(t, strike - 0.05, 0.28);
  const hit = strike <= t ? Math.sin(Math.min(1, (t - strike) / 0.25) * Math.PI) * 10 : 0;
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 26,
        height: 150,
        padding: '0 30px',
        borderRadius: 22,
        background: `rgba(255,255,255,${0.09 - 0.05 * x})`,
        border: '2px solid rgba(255,255,255,0.16)',
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 8),
        transform: `translateY(${(1 - k) * 40 + hit}px)`,
      }}
    >
      <div style={{width: 96, height: 96, borderRadius: 22, background: x > 0.5 ? '#3a3a40' : '#5b5b63', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - 0.5 * x}}>{icon}</div>
      <div style={{fontFamily: HEAD, fontSize: 64, color: PAPER, opacity: 1 - 0.5 * x}}>{label}</div>
      <svg width={420} height={150} viewBox="0 0 420 150" style={{position: 'absolute', left: 10, top: 0}}>
        <path d={`M 20 128 L ${20 + 380 * x} ${128 - 106 * x}`} stroke={RED} strokeWidth={14} strokeLinecap="round" />
        <path d={`M 20 22 L ${20 + 380 * ez(t, strike + 0.1, 0.28)} ${22 + 106 * ez(t, strike + 0.1, 0.28)}`} stroke={RED} strokeWidth={14} strokeLinecap="round" />
      </svg>
    </div>
  );
};

const Card: React.FC<{suit: string; color: string; rot?: number; dx?: number}> = ({suit, color, rot = 0, dx = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: 26 + dx,
      top: 16,
      width: 42,
      height: 60,
      borderRadius: 6,
      background: '#fff',
      transform: `rotate(${rot}deg)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 34,
      color,
      boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
    }}
  >
    {suit}
  </div>
);

const Celular: React.FC = () => {
  const t = useT();
  const w = useW();
  const tudo = w('S02', 'Foi tudo');
  const fan = w('S02', 'fantasia');
  const pok = w('S02', 'pôquer');
  const rum = w('S02', 'rummy');
  const ph = ez(t, 0, 0.8);
  return (
    <AbsoluteFill>
      <BRoll file="v06-maos-celular.mp4" len={15} dim={0.28} sat={0.5} blur={3} seed={6} />
      <Vignette k={0.8} />
      <Cam>
        <div style={{position: 'absolute', left: 120, top: 330}}>
          <Kicker at={0.05}>NÃO FOI SÓ APOSTA</Kicker>
          <BigLine size={170} at={tudo}>
            FOI <span style={{color: RED}}>TUDO.</span>
          </BigLine>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 1080,
            top: 80,
            width: 560,
            height: 920,
            borderRadius: 64,
            background: '#0c0c0e',
            border: '10px solid #2b2b31',
            boxShadow: '0 50px 120px rgba(0,0,0,0.8), inset 0 0 0 2px rgba(255,255,255,0.08)',
            opacity: Math.min(1, ph * 1.3),
            filter: blurIn(ph, 12),
            transform: `translateY(${(1 - ph) * 120}px) rotate(${(1 - ph) * 6 + 2}deg)`,
            padding: '110px 34px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: 30,
          }}
        >
          <div style={{position: 'absolute', left: 210, top: 30, width: 120, height: 30, borderRadius: 16, background: '#000'}} />
          <div style={{position: 'absolute', left: 40, top: 60, fontFamily: COND, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: GRAY}}>JOGOS ONLINE · ÍNDIA</div>
          <Tile label="FANTASIA" at={0.25} strike={fan} icon={<Icon name="pessoa" size={66} />} />
          <Tile
            label="PÔQUER"
            at={0.4}
            strike={pok}
            icon={
              <div style={{position: 'relative', width: 96, height: 96}}>
                <Card suit="♠" color="#111" rot={-8} />
              </div>
            }
          />
          <Tile
            label="RUMMY"
            at={0.55}
            strike={rum}
            icon={
              <div style={{position: 'relative', width: 96, height: 96}}>
                <Card suit="♥" color={RED} rot={-14} dx={-10} />
                <Card suit="♣" color="#111" rot={10} dx={10} />
              </div>
            }
          />
        </div>
      </Cam>
      <Footer text="Fonte: Promotion and Regulation of Online Gaming Act, 2025 · Índia · 22/08/2025" at={0} />
    </AbsoluteFill>
  );
};

// ───────────── S02c — quem a lei pune ─────────────

const QuemPune: React.FC = () => {
  const t = useT();
  const w = useW();
  const naoPune = w('S02', 'não pune');
  const joga = w('S02', 'joga');
  const pune = w('S02', 'Pune quem');
  const items: [string, number][] = [
    ['QUEM OFERECE', w('S02', 'oferece')],
    ['QUEM ANUNCIA', w('S02', 'anuncia')],
    ['QUEM RECEBE O PAGAMENTO', w('S02', 'recebe')],
  ];
  const left = ez(t, 0, 0.7);
  const ok = usePop(joga, 12);
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a1416" />
      <AbsoluteFill style={{opacity: 0.35}}>
        <Globe cx={960} cy={560} keys={[{t: 0, c: C.IN.c, s: 1300}]} lit={[{id: C.IN.id, color: RED, at: -1}]} spin={0.6} />
      </AbsoluteFill>
      <Vignette k={0.8} />
      <Cam>
        <div style={{position: 'absolute', left: 110, top: 170, width: 640, opacity: Math.min(1, left * 1.3), filter: blurIn(left, 10)}}>
          <Kicker at={0}>A LEI DA ÍNDIA</Kicker>
          <BigLine size={96} at={naoPune}>
            NÃO PUNE
          </BigLine>
          <BigLine size={96} at={joga} color={GRAY}>
            QUEM JOGA
          </BigLine>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 28, transform: `scale(${ok})`, transformOrigin: 'left center', opacity: Math.min(1, ok * 2)}}>
            <div style={{width: 120, height: 120, borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '3px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name="pessoa" size={84} color={GRAY} />
            </div>
            <div style={{fontFamily: COND, fontWeight: 600, fontSize: 34, letterSpacing: 3, color: GRAY}}>O JOGADOR NÃO É O ALVO</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 860, top: 170, width: 960}}>
          <BigLine size={120} at={pune} color={RED}>
            PUNE:
          </BigLine>
          {items.map(([txt, a], i) => (
            <PuneItem key={txt} at={a} txt={txt} i={i} />
          ))}
        </div>
      </Cam>
      <Footer text="Fonte: Promotion and Regulation of Online Gaming Act, 2025 · Índia · 22/08/2025" at={0} />
    </AbsoluteFill>
  );
};

const PuneItem: React.FC<{at: number; txt: string; i: number}> = ({at, txt, i}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 26, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateX(${(1 - k) * 80}px)`}}>
      <Stamp at={at + 0.15} size={44} rot={-6 + i * 3}>
        PUNIDO
      </Stamp>
      <div style={{fontFamily: HEAD, fontSize: 74, color: PAPER, lineHeight: 1.05, textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>{txt}</div>
    </div>
  );
};

// ───────────── S03 — 79 → 0 em 30 dias ─────────────

const Calendario: React.FC<{a: number; b: number}> = ({a, b}) => {
  const t = useT();
  const k = interpolate(t, [a, b], [0, 30], {...cl, easing: (x) => x * x * (3 - 2 * x)});
  const n = Math.floor(k);
  const f = k - n;
  const day = (d: number) => {
    const dt = new Date(Date.UTC(2026, 8, 25 + d));
    return {d: dt.getUTCDate(), m: ['SET', 'OUT'][dt.getUTCMonth() - 8] ?? 'OUT'};
  };
  const cur = day(n);
  const nxt = day(Math.min(30, n + 1));
  const Page: React.FC<{d: {d: number; m: string}; style?: React.CSSProperties}> = ({d, style}) => (
    <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: 18, overflow: 'hidden', ...style}}>
      <div style={{height: 96, background: RED, color: '#fff', fontFamily: HEAD, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: 4}}>{d.m} 2026</div>
      <div style={{fontFamily: HEAD, fontSize: 230, color: INK, textAlign: 'center', lineHeight: 1.25}}>{d.d}</div>
    </div>
  );
  const ent = ez(t, a - 1.2, 0.7);
  return (
    <div
      style={{
        position: 'absolute',
        left: 1180,
        top: 170,
        width: 420,
        height: 470,
        perspective: 1400,
        opacity: Math.min(1, ent * 1.3),
        filter: blurIn(ent, 10),
        transform: `translateY(${(1 - ent) * 60}px) rotate(3deg)`,
        boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
        borderRadius: 18,
      }}
    >
      <Page d={n < 30 ? nxt : cur} />
      {n < 30 && <Page d={cur} style={{transformOrigin: '50% 0%', transform: `rotateX(${f * 100}deg)`, opacity: 1 - f * 0.6}} />}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -86, textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: GRAY}}>25/09 → 25/10</div>
    </div>
  );
};

const SetentaENove: React.FC = () => {
  const t = useT();
  const w = useW();
  const {dur} = useShot();
  const aqui = w('S03', 'aqui no');
  const n79 = w('S03', 'Setenta');
  const vir = w('S03', 'viraram');
  const zero = w('S03', 'zero');
  const dias = w('S03', 'em trinta');
  const v = Math.round(interpolate(t, [vir, zero + 0.05], [79, 0], {...cl, easing: (x) => x * x}));
  const hit = zero <= t ? spring({frame: Math.round((t - zero) * FPS), fps: FPS, config: {damping: 9, stiffness: 240, mass: 0.6}}) : 0;
  const shake = t > zero && t < zero + 0.35 ? Math.sin((t - zero) * 80) * 10 * (1 - (t - zero) / 0.35) : 0;
  const o1 = gone(t, n79 - 0.35, 0.3);
  const big = ez(t, n79, 0.6);
  return (
    <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.3}px)`}}>
      <DarkBg tint="#14241a" />
      <AbsoluteFill style={{opacity: 0.55 - 0.3 * big}}>
        <Globe cx={1300} keys={[{t: 0, c: C.IN.c, s: 900}, {t: 1.6, c: C.BR.c, s: 520}, {t: dur, c: [-50, -12], s: 600}]} lit={[{id: C.IN.id, color: RED, at: -1, out: 0.2}, {id: C.BR.id, color: GREEN, at: aqui}]} spin={0.8} />
      </AbsoluteFill>
      <Vignette k={0.8} />
      <Cam>
        <div style={{position: 'absolute', left: 110, top: 330, opacity: o1}}>
          <Kicker at={0.1}>ANTES DO FINAL…</Kicker>
          <BigLine size={140} at={aqui - 0.3}>
            AQUI NO <span style={{color: GREEN}}>BRASIL</span>
          </BigLine>
        </div>
        <div style={{position: 'absolute', left: 110, top: 110, opacity: Math.min(1, big * 1.3), filter: blurIn(big, 14), transform: `translateY(${(1 - big) * 60}px)`}}>
          <div style={{fontFamily: HEAD, fontSize: 380, lineHeight: 1, color: v === 0 ? PAPER : RED, transform: `scale(${1 + 0.12 * (1 - hit) * (t > zero ? 1 : 0)})`, transformOrigin: 'left center', textShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
            {v}
          </div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 46, letterSpacing: 4, color: PAPER, marginTop: -10}}>EMPRESAS AUTORIZADAS</div>
        </div>
        <Calendario a={dias} b={dias + 1.1} />
        <div style={{position: 'absolute', left: 110, top: 690}}>
          <RedBox size={72} at={dias + 0.2}>
            79 → 0 EM 30 DIAS
          </RedBox>
        </div>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026 · 25/09/2026 (autorizações extintas em 25/10/2026)" at={n79} />
    </AbsoluteFill>
  );
};

// ───────────── S04 — a proibição ─────────────

const Proibicao: React.FC = () => {
  const t = useT();
  const w = useW();
  const op = w('S04', 'Operar');
  const items: [string, number][] = [
    ['OPERAR', op],
    ['OFERECER', w('S04', 'oferecer')],
    ['INTERMEDIAR', w('S04', 'intermediar')],
    ['PROPAGANDA', w('S04', 'fazer propaganda') + 0.35],
  ];
  const tudo = w('S04', 'Tudo');
  const up = ez(t, op - 0.5, 0.8);
  const td = usePop(tudo, 10);
  return (
    <AbsoluteFill>
      <BRoll file="v05-congresso.mp4" len={11.1} dim={0.34} sat={0.6} seed={5} />
      <Vignette k={0.8} />
      <Cam>
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${-up * 120}px, ${-up * 70}px) scale(${1 - 0.32 * up})`, transformOrigin: '160px 140px'}}>
          <CiteCard source="DIÁRIO OFICIAL DA UNIÃO" date="25/09/2026" headline="MP 1.394 proíbe as apostas de quota fixa em todo o país" at={0.05} w={1080} style={{left: 160, top: 150}} note="RESUMO DO CANAL — NÃO É PRINT" />
        </div>
        <div style={{position: 'absolute', left: 110, top: 470, width: 1700, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26}}>
          {items.map(([txt, a], i) => (
            <Proibido key={txt} txt={txt} at={a} i={i} />
          ))}
        </div>
        <div style={{position: 'absolute', right: 130, top: 130, transform: `scale(${td}) rotate(${(1 - td) * 14 - 4}deg)`, opacity: Math.min(1, td * 2)}}>
          <div style={{fontFamily: HEAD, fontSize: 200, color: RED, lineHeight: 1, textShadow: '0 16px 40px rgba(0,0,0,0.7)'}}>TUDO.</div>
        </div>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026 · 25/09/2026" at={0.3} />
    </AbsoluteFill>
  );
};

const Proibido: React.FC<{txt: string; at: number; i: number}> = ({txt, at, i}) => {
  const t = useT();
  const k = ez(t, at - 0.05, 0.6);
  return (
    <div
      style={{
        position: 'relative',
        height: 230,
        borderRadius: 16,
        background: 'linear-gradient(180deg, #1C1C20, #141417)',
        border: '3px solid rgba(255,255,255,0.12)',
        borderTop: `10px solid ${RED}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 10),
        transform: `translateY(${(1 - k) * 70}px)`,
        boxShadow: '0 30px 60px rgba(0,0,0,0.55)',
      }}
    >
      <div style={{fontFamily: HEAD, fontSize: txt.length > 9 ? 62 : 72, color: PAPER}}>{txt}</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -26, display: 'flex', justifyContent: 'center'}}>
        <Stamp at={at + 0.18} size={46} rot={-8 + (i % 2) * 6}>
          PROIBIDO
        </Stamp>
      </div>
    </div>
  );
};

// ───────────── S05 — Reino Unido limitou ─────────────

const GloboUK: React.FC = () => {
  const t = useT();
  const w = useW();
  const ru = w('S05', 'Reino');
  const nao = w('S05', 'Não proibiram');
  const lim = w('S05', 'limitaram');
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Globe cx={1300} keys={[{t: 0, c: [-40, -5], s: 560}, {t: 1.4, c: C.UK.c, s: 700}, {t: 6, c: [-1, 54.5], s: 900}]} lit={[{id: C.BR.id, color: GREEN, at: -1, out: 0.6}, {id: C.UK.id, color: BLUE, at: ru}]} pins={[{c: [-0.12, 51.5], label: 'LONDRES', at: ru + 0.8}]} spin={0.5} />
      <Vignette k={0.6} />
      <Cam>
        <div style={{position: 'absolute', left: 110, top: 280}}>
          <Kicker at={ru}>NO REINO UNIDO</Kicker>
          <BigLine size={140} at={nao}>
            NÃO PROIBIRAM.
          </BigLine>
          <div style={{marginTop: 22}}>
            <RedBox size={140} at={lim}>
              LIMITARAM.
            </RedBox>
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const TarjaUK: React.FC = () => {
  const t = useT();
  const w = useW();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const spoil = w('S05', 'spoiler');
  const tarja = w('S05', 'tarja');
  const frente = w('S05', 'só sai');
  const card = ez(t, 0, 0.8);
  const hit = spring({frame: frame - Math.round(spoil * fps), fps, config: {damping: 9, stiffness: 260, mass: 0.6}});
  const since = t - spoil;
  const slamShake = since > 0 && since < 0.45 ? Math.sin(since * 90) * 14 * (1 - since / 0.45) : 0;
  const flash = since > 0 ? interpolate(since, [0, 0.1, 0.4], [0, 0.45, 0], cl) : 0;
  const wob = t > tarja ? Math.sin((t - tarja) * 22) * 2.5 * Math.exp(-(t - tarja) * 3) : 0;
  // Atrás da tarja só interrogações (nem dígito, nem sinal: nada que sugira o valor).
  const pulse = 0.75 + 0.25 * Math.sin(t * 5);
  return (
    <AbsoluteFill style={{transform: `translate(${slamShake}px, ${slamShake * 0.4}px)`}}>
      <BRoll file="v10-londres-rua.mp4" len={10.88} dim={0.3} sat={0.55} blur={2} seed={10} rate={0.9} />
      <Vignette k={0.85} />
      <Cam>
        <div
          style={{
            position: 'absolute',
            left: 360,
            top: 150,
            width: 1200,
            height: 560,
            borderRadius: 16,
            background: 'linear-gradient(180deg, #1C1C20, #141417)',
            border: '3px solid rgba(255,255,255,0.12)',
            borderTop: `12px solid ${RED}`,
            boxShadow: '0 50px 100px rgba(0,0,0,0.7)',
            opacity: Math.min(1, card * 1.3),
            filter: blurIn(card, 12),
            transform: `translateY(${(1 - card) * 80}px)`,
            padding: '44px 60px',
          }}
        >
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, letterSpacing: 5, color: GRAY}}>REINO UNIDO · 1 ANO DEPOIS DO LIMITE</div>
          <div style={{fontFamily: HEAD, fontSize: 82, color: PAPER, lineHeight: 1.05, marginTop: 8}}>RECEITA DOS CAÇA-NÍQUEIS ONLINE</div>
          <div style={{fontFamily: HEAD, fontSize: 250, color: RED, lineHeight: 1, marginTop: 20, letterSpacing: 6, opacity: pulse}}>??,?%</div>
        </div>
        <Img
          src={src('tarja-spoiler.png')}
          style={{
            position: 'absolute',
            left: 380,
            top: 380,
            width: 1180,
            transform: `scale(${interpolate(hit, [0, 1], [1.9, 1])}) rotate(${interpolate(hit, [0, 1], [-14, -4]) + wob}deg)`,
            opacity: t < spoil ? 0 : Math.min(1, hit * 3),
            filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.75))',
          }}
        />
        <div style={{position: 'absolute', left: 0, right: 0, top: 750, display: 'flex', justifyContent: 'center'}}>
          <Kicker at={frente} color={PAPER} style={{fontSize: 44}}>
            SÓ SAI LÁ NA FRENTE
          </Kicker>
        </div>
      </Cam>
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <Footer text="Dado da Gambling Commission · revelado mais à frente no episódio" at={0.4} />
    </AbsoluteFill>
  );
};

// ───────────── S06 — o preço (modelo preco-bc-bolsa-familia-16x9) ─────────────

const PixRecibo: React.FC<{at: number; leave: number}> = ({at, leave}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  const o = gone(t, leave, 0.35);
  return (
    <div
      style={{
        position: 'absolute',
        left: 1180,
        top: 150,
        width: 560,
        background: PAPER,
        borderRadius: 20,
        padding: '34px 40px 40px',
        boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
        opacity: Math.min(1, k * 1.3) * o,
        filter: blurIn(k, 12),
        transform: `translateY(${(1 - k) * 90}px) rotate(${3 - (1 - k) * 6}deg)`,
        color: INK,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 58, height: 58, borderRadius: 29, background: '#1e9e7a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 34}}>✓</div>
        <div style={{fontFamily: COND, fontWeight: 700, fontSize: 36, letterSpacing: 1}}>Transferência Pix enviada</div>
      </div>
      <div style={{height: 2, background: '#d6d2ca', margin: '26px 0'}} />
      {[
        ['Para', 'CASA DE APOSTA'],
        ['Valor', 'R$ •••,••'],
        ['Data', '08/2024'],
      ].map(([a, b]) => (
        <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontFamily: COND, fontSize: 34, marginTop: 14}}>
          <span style={{color: '#77777e', fontWeight: 500}}>{a}</span>
          <span style={{fontWeight: 700}}>{b}</span>
        </div>
      ))}
      <div style={{marginTop: 26, fontFamily: COND, fontWeight: 500, fontSize: 20, letterSpacing: 3, color: '#99999f'}}>COMPROVANTE ILUSTRATIVO</div>
    </div>
  );
};

const Pessoas: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  return (
    <div style={{display: 'flex', gap: 14}}>
      {Array.from({length: 10}, (_, i) => {
        const k = ez(t, at + i * 0.06, 0.45);
        const on = i < 7 && t >= at + 0.5 + i * 0.12;
        return (
          <div key={i} style={{opacity: Math.min(1, k * 1.3), transform: `translateY(${(1 - k) * 30}px) scale(${on ? 1.08 : 1})`, filter: on ? 'drop-shadow(0 0 12px rgba(227,22,29,0.8))' : 'none'}}>
            <Icon name="pessoa" size={66} color={on ? RED : 'rgba(255,255,255,0.35)'} />
          </div>
        );
      })}
    </div>
  );
};

const Preco: React.FC = () => {
  const t = useT();
  const w = useW();
  const ago = w('S06', 'Em agosto');
  const cinco = w('S06', 'cinco milhões');
  const bolsa = w('S06', 'Bolsa');
  const mand = w('S06', 'mandaram');
  const tres = w('S06', 'três bilhões');
  const med = w('S06', 'mediana');
  const sete = w('S06', 'sete');
  const o1 = gone(t, tres - 0.35, 0.35);
  const dimK = ez(t, tres - 0.3, 0.8);
  const big = usePop(tres, 12);
  const rule = ez(t, tres + 0.7, 0.9);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - 0.65 * dimK}}>
        <BRoll file="v06-maos-celular.mp4" len={15} from={4} dim={0.36} sat={0.6} seed={16} blur={dimK * 6} />
      </AbsoluteFill>
      <Vignette k={0.8} />
      <Cam>
        <div style={{position: 'absolute', left: 110, top: 250, opacity: o1}}>
          <Kicker at={ago}>AGOSTO DE 2024 · BANCO CENTRAL</Kicker>
          <BigLine size={170} at={cinco} color={PAPER}>
            5 MILHÕES
          </BigLine>
          <BigLine size={70} at={bolsa - 0.3} font={COND} style={{fontWeight: 600, letterSpacing: 2}}>
            DE BENEFICIÁRIOS DO BOLSA FAMÍLIA
          </BigLine>
        </div>
        <PixRecibo at={mand - 0.2} leave={tres - 0.35} />
        {/* modelo: R$ 3 bi gigante + linhas */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}>
          <div style={{fontFamily: HEAD, fontSize: 290, lineHeight: 1, color: RED, transform: `scale(${0.7 + 0.3 * big})`, opacity: Math.min(1, big * 2), textShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>R$ 3 BI</div>
          <BigLine size={56} at={tres + 0.45} font={COND} style={{fontWeight: 700, letterSpacing: 2, marginTop: 6}}>
            EM UM MÊS · 5 MI DE BENEFICIÁRIOS
          </BigLine>
          <div style={{margin: '22px auto 0', width: interpolate(rule, [0, 1], [0, 1500]), height: 6, background: RED}} />
          <BigLine size={64} at={med} style={{marginTop: 26}}>
            R$ 100/MÊS <span style={{color: GRAY}}>(MEDIANA)</span>
          </BigLine>
          <BigLine size={64} at={sete} style={{marginTop: 10}}>
            <span style={{color: RED}}>7 EM CADA 10</span>: CHEFES DE FAMÍLIA
          </BigLine>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center'}}>
          {t > sete - 0.2 && <Pessoas at={sete} />}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', fontFamily: COND, fontWeight: 500, fontSize: 30, letterSpacing: 3, color: GRAY, opacity: ez(t, tres + 1.2, 0.7)}}>
          TRANSFERÊNCIAS POR PIX — DADOS PRELIMINARES DO BC
        </div>
      </Cam>
      <Footer text="Fonte: Banco Central, Estudo Especial 119/2024 · ago/2024" at={ago} />
    </AbsoluteFill>
  );
};

// ───────────── montagem ─────────────

const W0 = (id: string, phrase: string) => mk(id, phrase) - LEAD;
const STING = tl.stings[0];
type ShotDef = {name: string; C: React.FC; from: number; to: number; fadeIn?: number; fadeOut?: boolean};
const X = 0.35; // sobreposição na troca
const b1 = W0('S02', 'Foi tudo') - 0.12;
const b2 = W0('S02', 'E a lei') - 0.12;
const b3 = SC.S03.start - 0.05;
const b4 = SC.S04.start - 0.05;
const b5 = SC.S05.start - 0.05;
const b6 = W0('S05', 'E tem um') - 0.15;
export const SHOTS: ShotDef[] = [
  {name: 'S01–S02 globo', C: GloboAbertura, from: 0, to: b1 + X, fadeIn: 0, fadeOut: true},
  {name: 'S02 celular', C: Celular, from: b1, to: b2 + X, fadeOut: true},
  {name: 'S02 quem pune', C: QuemPune, from: b2, to: b3 + X, fadeOut: true},
  {name: 'S03 79→0', C: SetentaENove, from: b3, to: b4 + X, fadeOut: true},
  {name: 'S04 proibição', C: Proibicao, from: b4, to: b5 + X, fadeOut: true},
  {name: 'S05 globo RU', C: GloboUK, from: b5, to: b6 + X, fadeOut: true},
  {name: 'S05 tarja', C: TarjaUK, from: b6, to: STING.from + 0.35},
  {name: 'S06 preço', C: Preco, from: STING.to - 0.3, to: tl.end + 0.5, fadeIn: 0},
];

// Efeitos: [arquivo, tempo absoluto (s), volume]. Sem trilha.
const A = (id: string, phrase: string, d = 0) => W0(id, phrase) + d;
export const SFX: [string, number, number][] = [
  ['tick', A('S01', 'Brasil'), 0.28],
  ['tick', A('S01', 'Reino'), 0.28],
  ['swish', A('S01', 'Reino', 0.2), 0.22],
  ['carimbo', A('S01', 'E eu sei'), 0.35],
  ['swish', SC.S02.start + 0.4, 0.2],
  ['whoosh', A('S02', 'Em agosto', -0.1), 0.25],
  ['tick', A('S02', 'Em agosto', 0.4), 0.28],
  ['impacto', A('S02', 'Índia'), 0.4],
  ['carimbo', A('S02', 'proibiu todo'), 0.42],
  ['swish', A('S02', 'Não foi só', -0.2), 0.24],
  ['swish', b1 + 0.05, 0.26],
  ['risco', A('S02', 'fantasia'), 0.4],
  ['risco', A('S02', 'pôquer'), 0.4],
  ['risco', A('S02', 'rummy'), 0.4],
  ['tick', A('S02', 'joga'), 0.3],
  ...(['oferece', 'anuncia', 'recebe'] as const).map((p) => ['carimbo', A('S02', p, 0.15), 0.42] as [string, number, number]),
  ['swish', b3 + 0.05, 0.24],
  ['impacto', A('S03', 'Setenta'), 0.32],
  ...Array.from({length: 8}, (_, i) => ['pulso', A('S03', 'viraram') + i * 0.08, 0.16] as [string, number, number]),
  ['seco', A('S03', 'zero', 0.05), 0.7],
  ...Array.from({length: 6}, (_, i) => ['pagina', A('S03', 'em trinta') + i * 0.18, 0.22] as [string, number, number]),
  ['swish', b4 + 0.08, 0.26],
  ...(['Operar', 'oferecer', 'intermediar'] as const).map((p) => ['carimbo', A('S04', p, 0.18), 0.45] as [string, number, number]),
  ['carimbo', A('S04', 'fazer propaganda', 0.53), 0.45],
  ['impacto', A('S04', 'Tudo'), 0.5],
  ['whoosh', b5 + 0.02, 0.22],
  ['tick', A('S05', 'Reino'), 0.28],
  ['carimbo', A('S05', 'limitaram'), 0.4],
  ['swish', b6 + 0.05, 0.26],
  ['impacto', A('S05', 'spoiler'), 0.65],
  ['whoosh', STING.from - 0.12, 0.45],
  ['tick', A('S06', 'Em agosto'), 0.26],
  ['swish', A('S06', 'mandaram', -0.2), 0.28],
  ['impacto', A('S06', 'três bilhões'), 0.45],
  ['tick', A('S06', 'mediana'), 0.3],
  ...Array.from({length: 7}, (_, i) => ['pulso', A('S06', 'sete', 0.5) + i * 0.12, 0.22] as [string, number, number]),
];

// Prévia pedida: só o primeiro minuto (bloco 1 inteiro). Termina logo depois de "lá na frente", com fade.
export const PREVIA_END = +(SC.S05.end + 0.7).toFixed(3);
export const previaFrames = Math.ceil(PREVIA_END * FPS);

export const Spoiler02Previa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const endFade = interpolate(t, [PREVIA_END - 0.45, PREVIA_END - 0.05], [0, 1], cl);
  const fixedO = interpolate(t, [0.3, 0.9], [0, 1], cl) * (t > STING.from - 0.05 && t < STING.to ? 0 : 1);
  return (
    <AbsoluteFill style={{background: INK}}>
      {SHOTS.map((s) => (
        <Shot key={s.name} name={s.name} from={s.from} to={s.to} fadeIn={s.fadeIn ?? 0.3} fadeOut={s.fadeOut}>
          <s.C />
        </Shot>
      ))}
      <AbsoluteFill style={{opacity: fixedO}}>
        <Bug />
      </AbsoluteFill>
      <Captions hide={[[STING.from - 0.05, STING.to]]} />
      <Shot name="Vinheta 2" from={STING.from - 0.05} to={STING.to} fadeIn={0}>
        <Sting n={STING.n} title={STING.title} dur={STING.to - STING.from + 0.05} />
      </Shot>
      <Grain />
      <AbsoluteFill style={{background: '#000', opacity: endFade}} />
      <Audio src={staticFile('spoiler02/previa_narracao.mp3')} />
      {SFX.map(([f, at, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3.2 * FPS)} name={`sfx ${f}`}>
          <Audio src={staticFile(`spoiler02/sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
