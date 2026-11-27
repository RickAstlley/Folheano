import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, Expr, Person, mixExpr} from '../components/Characters';
import {LogoMark} from '../components/Logo';
import {Grain} from '../components/Overlays';
import {SAFE, SafeZoneOverlay} from '../components/SafeZone';
import {C, sans, serifItalic} from '../theme';
import {ease, f, lin, shake} from '../lib/anim';
import timeline from './timeline.json';

/* Conversas 02 · O segredo da sogra (Parte 1). Mesma linguagem da Conversas 01, sem voz: o ritmo vem do tempo de leitura. */

type Ev = {
  kind: string; from?: string; chat?: string; name?: string; text?: string; split?: string[]; switch?: boolean;
  scene?: string; expr?: string; bomb?: boolean; standUp?: boolean; photo?: string; hesitate?: boolean; flash?: boolean;
  start: number; typingStart?: number; typingDur?: number; audioDur?: number;
};
const EVENTS = timeline.events as Ev[];
const TOP_H = 720;
const END = EVENTS.find((e) => e.kind === 'end')!.start;
const NOTIFIES = EVENTS.filter((e) => e.kind === 'notify');
const HOOK_END = EVENTS[0].audioDur! - 0.1;
const ME = 'lu';

const CHATS: Record<string, {name: string; avatar: string; color: string}> = {
  sogra: {name: 'Dona Célia 🌻', avatar: 'C', color: '#E9A23B'},
  leo: {name: 'Léo 💍', avatar: 'L', color: C.pink},
  marina: {name: '+55 21 9•••-••03', avatar: '?', color: '#5A5F6E'},
};

const EXPRS: Record<string, Expr> = {
  ...EXPR,
  nervous: {...EXPR.worried, smile: 0.25, mouthOpen: 0.1},
  fake: {...EXPR.worried, smile: 0.55, browAngle: 0.65},
  angry: {...EXPR.serious, browAngle: -0.9, eyeOpen: 0.85, smile: -0.45, mouthOpen: 0.25},
  determined: {...EXPR.tense, browAngle: -0.6, smile: -0.25, eyeOpen: 1.05},
};

/* ---------- Estado em cada instante ---------- */
const sceneAt = (t: number) => {
  let cur: Ev | undefined;
  for (const e of EVENTS) if (e.scene && (e.typingStart ?? e.start) <= t) cur = e;
  return cur;
};
// Conversa aberta no celular: muda com "switch" ou com a notificação que abre uma conversa nova
const CHAT_CHANGES = EVENTS.filter((e) => e.kind === 'switch' || (e.kind === 'notify' && e.switch)).map((e) => ({at: e.start + (e.kind === 'notify' ? 1.3 : 0.25), chat: e.chat!}));
const chatAt = (t: number) => {
  let c = 'sogra';
  for (const ch of CHAT_CHANGES) if (t >= ch.at) c = ch.chat;
  return c;
};
const lastChange = (t: number) => [...CHAT_CHANGES].reverse().find((c) => t >= c.at - 0.3);

/* ---------- Cenários de cima ---------- */
const ThoughtBubble: React.FC<{text: string; p: number; x: number; y: number; frame: number}> = ({text, p, x, y, frame}) => (
  <div style={{position: 'absolute', left: x, top: y + Math.sin(frame / 12) * 6, transform: `scale(${p})`, transformOrigin: '10% 100%', opacity: Math.min(1, p * 1.5)}}>
    <div style={{background: '#FFF6EA', borderRadius: 60, padding: '22px 38px', fontFamily: serifItalic, fontStyle: 'italic', fontWeight: 500, fontSize: 48, lineHeight: 1.12, color: C.navy, boxShadow: '0 12px 40px rgba(0,0,0,0.45)', maxWidth: 400}}>{text}</div>
    <div style={{position: 'absolute', left: 30, bottom: -34, width: 30, height: 30, borderRadius: 15, background: '#FFF6EA'}} />
    <div style={{position: 'absolute', left: 10, bottom: -62, width: 18, height: 18, borderRadius: 9, background: '#FFF6EA'}} />
  </div>
);

