import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, Expr, Person, PersonBack} from '../components/Characters';
import {Dilema} from '../components/Dilema';
import {useMouth} from '../components/LipSync';
import {Grain, Vignette} from '../components/Overlays';
import {SAFE, SafeZoneOverlay} from '../components/SafeZone';
import {C, sans, serifItalic} from '../theme';
import {ease, f, lin, rand, shake} from '../lib/anim';
import timeline from './timeline.json';
import WORDS from './words.json';

/* Demitida por áudio · EP01. Mesmo esqueleto de Conversas 03 (personagem em cima, celular embaixo):
   abre no áudio de 14 s, cortes secos, 1 s de preto antes das viradas, "digitando…", mensagem apagada. */

type Ev = {
  kind: string; from?: string; chat?: string; name?: string; text?: string; switch?: boolean; stick?: boolean;
  scene?: string; expr?: string; bomb?: boolean; photo?: string; flash?: boolean; glitch?: boolean; relief?: boolean;
  typing?: string; big?: boolean; money?: boolean; audio?: string; cuts?: [number, string][];
  start: number; typingStart?: number; typingDur?: number; audioDur?: number; audioStart?: number; deleteAt?: number;
  aT?: number; bT?: number; cT?: number;
};
const EVENTS = timeline.events as Ev[];
const TOP_H = 720;
const ME = 'dani';
const find = (pred: (e: Ev) => boolean) => EVENTS.find(pred)!;
const END = find((e) => e.kind === 'end');
const HOOK = EVENTS[0];
const A1 = find((e) => e.audio === 'a1');
const A2 = find((e) => e.audio === 'a2');
const REMOVED = find((e) => e.kind === 'removed');
const DENIED = A1.audioStart! + A1.cuts![0][0]; // "o crachá dela": a catraca fica vermelha
const RELIEF_A = find((e) => e.kind === 'switch' && e.chat === 'marcelo').start;
const RELIEF_B = A2.start;
const BLACKS = EVENTS.filter((e) => e.kind === 'black').map((e) => e.start);
const NOTIFIES = EVENTS.filter((e) => e.kind === 'notify');
const inBlack = (t: number) => BLACKS.some((b) => t >= b && t < b + 1);
const playing = (e: Ev, t: number) => t >= e.audioStart! && t < e.audioStart! + e.audioDur!;

const AFTER_BLACK = BLACKS.map((b) => b + 1);
const BOMBS = EVENTS.filter((e) => (e.kind === 'msg' || e.kind === 'voice') && e.bomb).map((e) => e.start).concat(REMOVED.start);
const GLITCH = [...AFTER_BLACK, ...EVENTS.filter((e) => e.glitch).map((e) => e.start), ...EVENTS.filter((e) => e.kind === 'deleted').map((e) => e.deleteAt!), DENIED, REMOVED.start];
const FLASH = [...AFTER_BLACK, DENIED, ...EVENTS.filter((e) => e.flash).map((e) => e.start)];

const EXPRS: Record<string, Expr> = {
  ...EXPR,
  determined: {...EXPR.tense, browAngle: -0.6, smile: -0.25, eyeOpen: 1.05},
  smug: {...EXPR.helpful, smile: 0.55, eyeOpen: 0.85, browRaise: 0.3},
};

/* ---------- Estado ---------- */
const sceneAt = (t: number) => {
  let cur: Ev | undefined;
  for (const e of EVENTS) if (e.scene && (e.typingStart ?? e.start) <= t) cur = e;
  return cur;
};
const CHAT_CHANGES = EVENTS.filter((e) => e.kind === 'switch' || (e.kind === 'notify' && e.switch)).map((e) => ({at: e.start + (e.kind === 'notify' ? 0.9 : 0), chat: e.chat!}));
const chatAt = (t: number) => {
  let c = 'grupo';
  for (const ch of CHAT_CHANGES) if (t >= ch.at) c = ch.chat;
  return c;
};
const clockAt = (t: number) => `08:${String(2 + Math.floor(t / 20)).padStart(2, '0')}`;

const CHATS: Record<string, {name: string; sub: string; avatar: string; color: string}> = {
  grupo: {name: 'Comercial 💼', sub: 'Marcelo, Rita, Vini, você +19', avatar: '💼', color: '#E0C27A'},
  rita: {name: 'Rita 💜', sub: 'online', avatar: 'R', color: '#8E7CC3'},
  marcelo: {name: 'Marcelo (Gerente)', sub: 'online', avatar: 'M', color: '#A9C8E8'},
};
const SENDER: Record<string, {name: string; color: string}> = {
  marcelo: {name: 'Marcelo (Gerente)', color: '#7FB3FF'},
  rita: {name: 'Rita 💜', color: '#C9A8FF'},
  vini: {name: 'Vini', color: '#FFB86B'},
};

/* ---------- Cenas de cima ---------- */
const ThoughtBubble: React.FC<{text: string; p: number; x: number; y: number; frame: number}> = ({text, p, x, y, frame}) => (
  <div style={{position: 'absolute', left: x, top: y + Math.sin(frame / 12) * 4, width: 420, transform: `scale(${p})`, transformOrigin: '100% 40%', opacity: Math.min(1, p * 2)}}>
    <div style={{background: '#FFF6EA', borderRadius: 48, padding: '22px 30px', fontFamily: serifItalic, fontStyle: 'italic', fontWeight: 600, fontSize: 44, lineHeight: 1.12, color: C.navy, boxShadow: '0 12px 40px rgba(0,0,0,0.55)', textAlign: 'center'}}>{text}</div>
    <div style={{position: 'absolute', right: -30, top: 34, width: 26, height: 26, borderRadius: 13, background: '#FFF6EA'}} />
    <div style={{position: 'absolute', right: -58, top: 18, width: 15, height: 15, borderRadius: 8, background: '#FFF6EA'}} />
  </div>
);

