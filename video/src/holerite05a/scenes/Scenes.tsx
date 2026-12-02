import React from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, Head, mixExpr} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {useMouth} from '../../components/LipSync';
import {SAFE} from '../../components/SafeZone';
import {C, sans, serif, serifItalic} from '../../theme';
import {ease, f, lin, shake} from '../../lib/anim';
import {D, M, T} from '../marks';
import {M as M4} from '../../holerite04b/marks';
import {CloseUp, HookText} from '../../holerite03a/scenes/Scenes';
import {L6Bilhete, L8Diretor} from '../../holerite04b/scenes/Scenes';

type P = {dur: number; start: number};
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;

/** Interior do carro à noite: para-brisa, painel e volante. */
const Car: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: '#06070D'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFC97A" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#FFC97A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1250} fill="#0E1426" />
      {[[160, 420, 140], [820, 360, 110], [520, 470, 70]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="url(#lamp)" opacity={0.55} />
      ))}
      <rect x={0} y={700} width={1080} height={550} fill="#121624" />
      <path d="M 0 1150 Q 540 1060 1080 1150 L 1080 1920 L 0 1920 Z" fill="#17171D" />
      <path d="M 0 1150 Q 540 1060 1080 1150" stroke="#2A2A33" strokeWidth={10} fill="none" />
      <circle cx={60} cy={1650} r={330} fill="none" stroke="#0C0C11" strokeWidth={60} />
      <rect x={0} y={0} width={1080} height={120} fill="#050508" />
    </svg>
    {children}
  </AbsoluteFill>
);

/** Celular do diretor no painel, com a notificação de "Amor". */
const DashPhone: React.FC<{lit: number; note: number; blur?: number; face?: number}> = ({lit, note, blur = 0, face = 0}) => (
  <div style={{position: 'absolute', left: 540 - 220, top: 330, width: 440, height: 780, borderRadius: 56, background: '#0B0B10', border: '12px solid #1E1F28', overflow: 'hidden', boxShadow: `0 0 ${160 * lit}px rgba(140,170,255,${0.45 * lit})`}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #2B3354, #121628)', opacity: lit}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: sans, color: C.cream, opacity: lit, fontSize: 120, fontWeight: 300}}>18:07</div>
    <div style={{position: 'absolute', left: 22, right: 22, top: 300, padding: 22, borderRadius: 30, background: 'rgba(245,245,250,0.92)', display: 'flex', gap: 18, alignItems: 'center', opacity: note, transform: `translateY(${(1 - note) * -40}px)`, filter: `blur(${blur}px)`}}>
      <svg width={110} height={110} style={{flexShrink: 0, borderRadius: 55, background: '#C9B8C4'}}>
        <g transform="translate(55 70) scale(0.36)" opacity={face}>
          <Head who="gerente" expr={EXPR.serious} id="avatar" />
        </g>
      </svg>
      <div style={{fontFamily: sans, color: '#111'}}>
        <div style={{fontSize: 34, fontWeight: 800}}>Amor ❤️</div>
        <div style={{fontSize: 30, fontWeight: 500, marginTop: 6}}>Conseguiu calar ela?</div>
      </div>
    </div>
  </div>
);

/* ---------- 1. Gancho: dentro do carro, o celular no painel ---------- */
export const Q1Hook: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const glow = f(4.1);
  const lit = lin(frame, [glow, glow + 6], [0, 1]);
  const z = ease(frame, [glow, f(6.8)], [1, 1.35]);
  const sh = shake(frame, f(3.0), 12, 12);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${z})`, transformOrigin: '50% 35%', filter: `brightness(${lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [0.45, 1])})`}}>
        <Car>
          <DashPhone lit={lit} note={lit} blur={16} />
        </Car>
      </AbsoluteFill>
      <HookText end={D.hookTextEnd} words={[{t: 'ME OFERECERAM', br: true}, {t: 'O DOBRO', hi: true, br: true}, {t: 'PRA FICAR CALADA.'}]} />
    </AbsoluteFill>
  );
};

/* ---------- 2. Anteriormente (cenas do EP04-B) ---------- */
export const Q2Recap: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const half = Math.round(dur * 0.45);
  const flash = lin(frame, [half - 3, half, half + 4], [0, 0.7, 0]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'sepia(0.4) saturate(0.65) brightness(0.92) contrast(1.05)'}}>
        <Sequence durationInFrames={half} layout="none">
          <Sequence from={-f(2)} layout="none">
            <L6Bilhete dur={f(M4.n4 - M4.p1)} start={M4.p1} />
          </Sequence>
        </Sequence>
        <Sequence from={half} layout="none">
          <L8Diretor dur={f(M4.n5 - M4.d1)} start={M4.d1} />
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,15,0.85) 0%, rgba(5,5,15,0) 22%)'}} />
      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top - 60}}>
        <div style={{fontFamily: sans, fontWeight: 800, fontSize: 46, letterSpacing: 10, color: C.navy, background: C.cream, padding: '12px 30px', borderRadius: 12}}>ANTERIORMENTE</div>
        <div style={{marginTop: 14, fontFamily: sans, fontWeight: 600, fontSize: 32, letterSpacing: 6, color: C.cream, opacity: 0.85}}>O HOLERITE · EP. 04</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Estacionamento vazio, o carro preto de frente. */
export const Parking: React.FC<{lights: number; dim?: number}> = ({lights, dim = 0}) => (
  <AbsoluteFill style={{background: '#070910'}}>
    <svg width={1080} height={1920}>
      <defs>
        <radialGradient id="cone" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#FFE2A8" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#FFE2A8" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="head" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="40%" stopColor="#FFF6D8" stopOpacity={0.7} />
          <stop offset="100%" stopColor="#FFF6D8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect y={820} width={1080} height={1100} fill="#14161D" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={540 + s * 420 - 6} y={260} width={12} height={620} fill="#2A2D38" />
          <path d={`M ${540 + s * 420 - 40} 270 L ${540 + s * 420 - 260} 1400 L ${540 + s * 420 + 260} 1400 L ${540 + s * 420 + 40} 270 Z`} fill="url(#cone)" />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${120 + i * 210} 900 L ${-60 + i * 300} 1920`} stroke="#3A3D48" strokeWidth={10} />
      ))}
      <g transform="translate(540 1000)">
        <path d="M -330 60 L -270 -150 Q -250 -200 -190 -205 L 190 -205 Q 250 -200 270 -150 L 330 60 Z" fill="#0A0B10" />
        <path d="M -240 -40 L -200 -180 L 200 -180 L 240 -40 Z" fill="#1A2236" />
        <rect x={-360} y={40} width={720} height={170} rx={40} fill="#0E0F15" />
        <rect x={-120} y={110} width={240} height={60} rx={10} fill="#07080B" />
        {[-1, 1].map((s) => (
          <g key={s}>
            <ellipse cx={s * 250} cy={110} rx={70} ry={34} fill="#3A3E4A" />
            <ellipse cx={s * 250} cy={110} rx={200 * lights + 1} ry={140 * lights + 1} fill="url(#head)" opacity={lights} />
          </g>
        ))}
        <rect x={-330} y={200} width={90} height={90} rx={14} fill="#050507" />
        <rect x={240} y={200} width={90} height={90} rx={14} fill="#050507" />
      </g>
    </svg>
    <AbsoluteFill style={{background: '#FFF6D8', opacity: lights * 0.18}} />
    <AbsoluteFill style={{background: '#05050F', opacity: dim}} />
  </AbsoluteFill>
);

