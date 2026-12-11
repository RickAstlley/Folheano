import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, Expr, Person} from '../components/Characters';
import {Dilema} from '../components/Dilema';
import {Grain, Vignette} from '../components/Overlays';
import {SAFE, SafeZoneOverlay} from '../components/SafeZone';
import {C, sans, serifItalic} from '../theme';
import {ease, f, lin, rand, shake} from '../lib/anim';
import timeline from './timeline.json';

/* Conversas 03 · O número da minha mãe. Mesmo formato das Conversas (personagem em cima, celular embaixo),
   com os ganchos de Faltam 9 dias: cortes secos, 1 s de preto antes das viradas, contagem, bateria que cai. */

type Ev = {
  kind: string; from?: string; chat?: string; name?: string; text?: string; switch?: boolean; stick?: boolean;
  scene?: string; expr?: string; bomb?: boolean; photo?: string; flash?: boolean; glitch?: boolean; relief?: boolean;
  typing?: string; juju?: boolean; countdown?: boolean; audio?: string;
  start: number; typingStart?: number; typingDur?: number; audioDur?: number; audioStart?: number; deleteAt?: number;
  aT?: number; bT?: number; cT?: number;
};
const EVENTS = timeline.events as Ev[];
const TOP_H = 720;
const ME = 'ju';
const find = (pred: (e: Ev) => boolean) => EVENTS.find(pred)!;
const END = find((e) => e.kind === 'end');
const HOOK = EVENTS[0];
const FIRST = EVENTS[1];
const DOOR = find((e) => e.kind === 'door');
const LIAR = find((e) => e.audio === 'mentindo');
const JUJU = find((e) => !!e.juju);
const RELIEF_A = find((e) => e.audio === 'p1').start;
const RELIEF_B = find((e) => e.audio === 'p2').start;
const BLACKS = EVENTS.filter((e) => e.kind === 'black').map((e) => e.start);
const NOTIFIES = EVENTS.filter((e) => e.kind === 'notify');
const inBlack = (t: number) => BLACKS.some((b) => t >= b && t < b + 1);

// Viradas: depois de cada preto entra pancada + clarão + glitch; as marcadas com glitch também tremem
const AFTER_BLACK = BLACKS.map((b) => b + 1);
const BOMBS = EVENTS.filter((e) => (e.kind === 'msg' || e.kind === 'deleted') && e.bomb).map((e) => e.start);
const GLITCH = [...AFTER_BLACK, ...EVENTS.filter((e) => e.glitch).map((e) => e.start), ...EVENTS.filter((e) => e.kind === 'deleted').map((e) => e.deleteAt!), DOOR.start];
const FLASH = [...AFTER_BLACK, FIRST.start, ...EVENTS.filter((e) => e.flash).map((e) => e.start)];

const EXPRS: Record<string, Expr> = {
  ...EXPR,
  fake: {...EXPR.worried, smile: 0.5, browAngle: 0.6},
  determined: {...EXPR.tense, browAngle: -0.6, smile: -0.25, eyeOpen: 1.05},
};

/* ---------- Relógio, contagem e bateria (sempre coerentes) ---------- */
// 23:56 no começo, meia-noite quando batem na porta
const minuteAt = (t: number) => (t >= DOOR.start ? 60 : Math.min(59, 56 + Math.floor((4 * t) / DOOR.start)));
const clockAt = (t: number) => (minuteAt(t) >= 60 ? '00:00' : `23:${minuteAt(t)}`);
// 9% no começo, cai um ponto por vez até 1% quando ela diz "um por cento"
const batteryAt = (t: number) => Math.max(1, 9 - Math.floor((8 * t) / LIAR.start));

/* ---------- Estado ---------- */
const sceneAt = (t: number) => {
  let cur: Ev | undefined;
  for (const e of EVENTS) if (e.scene && (e.typingStart ?? e.start) <= t) cur = e;
  return cur;
};
const CHAT_CHANGES = EVENTS.filter((e) => e.kind === 'switch' || (e.kind === 'notify' && e.switch)).map((e) => ({at: e.start + (e.kind === 'notify' ? 0.9 : 0), chat: e.chat!}));
const chatAt = (t: number) => {
  let c = 'mae';
  for (const ch of CHAT_CHANGES) if (t >= ch.at) c = ch.chat;
  return c;
};

const CHATS: Record<string, {name: string; avatar: string; color: string}> = {
  mae: {name: 'Mãe 🌷', avatar: '🌷', color: '#F2B8C6'},
  pai: {name: 'Pai', avatar: 'P', color: '#8FA4C8'},
};

/* ---------- Cenas de cima ---------- */
/** Balão de pensamento à esquerda da cabeça (nunca cobre o rosto); as bolinhas saem do lado direito, em direção a ela. */
const ThoughtBubble: React.FC<{text: string; p: number; x: number; y: number; frame: number}> = ({text, p, x, y, frame}) => (
  <div style={{position: 'absolute', left: x, top: y + Math.sin(frame / 12) * 4, width: 430, transform: `scale(${p})`, transformOrigin: '100% 40%', opacity: Math.min(1, p * 2)}}>
    <div style={{background: '#FFF6EA', borderRadius: 48, padding: '22px 32px', fontFamily: serifItalic, fontStyle: 'italic', fontWeight: 600, fontSize: 44, lineHeight: 1.12, color: C.navy, boxShadow: '0 12px 40px rgba(0,0,0,0.55)', textAlign: 'center'}}>{text}</div>
    <div style={{position: 'absolute', right: -30, top: 34, width: 26, height: 26, borderRadius: 13, background: '#FFF6EA', boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}} />
    <div style={{position: 'absolute', right: -58, top: 18, width: 15, height: 15, borderRadius: 8, background: '#FFF6EA', boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}} />
  </div>
);

