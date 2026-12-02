import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, Expr, Person, PersonBack, mixExpr} from '../components/Characters';
import {LogoMark} from '../components/Logo';
import {Grain} from '../components/Overlays';
import {SAFE, SafeZoneOverlay} from '../components/SafeZone';
import {C, sans, serifItalic} from '../theme';
import {ease, f, lin, rand, shake} from '../lib/anim';
import timeline from './timeline.json';

type Ev = {
  kind: string; from?: string; chat?: string; text?: string; split?: string[]; splitAt?: number; audio?: string;
  scene?: string; expr?: string; bomb?: boolean; id?: string; deletes?: string; standUp?: boolean; photo?: boolean; hesitate?: boolean; flash?: boolean;
  start: number; typingStart?: number; typingDur?: number; audioDur?: number;
};
const EVENTS = timeline.events as Ev[];
const TOP_H = 720; // cena de cima; o celular fica dentro da zona segura (y 690 a 1440)
const END = EVENTS.find((e) => e.kind === 'end')!.start;
const NOTIFY = EVENTS.find((e) => e.kind === 'notify')!;
const HOOK_END = EVENTS[0].audioDur! - 0.1;
const CHAT_SWITCH = NOTIFY.start + 1.1;

const EXPRS: Record<string, Expr> = {
  ...EXPR,
  laugh: {...EXPR.helpful, smile: 0.85, mouthOpen: 0.35, eyeOpen: 0.75},
  nervous: {...EXPR.worried, smile: 0.25, mouthOpen: 0.1},
  fake: {...EXPR.worried, smile: 0.55, browAngle: 0.65},
  angry: {...EXPR.serious, browAngle: -0.9, eyeOpen: 0.85, smile: -0.45},
  determined: {...EXPR.tense, browAngle: -0.6, smile: -0.25, eyeOpen: 1.05},
};

/* ---------- Estado em cada instante ---------- */
const sceneAt = (t: number) => {
  let cur: Ev | undefined;
  for (const e of EVENTS) if (e.scene && (e.typingStart ?? e.start) <= t) cur = e;
  return cur;
};

/* ---------- Cenários de cima ---------- */
const ThoughtBubble: React.FC<{text: string; p: number; x: number; y: number; frame: number}> = ({text, p, x, y, frame}) => (
  <div style={{position: 'absolute', left: x, top: y + Math.sin(frame / 12) * 6, transform: `scale(${p})`, transformOrigin: '10% 100%', opacity: Math.min(1, p * 1.5)}}>
    <div style={{background: '#FFF6EA', borderRadius: 60, padding: '22px 38px', fontFamily: serifItalic, fontStyle: 'italic', fontWeight: 500, fontSize: 46, lineHeight: 1.12, color: C.navy, boxShadow: '0 12px 40px rgba(0,0,0,0.45)', maxWidth: 430 - 0}}>{text}</div>
    <div style={{position: 'absolute', left: 30, bottom: -34, width: 30, height: 30, borderRadius: 15, background: '#FFF6EA'}} />
    <div style={{position: 'absolute', left: 10, bottom: -62, width: 18, height: 18, borderRadius: 9, background: '#FFF6EA'}} />
  </div>
);