/** Vestido de noiva pendurado na parede: lembra o tempo todo que o casamento é sábado. */
const Dress: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(frame / 40) * 1.5})`}>
    <path d="M 0 -20 L 0 10" stroke="#B8B0C8" strokeWidth={5} />
    <path d="M -40 30 Q 0 0 40 30" stroke="#B8B0C8" strokeWidth={5} fill="none" />
    <path d="M -34 34 L 34 34 L 26 120 Q 100 300 120 400 L -120 400 Q -100 300 -26 120 Z" fill="#F4EEF6" opacity={0.92} />
    <path d="M -26 120 Q 0 135 26 120" stroke="#D9CDE6" strokeWidth={6} fill="none" />
    <path d="M -60 260 Q 0 290 60 260 M -90 340 Q 0 375 90 340" stroke="#D9CDE6" strokeWidth={4} fill="none" />
  </g>
);

const LuRoom: React.FC<{t: number; ev?: Ev; frame: number}> = ({t, ev, frame}) => {
  const think = ev?.kind === 'think' ? ev : undefined;
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
  const stand = ev?.standUp ? lin(t, [ev.start + 0.3, ev.start + 0.9], [0, 1]) : 0;
  const {fps} = useVideoConfig();
  const zin = think ? spring({frame: frame - f(think.start), fps, config: {damping: 16, stiffness: 120}}) : 0;
  const zoom = 1.04 + Math.sin(frame / 90) * 0.015 + zin * 0.08;
  const typing = ev?.kind === 'msg' && ev.from === ME && t >= ev.typingStart! && t < ev.start;
  const tap = typing ? Math.sin(frame * 1.9) * 6 : 0;
  const sh = ev?.expr === 'shock' && ev.kind === 'think' ? shake(frame, f(ev.start), 12, 10) : {x: 0, y: 0};
  const startle = ev?.expr === 'shock' ? spring({frame: frame - f(ev.start), fps, config: {damping: 9, stiffness: 220}}) : 0;
  const breathe = Math.sin(frame / 22) * 0.008;
  return (
    <AbsoluteFill style={{background: '#1E1A2E', transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#262038" />
        <rect x={60} y={110} width={200} height={260} fill="#0B1433" stroke="#3A3352" strokeWidth={12} />
        <circle cx={200} cy={170} r={22} fill="#E9E4D0" opacity={0.85} />
        <Dress x={870} y={130} frame={frame} />
        <rect x={140} y={430} width={800} height={200} rx={30} fill="#4B3A5E" />
        <rect x={80} y={560} width={920} height={260} rx={40} fill="#E3D6EE" opacity={0.85} />
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(420 ${330 - stand * 60 - startle * 18}) scale(${0.5 * (1 + breathe)}) rotate(${-startle * 3 * (1 - lin(t, [ev?.start ?? 0, (ev?.start ?? 0) + 0.8], [0, 1]))})`}>
          <Person
            who="nar2"
            id="lu"
            pose={stand > 0.5 ? 'stand' : 'sit'}
            expr={think ? expr : mixExpr(EXPR.neutral, expr, lin(t, [ev?.typingStart ?? 0, (ev?.typingStart ?? 0) + 0.3], [0, 1]))}
            look={{x: 0.05, y: think ? 0.1 : 0.85}}
            arms={{left: {elbow: [-200, 520], hand: [-50, 440 + tap]}, right: {elbow: [200, 520], hand: [50, 450 - tap]}}}
            holdPhone="left"
            phoneGlow={1}
            blinkSeed={4}
          />
        </g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 39% 58%, rgba(90,150,255,0.22), rgba(0,0,0,0) 30%)', mixBlendMode: 'screen'}} />
      {think?.flash && <AbsoluteFill style={{background: '#FF2E4D', mixBlendMode: 'screen', opacity: lin(t, [think.start, think.start + 0.06, think.start + 0.7], [0, 0.5, 0])}} />}
      {think && <ThoughtBubble text={think.text!} p={spring({frame: frame - f(think.start), fps, config: {damping: 11, stiffness: 200}}) * lin(t, [think.start + think.audioDur! - 0.1, think.start + think.audioDur! + 0.1], [1, 0])} x={500} y={330} frame={frame} />}
    </AbsoluteFill>
  );
};