/** Porta do quarto: a fresta de luz embaixo está lá desde o começo. No fim, aparecem duas sombras de pés. */
const Door: React.FC<{x: number; y: number; w: number; h: number; t: number; frame: number}> = ({x, y, w, h, t, frame}) => {
  const feet = t >= DOOR.start - 0.05;
  const knock = DOOR.start;
  const k = [0, 0.3, 0.6].some((d) => t >= knock + d && t < knock + d + 0.08) ? (rand(frame) - 0.5) * 8 : 0;
  return (
    <g transform={`translate(${x + k} ${y})`}>
      <rect x={-14} y={-14} width={w + 28} height={h + 14} fill="#3C3046" />
      <rect width={w} height={h} fill="#2A2232" />
      <rect x={w * 0.12} y={h * 0.08} width={w * 0.76} height={h * 0.36} fill="none" stroke="#3A3044" strokeWidth={6} />
      <rect x={w * 0.12} y={h * 0.52} width={w * 0.76} height={h * 0.36} fill="none" stroke="#3A3044" strokeWidth={6} />
      <circle cx={w * 0.86} cy={h * 0.5} r={9} fill="#B49A6A" />
      <rect x={0} y={h - 8} width={w} height={10} fill="#FFD9A0" opacity={0.8 + Math.sin(frame / 7) * 0.08} />
      {feet && (
        <>
          <rect x={w * 0.3} y={h - 8} width={w * 0.14} height={10} fill="#0A0810" />
          <rect x={w * 0.56} y={h - 8} width={w * 0.14} height={10} fill="#0A0810" />
        </>
      )}
      <path d={`M 0 ${h + 2} L ${w} ${h + 2} L ${w + 80} ${h + 60} L -80 ${h + 60} Z`} fill="#FFD9A0" opacity={0.12} />
    </g>
  );
};

const JuRoom: React.FC<{t: number; ev?: Ev; frame: number}> = ({t, ev, frame}) => {
  const {fps} = useVideoConfig();
  const think = ev?.kind === 'think' ? ev : undefined;
  const expr = EXPRS[ev?.expr ?? 'tense'] ?? EXPR.tense;
  const zin = think ? spring({frame: frame - f(think.start), fps, config: {damping: 16, stiffness: 140}}) : 0;
  const zoom = 1.04 + zin * 0.07;
  const typing = ev?.kind === 'msg' && ev.from === ME && t >= ev.typingStart! && t < ev.start;
  const tap = typing ? Math.sin(frame * 1.9) * 6 : 0;
  const sh = ev?.expr === 'shock' ? shake(frame, f(ev.start), 12, 12) : {x: 0, y: 0};
  const startle = ev?.expr === 'shock' ? spring({frame: frame - f(ev.start), fps, config: {damping: 9, stiffness: 220}}) : 0;
  const warm = ev?.relief ? 1 : 0;
  return (
    <AbsoluteFill style={{background: '#141322', transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill={warm ? '#2A2030' : '#191829'} />
        <rect x={720} y={90} width={200} height={240} fill="#0A1030" stroke="#2C2A40" strokeWidth={12} />
        <circle cx={860} cy={150} r={20} fill="#E9E4D0" opacity={0.7} />
        <Door x={90} y={110} w={210} h={470} t={t} frame={frame} />
        <rect x={360} y={470} width={700} height={170} rx={28} fill="#3B3352" />
        <rect x={320} y={590} width={760} height={200} rx={36} fill="#D8CFE6" opacity={0.75} />
        <rect x={860} y={420} width={170} height={110} rx={30} fill="#EDE6F4" opacity={0.85} />
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(770 ${330 - startle * 18}) scale(0.5)`}>
          <Person
            who="narradora"
            id="ju"
            pose="sit"
            expr={expr}
            look={{x: think?.audio === 't6' || t >= DOOR.start ? -0.6 : 0.05, y: think ? 0.1 : 0.85}}
            arms={{left: {elbow: [-200, 520], hand: [-50, 440 + tap]}, right: {elbow: [200, 520], hand: [50, 450 - tap]}}}
            holdPhone="left"
            phoneGlow={1}
            blinkSeed={3}
          />
        </g>
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at 71% 58%, rgba(${warm ? '255,190,120' : '90,150,255'},0.22), rgba(0,0,0,0) 32%)`, mixBlendMode: 'screen'}} />
      {think && (
        <ThoughtBubble
          text={think.text!}
          p={spring({frame: frame - f(think.start), fps, config: {damping: 11, stiffness: 220}}) * lin(t, [think.start + think.audioDur! + 0.05, think.start + think.audioDur! + 0.2], [1, 0])}
          x={SAFE.left}
          y={250}
          frame={frame}
        />
      )}
    </AbsoluteFill>
  );
};