const BiaRoom: React.FC<{t: number; ev?: Ev; frame: number}> = ({t, ev, frame}) => {
  const think = ev?.kind === 'think' ? ev : undefined;
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
  const stand = ev?.standUp ? lin(t, [ev.start + 0.3, ev.start + 0.9], [0, 1]) : 0;
  const {fps} = useVideoConfig();
  const zin = think ? spring({frame: frame - f(think.start), fps, config: {damping: 16, stiffness: 120}}) : 0;
  const zoom = 1.04 + Math.sin(frame / 90) * 0.015 + zin * 0.08;
  const typing = ev?.kind === 'msg' && ev.from === 'bia' && t >= ev.typingStart! && t < ev.start;
  const tap = typing ? Math.sin(frame * 1.9) * 6 : 0;
  const sh = ev?.expr === 'shock' && ev.kind === 'think' ? shake(frame, f(ev.start), 10, 8) : {x: 0, y: 0};
  const startle = ev?.expr === 'shock' ? spring({frame: frame - f(ev.start), fps, config: {damping: 9, stiffness: 220}}) : 0;
  const breathe = Math.sin(frame / 22) * 0.008;
  return (
    <AbsoluteFill style={{background: '#211C33', transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#2A2342" />
        <rect x={760} y={90} width={240} height={300} fill="#0B1433" stroke="#3A3352" strokeWidth={14} />
        <circle cx={920} cy={160} r={26} fill="#E9E4D0" opacity={0.85} />
        <path d="M 0 60 Q 270 140 540 70 Q 810 140 1080 60" stroke="#5A5070" strokeWidth={3} fill="none" />
        {Array.from({length: 16}).map((_, i) => {
          const x = (i + 0.5) * 67;
          const y = 60 + Math.sin((x / 1080) * Math.PI * 2) * -30 + 40 * Math.abs(Math.sin((x / 540) * Math.PI));
          return <circle key={i} cx={x} cy={y} r={7} fill="#FFD27A" opacity={0.55 + 0.45 * Math.abs(Math.sin(frame / 20 + i))} />;
        })}
        <rect x={140} y={300} width={800} height={260} rx={30} fill="#4B3A5E" />
        <rect x={80} y={540} width={920} height={260} rx={40} fill="#E9DFF0" opacity={0.9} />
        <rect x={80} y={700} width={920} height={200} fill="#3A2C4A" />
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(390 ${300 - stand * 60 - startle * 18 + (1 - startle) * 0}) scale(${0.52 * (1 + breathe)}) rotate(${-startle * 3 * (1 - lin(t, [ev?.start ?? 0, (ev?.start ?? 0) + 0.8], [0, 1]))})`}>
          <Person
            who="bia"
            id="bia"
            pose={stand > 0.5 ? 'stand' : 'sit'}
            expr={think ? expr : mixExpr(EXPR.neutral, expr, lin(t, [ev?.typingStart ?? 0, (ev?.typingStart ?? 0) + 0.3], [0, 1]))}
            look={{x: 0.05, y: think ? 0.1 : 0.85}}
            arms={{left: {elbow: [-200, 520], hand: [-50, 440 + tap]}, right: {elbow: [200, 520], hand: [50, 450 - tap]}}}
            holdPhone="left"
            phoneGlow={1}
            blinkSeed={3}
          />
        </g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 36% 55%, rgba(90,150,255,0.22), rgba(0,0,0,0) 30%)', mixBlendMode: 'screen'}} />
      {think?.flash && <AbsoluteFill style={{background: '#FF2E4D', mixBlendMode: 'screen', opacity: lin(t, [think.start, think.start + 0.06, think.start + 0.6], [0, 0.45, 0])}} />}
      {think && <ThoughtBubble text={think.text!} p={spring({frame: frame - f(think.start), fps, config: {damping: 11, stiffness: 200}}) * lin(t, [think.start + think.audioDur! + 0.15, think.start + think.audioDur! + 0.35], [1, 0])} x={470} y={250} frame={frame} />}
    </AbsoluteFill>
  );
};

const RafaBar: React.FC<{t: number; ev?: Ev; frame: number}> = ({ev, frame}) => {
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
  const laughing = ev?.expr === 'laugh';
  const bob = laughing ? Math.abs(Math.sin(frame / 3)) * -10 : Math.sin(frame / 22) * 3;
  const tilt = laughing ? Math.sin(frame / 3) * 3 : ev?.expr === 'nervous' ? Math.sin(frame / 6) * 2 : 0;
  return (
    <AbsoluteFill style={{background: '#0B0D1E', transform: `scale(${1.04 + Math.sin(frame / 80) * 0.02})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#0D1024" />
        <rect x={40} y={120} width={660} height={640} fill="#2A2238" />
        <rect x={80} y={260} width={580} height={360} fill="#E8A55A" opacity={0.75} />
        {Array.from({length: 6}).map((_, i) => (
          <g key={i} opacity={0.75}>
            <circle cx={140 + i * 95} cy={430 + (i % 2) * 20} r={30} fill="#3A2418" />
            <rect x={110 + i * 95} y={460 + (i % 2) * 20} width={60} height={160} rx={24} fill="#3A2418" />
          </g>
        ))}
        <text x={370} y={215} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={110} fill="none" stroke="#FF4E72" strokeWidth={7} opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 9))}>BAR</text>
        <text x={370} y={215} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={110} fill="#FF9DB1" opacity={0.35}>BAR</text>
        <rect y={760} width={1080} height={140} fill="#1C1B26" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 35% 20%, rgba(255,78,114,0.25), rgba(0,0,0,0) 45%)', mixBlendMode: 'screen'}} />
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(700 ${300 + bob}) scale(0.48) rotate(${tilt})`}>
          <Person who="rafa" id="rafa" pose="stand" expr={expr} look={{x: -0.1, y: 0.8}} arms={{left: {elbow: [-200, 480], hand: [-40, 420]}, right: {elbow: [210, 500], hand: [140, 640]}}} holdPhone="left" phoneGlow={1} blinkSeed={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const OutraBar: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill style={{background: '#08070F', transform: `scale(${1.06 + frame * 0.0004})`}}>
    <svg width={1080} height={TOP_H}>
      <rect width={1080} height={TOP_H} fill="#0C0A16" />
      <rect x={0} y={420} width={1080} height={60} fill="#3A2418" />
      {Array.from({length: 8}).map((_, i) => (
        <rect key={i} x={60 + i * 130} y={330} width={36} height={90} rx={8} fill={i % 2 ? '#2EC4B6' : '#FF4E72'} opacity={0.35} />
      ))}
    </svg>
    {/* o Rafa ao fundo, desfocado, no balcão */}
    <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0, filter: 'blur(5px)', opacity: 0.8}}>
      <g transform="translate(820 230) scale(0.3)">
        <PersonBack who="rafa" />
      </g>
    </svg>
    {/* a outra: silhueta com luz de neon no contorno */}
    <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(420 400) scale(0.62)">
        <path d="M -130 -40 C -150 -200 150 -200 130 -40 C 150 60 160 160 120 260 L -120 260 C -160 160 -150 60 -130 -40 Z" fill="#05040A" stroke="#FF4E72" strokeWidth={5} opacity={0.98} />
        <path d="M -230 600 C -230 380 -150 300 0 300 C 150 300 230 380 230 600 Z" fill="#05040A" stroke="#2EC4B6" strokeWidth={4} />
        <rect x={150} y={420} width={60} height={110} rx={8} fill="#E8A55A" opacity={0.6} />
      </g>
      <rect x={0} y={760} width={1080} height={140} fill="#14111E" />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 15% 30%, rgba(255,78,114,0.2), rgba(0,0,0,0) 45%)', mixBlendMode: 'screen'}} />
    <div style={{position: 'absolute', left: 390, top: 250, fontFamily: sans, fontWeight: 800, fontSize: 110, color: '#FF4E72', opacity: 0.25 + 0.15 * Math.sin(frame / 10)}}>?</div>
  </AbsoluteFill>
);

/* ---------- Celular ---------- */
type Bubble = {key: string; from: string; text: string; at: number; deleted: boolean; bomb: boolean; photo?: boolean};

const bubblesFor = (chat: string, t: number): Bubble[] => {
  const out: Bubble[] = [];
  for (const e of EVENTS) {
    if (e.kind !== 'msg' || e.chat !== chat) continue;
    const deletedBy = EVENTS.find((d) => d.deletes && d.deletes === e.id);
    const deleted = !!deletedBy && t >= deletedBy.start + 0.3;
    if (e.split) {
      const t2 = e.start + e.audioDur! * (e.splitAt ?? 0.5);
      if (t >= e.start) out.push({key: `${e.start}a`, from: e.from!, text: e.split[0], at: e.start, deleted, bomb: false});
      if (t >= t2) out.push({key: `${e.start}b`, from: e.from!, text: e.split[1], at: t2, deleted, bomb: !!e.bomb});
    } else if (t >= e.start) out.push({key: `${e.start}`, from: e.from!, text: e.text!, at: e.start, deleted, bomb: !!e.bomb, photo: !!e.photo});
  }
  return out;
};

/** Foto enviada pela outra: o Rafa de costas no bar, de camisa vermelha. Carrega desfocada e fica nítida. */
const PhotoMsg: React.FC<{t: number}> = ({t}) => (
  <div style={{width: 440, height: 300, borderRadius: 20, overflow: 'hidden', marginBottom: 10, position: 'relative', background: '#1A1426'}}>
    <svg width={440} height={300} style={{filter: `blur(${lin(t, [0, 0.9], [14, 0])}px)`, transform: `scale(${1.08 - lin(t, [0, 0.9], [0, 0.08])})`}}>
      <rect width={440} height={300} fill="#2A1E2E" />
      <rect y={170} width={440} height={130} fill="#4A2E22" />
      {Array.from({length: 6}).map((_, i) => (
        <rect key={i} x={20 + i * 72} y={70} width={22} height={60} rx={6} fill={i % 2 ? '#2EC4B6' : '#FF4E72'} opacity={0.5} />
      ))}
      <circle cx={380} cy={60} r={40} fill="#FFB347" opacity={0.35} />
      <g transform="translate(220 112) scale(0.24)">
        <PersonBack who="rafa" />
      </g>
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, [0.3, 0.6], [1, 0])}}>
      <div style={{width: 64, height: 64, borderRadius: 32, border: '6px solid rgba(255,255,255,0.35)', borderTopColor: '#fff', transform: `rotate(${t * 720}deg)`}} />
    </div>
  </div>
);

const ChatBubble: React.FC<{b: Bubble; t: number; time: string; frame: number}> = ({b, t, time, frame}) => {
  const {fps} = useVideoConfig();
  const mine = b.from === 'bia';
  const p = spring({frame: frame - Math.round(b.at * 30), fps, config: {damping: 13, stiffness: 190}});
  const grow = lin(t, [b.at, b.at + 0.2], [0, 1]);
  return (
    <div style={{maxHeight: grow * (b.photo ? 480 : 240), overflow: 'visible', display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', margin: `${8 * grow}px 22px`, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: mine ? '100% 100%' : '0% 100%', opacity: Math.min(1, grow * 2)}}>
      <div
        style={{
          maxWidth: 520,
          padding: '14px 22px 10px',
          borderRadius: 30,
          borderBottomRightRadius: mine ? 8 : 30,
          borderBottomLeftRadius: mine ? 30 : 8,
          background: b.deleted ? 'rgba(249,237,206,0.12)' : mine ? C.teal : '#F9EDCE',
          color: b.deleted ? 'rgba(249,237,206,0.6)' : C.navy,
          fontFamily: sans,
          fontStyle: b.deleted ? 'italic' : 'normal',
          fontWeight: 500,
          fontSize: 36,
          lineHeight: 1.22,
          boxShadow: b.bomb && !b.deleted ? `0 0 0 4px ${C.pink}, 0 10px 30px rgba(0,0,0,0.35)` : '0 6px 18px rgba(0,0,0,0.3)',
        }}
      >
        {b.photo && <PhotoMsg t={t - b.at} />}
        {b.deleted ? '🚫 Mensagem apagada' : b.text}
        <div style={{fontSize: 22, opacity: 0.65, textAlign: 'right', marginTop: 4}}>
          {time}
          {mine && <span style={{color: t - b.at > 0.7 ? '#2F7DD1' : 'inherit', fontWeight: 700}}>{'  ✓✓'}</span>}
        </div>
      </div>
    </div>
  );
};

const Phone: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const chat = t >= CHAT_SWITCH ? 'outra' : 'rafa';
  const slide = ease(t, [CHAT_SWITCH - 0.25, CHAT_SWITCH + 0.15], [0, 1]);
  const bubbles = bubblesFor(chat, t).slice(-6);
  const typingEv = EVENTS.find((e) => e.kind === 'msg' && e.chat === chat && t >= e.typingStart! && t < e.start);
  const hesitating = typingEv?.hesitate ? (t - typingEv.typingStart!) % 2.8 : 0;
  const otherTyping = typingEv && typingEv.from !== 'bia' && !(typingEv.hesitate && hesitating > 1.0 && hesitating < 1.8);
  const myTyping = typingEv && typingEv.from === 'bia' ? typingEv : undefined;
  const typed = myTyping ? (myTyping.text ?? '').slice(0, Math.floor(((t - myTyping.typingStart!) / myTyping.typingDur!) * (myTyping.text ?? '').length)) : '';
  const bombEv = [...bubblesFor(chat, t)].reverse().find((b) => b.bomb && !b.deleted && t - b.at < 1.4);
  const bombK = bombEv ? lin(t, [bombEv.at, bombEv.at + 0.15, bombEv.at + 1.2, bombEv.at + 1.4], [0, 1, 1, 0]) : 0;
  const sh = bombEv ? shake(frame, f(bombEv.at), 12, 14) : {x: 0, y: 0};
  const notifyP = lin(t, [NOTIFY.start, NOTIFY.start + 0.25, NOTIFY.start + 1.3, NOTIFY.start + 1.5], [0, 1, 1, 0]);
  const buzz = t >= NOTIFY.start && t < NOTIFY.start + 0.5 ? Math.sin(frame * 3.1) * 7 : 0;
  const name = chat === 'rafa' ? 'Rafa ❤️' : '+55 11 98•••-••47';
  const status = otherTyping ? 'digitando…' : 'online';
  const clock = `22:${String(14 + Math.floor(t / 8)).padStart(2, '0')}`;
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
      {/* cabeçalho da conversa */}
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 26px', borderBottom: '2px solid rgba(249,237,206,0.08)', transform: `translateX(${chat === 'outra' ? (1 - slide) * 300 : 0}px)`}}>
        <span style={{fontSize: 44, color: C.teal}}>‹</span>
        <div style={{width: 68, height: 68, borderRadius: 34, background: chat === 'rafa' ? C.pink : '#5A5F6E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.navy}}>
          {chat === 'rafa' ? 'R' : '?'}
        </div>
        <div>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 32, color: '#F9EDCE'}}>{name}</div>
          <div style={{fontFamily: sans, fontWeight: 500, fontSize: 24, color: otherTyping ? C.teal : 'rgba(249,237,206,0.6)'}}>{status}</div>
        </div>
      </div>
      {/* mensagens, empilhadas de baixo pra cima */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 104, bottom: 112, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', backgroundImage: 'radial-gradient(rgba(249,237,206,0.05) 2px, transparent 2px)', backgroundSize: '40px 40px', transform: `translateX(${chat === 'outra' ? (1 - slide) * 960 : 0}px)`}}>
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
      {/* campo de digitar */}
      <div style={{position: 'absolute', left: 20, right: 20, bottom: 18, height: 84, borderRadius: 42, background: 'rgba(249,237,206,0.1)', display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: sans, fontSize: 30, whiteSpace: 'nowrap', overflow: 'hidden', color: typed ? '#F9EDCE' : 'rgba(249,237,206,0.4)'}}>
        {typed || 'Mensagem'}
        {myTyping && <span style={{opacity: frame % 20 < 10 ? 1 : 0, color: C.teal}}>|</span>}
      </div>
      {/* notificação da mensagem desconhecida */}
      <div style={{position: 'absolute', left: 20, right: 20, top: 14 + (1 - notifyP) * -200, opacity: notifyP, background: '#F9EDCE', borderRadius: 30, padding: '22px 30px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: sans, fontWeight: 700, fontSize: 26, color: C.navy}}>+55 11 98•••-••47</div>
        <div style={{fontFamily: sans, fontWeight: 500, fontSize: 32, color: C.navy}}>{NOTIFY.text}</div>
      </div>
    </div>
  );
};

/* ---------- Abertura e fim ---------- */
const Hook: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const words = [{t: 'MEU NAMORADO'}, {t: 'MANDOU PRA MIM'}, {t: 'UMA MENSAGEM'}, {t: 'QUE ERA PRA'}, {t: 'OUTRA.', hi: true}];
  const out = lin(frame, [f(HOOK_END) - 8, f(HOOK_END)], [1, 0]);
  return (
    <AbsoluteFill style={{height: TOP_H, background: 'rgba(10,10,26,0.6)', opacity: out}}>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top + 4, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 68, lineHeight: 1.06, color: C.cream, letterSpacing: -2}}>
        {words.map((w, i) => {
          const s = spring({frame: frame + 14 - i * 2, fps, config: {damping: 14, stiffness: 180}});
          return (
            <div key={i} style={{transform: `translateY(${(1 - s) * 30}px)`, opacity: s}}>
              <span style={{background: w.hi ? C.yellow : 'transparent', color: w.hi ? C.navy : C.cream, padding: w.hi ? '0 22px' : 0, borderRadius: 10, fontSize: w.hi ? 92 : 68, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.85)'}}>{w.t}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 14, stiffness: 140}});
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 44% 45%, ${C.pink}33, transparent 55%)`}} />
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${1.12 - 0.12 * s})`}}>
      <div style={{marginTop: 300}}>
        <LogoMark size={190} grow={s} />
      </div>
      <div style={{marginTop: 26, fontFamily: sans, fontWeight: 600, fontSize: 34, letterSpacing: 8, color: C.yellow}}>CONVERSAS · FOLHEANDO</div>
      <div style={{marginTop: 70, fontFamily: sans, fontWeight: 800, fontSize: 132, lineHeight: 0.98, color: C.cream, textAlign: 'center'}}>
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
      <div style={{marginTop: 60, padding: '20px 36px', borderRadius: 999, background: C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 38, transform: `scale(${spring({frame: frame - 26, fps, config: {damping: 10, stiffness: 160}})})`}}>12h · SEGUE PRA NÃO PERDER</div>
      <div style={{marginTop: 40, fontFamily: sans, fontWeight: 500, fontSize: 30, color: 'rgba(255,246,234,0.55)'}}>história fictícia</div>
      </div>
      <AbsoluteFill style={{background: '#FFFFFF', opacity: lin(frame, [0, 2, 9], [0.85, 0.85, 0])}} />
    </AbsoluteFill>
  );
};

/* ---------- Composição ---------- */
const nameAt = (t: number) => (t < HOOK_END ? 'bia' : sceneAt(t)?.scene ?? 'bia');
const evAt = (t: number) => (t < HOOK_END ? undefined : sceneAt(t));

// Momentos em que a cena de cima troca (para a transição)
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
  name === 'rafa' ? <RafaBar t={t} ev={evAt(t)} frame={frame} /> : name === 'outra' ? <OutraBar frame={frame} /> : <BiaRoom t={t} ev={evAt(t)} frame={frame} />;

export const Conversa01: React.FC<{showSafe?: boolean}> = ({showSafe = false}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const change = CHANGES.find((c) => t >= c && t < c + TRANS);
  const p = change !== undefined ? Easing.inOut(Easing.cubic)((t - change) / TRANS) : 1;
  const blur = change !== undefined ? Math.sin(Math.PI * p) * 14 : 0;
  // pulso rosa nas bordas quando chega mensagem-bomba
  const bombTimes = EVENTS.filter((e) => e.kind === 'msg' && e.bomb).map((e) => (e.split ? e.start + e.audioDur! * (e.splitAt ?? 0.5) : e.start));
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
            {t < HOOK_END + 0.1 && <Hook frame={frame} />}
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

      {/* vozes */}
      {EVENTS.filter((e) => e.audio).map((e) => (
        <Sequence key={e.audio} from={f(e.start)} name={`Voz ${e.audio}`}>
          <Audio src={staticFile(`conversa01/${e.audio}.mp3`)} volume={e.kind === 'think' ? 1.1 : 1} />
        </Sequence>
      ))}
      {/* sons do celular */}
      {EVENTS.filter((e) => e.kind === 'msg').flatMap((e) => {
        const items: JSX.Element[] = [];
        const mine = e.from === 'bia';
        items.push(
          <Sequence key={`s${e.start}`} from={f(e.start) - 1} durationInFrames={30} name="Som da mensagem">
            <Audio src={staticFile(mine ? 'sfx/msg_enviada.mp3' : 'sfx/msg_recebida.mp3')} volume={0.55} />
          </Sequence>,
        );
        if (e.split) {
          items.push(
            <Sequence key={`s2${e.start}`} from={f(e.start + e.audioDur! * (e.splitAt ?? 0.5)) - 1} durationInFrames={30} name="Som da mensagem 2">
              <Audio src={staticFile('sfx/msg_recebida.mp3')} volume={0.55} />
            </Sequence>,
          );
        }
        if (mine) {
          items.push(
            <Sequence key={`d${e.start}`} from={f(e.typingStart!)} durationInFrames={f(e.typingDur!)} name="Digitando">
              <Audio src={staticFile('sfx/digitando.mp3')} volume={0.4} />
            </Sequence>,
          );
        }
        if (e.bomb) {
          const at = e.split ? e.start + e.audioDur! * (e.splitAt ?? 0.5) : e.start;
          items.push(
            <Sequence key={`b${e.start}`} from={f(at) + 2} durationInFrames={60} name="Impacto">
              <Audio src={staticFile('sfx/impacto.mp3')} volume={0.45} />
            </Sequence>,
          );
        }
        return items;
      })}
      <Sequence from={f(NOTIFY.start)} durationInFrames={30} name="Notificação">
        <Audio src={staticFile('sfx/msg_recebida.mp3')} volume={0.7} />
      </Sequence>
      <Audio src={staticFile('sfx/trilha.mp3')} loop volume={(fr) => interpolate(fr / 30, [0, 1, END - 1, END + 3.5, END + 4.2], [0, 0.12, 0.12, 0.2, 0], cl)} />
      <Audio src={staticFile('sfx/bar.mp3')} loop volume={(fr) => (['rafa', 'outra'].includes(nameAt(fr / 30)) && fr / 30 < END ? 0.12 : 0)} />
      {CHANGES.map((c) => (
        <Sequence key={`w${c}`} from={f(c)} durationInFrames={20} name="Transição">
          <Audio src={staticFile('sfx/puxao.mp3')} volume={0.18} />
        </Sequence>
      ))}
      {showSafe && <SafeZoneOverlay />}
    </AbsoluteFill>
  );
};