const SograKitchen: React.FC<{ev?: Ev; frame: number}> = ({ev, frame}) => {
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
  const nervous = ev?.expr === 'nervous';
  return (
    <AbsoluteFill style={{background: '#2A1E16', transform: `scale(${1.04 + Math.sin(frame / 80) * 0.02})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#3A2A1E" />
        {Array.from({length: 9}).map((_, i) =>
          Array.from({length: 4}).map((__, j) => <rect key={`${i}-${j}`} x={i * 120 + 4} y={330 + j * 70} width={112} height={62} fill={(i + j) % 2 ? '#C9B79C' : '#D9CBB2'} opacity={0.35} />),
        )}
        <rect x={40} y={100} width={420} height={180} rx={12} fill="#5A3E2A" />
        <rect x={60} y={120} width={180} height={140} fill="#6E4C34" />
        <rect x={260} y={120} width={180} height={140} fill="#6E4C34" />
        <path d="M 780 60 L 780 140" stroke="#222" strokeWidth={4} />
        <path d="M 730 140 L 830 140 L 810 175 L 750 175 Z" fill="#E9A23B" />
        <rect y={620} width={1080} height={120} fill="#4A3222" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 72% 22%, rgba(255,190,90,0.35), rgba(0,0,0,0) 45%)', mixBlendMode: 'screen'}} />
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(560 ${290 + Math.sin(frame / 22) * 3}) scale(0.5) rotate(${nervous ? Math.sin(frame / 5) * 2 : 0})`}>
          <Person who="cida" id="celia" pose="stand" apron expr={expr} look={{x: -0.1, y: 0.8}} arms={{left: {elbow: [-200, 480], hand: [-40, 420]}, right: {elbow: [210, 500], hand: [140, 640]}}} holdPhone="left" phoneGlow={1} blinkSeed={8} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const LeoStreet: React.FC<{ev?: Ev; frame: number}> = ({ev, frame}) => {
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
  const angry = ev?.expr === 'angry';
  const sh = angry ? shake(frame, f(ev!.start), 14, 10) : {x: 0, y: 0};
  return (
    <AbsoluteFill style={{background: '#070914', transform: `translate(${sh.x}px, ${sh.y}px) scale(${1.05 + Math.sin(frame / 70) * 0.02})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#0A0D1E" />
        {Array.from({length: 7}).map((_, i) => (
          <rect key={i} x={i * 160} y={140 + (i % 3) * 40} width={140} height={600} fill="#141932" />
        ))}
        {Array.from({length: 18}).map((_, i) => (
          <rect key={i} x={30 + (i % 7) * 160 + (i % 2) * 50} y={190 + Math.floor(i / 7) * 110} width={34} height={44} fill="#FFD27A" opacity={(i * 37) % 5 === 0 ? 0.1 : 0.45} />
        ))}
        <path d="M 900 100 L 900 740" stroke="#2A2E44" strokeWidth={14} />
        <path d="M 900 110 Q 860 100 830 120" stroke="#2A2E44" strokeWidth={10} fill="none" />
        <rect y={640} width={1080} height={100} fill="#16182A" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 77% 25%, rgba(255,210,122,0.32), rgba(0,0,0,0) 40%)', mixBlendMode: 'screen'}} />
      {/* faróis passando */}
      <AbsoluteFill style={{background: `linear-gradient(90deg, transparent ${((frame * 3) % 260) - 60}%, rgba(255,255,255,0.12) ${((frame * 3) % 260) - 40}%, transparent ${((frame * 3) % 260) - 20}%)`}} />
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(500 ${290 + Math.sin(frame / 22) * 3}) scale(0.5) rotate(${ev?.expr === 'nervous' ? Math.sin(frame / 6) * 2 : 0})`}>
          <Person who="leo" id="leo" pose="stand" expr={expr} look={{x: -0.1, y: 0.8}} arms={{left: {elbow: [-200, 480], hand: [-40, 420]}, right: {elbow: [210, 500], hand: [140, 640]}}} holdPhone="left" phoneGlow={1} blinkSeed={5} />
        </g>
      </svg>
      {angry && <AbsoluteFill style={{background: '#FF2E4D', mixBlendMode: 'screen', opacity: lin(frame, [f(ev!.start), f(ev!.start) + 2, f(ev!.start) + 18], [0, 0.35, 0])}} />}
    </AbsoluteFill>
  );
};

/** A outra: silhueta à janela, chuva e a aliança que brilha. */
const MarinaWindow: React.FC<{frame: number}> = ({frame}) => {
  const glint = Math.max(0, Math.sin(frame / 14)) ** 6;
  return (
    <AbsoluteFill style={{background: '#06060E', transform: `scale(${1.06 + frame * 0.0003})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#0A0B18" />
        <rect x={120} y={90} width={840} height={560} fill="#121A3A" />
        {Array.from({length: 40}).map((_, i) => {
          const x = 130 + ((i * 97) % 820);
          const y = ((frame * 18 + i * 53) % 600) + 80;
          return <path key={i} d={`M ${x} ${y} l -6 26`} stroke="#8FA4FF" strokeWidth={2} opacity={0.35} />;
        })}
        <path d="M 540 90 L 540 650 M 120 370 L 960 370" stroke="#06060E" strokeWidth={16} />
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(540 380) scale(0.62)">
          <path d="M -130 -40 C -150 -200 150 -200 130 -40 C 150 60 160 160 120 260 L -120 260 C -160 160 -150 60 -130 -40 Z" fill="#04040A" stroke="#FF4E72" strokeWidth={5} />
          <path d="M -230 600 C -230 380 -150 300 0 300 C 150 300 230 380 230 600 Z" fill="#04040A" stroke="#2EC4B6" strokeWidth={4} />
          <rect x={150} y={400} width={70} height={120} rx={10} fill="#8FA4FF" opacity={0.5} />
          <circle cx={150} cy={470} r={16} fill="none" stroke="#FFC93C" strokeWidth={7} />
        </g>
        <g transform={`translate(633 671) scale(${0.4 + glint})`} opacity={glint}>
          <path d="M 0 -40 L 8 -8 L 40 0 L 8 8 L 0 40 L -8 8 L -40 0 L -8 -8 Z" fill="#FFF6D0" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- Celular ---------- */
type Bubble = {key: string; from: string; text: string; at: number; bomb: boolean; photo?: string};

const bubblesFor = (chat: string, t: number): Bubble[] => {
  const out: Bubble[] = [];
  for (const e of EVENTS) {
    if (e.kind !== 'msg' || e.chat !== chat) continue;
    if (e.split) {
      const t2 = e.start + 1.4;
      if (t >= e.start) out.push({key: `${e.start}a`, from: e.from!, text: e.split[0], at: e.start, bomb: false});
      if (t >= t2) out.push({key: `${e.start}b`, from: e.from!, text: e.split[1], at: t2, bomb: !!e.bomb});
    } else if (t >= e.start) out.push({key: `${e.start}`, from: e.from!, text: e.text!, at: e.start, bomb: !!e.bomb, photo: e.photo});
  }
  return out;
};
const bombTimes = EVENTS.filter((e) => e.kind === 'msg' && e.bomb).map((e) => (e.split ? e.start + 1.4 : e.start));

/** Print da mensagem da sogra (enviado pela Lu ao Léo). */
const PrintImg: React.FC = () => (
  <div style={{width: 420, height: 250, background: '#0E1226', padding: 18, boxSizing: 'border-box', fontFamily: sans}}>
    <div style={{fontSize: 20, fontWeight: 700, color: '#F9EDCE', opacity: 0.8, marginBottom: 14}}>Dona Célia 🌻</div>
    <div style={{background: '#F9EDCE', color: C.navy, borderRadius: 18, padding: '12px 16px', fontSize: 24, fontWeight: 500, lineHeight: 1.2, boxShadow: `0 0 0 3px ${C.pink}`}}>Filho, ela não pode descobrir antes de sábado.</div>
    <div style={{marginTop: 12, fontSize: 18, color: '#F9EDCE', opacity: 0.5}}>23:41</div>
  </div>
);

/** Certidão de casamento (enviada pela Marina). */
const Certidao: React.FC<{t: number}> = ({t}) => (
  <div style={{width: 420, height: 300, background: '#F3E9D2', padding: '18px 22px', boxSizing: 'border-box', fontFamily: serifItalic, color: '#3A2E22', position: 'relative'}}>
    <div style={{fontFamily: sans, fontWeight: 800, fontSize: 21, letterSpacing: 2, textAlign: 'center'}}>CERTIDÃO DE CASAMENTO</div>
    <div style={{height: 2, background: '#B49A6A', margin: '8px 0 14px'}} />
    <div style={{fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: 1.15}}>Leonardo Souza</div>
    <div style={{fontSize: 24, textAlign: 'center', fontStyle: 'italic'}}>e</div>
    <div style={{fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: 1.15}}>Marina Alves</div>
    <div style={{fontFamily: sans, fontSize: 18, textAlign: 'center', marginTop: 10, opacity: 0.75}}>celebrado em 14/03/2019</div>
    <div style={{position: 'absolute', right: 18, bottom: 14, width: 86, height: 86, borderRadius: 43, border: '4px solid #B23A48', color: '#B23A48', fontFamily: sans, fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transform: `rotate(-14deg) scale(${lin(t, [1.0, 1.15, 1.3], [2.2, 0.9, 1])})`, opacity: lin(t, [1.0, 1.1], [0, 0.85])}}>
      CARTÓRIO
      <br />
      REGISTRADO
    </div>
  </div>
);

const PhotoMsg: React.FC<{t: number; kind: string}> = ({t, kind}) => (
  <div style={{width: 'fit-content', borderRadius: 18, overflow: 'hidden', marginBottom: 10, position: 'relative', background: '#1A1426'}}>
    <div style={{filter: `blur(${lin(t, [0, 0.9], [14, 0])}px)`}}>{kind === 'certidao' ? <Certidao t={t} /> : <PrintImg />}</div>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, [0.3, 0.6], [1, 0])}}>
      <div style={{width: 64, height: 64, borderRadius: 32, border: '6px solid rgba(255,255,255,0.35)', borderTopColor: '#fff', transform: `rotate(${t * 720}deg)`}} />
    </div>
  </div>
);

const ChatBubble: React.FC<{b: Bubble; t: number; time: string; frame: number}> = ({b, t, time, frame}) => {
  const {fps} = useVideoConfig();
  const mine = b.from === ME;
  const p = spring({frame: frame - Math.round(b.at * 30), fps, config: {damping: 13, stiffness: 190}});
  const grow = lin(t, [b.at, b.at + 0.2], [0, 1]);
  return (
    <div style={{maxHeight: grow * (b.photo ? 520 : 240), display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', margin: `${8 * grow}px 22px`, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: mine ? '100% 100%' : '0% 100%', opacity: Math.min(1, grow * 2)}}>
      <div
        style={{
          maxWidth: 520,
          padding: b.photo ? '10px 10px 8px' : '14px 22px 10px',
          borderRadius: 30,
          borderBottomRightRadius: mine ? 8 : 30,
          borderBottomLeftRadius: mine ? 30 : 8,
          background: mine ? C.teal : '#F9EDCE',
          color: C.navy,
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 36,
          lineHeight: 1.22,
          boxShadow: b.bomb ? `0 0 0 4px ${C.pink}, 0 10px 30px rgba(0,0,0,0.35)` : '0 6px 18px rgba(0,0,0,0.3)',
        }}
      >
        {b.photo && <PhotoMsg t={t - b.at} kind={b.photo} />}
        <div style={{padding: b.photo ? '0 10px' : 0}}>{b.text}</div>
        <div style={{fontSize: 22, opacity: 0.65, textAlign: 'right', marginTop: 4, paddingRight: b.photo ? 10 : 0}}>
          {time}
          {mine && <span style={{color: t - b.at > 0.7 ? '#2F7DD1' : 'inherit', fontWeight: 700}}>{'  ✓✓'}</span>}
        </div>
      </div>
    </div>
  );
};

const Phone: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const chat = chatAt(t);
  const ch = lastChange(t);
  const slide = ch ? ease(t, [ch.at - 0.25, ch.at + 0.15], [0, 1]) : 1;
  const all = bubblesFor(chat, t);
  const bubbles = all.slice(-5);
  const typingEv = EVENTS.find((e) => e.kind === 'msg' && e.chat === chat && t >= e.typingStart! && t < e.start);
  const hes = typingEv?.hesitate ? t - typingEv.typingStart! : 0;
  // a sogra digita, para, digita, para... ("digitou e apagou três vezes")
  const otherTyping = typingEv && typingEv.from !== ME && !(typingEv.hesitate && Math.floor(hes / 0.47) % 2 === 1);
  const myTyping = typingEv && typingEv.from === ME ? typingEv : undefined;
  const typed = myTyping && !myTyping.photo ? (myTyping.text ?? '').slice(0, Math.floor(((t - myTyping.typingStart!) / myTyping.typingDur!) * (myTyping.text ?? '').length)) : '';
  const bombAt = [...bombTimes].reverse().find((b) => t >= b && t - b < 1.4);
  const bombK = bombAt !== undefined ? lin(t, [bombAt, bombAt + 0.15, bombAt + 1.2, bombAt + 1.4], [0, 1, 1, 0]) : 0;
  const sh = bombAt !== undefined ? shake(frame, f(bombAt), 12, 14) : {x: 0, y: 0};
  const notify = [...NOTIFIES].reverse().find((n) => t >= n.start);
  const notifyP = notify ? lin(t, [notify.start, notify.start + 0.25, notify.start + 1.5, notify.start + 1.75], [0, 1, 1, 0]) : 0;
  // a última notificação (a sogra errando de novo) fica presa no topo
  const lastNotify = notify === NOTIFIES[NOTIFIES.length - 1] ? lin(t, [notify!.start, notify!.start + 0.25], [0, 1]) : notifyP;
  const buzz = notify && t < notify.start + 0.5 ? Math.sin(frame * 3.1) * 7 : 0;
  const info = CHATS[chat];
  // depois de "Tô dirigindo", o Léo sai do online
  const leoGone = EVENTS.find((e) => e.text?.startsWith('Tô dirigindo'))!;
  const offline = chat === 'leo' && t > leoGone.start + 1.2;
  const status = otherTyping ? 'digitando…' : offline ? 'visto por último hoje às 23:47' : 'online';
  const clock = `23:${String(41 + Math.floor(t / 12)).padStart(2, '0')}`;
  const enterX = (1 - slide) * 960;
  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.left,
        top: 690 - bombK * 40 + Math.sin(frame / 40) * 4,
        width: SAFE.right - SAFE.left,
        height: SAFE.bottom - 690,
        borderRadius: 56,
        background: '#0E1226',
        border: '14px solid #1B1E2E',
        boxShadow: '0 -20px 60px rgba(0,0,0,0.6)',
        overflow: 'hidden',
        transform: `translate(${sh.x + buzz}px, ${sh.y}px) scale(${1 + bombK * 0.04}) rotate(${Math.sin(frame / 55) * 0.4 + buzz * 0.15}deg)`,
        transformOrigin: '50% 30%',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 26px', borderBottom: '2px solid rgba(249,237,206,0.08)', transform: `translateX(${enterX * 0.3}px)`}}>
        <span style={{fontSize: 44, color: C.teal}}>‹</span>
        <div style={{width: 68, height: 68, borderRadius: 34, background: info.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.navy}}>{info.avatar}</div>
        <div>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 32, color: '#F9EDCE'}}>{info.name}</div>
          <div style={{fontFamily: sans, fontWeight: 500, fontSize: 24, color: otherTyping ? C.teal : offline ? C.pink : 'rgba(249,237,206,0.6)'}}>{status}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 104, bottom: 112, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', backgroundImage: 'radial-gradient(rgba(249,237,206,0.05) 2px, transparent 2px)', backgroundSize: '40px 40px', transform: `translateX(${enterX}px)`}}>
        {bubbles.map((b) => (
          <ChatBubble key={b.key} b={b} t={t} time={clock} frame={frame} />
        ))}
        {otherTyping && (
          <div style={{margin: '10px 26px', display: 'flex'}}>
            <div style={{background: '#F9EDCE', borderRadius: 30, padding: '22px 30px', display: 'flex', gap: 12}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: C.navy, opacity: 0.45 + 0.55 * Math.abs(Math.sin(frame / 5 - i * 0.8)), transform: `translateY(${-Math.abs(Math.sin(frame / 5 - i * 0.8)) * 8}px)`}} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div style={{position: 'absolute', left: 20, right: 20, bottom: 18, height: 84, borderRadius: 42, background: 'rgba(249,237,206,0.1)', display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: sans, fontSize: 30, whiteSpace: 'nowrap', overflow: 'hidden', color: typed ? '#F9EDCE' : 'rgba(249,237,206,0.4)'}}>
        {myTyping?.photo ? '📎 Enviando foto…' : typed || 'Mensagem'}
        {myTyping && !myTyping.photo && <span style={{opacity: frame % 20 < 10 ? 1 : 0, color: C.teal}}>|</span>}
      </div>
      {notify && (
        <div style={{position: 'absolute', left: 20, right: 20, top: 14 + (1 - lastNotify) * -200, opacity: lastNotify, background: '#F9EDCE', borderRadius: 30, padding: '22px 30px', boxShadow: `0 0 0 ${notify === NOTIFIES[NOTIFIES.length - 1] ? 4 : 0}px ${C.pink}, 0 20px 50px rgba(0,0,0,0.5)`}}>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 26, color: C.navy}}>{notify.name}</div>
          <div style={{fontFamily: sans, fontWeight: 500, fontSize: 32, color: C.navy}}>{notify.text}</div>
        </div>
      )}
    </div>
  );
};

/* ---------- Abertura, contagem e fim ---------- */
const Hook: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const words = [{t: 'MINHA SOGRA'}, {t: 'ME MANDOU'}, {t: 'UMA MENSAGEM'}, {t: 'QUE ERA PRO'}, {t: 'MEU NOIVO.', hi: true}];
  const out = lin(frame, [f(HOOK_END) - 8, f(HOOK_END)], [1, 0]);
  return (
    <AbsoluteFill style={{height: TOP_H, background: 'rgba(10,10,26,0.65)', opacity: out}}>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top + 4, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 68, lineHeight: 1.06, color: C.cream, letterSpacing: -2}}>
        {words.map((w, i) => {
          const s = spring({frame: frame + 14 - i * 2, fps, config: {damping: 14, stiffness: 180}});
          return (
            <div key={i} style={{transform: `translateY(${(1 - s) * 30}px)`, opacity: s}}>
              <span style={{background: w.hi ? C.yellow : 'transparent', color: w.hi ? C.navy : C.cream, padding: w.hi ? '0 22px' : 0, borderRadius: 10, fontSize: w.hi ? 88 : 68, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.85)'}}>{w.t}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Selo fixo: o casamento é sábado. Mantém a tensão o vídeo inteiro. */
const Countdown: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - f(HOOK_END), fps, config: {damping: 12, stiffness: 180}});
  const panic = t > (EVENTS.find((e) => e.split)?.start ?? 99);
  return (
    <div style={{position: 'absolute', left: 540, top: 548, transform: `translateX(-50%) scale(${s}) rotate(-3deg)`, transformOrigin: '50% 50%', whiteSpace: 'nowrap', padding: '10px 22px', borderRadius: 999, background: panic ? C.pink : C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 30, boxShadow: '0 8px 24px rgba(0,0,0,0.45)'}}>
      💍 CASAMENTO EM 4 DIAS
    </div>
  );
};

const EndCard: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 14, stiffness: 140}});
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 44% 45%, ${C.pink}33, transparent 55%)`}} />
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${1.12 - 0.12 * s})`}}>
        <div style={{marginTop: 280}}>
          <LogoMark size={170} grow={s} />
        </div>
        <div style={{marginTop: 22, fontFamily: sans, fontWeight: 600, fontSize: 34, letterSpacing: 8, color: C.yellow}}>CONVERSAS · FOLHEANDO</div>
        <div style={{marginTop: 50, fontFamily: sans, fontWeight: 700, fontSize: 44, color: C.cream, textAlign: 'center', lineHeight: 1.2, opacity: lin(frame, [10, 20], [0, 1])}}>O que a sogra sabe?</div>
        <div style={{marginTop: 30, fontFamily: sans, fontWeight: 800, fontSize: 132, lineHeight: 0.98, color: C.cream, textAlign: 'center'}}>
          {['PARTE 2', 'AMANHÃ'].map((line, li) => (
            <div key={line} style={{color: li ? C.pink : C.cream}}>
              {line.split('').map((ch, ci) => {
                const k = spring({frame: frame - 4 - li * 8 - ci * 1.5, fps, config: {damping: 12, stiffness: 200}});
                return (
                  <span key={ci} style={{display: 'inline-block', transform: `translateY(${(1 - k) * 60}px) scale(${0.6 + 0.4 * k})`, opacity: k, whiteSpace: 'pre'}}>
                    {ch}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div style={{marginTop: 54, padding: '20px 36px', borderRadius: 999, background: C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 38, transform: `scale(${spring({frame: frame - 26, fps, config: {damping: 10, stiffness: 160}})})`}}>12h · SEGUE PRA NÃO PERDER</div>
        <div style={{marginTop: 36, fontFamily: sans, fontWeight: 500, fontSize: 30, color: 'rgba(255,246,234,0.55)'}}>história fictícia</div>
      </div>
      <AbsoluteFill style={{background: '#FFFFFF', opacity: lin(frame, [0, 2, 9], [0.85, 0.85, 0])}} />
    </AbsoluteFill>
  );
};

/* ---------- Composição ---------- */
const nameAt = (t: number) => (t < HOOK_END ? ME : sceneAt(t)?.scene ?? ME);
const evAt = (t: number) => (t < HOOK_END ? undefined : sceneAt(t));

const CHANGES: number[] = [];
{
  let prev = nameAt(0);
  for (let fr = 1; fr < f(END); fr++) {
    const n = nameAt(fr / 30);
    if (n !== prev) CHANGES.push(fr / 30);
    prev = n;
  }
}
const TRANS = 0.3;

const TopScene: React.FC<{name: string; t: number; frame: number}> = ({name, t, frame}) =>
  name === 'sogra' ? <SograKitchen ev={evAt(t)} frame={frame} /> : name === 'leo' ? <LeoStreet ev={evAt(t)} frame={frame} /> : name === 'marina' ? <MarinaWindow frame={frame} /> : <LuRoom t={t} ev={evAt(t)} frame={frame} />;

export const Conversa02: React.FC<{showSafe?: boolean}> = ({showSafe = false}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const change = CHANGES.find((c) => t >= c && t < c + TRANS);
  const p = change !== undefined ? Easing.inOut(Easing.cubic)((t - change) / TRANS) : 1;
  const blur = change !== undefined ? Math.sin(Math.PI * p) * 14 : 0;
  const pulse = Math.max(0, ...bombTimes.map((b) => lin(t, [b, b + 0.1, b + 0.9], [0, 1, 0])));
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0A0B18 0%, #0A0B18 60%, #14162B 100%)'}}>
      {t < END ? (
        <>
          <AbsoluteFill style={{height: TOP_H, overflow: 'hidden'}}>
            {change !== undefined ? (
              <>
                <AbsoluteFill style={{transform: `translateX(${-p * 1080}px)`, filter: `blur(${blur}px)`}}>
                  <TopScene name={nameAt(change - 0.01)} t={change - 0.01} frame={frame} />
                </AbsoluteFill>
                <AbsoluteFill style={{transform: `translateX(${(1 - p) * 1080}px)`, filter: `blur(${blur}px)`}}>
                  <TopScene name={nameAt(t)} t={t} frame={frame} />
                </AbsoluteFill>
              </>
            ) : (
              <TopScene name={nameAt(t)} t={t} frame={frame} />
            )}
            <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 72%, rgba(10,11,24,0.95) 100%)'}} />
            {t < HOOK_END + 0.1 ? <Hook frame={frame} /> : <Countdown t={t} frame={frame} />}
          </AbsoluteFill>
          <Phone t={t} frame={frame} />
          <AbsoluteFill style={{boxShadow: `inset 0 0 ${160 * pulse}px ${60 * pulse}px rgba(255,78,114,${0.55 * pulse})`, pointerEvents: 'none'}} />
        </>
      ) : (
        <Sequence from={f(END)}>
          <EndCard frame={frame - f(END)} />
        </Sequence>
      )}
      <Grain opacity={0.06} />

      {/* sons do celular */}
      {EVENTS.filter((e) => e.kind === 'msg').flatMap((e) => {
        const items: JSX.Element[] = [];
        const mine = e.from === ME;
        items.push(
          <Sequence key={`s${e.start}`} from={f(e.start) - 1} durationInFrames={30} name="Som da mensagem">
            <Audio src={staticFile(mine ? 'sfx/msg_enviada.mp3' : 'sfx/msg_recebida.mp3')} volume={0.6} />
          </Sequence>,
        );
        if (e.split)
          items.push(
            <Sequence key={`s2${e.start}`} from={f(e.start + 1.4) - 1} durationInFrames={30} name="Som da mensagem 2">
              <Audio src={staticFile('sfx/msg_recebida.mp3')} volume={0.6} />
            </Sequence>,
          );
        if (mine && !e.photo)
          items.push(
            <Sequence key={`d${e.start}`} from={f(e.typingStart!)} durationInFrames={f(e.typingDur!)} name="Digitando">
              <Audio src={staticFile('sfx/digitando.mp3')} volume={0.45} />
            </Sequence>,
          );
        return items;
      })}
      {bombTimes.map((b) => (
        <Sequence key={`b${b}`} from={f(b) + 2} durationInFrames={60} name="Impacto">
          <Audio src={staticFile('sfx/impacto.mp3')} volume={0.5} />
        </Sequence>
      ))}
      {EVENTS.filter((e) => e.kind === 'think' && (e.expr === 'shock' || e.flash)).map((e) => (
        <Sequence key={`k${e.start}`} from={f(e.start)} durationInFrames={60} name="Impacto do pensamento">
          <Audio src={staticFile('sfx/impacto.mp3')} volume={0.35} />
        </Sequence>
      ))}
      {NOTIFIES.map((n) => (
        <Sequence key={`n${n.start}`} from={f(n.start)} durationInFrames={30} name="Notificação">
          <Audio src={staticFile('sfx/msg_recebida.mp3')} volume={0.8} />
        </Sequence>
      ))}
      {/* sem narração: a trilha sobe um pouco para segurar o clima */}
      <Audio src={staticFile('sfx/trilha.mp3')} loop volume={(fr) => interpolate(fr / 30, [0, 1, END - 1, END + 3.5, END + 4], [0, 0.3, 0.3, 0.35, 0], cl)} />
      <Audio src={staticFile('sfx/relogio.mp3')} loop volume={(fr) => (fr / 30 > NOTIFIES[0].start && fr / 30 < END ? 0.12 : 0)} />
      {CHANGES.map((c) => (
        <Sequence key={`w${c}`} from={f(c)} durationInFrames={20} name="Transição">
          <Audio src={staticFile('sfx/puxao.mp3')} volume={0.2} />
        </Sequence>
      ))}
      {showSafe && <SafeZoneOverlay />}
    </AbsoluteFill>
  );
};