/** Quem escreve do número da mãe: ninguém aparece. Só o retrato com fita preta, a vela e as flores. */
const MaeAltar: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const flick = 0.85 + Math.sin(frame / 3) * 0.08 + rand(frame) * 0.07;
  const push = 1.06 + (t % 20) * 0.004;
  return (
    <AbsoluteFill style={{background: '#07060C', transform: `scale(${push})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#0B0912" />
        <rect y={470} width={1080} height={250} fill="#1A1218" />
        <g transform="translate(540 270)">
          <rect x={-150} y={-190} width={300} height={360} rx={10} fill="#5A4630" />
          <rect x={-126} y={-166} width={252} height={312} fill="#2A2430" />
          {/* retrato da mãe */}
          <path d="M -80 -50 C -90 -150 90 -150 80 -50 C 90 0 70 40 60 60 L -60 60 C -70 40 -90 0 -80 -50 Z" fill="#3A2418" />
          <circle cx={0} cy={-30} r={58} fill="#D8A888" />
          <path d="M -24 -10 Q 0 6 24 -10" stroke="#6A3A2A" strokeWidth={5} fill="none" />
          <circle cx={-20} cy={-44} r={5} fill="#2A1A14" />
          <circle cx={20} cy={-44} r={5} fill="#2A1A14" />
          <path d="M -110 146 C -110 70 110 70 110 146 Z" fill="#B85A7A" />
          <path d="M 96 -190 L 150 -136 L 150 -100 L 60 -190 Z" fill="#050508" />
        </g>
        {/* vela */}
        <rect x={300} y={430} width={46} height={110} rx={6} fill="#EFE6D2" />
        <ellipse cx={323} cy={410} rx={12 * flick} ry={26 * flick} fill="#FFC93C" />
        {/* flores */}
        <rect x={730} y={420} width={60} height={120} rx={14} fill="#3A4A5A" opacity={0.8} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={730 + i * 30} cy={400 - (i % 2) * 30} r={24} fill="#F2B8C6" opacity={0.85} />
        ))}
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at 30% 58%, rgba(255,190,90,${0.35 * flick}), rgba(0,0,0,0) 38%)`, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', left: 540, top: 470, transform: 'translateX(-50%)', fontFamily: sans, fontWeight: 600, fontSize: 26, letterSpacing: 6, color: 'rgba(255,246,234,0.55)', whiteSpace: 'nowrap'}}>LÚCIA · 1968 – 2026</div>
    </AbsoluteFill>
  );
};

/** O pai na sala, de madrugada. Detalhe escondido: na mesinha, um celular de capinha florida aceso. */
const PaiSala: React.FC<{ev?: Ev; frame: number}> = ({ev, frame}) => {
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
  const warm = ev?.relief;
  const blink2 = 0.5 + 0.5 * Math.max(0, Math.sin(frame / 9));
  return (
    <AbsoluteFill style={{background: '#0C0E18', transform: `scale(${1.05 + Math.sin(frame / 70) * 0.015})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill={warm ? '#2A2018' : '#10131F'} />
        <rect x={60} y={150} width={300} height={190} fill="#1C2A44" opacity={0.9} />
        <rect y={560} width={1080} height={160} fill="#1A1620" />
        <rect x={200} y={380} width={680} height={240} rx={60} fill="#4A3A34" />
        <rect x={160} y={340} width={120} height={280} rx={50} fill="#54423A" />
        <rect x={800} y={340} width={120} height={280} rx={50} fill="#54423A" />
        {/* mesinha com o celular de capinha florida */}
        <rect x={920} y={470} width={140} height={20} fill="#5A4630" />
        <rect x={960} y={490} width={14} height={120} fill="#5A4630" />
        <g transform="translate(990 444) rotate(-8)">
          <rect x={-26} y={-16} width={52} height={30} rx={6} fill="#F2B8C6" />
          <circle cx={-12} cy={-2} r={5} fill="#FF4F8B" />
          <circle cx={6} cy={4} r={4} fill="#FF4F8B" />
          <rect x={-22} y={-24} width={44} height={8} rx={3} fill="#BFD4FF" opacity={blink2} />
        </g>
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 20% 30%, rgba(120,160,255,${warm ? 0.1 : 0.28}), rgba(0,0,0,0) 40%)`, mixBlendMode: 'screen'}} />
      {warm && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 40%, rgba(255,180,100,0.25), rgba(0,0,0,0) 55%)', mixBlendMode: 'screen'}} />}
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(540 ${300 + Math.sin(frame / 22) * 3}) scale(0.5)`}>
          <Person who="arlindo" id="pai" pose="sit" expr={expr} look={{x: -0.1, y: 0.8}} arms={{left: {elbow: [-200, 480], hand: [-40, 420]}, right: {elbow: [210, 500], hand: [140, 600]}}} holdPhone="left" phoneGlow={1} blinkSeed={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Close na porta do quarto, com a voz do pai do outro lado. */
const PortaClose: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const {fps} = useVideoConfig();
  const voiceIn = DOOR.audioStart!;
  const cap = t >= voiceIn && t < voiceIn + DOOR.audioDur! + 0.3;
  const s = spring({frame: frame - f(voiceIn), fps, config: {damping: 14, stiffness: 200}});
  return (
    <AbsoluteFill style={{background: '#0B0912', transform: `scale(${1.02 + (t - DOOR.start) * 0.01})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#191829" />
        <Door x={330} y={40} w={420} h={600} t={t} frame={frame} />
      </svg>
      {cap && (
        <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 250, textAlign: 'center', transform: `scale(${s})`}}>
          <span style={{fontFamily: serifItalic, fontStyle: 'italic', fontWeight: 700, fontSize: 62, color: C.yellow, textShadow: '0 6px 30px rgba(0,0,0,0.95)'}}>“{DOOR.text}”</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** "Quem tá mentindo?": o pai de um lado, o número da mãe do outro. */
const Liar: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const lf = frame - f(LIAR.start);
  const pa = spring({frame: lf, fps, config: {damping: 14, stiffness: 200}});
  const pb = spring({frame: lf - 4, fps, config: {damping: 14, stiffness: 200}});
  const q = spring({frame: lf - f(2.2), fps, config: {damping: 10, stiffness: 220}});
  const side = (label: string, sub: string, color: string, p: number, left: boolean) => (
    <div style={{width: 300, height: 250, borderRadius: 40, border: `5px solid ${color}`, background: 'rgba(255,246,234,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateX(${(1 - p) * (left ? -600 : 600)}px)`}}>
      <div style={{fontSize: 100}}>{label}</div>
      <div style={{fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream}}>{sub}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{height: TOP_H, background: C.navy}}>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 250, display: 'flex', justifyContent: 'space-between'}}>
        {side('👨', 'PAI', C.teal, pa, true)}
        {side('🌷', 'MÃE', C.pink, pb, false)}
      </div>
      <div style={{position: 'absolute', left: 540, top: 585, transform: `translate(-50%, -50%) scale(${q}) rotate(-3deg)`, padding: '14px 30px', borderRadius: 20, background: C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 48, whiteSpace: 'nowrap', boxShadow: '0 10px 40px rgba(0,0,0,0.6)'}}>QUEM TÁ MENTINDO?</div>
    </AbsoluteFill>
  );
};

/* ---------- Celular ---------- */
type Bubble = {key: string; from: string; text: string; at: number; bomb: boolean; photo?: string; deleted?: boolean; old?: boolean; sep?: string};

const OLD_MAE: Bubble[] = [
  {key: 'sep1', from: '', text: '', at: -9, bomb: false, sep: '14 DE AGOSTO'},
  {key: 'o1', from: 'mae', text: 'Juju, chegou bem? 🌷', at: -9, bomb: false, old: true},
  {key: 'o2', from: ME, text: 'Cheguei, mãe ❤️', at: -9, bomb: false, old: true},
  {key: 'sep2', from: '', text: '', at: -9, bomb: false, sep: 'HOJE'},
];
const OLD_PAI: Bubble[] = [
  {key: 'p0', from: 'pai', text: 'Bom dia, filha. Tomou café?', at: -9, bomb: false, old: true},
  {key: 'sep3', from: '', text: '', at: -9, bomb: false, sep: 'HOJE'},
];

const bubblesFor = (chat: string, t: number): Bubble[] => {
  const out: Bubble[] = chat === 'mae' ? [...OLD_MAE] : [...OLD_PAI];
  for (const e of EVENTS) {
    if ((e.kind !== 'msg' && e.kind !== 'deleted') || e.chat !== chat || t < e.start) continue;
    const del = e.kind === 'deleted' && t >= e.deleteAt!;
    out.push({key: `${e.start}`, from: e.from!, text: del ? '🚫 Esta mensagem foi apagada' : e.text!, at: e.start, bomb: !!e.bomb, photo: e.photo, deleted: del});
  }
  return out;
};

/** Print dos contatos da mãe: o pai salvo como "Não atender". */
const Contatos: React.FC<{t: number}> = ({t}) => {
  const rows = [
    {n: 'Juju 💛', c: '#FFC93C'},
    {n: 'Não atender ⚠️', c: '#8FA4C8', hi: true},
    {n: 'Padaria do Zé', c: '#6E8B6E'},
    {n: 'Tia Rose', c: '#C98AA8'},
  ];
  return (
    <div style={{width: 440, background: '#F4F1EA', padding: '14px 18px', boxSizing: 'border-box', fontFamily: sans, color: '#1A1A24'}}>
      <div style={{fontWeight: 800, fontSize: 24, marginBottom: 8}}>Contatos</div>
      {rows.map((r) => (
        <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '8px 6px', borderRadius: 10, background: r.hi ? `rgba(255,79,139,${lin(t, [1.0, 1.2], [0, 0.28])})` : 'transparent', outline: r.hi ? `3px solid rgba(255,79,139,${lin(t, [1.0, 1.2], [0, 1])})` : 'none'}}>
          <div style={{width: 42, height: 42, borderRadius: 21, background: r.c}} />
          <div style={{fontSize: 26, fontWeight: r.hi ? 800 : 500}}>{r.n}</div>
        </div>
      ))}
    </div>
  );
};

