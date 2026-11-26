import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, Expr, Person, PersonBack, mixExpr} from '../components/Characters';
import {LogoMark} from '../components/Logo';
import {Grain} from '../components/Overlays';
import {C, sans, serifItalic} from '../theme';
import {ease, f, lin, rand, shake} from '../lib/anim';
import timeline from './timeline.json';

type Ev = {
  kind: string; from?: string; chat?: string; text?: string; split?: string[]; splitAt?: number; audio?: string;
  scene?: string; expr?: string; bomb?: boolean; id?: string; deletes?: string; standUp?: boolean;
  start: number; typingStart?: number; typingDur?: number; audioDur?: number;
};
const EVENTS = timeline.events as Ev[];
const TOP_H = 900;
const END = EVENTS.find((e) => e.kind === 'end')!.start;
const NOTIFY = EVENTS.find((e) => e.kind === 'notify')!;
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
const ThoughtBubble: React.FC<{text: string; p: number; x: number; y: number}> = ({text, p, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: '10% 100%', opacity: p}}>
    <div style={{background: '#FFF6EA', borderRadius: 60, padding: '22px 38px', fontFamily: serifItalic, fontStyle: 'italic', fontWeight: 500, fontSize: 54, lineHeight: 1.1, color: C.navy, boxShadow: '0 12px 40px rgba(0,0,0,0.45)', maxWidth: 520}}>{text}</div>
    <div style={{position: 'absolute', left: 30, bottom: -34, width: 30, height: 30, borderRadius: 15, background: '#FFF6EA'}} />
    <div style={{position: 'absolute', left: 10, bottom: -62, width: 18, height: 18, borderRadius: 9, background: '#FFF6EA'}} />
  </div>
);

const BiaRoom: React.FC<{t: number; ev?: Ev; frame: number}> = ({t, ev, frame}) => {
  const think = ev?.kind === 'think' ? ev : undefined;
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
  const stand = ev?.standUp ? lin(t, [ev.start + 0.3, ev.start + 0.9], [0, 1]) : 0;
  const zoom = 1.05 + Math.sin(frame / 90) * 0.02 + (think ? 0.06 : 0);
  const sh = ev?.expr === 'shock' && ev.kind === 'think' ? shake(frame, f(ev.start), 10, 8) : {x: 0, y: 0};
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
        <g transform={`translate(400 ${215 - stand * 60}) scale(0.58)`}>
          <Person
            who="bia"
            id="bia"
            pose={stand > 0.5 ? 'stand' : 'sit'}
            expr={think ? expr : mixExpr(EXPR.neutral, expr, lin(t, [ev?.typingStart ?? 0, (ev?.typingStart ?? 0) + 0.3], [0, 1]))}
            look={{x: 0.05, y: think ? 0.1 : 0.85}}
            arms={{left: {elbow: [-200, 520], hand: [-50, 440]}, right: {elbow: [200, 520], hand: [50, 450]}}}
            holdPhone="left"
            phoneGlow={1}
            blinkSeed={3}
          />
        </g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 37% 40%, rgba(90,150,255,0.22), rgba(0,0,0,0) 30%)', mixBlendMode: 'screen'}} />
      {think && <ThoughtBubble text={think.text!} p={lin(t, [think.start, think.start + 0.25], [0, 1]) * lin(t, [think.start + think.audioDur! + 0.25, think.start + think.audioDur! + 0.45], [1, 0])} x={520} y={60} />}
    </AbsoluteFill>
  );
};

const RafaBar: React.FC<{t: number; ev?: Ev; frame: number}> = ({ev, frame}) => {
  const expr = EXPRS[ev?.expr ?? 'neutral'] ?? EXPR.neutral;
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
        <g transform="translate(840 180) scale(0.52)">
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
      <g transform="translate(330 300)">
        <path d="M -130 -40 C -150 -200 150 -200 130 -40 C 150 60 160 160 120 260 L -120 260 C -160 160 -150 60 -130 -40 Z" fill="#05040A" stroke="#FF4E72" strokeWidth={5} opacity={0.98} />
        <path d="M -230 600 C -230 380 -150 300 0 300 C 150 300 230 380 230 600 Z" fill="#05040A" stroke="#2EC4B6" strokeWidth={4} />
        <rect x={150} y={420} width={60} height={110} rx={8} fill="#E8A55A" opacity={0.6} />
      </g>
      <rect x={0} y={760} width={1080} height={140} fill="#14111E" />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 15% 30%, rgba(255,78,114,0.2), rgba(0,0,0,0) 45%)', mixBlendMode: 'screen'}} />
    <div style={{position: 'absolute', left: 280, top: 150, fontFamily: sans, fontWeight: 800, fontSize: 120, color: '#FF4E72', opacity: 0.25 + 0.15 * Math.sin(frame / 10)}}>?</div>
  </AbsoluteFill>
);

/* ---------- Celular ---------- */
type Bubble = {key: string; from: string; text: string; at: number; deleted: boolean; bomb: boolean};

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
    } else if (t >= e.start) out.push({key: `${e.start}`, from: e.from!, text: e.text!, at: e.start, deleted, bomb: !!e.bomb});
  }
  return out;
};