/** Tela do gravador do celular. */
export const Recorder: React.FC<{secs: number; level: number}> = ({secs, level}) => (
  <div style={{position: 'absolute', left: 540 - 230, top: 300, width: 460, height: 820, borderRadius: 60, background: '#111118', border: '12px solid #22232F', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1C1E2B, #0C0D14)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: sans, color: C.cream}}>
      <div style={{fontSize: 34, letterSpacing: 4, opacity: 0.75}}>GRAVADOR</div>
      <div style={{fontSize: 96, fontWeight: 300, marginTop: 30}}>00:{String(Math.floor(secs)).padStart(2, '0')}</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 420, height: 160, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10}}>
      {Array.from({length: 11}).map((_, i) => (
        <div key={i} style={{width: 16, height: 14 + level * 120 * (0.3 + 0.7 * Math.abs(Math.sin(i * 1.3 + secs * 7))), borderRadius: 8, background: '#E5484D'}} />
      ))}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center'}}>
      <div style={{width: 130, height: 130, borderRadius: 65, border: '8px solid #EEE', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 56, height: 56, borderRadius: 10, background: '#E5484D'}} />
      </div>
    </div>
  </div>
);

/** Selo "● REC" no canto. */
export const Rec: React.FC<{secs: number}> = ({secs}) => (
  <div style={{position: 'absolute', right: 1080 - SAFE.right, top: SAFE.top - 40, display: 'flex', alignItems: 'center', gap: 14, fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream, background: 'rgba(0,0,0,0.5)', padding: '10px 22px', borderRadius: 14}}>
    <div style={{width: 26, height: 26, borderRadius: 13, background: '#E5484D', opacity: Math.floor(secs * 2) % 2 ? 0.25 : 1}} />
    REC {String(Math.floor(secs / 60)).padStart(2, '0')}:{String(Math.floor(secs % 60)).padStart(2, '0')}
  </div>
);