/** Foto escura do corredor: a porta do quarto dela, de fora. */
const PortaFoto: React.FC = () => (
  <div style={{width: 440, height: 300, background: '#0A0910', position: 'relative', overflow: 'hidden'}}>
    <svg width={440} height={300}>
      <rect width={440} height={300} fill="#120F18" />
      <rect x={150} y={30} width={140} height={250} fill="#2A2232" />
      <circle cx={270} cy={160} r={6} fill="#B49A6A" />
      <rect x={150} y={276} width={140} height={6} fill="#9FB8FF" opacity={0.8} />
      <rect x={0} y={280} width={440} height={20} fill="#1C1824" />
    </svg>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, transparent 30%, rgba(0,0,0,0.75) 80%)'}} />
    <div style={{position: 'absolute', right: 10, bottom: 8, fontFamily: sans, fontSize: 16, color: 'rgba(255,255,255,0.5)'}}>23:59</div>
  </div>
);

const PhotoMsg: React.FC<{t: number; kind: string}> = ({t, kind}) => (
  <div style={{width: 'fit-content', borderRadius: 18, overflow: 'hidden', marginBottom: 8, position: 'relative'}}>
    <div style={{filter: `blur(${lin(t, [0, 0.6], [14, 0])}px)`}}>{kind === 'contatos' ? <Contatos t={t} /> : <PortaFoto />}</div>
  </div>
);