const thinkBubble = (ev: Ev | undefined, t: number, frame: number, fps: number, x: number, y: number) =>
  ev?.kind === 'think' ? (
    <ThoughtBubble
      text={ev.text!}
      p={spring({frame: frame - f(ev.start), fps, config: {damping: 11, stiffness: 220}}) * lin(t, [ev.start + ev.audioDur! + 0.05, ev.start + ev.audioDur! + 0.2], [1, 0])}
      x={x}
      y={y}
      frame={frame}
    />
  ) : null;

/** Legenda palavra por palavra do áudio que está tocando (só a frase atual, no máximo 6 palavras). */
const VoiceCaption: React.FC<{ev: Ev; t: number; top: number}> = ({ev, t, top}) => {
  if (!playing(ev, t + 0.05)) return null;
  const words = (WORDS as unknown as Record<string, [string, number][]>)[ev.audio!];
  const lt = t - ev.audioStart!;
  const said = words.filter(([, s]) => s <= lt);
  if (!said.length) return null;
  let from = 0;
  said.forEach(([w], i) => {
    if (/[.?!:]$/.test(w) && i < said.length - 1) from = i + 1;
  });
  const shown = said.slice(Math.max(from, said.length - 6));
  return (
    <div style={{position: 'absolute', left: SAFE.left - 20, width: SAFE.right - SAFE.left + 40, top, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 58, lineHeight: 1.12, color: C.cream, textShadow: '0 6px 26px rgba(0,0,0,0.95), 0 0 4px #000'}}>
      {shown.map(([w], i) => (
        <span key={i} style={{color: i === shown.length - 1 ? C.yellow : C.cream}}>{w} </span>
      ))}
    </div>
  );
};