const ChatBubble: React.FC<{b: Bubble; t: number; time: string}> = ({b, t, time}) => {
  const mine = b.from === 'bia';
  const p = lin(t, [b.at, b.at + 0.18], [0, 1]);
  return (
    <div style={{display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', margin: '10px 26px', transform: `scale(${0.85 + 0.15 * p}) translateY(${(1 - p) * 20}px)`, transformOrigin: mine ? '100% 100%' : '0% 100%', opacity: p}}>
      <div
        style={{
          maxWidth: 680,
          padding: '18px 26px 14px',
          borderRadius: 30,
          borderBottomRightRadius: mine ? 8 : 30,
          borderBottomLeftRadius: mine ? 30 : 8,
          background: b.deleted ? 'rgba(249,237,206,0.12)' : mine ? C.teal : '#F9EDCE',
          color: b.deleted ? 'rgba(249,237,206,0.6)' : C.navy,
          fontFamily: sans,
          fontStyle: b.deleted ? 'italic' : 'normal',
          fontWeight: 500,
          fontSize: 44,
          lineHeight: 1.25,
          boxShadow: b.bomb && !b.deleted ? `0 0 0 4px ${C.pink}, 0 10px 30px rgba(0,0,0,0.35)` : '0 6px 18px rgba(0,0,0,0.3)',
        }}
      >
        {b.deleted ? '🚫 Mensagem apagada' : b.text}
        <div style={{fontSize: 24, opacity: 0.6, textAlign: 'right', marginTop: 4}}>{time}{mine ? '  ✓✓' : ''}</div>
      </div>
    </div>
  );
};

const Phone: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const chat = t >= CHAT_SWITCH ? 'outra' : 'rafa';
  const slide = ease(t, [CHAT_SWITCH - 0.25, CHAT_SWITCH + 0.15], [0, 1]);
  const bubbles = bubblesFor(chat, t).slice(-7);
  const typingEv = EVENTS.find((e) => e.kind === 'msg' && e.chat === chat && t >= e.typingStart! && t < e.start);
  const otherTyping = typingEv && typingEv.from !== 'bia';
  const myTyping = typingEv && typingEv.from === 'bia' ? typingEv : undefined;
  const typed = myTyping ? (myTyping.text ?? '').slice(0, Math.floor(((t - myTyping.typingStart!) / myTyping.typingDur!) * (myTyping.text ?? '').length)) : '';
  const bombEv = [...bubblesFor(chat, t)].reverse().find((b) => b.bomb && !b.deleted && t - b.at < 1.4);
  const bombK = bombEv ? lin(t, [bombEv.at, bombEv.at + 0.15, bombEv.at + 1.2, bombEv.at + 1.4], [0, 1, 1, 0]) : 0;
  const sh = bombEv ? shake(frame, f(bombEv.at), 12, 14) : {x: 0, y: 0};
  const notifyP = lin(t, [NOTIFY.start, NOTIFY.start + 0.25, NOTIFY.start + 1.3, NOTIFY.start + 1.5], [0, 1, 1, 0]);
  const name = chat === 'rafa' ? 'Rafa ❤️' : '+55 11 98•••-••47';
  const status = otherTyping ? 'digitando…' : 'online';
  const clock = `22:${String(14 + Math.floor(t / 8)).padStart(2, '0')}`;
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        top: 860 - bombK * 120,
        width: 960,
        height: 1200,
        borderRadius: 64,
        background: '#0E1226',
        border: '14px solid #1B1E2E',
        boxShadow: '0 -20px 60px rgba(0,0,0,0.6)',
        overflow: 'hidden',
        transform: `translate(${sh.x}px, ${sh.y}px) scale(${1 + bombK * 0.06})`,
        transformOrigin: '50% 30%',
      }}
    >
      {/* barra de status */}
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '16px 40px 0', fontFamily: sans, fontWeight: 600, fontSize: 28, color: 'rgba(249,237,206,0.85)'}}>
        <span>{clock}</span>
        <span>▮▮▮ 78%</span>
      </div>
      {/* cabeçalho da conversa */}
      <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 30px', borderBottom: '2px solid rgba(249,237,206,0.08)', transform: `translateX(${chat === 'outra' ? (1 - slide) * 300 : 0}px)`}}>
        <span style={{fontSize: 44, color: C.teal}}>‹</span>
        <div style={{width: 84, height: 84, borderRadius: 42, background: chat === 'rafa' ? C.pink : '#5A5F6E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.navy}}>
          {chat === 'rafa' ? 'R' : '?'}
        </div>
        <div>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 40, color: '#F9EDCE'}}>{name}</div>
          <div style={{fontFamily: sans, fontWeight: 500, fontSize: 28, color: otherTyping ? C.teal : 'rgba(249,237,206,0.6)'}}>{status}</div>
        </div>
      </div>
      {/* mensagens, empilhadas de baixo pra cima */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, bottom: 260, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', backgroundImage: 'radial-gradient(rgba(249,237,206,0.05) 2px, transparent 2px)', backgroundSize: '40px 40px', transform: `translateX(${chat === 'outra' ? (1 - slide) * 960 : 0}px)`}}>
        {bubbles.map((b) => (
          <ChatBubble key={b.key} b={b} t={t} time={clock} />
        ))}
        {otherTyping && (
          <div style={{margin: '10px 26px', display: 'flex'}}>
            <div style={{background: '#F9EDCE', borderRadius: 30, padding: '22px 30px', display: 'flex', gap: 12}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: C.navy, opacity: 0.35 + 0.65 * Math.abs(Math.sin(frame / 5 - i * 0.8))}} />
              ))}
            </div>
          </div>
        )}
      </div>
      {/* campo de digitar */}
      <div style={{position: 'absolute', left: 24, right: 24, bottom: 120, height: 100, borderRadius: 50, background: 'rgba(249,237,206,0.1)', display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: sans, fontSize: 38, color: typed ? '#F9EDCE' : 'rgba(249,237,206,0.4)'}}>
        {typed || 'Mensagem'}
        {myTyping && <span style={{opacity: frame % 20 < 10 ? 1 : 0, color: C.teal}}>|</span>}
      </div>
      {/* notificação da mensagem desconhecida */}
      <div style={{position: 'absolute', left: 24, right: 24, top: 20 + (1 - notifyP) * -200, opacity: notifyP, background: '#F9EDCE', borderRadius: 30, padding: '22px 30px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: sans, fontWeight: 700, fontSize: 30, color: C.navy}}>+55 11 98•••-••47</div>
        <div style={{fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.navy}}>{NOTIFY.text}</div>
      </div>
    </div>
  );
};