/* ---------- 3. Abertura A: o estacionamento às seis ---------- */
export const Q3AberturaA: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const badge = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 150}});
  const badgeOut = lin(frame, [70, 82], [1, 0]);
  if (frame >= r(M.gravador)) {
    const c = frame - r(M.gravador);
    const pocket = ease(frame, [dur - 24, dur], [0, 1]);
    return (
      <AbsoluteFill style={{background: '#0B0C12'}}>
        <AbsoluteFill style={{transform: `translateY(${pocket * 1300}px) scale(${1.05 + c * 0.001})`}}>
          <Recorder secs={c / 30} level={0.6} />
        </AbsoluteFill>
        <AbsoluteFill style={{background: '#000', opacity: pocket * 0.8}} />
      </AbsoluteFill>
    );
  }
  const fl = r(M.farol);
  const lights = Math.max(lin(frame, [fl, fl + 3, fl + 9], [0, 1, 0]), lin(frame, [fl + 13, fl + 16, fl + 26], [0, 1, 0.15]));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1 + frame * 0.0012})`}}>
        <Parking lights={lights} />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 30, opacity: badgeOut}}>
        <div style={{transform: `scale(${badge})`, display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(16,22,48,0.85)', border: `4px solid ${C.teal}`, borderRadius: 28, padding: '20px 32px'}}>
          <span style={{fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream, letterSpacing: 2}}>VOCÊS ESCOLHERAM</span>
          <span style={{width: 90, height: 90, borderRadius: 45, background: C.teal, color: C.navy, fontFamily: serif, fontWeight: 700, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>A</span>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 200, opacity: lin(frame, [90, 100], [0, 1])}}>
        <div style={{fontFamily: sans, fontWeight: 700, fontSize: 44, letterSpacing: 8, color: C.cream, opacity: 0.8}}>18:00 · ESTACIONAMENTO</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** O acordo de confidencialidade. */
const Acordo: React.FC<{hl1?: number; hl2?: number}> = ({hl1 = 0, hl2 = 0}) => (
  <div style={{width: 780, padding: 50, background: '#F7F3EA', borderRadius: 10, boxSizing: 'border-box', fontFamily: sans, boxShadow: '0 40px 80px rgba(0,0,0,0.55)'}}>
    <div style={{fontFamily: serif, fontWeight: 700, fontSize: 44, color: '#111', textAlign: 'center', lineHeight: 1.15}}>ACORDO DE CONFIDENCIALIDADE</div>
    <div style={{fontSize: 26, color: '#333', marginTop: 34, lineHeight: 1.55}}>
      1. A colaboradora concorda em <span style={{background: `rgba(255,201,60,${0.9 * hl1})`, padding: '0 4px'}}>retirar a denúncia</span> feita ao RH.
    </div>
    <div style={{fontSize: 26, color: '#333', marginTop: 16, lineHeight: 1.55}}>
      2. A colaboradora <span style={{background: `rgba(255,79,139,${0.85 * hl2})`, padding: '0 4px'}}>não falará sobre o assunto</span> com ninguém, por tempo indeterminado.
    </div>
    <div style={{fontSize: 26, color: '#333', marginTop: 16, lineHeight: 1.55}}>3. Em troca, a empresa reajusta o salário para R$ 7.800.</div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 60}}>
      <div style={{width: 300}}>
        <div style={{fontFamily: serifItalic, fontStyle: 'italic', fontSize: 40, color: '#1B2A6B', height: 50}}>Ricardo</div>
        <div style={{borderTop: '3px solid #333', paddingTop: 8, fontSize: 22, color: '#555'}}>Diretor</div>
      </div>
      <div style={{width: 300}}>
        <div style={{height: 50}} />
        <div style={{borderTop: '3px solid #333', paddingTop: 8, fontSize: 22, color: '#555'}}>Colaboradora</div>
      </div>
    </div>
  </div>
);

const CAR_LIGHT = '#4A3F33';

/* ---------- 4. O diretor faz a oferta ---------- */
export const Q4Diretor: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = useMouth('holerite05a/d1.mp3', frame, 0);
  const doc = spring({frame: frame - f(M.assine - start), fps, config: {damping: 15, stiffness: 120}});
  return (
    <CloseUp who="arlindo" id="q4d" expr={{...EXPR.helpful, smile: 0.2, eyeOpen: 0.85}} look={{x: -0.3, y: 0}} mouth={m} zoom={1.02 + frame * 0.0015} light={CAR_LIGHT}>
      <div style={{position: 'absolute', left: 150, top: 1500 + (1 - doc) * 500, transform: 'rotate(-4deg)'}}>
        <Acordo />
      </div>
    </CloseUp>
  );
};

/* ---------- 5. O que o acordo dizia ---------- */
export const Q5Acordo: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const hl1 = lin(frame, [r(M.retirava), r(M.retirava) + 10], [0, 1]);
  const n = r(at('nunca', start));
  const hl2 = lin(frame, [n, n + 10], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#1A1712', alignItems: 'center'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, rgba(255,220,170,0.22), rgba(0,0,0,0.7) 75%)'}} />
      <div style={{marginTop: 250, transform: `scale(${1 + frame * 0.0012}) rotate(-1deg)`}}>
        <Acordo hl1={hl1} hl2={hl2} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. "É o melhor pra todo mundo." ---------- */
export const Q6Sorriso: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const m = useMouth('holerite05a/d2.mp3', frame, 0);
  return <CloseUp who="arlindo" id="q6d" expr={{...EXPR.helpful, smile: 0.55, eyeOpen: 0.8, browRaise: 0.1}} look={{x: -0.1, y: 0}} mouth={m} zoom={1.12 + frame * 0.002} light={CAR_LIGHT} />;
};

/* ---------- 7. O celular acende no painel: "Amor" ---------- */
// centro do avatar da notificação, em coordenadas da tela
const AVATAR = {x: 320 + 12 + 22 + 22 + 55, y: 330 + 12 + 300 + 22 + 55};
export const Q7Celular: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const on = r(at('acendeu', start));
  const lit = lin(frame, [on, on + 5], [0, 1]);
  const note = spring({frame: frame - r(M.amor), fps, config: {damping: 14, stiffness: 160}});
  const zFoto = ease(frame, [r(M.foto), r(M.moura) - 6], [1, 2.4]);
  const hit = r(M.moura) - 6;
  const z = frame >= hit ? 4.2 + (frame - hit) * 0.004 : zFoto;
  const sh = shake(frame, hit, 14, 18);
  const flash = lin(frame, [hit, hit + 2, hit + 10], [0, 0.6, 0]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) translateY(${-(AVATAR.y - 620) * Math.min(1, (z - 1) / 1.4)}px) scale(${z})`, transformOrigin: `${AVATAR.x}px ${AVATAR.y}px`}}>
        <Car>
          <DashPhone lit={lit} note={note} face={lin(frame, [r(M.foto), r(M.foto) + 20], [0.35, 1])} />
        </Car>
      </AbsoluteFill>
      <AbsoluteFill style={{background: C.pink, opacity: flash, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ---------- 8. Casados / a gravação ainda rodando ---------- */
export const Q8Rec: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const recSecs = start - M.gravador + frame / 30;
  if (frame >= r(M.rec) - 6) {
    const c = frame - (r(M.rec) - 6);
    return (
      <CloseUp who="nar2" id="q8n" expr={mixExpr(EXPR.shock, EXPR.tense, lin(c, [0, 25], [0, 1]))} look={{x: 0.35, y: 0.15}} zoom={1.04 + c * 0.002} light={CAR_LIGHT}>
        <Rec secs={recSecs} />
      </CloseUp>
    );
  }
  const a = spring({frame, fps, config: {damping: 13, stiffness: 150}});
  const b = spring({frame: frame - 14, fps, config: {damping: 13, stiffness: 150}});
  const ring = spring({frame: frame - r(at('casado', start)), fps, config: {damping: 9, stiffness: 200}});
  const box = (title: string, name: string, p: number, color: string) => (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * 40}px)`, width: 560, padding: '26px 30px', borderRadius: 24, background: 'rgba(255,246,234,0.08)', border: `4px solid ${color}`, textAlign: 'center', fontFamily: sans, color: C.cream}}>
      <div style={{fontSize: 30, letterSpacing: 4, opacity: 0.8}}>{title}</div>
      <div style={{fontSize: 52, fontWeight: 800}}>{name}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#12122B', alignItems: 'center', paddingTop: 300}}>
      {box('DIRETOR', 'Ricardo', a, C.yellow)}
      <div style={{height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, transform: `scale(${ring})`}}>💍</div>
      {box('GERENTE', 'R. Moura', b, C.pink)}
    </AbsoluteFill>
  );
};

/* ---------- 9. O carro parado no escuro ---------- */
export const Q9Decidir: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const dimAt = f(M.decidirEnd - start) - 4;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1.1 + frame * 0.002})`}}>
        <Parking lights={0} dim={0.25} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#05050F', opacity: lin(frame, [dimAt, dur - 1], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- 10. Dilema ---------- */
export const Q10Dilema: React.FC<P> = ({start}) => (
  <Dilema label="O HOLERITE · EP. 05" a="Assino o acordo e a Paula volta." b="Saio do carro e levo a gravação pra justiça." aT={f(at('A', start) - start)} bT={f(at('B', start) - start)} cT={f(at('Comenta', start) - start)} />
);