const ChatBubble: React.FC<{b: Bubble; t: number; time: string; frame: number; hi: boolean}> = ({b, t, time, frame, hi}) => {
  const {fps} = useVideoConfig();
  if (b.sep)
    return (
      <div style={{display: 'flex', justifyContent: 'center', margin: '10px 0'}}>
        <div style={{padding: '6px 18px', borderRadius: 12, background: 'rgba(249,237,206,0.12)', fontFamily: sans, fontWeight: 600, fontSize: 20, letterSpacing: 2, color: 'rgba(249,237,206,0.7)'}}>{b.sep}</div>
      </div>
    );
  const mine = b.from === ME;
  const p = b.old ? 1 : spring({frame: frame - Math.round(b.at * 30), fps, config: {damping: 13, stiffness: 200}});
  return (
    <div style={{display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', margin: '7px 22px', transform: `scale(${(0.7 + 0.3 * p) * (hi ? 1.08 : 1)})`, transformOrigin: mine ? '100% 100%' : '0% 50%', opacity: b.old && !hi ? 0.75 : 1}}>
      <div
        style={{
          maxWidth: 520,
          padding: b.photo ? '10px 10px 8px' : '12px 22px 8px',
          borderRadius: 30,
          borderBottomRightRadius: mine ? 8 : 30,
          borderBottomLeftRadius: mine ? 30 : 8,
          background: b.deleted ? 'rgba(249,237,206,0.12)' : mine ? C.teal : '#F9EDCE',
          color: b.deleted ? 'rgba(249,237,206,0.6)' : C.navy,
          fontFamily: sans,
          fontStyle: b.deleted ? 'italic' : 'normal',
          fontWeight: 500,
          fontSize: b.deleted ? 30 : 34,
          lineHeight: 1.2,
          boxShadow: hi ? `0 0 0 5px ${C.yellow}, 0 0 40px ${C.yellow}88` : b.bomb ? `0 0 0 4px ${C.pink}, 0 10px 30px rgba(0,0,0,0.35)` : '0 6px 18px rgba(0,0,0,0.3)',
        }}
      >
        {b.photo && <PhotoMsg t={t - b.at} kind={b.photo} />}
        <div style={{padding: b.photo ? '0 10px' : 0}}>{b.text}</div>
        <div style={{fontSize: 20, opacity: 0.6, textAlign: 'right', marginTop: 2}}>
          {b.old ? '21:14' : time}
          {mine && <span style={{color: b.old || t - b.at > 0.6 ? '#2F7DD1' : 'inherit', fontWeight: 700}}>{'  ✓✓'}</span>}
        </div>
      </div>
    </div>
  );
};

const Phone: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const chat = chatAt(t);
  // troca de conversa: a nova entra deslizando da direita, como no WhatsApp
  const lastSwitch = [...CHAT_CHANGES].reverse().find((c) => t >= c.at);
  const slideX = lastSwitch ? (1 - ease(t, [lastSwitch.at, lastSwitch.at + 0.22], [0, 1])) * 700 : 0;
  // "Juju": o celular volta para a conversa antiga e acende a mensagem de agosto
  const jujuOn = t >= JUJU.start && t < JUJU.start + JUJU.audioDur! + 0.2;
  const all = bubblesFor(chat, t);
  const bubbles = jujuOn ? all.slice(0, 3) : all.slice(-5);
  const typingEv = EVENTS.find((e) => (e.kind === 'msg' || e.kind === 'deleted') && e.chat === chat && t >= e.typingStart! && t < e.start);
  const thinkTyping = EVENTS.find((e) => e.kind === 'think' && e.typing === chat && t >= e.start && t < e.start + e.audioDur! + 1.2);
  const hookTyping = chat === 'mae' && t >= 0.8 && t < FIRST.start;
  const otherTyping = (typingEv && typingEv.from !== ME) || !!thinkTyping || hookTyping;
  const myTyping = typingEv && typingEv.from === ME ? typingEv : undefined;
  const typed = myTyping ? myTyping.text!.slice(0, Math.floor(((t - myTyping.typingStart!) / myTyping.typingDur!) * myTyping.text!.length)) : '';
  const bombAt = [...BOMBS].reverse().find((b) => t >= b && t - b < 1.2);
  const bombK = bombAt !== undefined ? lin(t, [bombAt, bombAt + 0.12, bombAt + 1.0, bombAt + 1.2], [0, 1, 1, 0]) : 0;
  const sh = bombAt !== undefined ? shake(frame, f(bombAt), 12, 14) : {x: 0, y: 0};
  const notify = [...NOTIFIES].reverse().find((n) => t >= n.start);
  const notifyP = notify ? (notify.stick ? lin(t, [notify.start, notify.start + 0.15], [0, 1]) : lin(t, [notify.start, notify.start + 0.15, notify.start + 0.9, notify.start + 1.0], [0, 1, 1, 0])) : 0;
  const buzz = notify && t < notify.start + 0.5 ? Math.sin(frame * 3.1) * 7 : 0;
  const info = CHATS[chat];
  const bat = batteryAt(t);
  const low = t >= LIAR.start;
  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.left,
        top: 690 - bombK * 40,
        width: SAFE.right - SAFE.left,
        height: SAFE.bottom - 690,
        borderRadius: 56,
        background: '#0E1226',
        border: '14px solid #1B1E2E',
        boxShadow: '0 -20px 60px rgba(0,0,0,0.6)',
        overflow: 'hidden',
        transform: `translate(${sh.x + buzz}px, ${sh.y}px) scale(${1 + bombK * 0.04})`,
        transformOrigin: '50% 30%',
      }}
    >
      {/* barra de status: hora e bateria */}
      <div style={{position: 'relative', zIndex: 2, background: '#0E1226'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '8px 34px 0', fontFamily: sans, fontWeight: 700, fontSize: 24, color: '#E8E4DC'}}>
        <span style={{color: minuteAt(t) >= 60 ? C.pink : '#E8E4DC'}}>{clockAt(t)}</span>
        <span style={{color: bat <= 3 ? '#FF4E4E' : '#E8E4DC', opacity: low ? 0.4 + 0.6 * Math.abs(Math.sin(frame / 5)) : 1}}>
          {bat}% <span style={{display: 'inline-block', width: 40, height: 20, border: '3px solid currentColor', borderRadius: 5, verticalAlign: 'middle', position: 'relative'}}><span style={{position: 'absolute', left: 2, top: 2, bottom: 2, width: `${Math.max(8, bat * 3.5)}%`, background: 'currentColor', borderRadius: 2}} /></span>
        </span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '8px 26px 12px', borderBottom: '2px solid rgba(249,237,206,0.08)'}}>
        <span style={{fontSize: 44, color: C.teal}}>‹</span>
        <div style={{width: 64, height: 64, borderRadius: 32, background: info.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 36, color: C.navy}}>{info.avatar}</div>
        <div>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 32, color: '#F9EDCE'}}>{info.name}</div>
          <div style={{fontFamily: sans, fontWeight: 600, fontSize: 24, color: otherTyping ? C.teal : chat === 'mae' ? C.pink : 'rgba(249,237,206,0.6)'}}>{otherTyping ? 'digitando…' : 'online'}</div>
        </div>
      </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, bottom: 112, display: 'flex', flexDirection: 'column', justifyContent: jujuOn ? 'flex-start' : 'flex-end', paddingTop: jujuOn ? 30 : 0, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0px, black 70px)', maskImage: 'linear-gradient(180deg, transparent 0px, black 70px)', transform: `translateX(${slideX}px)`, backgroundImage: 'radial-gradient(rgba(249,237,206,0.05) 2px, transparent 2px)', backgroundSize: '40px 40px'}}>
        {bubbles.map((b) => (
          <ChatBubble key={b.key} b={b} t={t} time={clockAt(b.at)} frame={frame} hi={jujuOn && b.key === 'o1'} />
        ))}
        {otherTyping && !jujuOn && (
          <div style={{margin: '10px 26px', display: 'flex'}}>
            <div style={{background: '#F9EDCE', borderRadius: 30, padding: '20px 28px', display: 'flex', gap: 12}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: C.navy, opacity: 0.45 + 0.55 * Math.abs(Math.sin(frame / 5 - i * 0.8)), transform: `translateY(${-Math.abs(Math.sin(frame / 5 - i * 0.8)) * 8}px)`}} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div style={{position: 'absolute', left: 20, right: 20, bottom: 18, height: 84, borderRadius: 42, background: 'rgba(249,237,206,0.1)', display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: sans, fontSize: 30, whiteSpace: 'nowrap', overflow: 'hidden', color: typed ? '#F9EDCE' : 'rgba(249,237,206,0.4)'}}>
        {typed.length > 28 ? '…' + typed.slice(-27) : typed || 'Mensagem'}
        {myTyping && <span style={{opacity: frame % 20 < 10 ? 1 : 0, color: C.teal}}>|</span>}
      </div>
      {notify && notifyP > 0 && (
        <div style={{position: 'absolute', left: 20, right: 20, top: 14 + (1 - notifyP) * -200, opacity: notifyP, background: '#F9EDCE', borderRadius: 30, padding: '18px 28px', boxShadow: `0 0 0 ${notify.stick ? 5 : 0}px ${C.pink}, 0 20px 50px rgba(0,0,0,0.5)`}}>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 26, color: C.navy}}>{notify.name}</div>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: notify.stick ? 44 : 32, color: notify.stick ? '#C2185B' : C.navy}}>{notify.text}</div>
        </div>
      )}
      {low && (
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 130, padding: '18px 24px', borderRadius: 24, background: 'rgba(20,8,12,0.92)', border: '3px solid #FF4E4E', fontFamily: sans, fontWeight: 700, fontSize: 30, color: '#FFB0B0', textAlign: 'center'}}>
          🔋 Bateria em 1%. O celular vai desligar.
        </div>
      )}
    </div>
  );
};