/* ---------- Abertura e fim ---------- */
const Hook: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const words = [{t: 'MEU NAMORADO'}, {t: 'MANDOU PRA MIM'}, {t: 'UMA MENSAGEM'}, {t: 'QUE ERA PRA'}, {t: 'OUTRA.', hi: true}];
  const out = lin(frame, [f(3.9), f(4.3)], [1, 0]);
  return (
    <AbsoluteFill style={{height: TOP_H, alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,26,0.55)', opacity: out}}>
      <div style={{textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 96, lineHeight: 1.06, color: C.cream, letterSpacing: -2}}>
        {words.map((w, i) => {
          const s = spring({frame: frame + 14 - i * 2, fps, config: {damping: 14, stiffness: 180}});
          return (
            <div key={i} style={{transform: `translateY(${(1 - s) * 30}px)`, opacity: s}}>
              <span style={{background: w.hi ? C.yellow : 'transparent', color: w.hi ? C.navy : C.cream, padding: w.hi ? '0 22px' : 0, borderRadius: 10, fontSize: w.hi ? 130 : 96, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.85)'}}>{w.t}</span>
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
    <AbsoluteFill style={{background: C.navy, alignItems: 'center', opacity: lin(frame, [0, 8], [0, 1])}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${C.pink}33, transparent 55%)`}} />
      <div style={{marginTop: 360}}>
        <LogoMark size={190} grow={s} />
      </div>
      <div style={{marginTop: 26, fontFamily: sans, fontWeight: 600, fontSize: 34, letterSpacing: 8, color: C.yellow}}>CONVERSAS · FOLHEANDO</div>
      <div style={{marginTop: 80, fontFamily: sans, fontWeight: 800, fontSize: 150, lineHeight: 0.98, color: C.cream, textAlign: 'center', transform: `scale(${0.8 + 0.2 * s})`}}>
        PARTE 2<br />
        <span style={{color: C.pink}}>AMANHÃ</span>
      </div>
      <div style={{marginTop: 60, padding: '24px 56px', borderRadius: 999, background: C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 54}}>12h · SEGUE PRA NÃO PERDER</div>
      <div style={{position: 'absolute', bottom: 120, fontFamily: sans, fontWeight: 500, fontSize: 30, color: 'rgba(255,246,234,0.5)'}}>história fictícia</div>
    </AbsoluteFill>
  );
};

/* ---------- Composição ---------- */
export const Conversa01: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const ev = sceneAt(t);
  const sceneName = t < 5.2 ? 'bia' : ev?.scene ?? 'bia';
  const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  return (
    <AbsoluteFill style={{background: '#0A0B18'}}>
      {t < END ? (
        <>
          <AbsoluteFill style={{height: TOP_H, overflow: 'hidden'}}>
            {sceneName === 'rafa' ? <RafaBar t={t} ev={ev} frame={frame} /> : sceneName === 'outra' ? <OutraBar frame={frame} /> : <BiaRoom t={t} ev={t < 5.2 ? undefined : ev} frame={frame} />}
            <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 70%, rgba(10,11,24,0.9) 100%)'}} />
            {t < 4.4 && <Hook frame={frame} />}
          </AbsoluteFill>
          <Phone t={t} frame={frame} />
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
      <Audio src={staticFile('sfx/bar.mp3')} loop volume={(fr) => (['rafa', 'outra'].includes(sceneAt(fr / 30)?.scene ?? '') && fr / 30 > 5.2 && fr / 30 < END ? 0.12 : 0)} />
    </AbsoluteFill>
  );
};