/** Recepção da empresa: catracas, logo na parede, colegas passando. A dela acende vermelho. */
const Catraca: React.FC<{t: number; ev?: Ev; frame: number}> = ({t, ev, frame}) => {
  const {fps} = useVideoConfig();
  const think = ev?.kind === 'think' ? ev : undefined;
  const denied = t >= DENIED;
  // no gancho ela entra andando e encosta o crachá na catraca
  const walking = t < 2.6;
  const x = 260 + ease(t, [0, 2.6], [0, 1]) * 330;
  const phase = t * 9;
  const bob = walking ? -Math.abs(Math.sin(phase)) * 14 : 0;
  const reading = t >= A1.start + 0.3;
  const expr = EXPRS[ev?.expr ?? (denied ? 'shock' : reading ? 'confused' : 'neutral')] ?? EXPR.neutral;
  const sh = ev?.expr === 'shock' ? shake(frame, f(ev.start), 12, 12) : denied && t < DENIED + 0.5 ? shake(frame, f(DENIED), 14, 16) : {x: 0, y: 0};
  const zoom = 1.03 + (think ? spring({frame: frame - f(think.start), fps, config: {damping: 16, stiffness: 140}}) * 0.06 : 0);
  const red = denied ? 0.65 + 0.35 * Math.abs(Math.sin(frame / 4)) : 0;
  const S = 0.34;
  const badgeHand: [number, number] = walking ? [150, 520] : reading ? [230, 560] : [260, 330];
  return (
    <AbsoluteFill style={{background: '#1A1C28', transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#20222F" />
        <rect y={560} width={1080} height={160} fill="#2A2A33" />
        <rect y={556} width={1080} height={8} fill="#3A3A46" />
        <rect x={330} y={70} width={420} height={110} rx={10} fill="#14151E" />
        <text x={540} y={140} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={44} fill="#C9B48A" letterSpacing={6}>RAMOS</text>
        <text x={540} y={168} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={18} fill="#8A8070" letterSpacing={8}>DISTRIBUIDORA</text>
        <rect x={60} y={220} width={160} height={260} fill="#1A2C44" opacity={0.7} />
        <rect x={860} y={220} width={160} height={260} fill="#1A2C44" opacity={0.7} />
      </svg>
      {/* colegas atravessando atrás, de costas */}
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2].map((i) => {
          const px = ((frame * (2.4 + i * 0.7) + i * 520) % 1500) - 220;
          return (
            <g key={i} transform={`translate(${px} ${110 + i * 6 - Math.abs(Math.sin(frame / 5 + i)) * 4}) scale(${0.3 + i * 0.02})`} opacity={0.5}>
              <PersonBack who={(['caio', 'paula', 'leo'] as const)[i]} bag={i === 2} />
            </g>
          );
        })}
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${x} ${157}) scale(${S})`}>
          <Person
            who="narradora"
            id="dani"
            pose="stand"
            expr={expr}
            walk={walking ? phase : undefined}
            look={{x: reading ? 0 : 0.6, y: reading ? 0.85 : 0}}
            arms={{left: {elbow: [-200, 520], hand: reading ? [-50, 440] : [-180, 660]}, right: {elbow: [walking ? 200 : 250, walking ? 470 : 440], hand: badgeHand}}}
            holdPhone={reading ? 'left' : undefined}
            phoneGlow={1}
            blinkSeed={3}
          />
          {/* crachá na mão */}
          <g transform={`translate(${badgeHand[0]} ${badgeHand[1] - 60 + bob})`}>
            <rect x={-38} y={-52} width={76} height={100} rx={10} fill="#F4F1EA" stroke="#C9B48A" strokeWidth={5} />
            <rect x={-26} y={-38} width={52} height={40} rx={4} fill="#A86A47" />
            <rect x={-26} y={12} width={52} height={8} rx={3} fill="#2F6F6A" />
            <rect x={-26} y={26} width={36} height={6} rx={3} fill="#999" />
          </g>
        </g>
        {/* catracas */}
        {[0, 1].map((i) => {
          const cx = 680 + i * 250;
          const mine = i === 0;
          const light = mine ? (denied ? `rgba(255,60,60,${red})` : t > 2.3 ? '#FFC93C' : '#3A3A46') : '#2EC4B6';
          return (
            <g key={i}>
              <rect x={cx - 30} y={430} width={150} height={190} rx={14} fill="#5A5E6E" />
              <rect x={cx - 30} y={420} width={150} height={26} rx={8} fill="#7A7E8E" />
              <rect x={cx - 4} y={448} width={40} height={30} rx={6} fill={light} />
              {mine && denied && <circle cx={cx + 16} cy={463} r={60} fill="rgba(255,40,40,0.25)" />}
              <rect x={cx - 130} y={500} width={110} height={16} rx={8} fill="#9A9EAE" transform={`rotate(${mine ? 0 : -20 * Math.abs(Math.sin(frame / 10))} ${cx - 20} 508)`} />
            </g>
          );
        })}
      </svg>
      {denied && (
        <div style={{position: 'absolute', left: 600, top: 330, transform: `scale(${spring({frame: frame - f(DENIED), fps, config: {damping: 10, stiffness: 240}})}) rotate(-4deg)`, padding: '10px 20px', borderRadius: 14, background: '#E52A3A', color: '#FFF', fontFamily: sans, fontWeight: 800, fontSize: 34, letterSpacing: 2, boxShadow: '0 8px 30px rgba(229,42,58,0.6)', opacity: red, whiteSpace: 'nowrap'}}>
          ⛔ ACESSO NEGADO
        </div>
      )}
      {playing(A1, t) && <VoiceCaption ev={A1} t={t} top={470} />}
      {thinkBubble(ev, t, frame, fps, SAFE.left, 230)}
    </AbsoluteFill>
  );
};

/** O gerente no estacionamento: café na mão, óculos escuros na testa, grava o áudio andando. */
const Marcelo: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const cold = t >= A2.start;
  const relief = t >= RELIEF_A && t < RELIEF_B;
  const v = cold ? A2 : A1;
  const mouth = useMouth(`demissao01/${v.audio}.mp3`, frame, f(v.audioStart!), f(v.audioStart! + v.audioDur!));
  const talking = playing(v, t) && !cold;
  // no primeiro áudio ele anda de um lado pro outro; no segundo fica parado e a câmera fecha nele
  const x = cold ? 540 : 540 + Math.sin(t * 0.55) * 120;
  const phase = talking ? t * 7 : undefined;
  const push = cold ? 1.05 + ease(t, [A2.start, A2.start + A2.audioDur!], [0, 0.2]) : 1.05;
  const expr = cold ? EXPRS.serious : relief ? EXPRS.helpful : EXPRS.smug;
  const gesture = Math.sin(frame / 9) * (talking ? 50 : 10);
  const cup: [number, number] = [-200 + gesture * 0.4, 330 - gesture];
  return (
    <AbsoluteFill style={{background: cold ? '#120A0E' : '#2A3A52', transform: `scale(${push})`, transformOrigin: '50% 12%'}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill={cold ? '#170C12' : '#7FA6C9'} />
        {!cold && <circle cx={920} cy={110} r={60} fill="#FFE6A0" opacity={0.85} />}
        <rect y={430} width={1080} height={290} fill={cold ? '#1E1418' : '#5A5E66'} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={60 + i * 280} y={600} width={150} height={10} fill={cold ? '#3A2A2E' : '#E8E4DC'} opacity={0.6} />)}
        {/* o carro dele */}
        <g transform="translate(20 300)">
          <path d="M 0 210 L 20 130 Q 40 90 120 80 L 300 70 Q 380 70 420 130 L 470 140 Q 500 150 500 200 L 500 240 L 0 240 Z" fill={cold ? '#2A1A22' : '#1C2430'} />
          <path d="M 120 95 L 290 86 Q 350 86 380 130 L 90 135 Z" fill={cold ? '#3A2A34' : '#9FC4E8'} opacity={0.8} />
          <circle cx={110} cy={240} r={44} fill="#0E0E12" />
          <circle cx={390} cy={240} r={44} fill="#0E0E12" />
          <rect x={460} y={170} width={30} height={16} rx={6} fill="#FFE6A0" />
        </g>
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${x} ${157}) scale(0.34)`}>
          <Person
            who="marcelo"
            id="marcelo"
            pose="stand"
            expr={expr}
            mouth={mouth}
            walk={phase}
            look={{x: cold ? 0 : 0.25, y: cold ? 0 : 0.15}}
            arms={{left: {elbow: [-240, 470], hand: cup}, right: {elbow: [240, 380], hand: [100, 140]}}}
            holdPhone="right"
            phoneGlow={0.6}
            blinkSeed={8}
            idleSeed={4}
          />
          {/* copo de café */}
          <g transform={`translate(${cup[0]} ${cup[1] - 70})`}>
            <path d="M -32 -40 L 32 -40 L 24 50 L -24 50 Z" fill="#F4F1EA" />
            <rect x={-36} y={-52} width={72} height={16} rx={6} fill="#5A3A22" />
            <rect x={-30} y={-6} width={60} height={22} fill="#2F6F6A" />
          </g>
          {/* óculos escuros na testa */}
          <g transform="translate(0 -78)">
            <rect x={-82} y={-20} width={70} height={34} rx={14} fill="#111" />
            <rect x={12} y={-20} width={70} height={34} rx={14} fill="#111" />
            <rect x={-14} y={-10} width={28} height={8} fill="#111" />
          </g>
        </g>
      </svg>
      {cold && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 35%, rgba(0,0,0,0) 25%, rgba(60,0,10,0.65) 80%)'}} />}
      <VoiceCaption ev={v} t={t} top={470} />
    </AbsoluteFill>
  );
};