/* ---------- Abertura e contagem ---------- */
const Hook: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const lines = [
    {t: 'MINHA MÃE MORREU', at: 0},
    {t: 'HÁ 3 MESES.', at: 0},
    {t: 'E AGORA ELA TÁ', at: 1.5},
    {t: 'ONLINE.', at: 1.5, hi: true},
  ];
  return (
    <AbsoluteFill style={{height: TOP_H, background: 'rgba(6,6,16,0.72)'}}>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top - 20, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 70, lineHeight: 1.06, color: C.cream, letterSpacing: -2}}>
        {lines.map((w, i) => {
          // sem entrada lenta: o primeiro quadro já tem texto
          const s = spring({frame: frame - f(w.at) + 6, fps, config: {damping: 14, stiffness: 260}});
          return (
            <div key={i} style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: frame >= f(w.at) ? 1 : 0}}>
              <span style={{background: w.hi ? C.pink : 'transparent', color: C.cream, padding: w.hi ? '0 24px' : 0, borderRadius: 12, fontSize: w.hi ? 100 : 70, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.85)'}}>{w.t}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Countdown: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const {fps} = useVideoConfig();
  if (t < FIRST.start + 0.3) return null;
  const s = spring({frame: frame - f(FIRST.start + 0.3), fps, config: {damping: 12, stiffness: 200}});
  const m = minuteAt(t);
  const midnight = m >= 60;
  const pulse = midnight || m === 59 ? 1 + 0.06 * Math.abs(Math.sin(frame / 5)) : 1;
  return (
    <div style={{position: 'absolute', left: 540, top: 556, transform: `translateX(-50%) scale(${s * pulse}) rotate(-3deg)`, whiteSpace: 'nowrap', padding: '10px 24px', borderRadius: 999, background: midnight ? C.pink : C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 32, boxShadow: '0 8px 24px rgba(0,0,0,0.5)'}}>
      {midnight ? '🕛 MEIA-NOITE' : `⏳ MEIA-NOITE EM ${60 - m} MIN`}
    </div>
  );
};

/** Faixas de glitch e clarão branco nas viradas. */
const Hits: React.FC<{frame: number}> = ({frame}) => {
  const g = GLITCH.some((s) => frame >= f(s) && frame < f(s) + 6);
  const fl = FLASH.some((s) => frame >= f(s) && frame < f(s) + 2);
  return (
    <>
      {g &&
        [0, 1, 2, 3].map((i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: rand(frame * 7 + i) * 1800, height: 20 + rand(frame + i) * 90, background: i % 2 ? 'rgba(46,196,182,0.38)' : 'rgba(255,79,139,0.38)', mixBlendMode: 'screen', transform: `translateX(${(rand(frame + i * 3) - 0.5) * 120}px)`}} />
        ))}
      {fl && <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.85}} />}
    </>
  );
};
const glitchShift = (frame: number) =>
  GLITCH.some((s) => frame >= f(s) && frame < f(s) + 6) ? {x: (rand(frame) - 0.5) * 50, filter: `hue-rotate(${rand(frame + 1) * 90}deg) contrast(1.3)`} : {x: 0, filter: undefined};

/* ---------- Composição ---------- */
const rawName = (t: number) => (t < HOOK.audioDur! - 0.5 ? 'mae' : t >= LIAR.start ? 'liar' : sceneAt(t)?.scene ?? 'ju');
// Cortes: lista de trocas de cena; uma cena que duraria menos de 1,1 s não entra (evita o pisca-pisca entre cenas)
const CUTS: {at: number; name: string}[] = (() => {
  const raw: {at: number; name: string}[] = [{at: 0, name: rawName(0)}];
  for (let fr = 1; fr < f(END.start); fr++) if (rawName(fr / 30) !== raw[raw.length - 1].name) raw.push({at: fr / 30, name: rawName(fr / 30)});
  const out: {at: number; name: string}[] = [];
  raw.forEach((c, i) => {
    const next = raw[i + 1]?.at ?? END.start;
    if (next - c.at < 1.1 && c.name !== 'liar' && c.name !== 'porta') return;
    if (out[out.length - 1]?.name !== c.name) out.push(c);
  });
  return out;
})();
const cutAt = (t: number) => [...CUTS].reverse().find((c) => t >= c.at)!;
// cortes que já têm pancada própria (depois do preto) não ganham o "soco"
const PUNCH = CUTS.filter((c) => c.at > 0 && !AFTER_BLACK.some((b) => Math.abs(b - c.at) < 0.4)).map((c) => c.at);

const TopScene: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const name = cutAt(t).name;
  const ev = sceneAt(t);
  if (name === 'liar') return <Liar frame={frame} />;
  if (name === 'mae') return <MaeAltar t={t} frame={frame} />;
  if (name === 'pai') return <PaiSala ev={ev} frame={frame} />;
  if (name === 'porta') return <PortaClose t={t} frame={frame} />;
  return <JuRoom t={t} ev={ev} frame={frame} />;
};

const Sfx: React.FC<{at: number; src: string; vol: number; dur?: number; loop?: boolean}> = ({at, src, vol, dur, loop}) => (
  <Sequence from={f(at)} durationInFrames={dur ? Math.max(1, f(dur)) : undefined} name={src}>
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} loop={loop} />
  </Sequence>
);

// Trilha em degraus: corta seco no preto, some no alívio (entra a trilha quente) e volta de uma vez na ameaça
const tense = (fr: number) => {
  const t = fr / 30;
  if (inBlack(t) || t >= END.start) return 0;
  if (t >= RELIEF_A && t < RELIEF_B) return 0;
  if (t >= DOOR.start && t < DOOR.audioStart!) return 0; // só as batidas
  return t >= LIAR.start ? 0.3 : t >= AFTER_BLACK[1] ? 0.26 : 0.2;
};