/** Rita escondida no banheiro da empresa, digitando e olhando pra porta. */
const Rita: React.FC<{frame: number}> = ({frame}) => {
  const tap = Math.sin(frame * 1.9) * 6;
  const glance = Math.sin(frame / 25) > 0.6 ? 0.9 : -0.1;
  return (
    <AbsoluteFill style={{background: '#1C2422', transform: `scale(${1.04 + Math.sin(frame / 60) * 0.01})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill="#26302E" />
        {Array.from({length: 12}).map((_, i) => <rect key={`v${i}`} x={i * 90} y={0} width={3} height={TOP_H} fill="#1C2422" />)}
        {Array.from({length: 8}).map((_, i) => <rect key={`h${i}`} x={0} y={i * 90} width={1080} height={3} fill="#1C2422" />)}
        <rect x={760} y={60} width={260} height={560} fill="#3A4A46" />
        <rect x={775} y={330} width={16} height={60} rx={6} fill="#B49A6A" />
        <rect y={620} width={1080} height={100} fill="#1A1F1E" />
        <rect x={760} y={610} width={260} height={12} fill="#FFD9A0" opacity={0.35 + 0.1 * Math.sin(frame / 6)} />
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(480 ${157}) scale(0.34)`}>
          <Person
            who="nar2"
            id="rita"
            pose="stand"
            expr={EXPRS.worried}
            look={{x: glance, y: glance > 0 ? 0 : 0.85}}
            headTilt={glance > 0 ? 8 : 0}
            arms={{left: {elbow: [-200, 520], hand: [-50, 440 + tap]}, right: {elbow: [200, 520], hand: [50, 450 - tap]}}}
            holdPhone="left"
            phoneGlow={1}
            blinkSeed={5}
            idleSeed={2}
          />
        </g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 45% 55%, rgba(120,160,255,0.2), rgba(0,0,0,0) 30%)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/** Ponto de ônibus em frente à empresa: ela sentada, a caixa de papelão com as coisas dela do lado. */
const Ponto: React.FC<{t: number; ev?: Ev; frame: number}> = ({t, ev, frame}) => {
  const {fps} = useVideoConfig();
  const think = ev?.kind === 'think' ? ev : undefined;
  const warm = t >= RELIEF_A && t < RELIEF_B;
  const expr = EXPRS[ev?.expr ?? 'tense'] ?? EXPR.tense;
  const zoom = 1.03 + (think ? spring({frame: frame - f(think.start), fps, config: {damping: 16, stiffness: 140}}) * 0.06 : 0);
  const sh = ev?.expr === 'shock' ? shake(frame, f(ev.start), 12, 12) : {x: 0, y: 0};
  const tap = Math.sin(frame * 1.9) * 4;
  const bus = ((t * 260) % 2600) - 900;
  return (
    <AbsoluteFill style={{background: '#151822', transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})`}}>
      <svg width={1080} height={TOP_H}>
        <rect width={1080} height={TOP_H} fill={warm ? '#3A3040' : '#2A3040'} />
        <rect x={80} y={20} width={520} height={480} fill="#1E2230" />
        {Array.from({length: 15}).map((_, i) => <rect key={i} x={110 + (i % 5) * 96} y={50 + Math.floor(i / 5) * 120} width={60} height={80} fill="#FFE6A0" opacity={0.15 + rand(i) * 0.25} />)}
        <text x={340} y={470} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#C9B48A" letterSpacing={5} opacity={0.6}>RAMOS</text>
        <rect y={500} width={1080} height={220} fill="#3A3C44" />
        <rect y={500} width={1080} height={14} fill="#55575F" />
        <g transform={`translate(${bus} 360)`} opacity={0.5}>
          <rect width={600} height={150} rx={20} fill="#C9463D" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 130} y={24} width={100} height={60} rx={8} fill="#BFD4FF" opacity={0.6} />)}
        </g>
        <rect x={560} y={150} width={480} height={20} fill="#6A6E7A" />
        <rect x={580} y={170} width={14} height={440} fill="#6A6E7A" />
        <rect x={1010} y={170} width={14} height={440} fill="#6A6E7A" />
        <rect x={600} y={520} width={420} height={24} rx={8} fill="#8A6A4A" />
      </svg>
      <svg width={1080} height={TOP_H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(760 ${214}) scale(0.38)`}>
          <Person
            who="narradora"
            id="dani2"
            pose="sit"
            expr={expr}
            look={{x: 0.05, y: think ? 0.1 : 0.85}}
            arms={{left: {elbow: [-200, 520], hand: [-50, 440 + tap]}, right: {elbow: [200, 520], hand: [50, 450 - tap]}}}
            holdPhone="left"
            phoneGlow={1}
            blinkSeed={3}
          />
        </g>
        {/* caixa de papelão: planta, porta-retrato e caneca */}
        <g transform="translate(870 460)">
          <rect x={20} y={0} width={150} height={100} fill="#B88A5A" />
          <path d="M 20 0 L 0 -26 L 150 -26 L 170 0 Z" fill="#9A7048" />
          <rect x={40} y={-40} width={40} height={50} fill="#E8E4DC" />
          <rect x={46} y={-34} width={28} height={32} fill="#7FA6C9" />
          <rect x={110} y={-30} width={34} height={40} rx={4} fill="#2EC4B6" />
          <path d="M 95 -20 Q 80 -80 110 -100 M 95 -20 Q 120 -70 140 -80" stroke="#4A8A4A" strokeWidth={8} fill="none" />
          <text x={95} y={70} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={18} fill="#6A4A2A">8 ANOS</text>
        </g>
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at 70% 55%, rgba(${warm ? '255,190,120' : '90,150,255'},0.22), rgba(0,0,0,0) 32%)`, mixBlendMode: 'screen'}} />
      {ev?.money && (
        <div style={{position: 'absolute', left: 540, top: 70, transform: `translateX(-50%) scale(${spring({frame: frame - f(ev.start), fps, config: {damping: 9, stiffness: 220}})}) rotate(-4deg)`, padding: '10px 30px', borderRadius: 20, background: C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 80, boxShadow: '0 10px 40px rgba(0,0,0,0.6)', whiteSpace: 'nowrap'}}>
          − R$ 41.000
        </div>
      )}
      {thinkBubble(ev, t, frame, fps, SAFE.left, ev?.money ? 260 : 220)}
    </AbsoluteFill>
  );
};

/* ---------- Celular ---------- */
type Bubble = {key: string; from: string; text: string; at: number; bomb: boolean; photo?: string; deleted?: boolean; old?: boolean; sep?: string; system?: boolean; voice?: Ev; big?: boolean; hi?: boolean};

const OLD: Record<string, Bubble[]> = {
  grupo: [
    {key: 'g0', from: '', text: '', at: -9, bomb: false, sep: 'ONTEM'},
    {key: 'g1', from: 'marcelo', text: 'Reunião 8h, sem atraso 😉', at: -9, bomb: false, old: true},
    {key: 'g2', from: ME, text: 'Fechei o contrato da Lumar 🎉', at: -9, bomb: false, old: true},
    {key: 'g3', from: 'rita', text: 'Arrasou, amiga 👏👏', at: -9, bomb: false, old: true},
    {key: 'g4', from: '', text: '', at: -9, bomb: false, sep: 'HOJE'},
  ],
  rita: [
    {key: 'r1', from: 'rita', text: 'Almoço amanhã? 🍝', at: -9, bomb: false, old: true},
    {key: 'r2', from: ME, text: 'Bora!', at: -9, bomb: false, old: true},
    {key: 'r3', from: '', text: '', at: -9, bomb: false, sep: 'HOJE'},
  ],
  marcelo: [
    {key: 'k0', from: '', text: '', at: -9, bomb: false, sep: '12 DE MARÇO'},
    {key: 'k1', from: 'marcelo', text: 'Parabéns pelos 8 anos de casa, Dani! 🎂 Você é a base desse time.', at: -9, bomb: false, old: true, hi: true},
    {key: 'k2', from: '', text: '', at: -9, bomb: false, sep: 'HOJE'},
  ],
};

const bubblesFor = (chat: string, t: number): Bubble[] => {
  const out: Bubble[] = [...OLD[chat]];
  for (const e of EVENTS) {
    if (e.chat !== chat) continue;
    if (e.kind === 'voice') {
      const at = e === A1 ? -0.01 : e.start; // o primeiro áudio já está na conversa no primeiro quadro (capa)
      if (t >= at) out.push({key: `v${e.start}`, from: e.from!, text: '', at, bomb: !!e.bomb, voice: e});
    } else if (e.kind === 'removed') {
      if (t >= e.start) out.push({key: 'rm', from: '', text: e.text!, at: e.start, bomb: true, system: true});
    } else if ((e.kind === 'msg' || e.kind === 'deleted') && t >= e.start) {
      const del = e.kind === 'deleted' && t >= e.deleteAt!;
      out.push({key: `${e.start}`, from: e.from!, text: del ? '🚫 Esta mensagem foi apagada' : e.text!, at: e.start, bomb: !!e.bomb, photo: e.photo, deleted: del, big: e.big});
    }
  }
  return out;
};

/** Foto do papel do RH: pedido de demissão "por livre e espontânea vontade". */
const Papel: React.FC<{t: number}> = ({t}) => {
  const hl = lin(t, [1.0, 1.4], [0, 1]);
  return (
    <div style={{width: 440, background: '#F4F1EA', padding: '18px 22px', boxSizing: 'border-box', fontFamily: sans, color: '#1A1A24'}}>
      <div style={{fontWeight: 800, fontSize: 26, textAlign: 'center', letterSpacing: 1}}>PEDIDO DE DEMISSÃO</div>
      <div style={{fontSize: 19, lineHeight: 1.35, marginTop: 10}}>
        Eu, <b>Daniela S.</b>, venho, por{' '}
        <span style={{background: `rgba(255,79,139,${0.35 * hl})`, outline: `3px solid rgba(255,79,139,${hl})`, borderRadius: 4, padding: '0 3px', fontWeight: 700}}>livre e espontânea vontade</span>, solicitar meu desligamento da empresa Ramos Distribuidora.
      </div>
      <div style={{marginTop: 18, borderTop: '2px solid #1A1A24', width: 240, paddingTop: 4, fontSize: 16}}>Assinatura</div>
    </div>
  );
};

const VoiceNote: React.FC<{e: Ev; t: number; frame: number}> = ({e, t, frame}) => {
  const p = lin(t, [e.audioStart!, e.audioStart! + e.audioDur!], [0, 1]);
  const on = playing(e, t);
  const total = e === A1 ? 14 : Math.round(e.audioDur!);
  const secs = on ? Math.floor(p * total) : total;
  const bars = 28;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, width: 470, padding: '6px 0'}}>
      <div style={{width: 72, height: 72, borderRadius: 36, background: CHATS.marcelo.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 34, color: C.navy, position: 'relative', flexShrink: 0}}>
        M<span style={{position: 'absolute', right: -6, bottom: -4, fontSize: 26}}>🎤</span>
      </div>
      <div style={{fontSize: 30, color: C.navy, width: 40, flexShrink: 0, textAlign: 'center'}}>{on ? '❚❚' : '▶'}</div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 50, position: 'relative'}}>
          {Array.from({length: bars}).map((_, i) => {
            const h = 10 + rand(i * 3.7 + (e === A1 ? 1 : 2)) * 34;
            const live = on && Math.abs(i / bars - p) < 0.06 ? 1 + Math.abs(Math.sin(frame / 2 + i)) * 0.4 : 1;
            return <div key={i} style={{width: 7, height: h * live, borderRadius: 4, background: i / bars < p ? '#2F7DD1' : 'rgba(18,18,43,0.35)'}} />;
          })}
          <div style={{position: 'absolute', left: `${p * 96}%`, top: 15, width: 20, height: 20, borderRadius: 10, background: '#2F7DD1'}} />
        </div>
        <div style={{fontSize: 22, opacity: 0.7, marginTop: 2}}>0:{String(secs).padStart(2, '0')}</div>
      </div>
    </div>
  );
};

const ChatBubble: React.FC<{b: Bubble; t: number; time: string; frame: number; group: boolean}> = ({b, t, time, frame, group}) => {
  const {fps} = useVideoConfig();
  if (b.sep)
    return (
      <div style={{display: 'flex', justifyContent: 'center', margin: '10px 0'}}>
        <div style={{padding: '6px 18px', borderRadius: 12, background: 'rgba(249,237,206,0.12)', fontFamily: sans, fontWeight: 600, fontSize: 20, letterSpacing: 2, color: 'rgba(249,237,206,0.7)'}}>{b.sep}</div>
      </div>
    );
  const p = b.old || b.at < 0 ? 1 : spring({frame: frame - Math.round(b.at * 30), fps, config: {damping: 13, stiffness: 200}});
  if (b.system)
    return (
      <div style={{display: 'flex', justifyContent: 'center', margin: '14px 0', transform: `scale(${0.6 + 0.4 * p})`}}>
        <div style={{padding: '10px 26px', borderRadius: 16, background: 'rgba(255,79,139,0.2)', border: `3px solid ${C.pink}`, fontFamily: sans, fontWeight: 700, fontSize: 28, color: '#FFD0DE'}}>{b.text}</div>
      </div>
    );
  const mine = b.from === ME;
  const hi = !!b.hi && t < RELIEF_A + 3.5;
  return (
    <div style={{display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', margin: '7px 22px', transform: `scale(${(0.7 + 0.3 * p) * (b.voice && playing(b.voice, t) ? 1.04 : 1)})`, transformOrigin: mine ? '100% 100%' : '0% 50%', opacity: b.old && !hi ? 0.75 : 1}}>
      <div
        style={{
          maxWidth: 540,
          padding: b.photo ? '10px 10px 8px' : '12px 22px 8px',
          borderRadius: 30,
          borderBottomRightRadius: mine ? 8 : 30,
          borderBottomLeftRadius: mine ? 30 : 8,
          background: b.deleted ? 'rgba(249,237,206,0.12)' : mine ? C.teal : '#F9EDCE',
          color: b.deleted ? 'rgba(249,237,206,0.6)' : C.navy,
          fontFamily: sans,
          fontStyle: b.deleted ? 'italic' : 'normal',
          fontWeight: 500,
          fontSize: b.big ? 80 : b.deleted ? 30 : 34,
          lineHeight: 1.2,
          boxShadow: hi ? `0 0 0 4px ${C.yellow}` : b.bomb ? `0 0 0 4px ${C.pink}, 0 10px 30px rgba(0,0,0,0.35)` : '0 6px 18px rgba(0,0,0,0.3)',
        }}
      >
        {group && !mine && SENDER[b.from] && <div style={{fontSize: 22, fontWeight: 700, color: SENDER[b.from].color, filter: 'brightness(0.6)'}}>{SENDER[b.from].name}</div>}
        {b.photo && (
          <div style={{borderRadius: 18, overflow: 'hidden', marginBottom: 8, filter: `blur(${lin(t - b.at, [0, 0.6], [14, 0])}px)`}}>
            <Papel t={t - b.at} />
          </div>
        )}
        {b.voice ? <VoiceNote e={b.voice} t={t} frame={frame} /> : <div style={{padding: b.photo ? '0 10px' : 0}}>{b.text}</div>}
        <div style={{fontSize: 20, opacity: 0.6, textAlign: 'right', marginTop: 2}}>
          {b.old ? '18:40' : time}
          {mine && <span style={{color: b.old || t - b.at > 0.6 ? '#2F7DD1' : 'inherit', fontWeight: 700}}>{'  ✓✓'}</span>}
        </div>
      </div>
    </div>
  );
};

const Phone: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const chat = chatAt(t);
  const lastSwitch = [...CHAT_CHANGES].reverse().find((c) => t >= c.at);
  const slideX = lastSwitch ? (1 - ease(t, [lastSwitch.at, lastSwitch.at + 0.22], [0, 1])) * 700 : 0;
  const bubbles = bubblesFor(chat, t).slice(-5);
  const typingEv = EVENTS.find((e) => (e.kind === 'msg' || e.kind === 'deleted') && e.chat === chat && t >= e.typingStart! && t < e.start);
  const thinkTyping = EVENTS.find((e) => e.kind === 'think' && e.typing === chat && t >= e.start && t < e.start + e.audioDur! + 1.2);
  const recording = chat === 'marcelo' && t >= RELIEF_B - 0.9 && t < RELIEF_B;
  const otherTyping = (typingEv && typingEv.from !== ME) || !!thinkTyping;
  const typer = typingEv && typingEv.from !== ME ? SENDER[typingEv.from!]?.name.split(' ')[0] : undefined;
  const myTyping = typingEv && typingEv.from === ME ? typingEv : undefined;
  const typed = myTyping ? myTyping.text!.slice(0, Math.floor(((t - myTyping.typingStart!) / myTyping.typingDur!) * myTyping.text!.length)) : '';
  const bombAt = [...BOMBS].reverse().find((b) => t >= b && t - b < 1.2);
  const bombK = bombAt !== undefined ? lin(t, [bombAt, bombAt + 0.12, bombAt + 1.0, bombAt + 1.2], [0, 1, 1, 0]) : 0;
  const sh = bombAt !== undefined ? shake(frame, f(bombAt), 12, 14) : {x: 0, y: 0};
  const notify = [...NOTIFIES].reverse().find((n) => t >= n.start);
  const notifyP = notify ? (notify.stick ? lin(t, [notify.start, notify.start + 0.15], [0, 1]) : lin(t, [notify.start, notify.start + 0.15, notify.start + 0.9, notify.start + 1.0], [0, 1, 1, 0])) : 0;
  const buzz = notify && t < notify.start + 0.5 ? Math.sin(frame * 3.1) * 7 : 0;
  const info = CHATS[chat];
  const kicked = chat === 'grupo' && t >= REMOVED.start;
  const status = kicked ? 'você não é mais participante' : recording ? 'gravando áudio…' : otherTyping ? (chat === 'grupo' && typer ? `${typer} está digitando…` : 'digitando…') : info.sub;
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
      <div style={{position: 'relative', zIndex: 2, background: '#0E1226'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '8px 34px 0', fontFamily: sans, fontWeight: 700, fontSize: 24, color: '#E8E4DC'}}>
          <span>{clockAt(t)}</span>
          <span>62%</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '8px 26px 12px', borderBottom: '2px solid rgba(249,237,206,0.08)'}}>
          <span style={{fontSize: 44, color: C.teal}}>‹</span>
          <div style={{width: 64, height: 64, borderRadius: 32, background: info.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 34, color: C.navy, flexShrink: 0}}>{info.avatar}</div>
          <div style={{minWidth: 0}}>
            <div style={{fontFamily: sans, fontWeight: 700, fontSize: 32, color: '#F9EDCE', whiteSpace: 'nowrap'}}>{info.name}</div>
            <div style={{fontFamily: sans, fontWeight: 600, fontSize: 22, whiteSpace: 'nowrap', color: kicked ? C.pink : otherTyping || recording ? C.teal : 'rgba(249,237,206,0.6)'}}>{status}</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, bottom: 112, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0px, black 70px)', maskImage: 'linear-gradient(180deg, transparent 0px, black 70px)', transform: `translateX(${slideX}px)`, backgroundImage: 'radial-gradient(rgba(249,237,206,0.05) 2px, transparent 2px)', backgroundSize: '40px 40px'}}>
        {bubbles.map((b) => (
          <ChatBubble key={b.key} b={b} t={t} time={clockAt(b.at)} frame={frame} group={chat === 'grupo'} />
        ))}
        {(otherTyping || recording) && (
          <div style={{margin: '10px 26px', display: 'flex'}}>
            <div style={{background: '#F9EDCE', borderRadius: 30, padding: '20px 28px', display: 'flex', gap: 12}}>
              {recording ? (
                <span style={{fontFamily: sans, fontWeight: 700, fontSize: 26, color: '#E52A3A'}}>🎤 gravando…</span>
              ) : (
                [0, 1, 2].map((i) => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: C.navy, opacity: 0.45 + 0.55 * Math.abs(Math.sin(frame / 5 - i * 0.8)), transform: `translateY(${-Math.abs(Math.sin(frame / 5 - i * 0.8)) * 8}px)`}} />)
              )}
            </div>
          </div>
        )}
      </div>
      {kicked ? (
        <div style={{position: 'absolute', left: 20, right: 20, bottom: 14, height: 92, borderRadius: 24, background: 'rgba(255,79,139,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', fontFamily: sans, fontSize: 22, lineHeight: 1.2, color: 'rgba(255,208,222,0.9)'}}>
          Você não pode enviar mensagens para este grupo porque não é mais participante.
        </div>
      ) : (
        <div style={{position: 'absolute', left: 20, right: 20, bottom: 18, height: 84, borderRadius: 42, background: 'rgba(249,237,206,0.1)', display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: sans, fontSize: 30, whiteSpace: 'nowrap', overflow: 'hidden', color: typed ? '#F9EDCE' : 'rgba(249,237,206,0.4)'}}>
          {typed.length > 28 ? '…' + typed.slice(-27) : typed || 'Mensagem'}
          {myTyping && <span style={{opacity: frame % 20 < 10 ? 1 : 0, color: C.teal}}>|</span>}
        </div>
      )}
      {notify && notifyP > 0 && (
        <div style={{position: 'absolute', left: 20, right: 20, top: 14 + (1 - notifyP) * -200, zIndex: 5, opacity: notifyP, background: '#F9EDCE', borderRadius: 30, padding: '18px 28px', boxShadow: `0 0 0 ${notify.stick ? 5 : 0}px ${C.pink}, 0 20px 50px rgba(0,0,0,0.5)`}}>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 26, color: C.navy}}>{notify.name}</div>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: notify.stick ? 44 : 32, color: notify.stick ? '#C2185B' : C.navy}}>{notify.text}</div>
        </div>
      )}
    </div>
  );
};

/* ---------- Abertura ---------- */
const Hook: React.FC<{frame: number}> = ({frame}) => {
  const {fps} = useVideoConfig();
  const lines = [
    {t: '8 ANOS DE EMPRESA.', at: 0},
    {t: 'DEMITIDA POR UM ÁUDIO DE', at: 1.5},
    {t: '14 SEGUNDOS.', at: 2.7, hi: true},
  ];
  return (
    <AbsoluteFill style={{height: TOP_H, background: 'rgba(6,6,16,0.6)'}}>
      <div style={{position: 'absolute', left: SAFE.left - 30, width: SAFE.right - SAFE.left + 60, top: SAFE.top - 10, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 66, lineHeight: 1.12, color: C.cream, letterSpacing: -1}}>
        {lines.map((w, i) => {
          // sem entrada lenta: o primeiro quadro já tem texto (capa)
          const s = spring({frame: frame - f(w.at) + 6, fps, config: {damping: 14, stiffness: 260}});
          return (
            <div key={i} style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: frame >= f(w.at) ? 1 : 0, marginTop: w.hi ? 12 : 0}}>
              <span style={{background: w.hi ? C.pink : 'transparent', padding: w.hi ? '0 24px' : 0, borderRadius: 12, fontSize: w.hi ? 104 : 66, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.9)'}}>{w.t}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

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
const rawName = (t: number) => {
  for (const e of EVENTS)
    if (e.kind === 'voice' && t >= e.start && t < e.audioStart! + e.audioDur!) {
      let s = e.scene!;
      for (const [at, name] of e.cuts ?? []) if (t >= e.audioStart! + at) s = name;
      return s;
    }
  return sceneAt(t)?.scene ?? 'catraca';
};
// Cortes: uma cena que duraria menos de 1,1 s não entra (evita pisca-pisca)
const CUTS: {at: number; name: string}[] = (() => {
  const raw: {at: number; name: string}[] = [{at: 0, name: rawName(0)}];
  for (let fr = 1; fr < f(END.start); fr++) if (rawName(fr / 30) !== raw[raw.length - 1].name) raw.push({at: fr / 30, name: rawName(fr / 30)});
  const out: {at: number; name: string}[] = [];
  raw.forEach((c, i) => {
    const next = raw[i + 1]?.at ?? END.start;
    if (next - c.at < 1.1) return;
    if (out[out.length - 1]?.name !== c.name) out.push(c);
  });
  return out;
})();
const cutAt = (t: number) => [...CUTS].reverse().find((c) => t >= c.at)!;
const PUNCH = CUTS.filter((c) => c.at > 0 && !AFTER_BLACK.some((b) => Math.abs(b - c.at) < 0.4)).map((c) => c.at);

const TopScene: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const name = cutAt(t).name;
  const ev = sceneAt(t);
  if (name === 'marcelo') return <Marcelo t={t} frame={frame} />;
  if (name === 'rita') return <Rita frame={frame} />;
  if (name === 'ponto') return <Ponto t={t} ev={ev} frame={frame} />;
  return <Catraca t={t} ev={ev} frame={frame} />;
};

const Sfx: React.FC<{at: number; src: string; vol: number; dur?: number; loop?: boolean}> = ({at, src, vol, dur, loop}) => (
  <Sequence from={f(at)} durationInFrames={dur ? Math.max(1, f(dur)) : undefined} name={src}>
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} loop={loop} />
  </Sequence>
);

// Trilha: entra só depois do primeiro áudio (ele fala animado, sem música), some no alívio e volta mais alta na ameaça
const tense = (fr: number) => {
  const t = fr / 30;
  if (inBlack(t) || t >= END.start || t < A1.audioStart! + A1.audioDur!) return 0;
  if (t >= RELIEF_A && t < RELIEF_B) return 0;
  return t >= A2.start ? 0.3 : t >= AFTER_BLACK[0] ? 0.24 : 0.2;
};

export const Demissao01: React.FC<{showSafe?: boolean}> = ({showSafe = false}) => {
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
            {t < HOOK.audioDur! + 0.3 && <Hook frame={frame} />}
          </AbsoluteFill>
          <Phone t={t} frame={frame} />
          <Vignette strength={0.45} />
        </AbsoluteFill>
      ) : (
        <Sequence from={f(END.start)}>
          <Dilema label="DEMITIDA POR ÁUDIO · EP01" a="Assino e levo os R$ 9 mil." b="Não assino e coloco ele na justiça." aT={f(END.aT! - END.start)} bT={f(END.bT! - END.start)} cT={f(END.cT! - END.start)} />
        </Sequence>
      )}
      {inBlack(t) && <AbsoluteFill style={{background: '#000'}} />}
      <Hits frame={frame} />
      <Grain opacity={0.06} />

      {/* vozes */}
      {voiced.map((e) => (
        <Sequence key={e.audio} from={f(e.audioStart ?? e.start)} durationInFrames={Math.ceil(e.audioDur! * 30) + 3} name={`voz ${e.audio}`}>
          <Audio src={staticFile(`demissao01/${e.audio}.mp3`)} volume={e.kind === 'voice' ? 0.95 : 1} />
        </Sequence>
      ))}
      <Sequence from={f(END.audioStart!)} name="voz dilema">
        <Audio src={staticFile('demissao01/dilema.mp3')} />
      </Sequence>

      {/* celular */}
      {EVENTS.filter((e) => e.kind === 'msg' || e.kind === 'deleted' || (e.kind === 'voice' && e !== A1)).map((e) => (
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
      <Sfx at={DENIED} src="impacto" vol={0.9} />
      <Sfx at={A2.audioStart! + A2.audioDur!} src="coracao" vol={0.7} dur={END.start - (A2.audioStart! + A2.audioDur!)} loop />

      {/* ambiente e trilha */}
      <Sequence from={0} durationInFrames={f(BLACKS[0])} name="Recepção">
        <Audio src={staticFile('sfx/escritorio.mp3')} volume={0.16} loop />
      </Sequence>
      <Sequence from={f(AFTER_BLACK[0])} durationInFrames={f(END.start - AFTER_BLACK[0])} name="Rua">
        <Audio src={staticFile('sfx/onibus.mp3')} volume={(fr) => (inBlack(fr / 30 + AFTER_BLACK[0]) ? 0 : 0.1)} loop />
      </Sequence>
      <Audio src={staticFile('sfx/trilha.mp3')} volume={tense} loop />
      <Sequence from={f(RELIEF_A)} durationInFrames={f(RELIEF_B - RELIEF_A)} name="Trilha quente (alívio)">
        <Audio src={staticFile('sfx/trilha_quente.mp3')} volume={0.28} />
      </Sequence>
      <Sequence from={f(END.start)} name="Trilha do dilema">
        <Audio src={staticFile('sfx/trilha.mp3')} volume={(fr) => lin(fr, [0, 6, f(END.cT! - END.start) + 60, f(END.cT! - END.start) + 75], [0.2, 0.2, 0.2, 0])} />
      </Sequence>
      {showSafe && <SafeZoneOverlay />}
    </AbsoluteFill>
  );
};