export const Conversa03: React.FC<{showSafe?: boolean}> = ({showSafe = false}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const g = glitchShift(frame);
  const voiced = EVENTS.filter((e) => e.audio && e.kind !== 'end');
  return (
    <AbsoluteFill style={{background: '#08080F'}}>
      {t < END.start ? (
        <AbsoluteFill style={{transform: `translateX(${g.x}px)`, filter: g.filter}}>
          <AbsoluteFill style={{height: TOP_H, overflow: 'hidden'}}>
            {(() => {
              const c = PUNCH.find((x) => t >= x && t < x + 0.3);
              const k = c === undefined ? 0 : 1 - ease(t, [c, c + 0.3], [0, 1]);
              return (
                <AbsoluteFill style={{transform: `scale(${1 + 0.09 * k})`, filter: k ? `brightness(${1 + 0.9 * k}) blur(${4 * k}px)` : undefined}}>
                  <TopScene t={t} frame={frame} />
                </AbsoluteFill>
              );
            })()}
            <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 72%, rgba(8,8,15,0.95) 100%)'}} />
            {t < HOOK.audioDur! - 0.5 ? <Hook frame={frame} /> : t < LIAR.start && <Countdown t={t} frame={frame} />}
          </AbsoluteFill>
          <Phone t={t} frame={frame} />
          <Vignette strength={0.45} />
        </AbsoluteFill>
      ) : (
        <Sequence from={f(END.start)}>
          <Dilema label="CONVERSAS · 03" a="Abro a porta pro meu pai." b="Respondo o número da minha mãe." aT={f(END.aT! - END.start)} bT={f(END.bT! - END.start)} cT={f(END.cT! - END.start)} />
        </Sequence>
      )}
      {inBlack(t) && <AbsoluteFill style={{background: '#000'}} />}
      <Hits frame={frame} />
      <Grain opacity={0.06} />

      {/* vozes */}
      {voiced.map((e) => (
        <Sequence key={e.audio} from={f(e.audioStart ?? e.start)} durationInFrames={Math.ceil(e.audioDur! * 30) + 3} name={`voz ${e.audio}`}>
          <Audio src={staticFile(`conversa03/${e.audio}.mp3`)} volume={e.audio === 'p3' ? 0.8 : 1} />
        </Sequence>
      ))}
      <Sequence from={f(END.audioStart!)} name="voz dilema">
        <Audio src={staticFile('conversa03/dilema.mp3')} />
      </Sequence>

      {/* celular */}
      {EVENTS.filter((e) => e.kind === 'msg' || e.kind === 'deleted').map((e) => (
        <Sfx key={`m${e.start}`} at={e.start - 0.03} src={e.from === ME ? 'msg_enviada' : 'msg_recebida'} vol={0.6} />
      ))}
      {EVENTS.filter((e) => e.kind === 'msg' && e.from === ME).map((e) => (
        <Sfx key={`d${e.start}`} at={e.typingStart!} src="digitando" vol={0.4} dur={e.typingDur!} loop />
      ))}
      {NOTIFIES.map((n) => (
        <Sfx key={`n${n.start}`} at={n.start} src="msg_recebida" vol={0.85} />
      ))}
      {BOMBS.map((b) => (
        <Sfx key={`b${b}`} at={b + 0.05} src="impacto" vol={0.55} />
      ))}
      {AFTER_BLACK.map((b) => (
        <Sfx key={`k${b}`} at={b} src="impacto" vol={0.9} />
      ))}
      {GLITCH.map((s) => (
        <Sfx key={`g${s}`} at={s} src="glitch" vol={0.4} />
      ))}
      {EVENTS.filter((e) => e.kind === 'deleted').map((e) => (
        <Sfx key={`a${e.start}`} at={e.deleteAt!} src="puxao" vol={0.5} />
      ))}
      {PUNCH.map((c) => (
        <Sfx key={`w${c}`} at={c} src="puxao" vol={0.22} />
      ))}
      <Sfx at={DOOR.start} src="batida" vol={1} />
      <Sfx at={DOOR.audioStart!} src="coracao" vol={0.85} dur={END.start - DOOR.audioStart!} loop />

      {/* trilha */}
      <Audio src={staticFile('sfx/trilha.mp3')} volume={tense} loop />
      <Sequence from={f(RELIEF_A)} durationInFrames={f(RELIEF_B - RELIEF_A)} name="Trilha quente (alívio)">
        <Audio src={staticFile('sfx/trilha_quente.mp3')} volume={0.28} />
      </Sequence>
      <Audio src={staticFile('sfx/relogio.mp3')} loop volume={(fr) => (fr / 30 > FIRST.start + 0.3 && fr / 30 < DOOR.start && !inBlack(fr / 30) && !(fr / 30 >= RELIEF_A && fr / 30 < RELIEF_B) ? 0.14 : 0)} />
      <Sequence from={f(END.start)} name="Trilha do dilema">
        <Audio src={staticFile('sfx/trilha.mp3')} volume={(fr) => lin(fr, [0, 6, f(END.cT! - END.start) + 60, f(END.cT! - END.start) + 75], [0.2, 0.2, 0.2, 0])} />
      </Sequence>
      {showSafe && <SafeZoneOverlay />}
    </AbsoluteFill>
  );
};
