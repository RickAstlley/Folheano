import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from '../components/Captions';
import {EXPR, Expr, Head, Person, PersonBack, Who, useBlink} from '../components/Characters';
import {Dilema} from '../components/Dilema';
import {useMouth} from '../components/LipSync';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {SAFE} from '../components/SafeZone';
import {C, sans} from '../theme';
import {ease, f, lin, rand, shake} from '../lib/anim';
import T from './timeline.json';

/* Demitida por áudio · EP01 no Modelo Novela (mesmo formato de O Saldo e O holerite):
   cenas em tela cheia, narração em primeira pessoa, legenda palavra por palavra, dilema A/B no fim.
   Ganchos: abre no áudio de 14 s, transições rápidas (chicote, zoom, subida) no lugar das telas pretas, "digitando…", mensagem apagada. */

const M = T.marks;
type P = {start: number};

/* ---------- Transições (sem tela preta) ---------- */
export type Kind = 'whip' | 'zoom' | 'up';
export const TR = 0.3; // duração de cada transição, em segundos
export const inStyle = (k: Kind, p: number): React.CSSProperties => {
  const q = 1 - p;
  if (k === 'zoom') return {transform: `scale(${1 + 0.35 * q})`, opacity: Math.min(1, p * 2.5), filter: `blur(${q * 18}px)`};
  if (k === 'up') return {transform: `translateY(${q * 1920}px)`, filter: `blur(${q * 24}px)`};
  return {transform: `translateX(${q * 1080}px)`, filter: `blur(${q * 30}px)`};
};
export const outStyle = (k: Kind, p: number): React.CSSProperties => {
  if (k === 'zoom') return {transform: `scale(${1 + 0.6 * p})`, filter: `blur(${p * 18}px)`};
  if (k === 'up') return {transform: `translateY(${-p * 700}px)`, filter: `blur(${p * 24}px)`};
  return {transform: `translateX(${-p * 700}px)`, filter: `blur(${p * 30}px)`};
};
/** Troca de plano dentro de uma cena: o plano novo entra por cima do antigo em TR segundos. */
export const Swap: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode; kind?: Kind}> = ({t, at, a, b, kind = 'whip'}) => {
  const p = ease(t, [at, at + TR], [0, 1]);
  return (
    <>
      {t < at + TR && <AbsoluteFill key="a" style={t < at ? undefined : outStyle(kind, p)}>{a}</AbsoluteFill>}
      {t >= at && <AbsoluteFill key="b" style={p < 1 ? inStyle(kind, p) : undefined}>{b}</AbsoluteFill>}
    </>
  );
};
const useT = (start: number) => start + useCurrentFrame() / 30;
export const EXPRS: Record<string, Expr> = {
  ...EXPR,
  smug: {...EXPR.helpful, smile: 0.55, eyeOpen: 0.85, browRaise: 0.3},
  determined: {...EXPR.tense, browAngle: -0.6, smile: -0.25, eyeOpen: 1.05},
};
const clock = (t: number) => `08:${String(2 + Math.floor(t / 20)).padStart(2, '0')}`;

/* ---------- Peças ---------- */
const CLOTH: Partial<Record<Who, string>> = {narradora: '#2F6F6A', marcelo: '#A9C8E8', nar2: '#8E7CC3'};

/** Close de rosto (mesmo enquadramento de O holerite). */
export const CloseUp: React.FC<{who: Who; expr: Expr; look?: {x: number; y: number}; mouth?: number; tears?: number; light?: string; zoom?: number; id: string; children?: React.ReactNode}> = ({who, expr, look = {x: 0, y: 0}, mouth = 0, tears = 0, light = '#5A6E90', zoom = 1, id, children}) => {
  const frame = useCurrentFrame();
  const blink = useBlink(who === 'marcelo' ? 5 : 3);
  const drop = (frame % 40) / 40;
  // respiração, peso e aceno de cabeça junto com a fala; quando chora, soluça
  const breath = Math.sin(frame / 23) * 6 + (tears > 0 ? Math.abs(Math.sin(frame / 7)) * -8 * tears : 0);
  const hx = Math.sin(frame / 47) * 10;
  const rot = Math.sin(frame / 61) * 1.8 + mouth * 6;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 22%, ${light} 0%, #191B2C 75%)`}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <svg width={1080} height={1920}>
          <g transform={`translate(${hx * 0.4} ${breath * 0.7})`}>
          <path d="M 120 1920 C 120 1440 330 1290 540 1290 C 750 1290 960 1440 960 1920 Z" fill={CLOTH[who] ?? '#555'} />
          {who === 'marcelo' && (
            <>
              <path d="M 470 1292 L 540 1400 L 610 1292 Z" fill="#DCE8F4" />
              <path d="M 520 1360 L 560 1360 L 580 1800 L 540 1860 L 500 1800 Z" fill="#7A1E2E" />
            </>
          )}
          {who === 'narradora' && <path d="M 440 1300 C 500 1420 580 1420 640 1300" fill="none" stroke="#22524E" strokeWidth={40} />}
          </g>
          <g transform={`translate(${540 + hx} ${820 + breath}) rotate(${rot} 0 120) scale(2.6)`}>
            <Head who={who} expr={{...expr, mouthOpen: Math.max(expr.mouthOpen, mouth)}} look={look} blink={blink} id={id} light={0.5} />
            {who === 'marcelo' && (
              <g transform="translate(0 -88)">
                <rect x={-82} y={-20} width={70} height={34} rx={14} fill="#111" />
                <rect x={12} y={-20} width={70} height={34} rx={14} fill="#111" />
                <rect x={-14} y={-10} width={28} height={8} fill="#111" />
              </g>
            )}
            {tears > 0 && (
              <g opacity={tears}>
                {[-44, 44].map((x) => (
                  <g key={x}>
                    <path d={`M ${x - 6} 14 Q ${x - 12} 50 ${x - 8} 86`} stroke="#BFE3FF" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />
                    <ellipse cx={x - 9} cy={18 + drop * 70} rx={5} ry={7} fill="#DFF2FF" />
                  </g>
                ))}
              </g>
            )}
          </g>
        </svg>
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};

export type Msg = {from: 'me' | 'rita' | 'marcelo' | 'sys'; text?: string; at: number; voice?: {start: number; dur: number}; deletedAt?: number; old?: boolean; big?: boolean; hi?: boolean; sender?: string; bomb?: boolean; fwd?: boolean};

export const VoiceNote: React.FC<{v: {start: number; dur: number}; t: number; label?: number}> = ({v, t, label}) => {
  const frame = useCurrentFrame();
  const p = lin(t, [v.start, v.start + v.dur], [0, 1]);
  const on = t >= v.start && t < v.start + v.dur;
  const total = label ?? Math.round(v.dur);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, width: 600, padding: '8px 0'}}>
      <div style={{width: 96, height: 96, borderRadius: 48, background: '#A9C8E8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 46, color: C.navy, position: 'relative', flexShrink: 0}}>
        M<span style={{position: 'absolute', right: -8, bottom: -6, fontSize: 34}}>🎤</span>
      </div>
      <div style={{fontSize: 40, color: C.navy, width: 50, flexShrink: 0, textAlign: 'center'}}>{on ? '❚❚' : '▶'}</div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 5, height: 70, position: 'relative'}}>
          {Array.from({length: 26}).map((_, i) => {
            const h = 14 + rand(i * 3.7 + total) * 46;
            const live = on && Math.abs(i / 26 - p) < 0.07 ? 1 + Math.abs(Math.sin(frame / 2 + i)) * 0.4 : 1;
            return <div key={i} style={{width: 9, height: h * live, borderRadius: 5, background: i / 26 < p ? '#2F7DD1' : 'rgba(18,18,43,0.35)'}} />;
          })}
          <div style={{position: 'absolute', left: `${p * 95}%`, top: 22, width: 26, height: 26, borderRadius: 13, background: '#2F7DD1'}} />
        </div>
        <div style={{fontSize: 30, opacity: 0.7}}>0:{String(on ? Math.floor(p * total) : total).padStart(2, '0')}</div>
      </div>
    </div>
  );
};

/** Celular em close, tela cheia na parte de cima (a legenda fica embaixo dele). */
export const Phone: React.FC<{t: number; name: string; sub: string; avatar: string; color: string; msgs: Msg[]; typing?: [number, number][]; kicked?: number; notify?: {at: number; name: string; text: string}; tilt?: number; time?: string}> = ({t, name, sub, avatar, color, msgs, typing = [], kicked, notify, tilt = -2, time}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const shown = msgs.filter((m) => t >= m.at).slice(-4);
  const isTyping = typing.some(([a, b]) => t >= a && t < b);
  const out = kicked !== undefined && t >= kicked;
  const bomb = [...msgs].reverse().find((m) => m.bomb && t >= m.at && t - m.at < 0.6);
  const sh = bomb ? shake(frame, f(bomb.at), 12, 16) : {x: 0, y: 0};
  const nP = notify ? lin(t, [notify.at, notify.at + 0.15], [0, 1]) : 0;
  return (
    <div style={{position: 'absolute', left: 150, top: 150, width: 780, height: 980, borderRadius: 70, background: '#0E1226', border: '18px solid #1B1E2E', boxShadow: '0 40px 120px rgba(0,0,0,0.7), 0 0 120px rgba(90,140,255,0.18)', overflow: 'hidden', transform: `translate(${sh.x}px, ${sh.y}px) rotate(${tilt}deg)`}}>
      <div style={{position: 'relative', zIndex: 2, background: '#0E1226'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '14px 44px 0', fontFamily: sans, fontWeight: 700, fontSize: 30, color: '#E8E4DC'}}>
          <span>{time ?? clock(t)}</span>
          <span>62%</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '10px 30px 16px', borderBottom: '2px solid rgba(249,237,206,0.08)'}}>
          <span style={{fontSize: 54, color: C.teal}}>‹</span>
          <div style={{width: 84, height: 84, borderRadius: 42, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 800, fontSize: 42, color: C.navy, flexShrink: 0}}>{avatar}</div>
          <div style={{minWidth: 0}}>
            <div style={{fontFamily: sans, fontWeight: 700, fontSize: 42, color: '#F9EDCE', whiteSpace: 'nowrap'}}>{name}</div>
            <div style={{fontFamily: sans, fontWeight: 600, fontSize: 28, whiteSpace: 'nowrap', color: out ? C.pink : isTyping ? C.teal : 'rgba(249,237,206,0.6)'}}>{out ? 'você não é mais participante' : isTyping ? 'digitando…' : sub}</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, bottom: 130, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0px, black 80px)', maskImage: 'linear-gradient(180deg, transparent 0px, black 80px)', backgroundImage: 'radial-gradient(rgba(249,237,206,0.05) 2px, transparent 2px)', backgroundSize: '44px 44px'}}>
        {shown.map((m, i) => {
          const p = m.old ? 1 : spring({frame: frame - f(m.at - (t - frame / 30) * 0), fps, config: {damping: 13, stiffness: 200}});
          const pp = m.old ? 1 : spring({frame: Math.round((t - m.at) * 30), fps, config: {damping: 13, stiffness: 200}});
          void p;
          if (m.from === 'sys')
            return (
              <div key={i} style={{display: 'flex', justifyContent: 'center', margin: '16px 0', transform: `scale(${0.6 + 0.4 * pp})`}}>
                <div style={{padding: '14px 30px', borderRadius: 18, background: 'rgba(255,79,139,0.2)', border: `4px solid ${C.pink}`, fontFamily: sans, fontWeight: 700, fontSize: 36, color: '#FFD0DE'}}>{m.text}</div>
              </div>
            );
          const mine = m.from === 'me';
          const del = m.deletedAt !== undefined && t >= m.deletedAt;
          return (
            <div key={i} style={{display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', margin: '9px 26px', transform: `scale(${0.7 + 0.3 * pp})`, transformOrigin: mine ? '100% 100%' : '0% 50%', opacity: m.old && !m.hi ? 0.75 : 1}}>
              <div style={{maxWidth: 640, padding: '14px 26px 10px', borderRadius: 36, borderBottomRightRadius: mine ? 10 : 36, borderBottomLeftRadius: mine ? 36 : 10, background: del ? 'rgba(249,237,206,0.12)' : mine ? C.teal : '#F9EDCE', color: del ? 'rgba(249,237,206,0.6)' : C.navy, fontFamily: sans, fontStyle: del ? 'italic' : 'normal', fontWeight: 500, fontSize: m.big ? 110 : 42, lineHeight: 1.18, boxShadow: m.hi ? `0 0 0 5px ${C.yellow}` : m.bomb ? `0 0 0 5px ${C.pink}` : '0 6px 18px rgba(0,0,0,0.3)'}}>
                {m.sender && !del && <div style={{fontSize: 28, fontWeight: 700, color: m.from === 'rita' ? '#6A4AA8' : '#2A5A9A'}}>{m.sender}</div>}
                {m.fwd && <div style={{fontSize: 30, fontStyle: 'italic', fontWeight: 700, color: C.pink}}>↪ Encaminhada</div>}
                {m.voice ? <VoiceNote v={m.voice} t={t} label={m.voice.dur > 11 ? 14 : undefined} /> : del ? '🚫 Esta mensagem foi apagada' : m.text}
                <div style={{fontSize: 24, opacity: 0.6, textAlign: 'right'}}>{m.old ? '18:40' : time ?? clock(m.at)}{mine && <span style={{color: '#2F7DD1', fontWeight: 700}}>{'  ✓✓'}</span>}</div>
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div style={{margin: '12px 30px', display: 'flex'}}>
            <div style={{background: '#F9EDCE', borderRadius: 36, padding: '24px 34px', display: 'flex', gap: 14}}>
              {[0, 1, 2].map((i) => <div key={i} style={{width: 20, height: 20, borderRadius: 10, background: C.navy, opacity: 0.45 + 0.55 * Math.abs(Math.sin(frame / 5 - i * 0.8)), transform: `translateY(${-Math.abs(Math.sin(frame / 5 - i * 0.8)) * 10}px)`}} />)}
            </div>
          </div>
        )}
      </div>
      {out ? (
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 18, height: 104, borderRadius: 28, background: 'rgba(255,79,139,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 28px', fontFamily: sans, fontSize: 27, lineHeight: 1.2, color: '#FFD0DE'}}>
          Você não pode enviar mensagens para este grupo porque não é mais participante.
        </div>
      ) : (
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 22, height: 96, borderRadius: 48, background: 'rgba(249,237,206,0.1)', display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: sans, fontSize: 36, color: 'rgba(249,237,206,0.4)'}}>Mensagem</div>
      )}
      {notify && nP > 0 && (
        <div style={{position: 'absolute', zIndex: 5, left: 24, right: 24, top: 20 + (1 - nP) * -220, background: '#F9EDCE', borderRadius: 34, padding: '22px 32px', boxShadow: `0 0 0 6px ${C.pink}, 0 20px 50px rgba(0,0,0,0.5)`}}>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 32, color: C.navy}}>{notify.name}</div>
          <div style={{fontFamily: sans, fontWeight: 800, fontSize: 52, color: '#C2185B'}}>{notify.text}</div>
        </div>
      )}
    </div>
  );
};

export const GRUPO = {name: 'Comercial 💼', sub: 'Marcelo, Rita, Vini, você +19', avatar: '💼', color: '#E0C27A'};
export const RITA = {name: 'Rita 💜', sub: 'online', avatar: 'R', color: '#8E7CC3'};
export const MARCELO = {name: 'Marcelo (Gerente)', sub: 'online', avatar: 'M', color: '#A9C8E8'};
const A1 = T.audio.find((a) => a.id === 'a1')!;
const A2 = T.audio.find((a) => a.id === 'a2')!;
const GROUP_MSGS: Msg[] = [
  {from: 'rita', sender: 'Rita 💜', text: 'Arrasou, amiga 👏👏', at: -9, old: true},
  {from: 'marcelo', sender: 'Marcelo (Gerente)', at: -1, voice: {start: A1.from, dur: A1.duration}},
  {from: 'rita', sender: 'Rita 💜', text: '👍', at: M.joinha, big: true, bomb: true},
  {from: 'me', text: 'Oito anos, Marcelo. E você me manda um áudio?', at: M.escrevi + 2.2},
  {from: 'sys', text: 'Marcelo removeu você', at: M.tirou, bomb: true},
];
const RITA_MSGS: Msg[] = [
  {from: 'rita', text: 'Almoço amanhã? 🍝', at: -9, old: true},
  {from: 'me', text: 'Bora!', at: -9, old: true},
  {from: 'rita', text: 'Dani, ele me obrigou a', at: M.mensagem, deletedAt: M.apagou + 0.2},
  {from: 'rita', text: 'Amanhã o RH vai te dar um papel. NÃO ASSINA.', at: M.naoassina - 0.1, bomb: true},
];
const MARCELO_MSGS: Msg[] = [
  {from: 'marcelo', text: 'Parabéns pelos 8 anos de casa, Dani! 🎂 Você é a base desse time.', at: -9, old: true, hi: true},
  {from: 'marcelo', text: 'Dani, sem ressentimento 🙏 Assina e leva R$ 9 mil. Você sabe que eu te considero.', at: M.sem - 0.1},
  {from: 'marcelo', at: A2.from - 0.3, voice: {start: A2.from, dur: A2.duration}, bomb: true},
];

/** Recepção da empresa: catracas, logo, colegas passando. */
export const Lobby: React.FC<{t: number; denied: boolean; children?: React.ReactNode}> = ({t, denied, children}) => {
  const frame = useCurrentFrame();
  const red = denied ? 0.65 + 0.35 * Math.abs(Math.sin(frame / 4)) : 0;
  return (
    <AbsoluteFill style={{background: '#20222F'}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#20222F" />
        <rect y={1380} width={1080} height={540} fill="#2A2A33" />
        <rect x={300} y={240} width={480} height={150} rx={12} fill="#14151E" />
        <text x={540} y={330} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={66} fill="#C9B48A" letterSpacing={8}>RAMOS</text>
        <text x={540} y={370} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={24} fill="#8A8070" letterSpacing={10}>DISTRIBUIDORA</text>
        <rect x={40} y={480} width={200} height={600} fill="#1A2C44" opacity={0.7} />
        <rect x={840} y={480} width={200} height={600} fill="#1A2C44" opacity={0.7} />
        {[0, 1, 2].map((i) => {
          const px = ((frame * (2.6 + i * 0.8) + i * 520) % 1500) - 220;
          return (
            <g key={i} transform={`translate(${px} ${620 + i * 10 - Math.abs(Math.sin(frame / 5 + i)) * 6}) scale(${0.46 + i * 0.03})`} opacity={0.5}>
              <PersonBack who={(['caio', 'paula', 'leo'] as const)[i]} bag={i === 2} />
            </g>
          );
        })}
      </svg>
      {children}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1].map((i) => {
          const cx = 660 + i * 300;
          const mine = i === 0;
          const light = mine ? (denied ? `rgba(255,60,60,${red})` : t > 2.6 ? '#FFC93C' : '#3A3A46') : '#2EC4B6';
          return (
            <g key={i}>
              <rect x={cx - 40} y={1180} width={190} height={300} rx={16} fill="#5A5E6E" />
              <rect x={cx - 40} y={1166} width={190} height={32} rx={8} fill="#7A7E8E" />
              <rect x={cx} y={1210} width={60} height={42} rx={8} fill={light} />
              {mine && denied && <circle cx={cx + 30} cy={1231} r={90} fill="rgba(255,40,40,0.25)" />}
              <rect x={cx - 190} y={1300} width={150} height={22} rx={10} fill="#9A9EAE" />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const Badge: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-38} y={-52} width={76} height={100} rx={10} fill="#F4F1EA" stroke="#C9B48A" strokeWidth={5} />
    <rect x={-26} y={-38} width={52} height={40} rx={4} fill="#A86A47" />
    <rect x={-26} y={12} width={52} height={8} rx={3} fill="#2F6F6A" />
  </g>
);

/** Ela na catraca, de corpo inteiro. */
/** Ela na catraca, de corpo inteiro. `t` é o tempo local do plano; `deniedAt` faz ela recuar um passo. */
export const DaniLobby: React.FC<{t: number; walkUntil?: number; reading: boolean; denied: boolean; expr: Expr; deniedAt?: number; lookX?: number}> = ({t, walkUntil = -1, reading, denied, expr, deniedAt, lookX}) => {
  const walking = t < walkUntil;
  const back = deniedAt === undefined ? 0 : ease(t, [deniedAt, deniedAt + 0.35], [0, 1]);
  const x = (walking ? 230 + ease(t, [0, walkUntil], [0, 1]) * 250 : 480) - back * 60;
  const phase = (x / 140) * Math.PI; // passo casado com o deslocamento, sem patinar
  const bob = walking ? -Math.abs(Math.sin(phase)) * 14 : 0;
  // encosta o crachá no leitor duas vezes antes de negar
  const swipe = !walking && deniedAt !== undefined && t < deniedAt + 0.2 ? Math.abs(Math.sin((t - walkUntil) * 9)) * 50 : 0;
  const badge: [number, number] = walking ? [150, 520] : reading ? [230, 560] : [300 + swipe, 330 + swipe * 0.4];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${x} ${430}) scale(0.72)`}>
        <Person who="narradora" id="dani" pose="stand" expr={expr} walk={walking || (back > 0 && back < 1) ? phase : undefined} headTilt={lookX ? lookX * 6 : 0} look={{x: lookX ?? (reading ? 0 : 0.6), y: lookX !== undefined ? 0 : reading ? 0.85 : 0}} arms={{left: {elbow: [-200, 520], hand: reading ? [-50, 440] : [-180, 660]}, right: {elbow: [walking ? 200 : 260, walking ? 470 : 440], hand: badge}}} holdPhone={reading ? 'left' : undefined} phoneGlow={1} blinkSeed={3} />
        <Badge x={badge[0]} y={badge[1] - 60 + bob} />
      </g>
      {denied && <g />}
    </svg>
  );
};

export const Denied: React.FC<{at: number; t: number}> = ({at, t}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: 560, top: 1000, transform: `scale(${spring({frame: Math.round((t - at) * 30), fps, config: {damping: 10, stiffness: 240}})}) rotate(-4deg)`, padding: '14px 28px', borderRadius: 18, background: '#E52A3A', color: '#FFF', fontFamily: sans, fontWeight: 800, fontSize: 46, letterSpacing: 2, boxShadow: '0 8px 30px rgba(229,42,58,0.6)', whiteSpace: 'nowrap', opacity: 0.7 + 0.3 * Math.abs(Math.sin(frame / 4))}}>
      ⛔ ACESSO NEGADO
    </div>
  );
};

/** O gerente no estacionamento, de corpo inteiro: café, óculos na testa, grava o áudio andando. */
const MarceloParking: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  const mouth = useMouth('demitida01/a1.mp3', frame, f(A1.from - t + frame / 30), f(A1.from + A1.duration - t + frame / 30));
  const talking = t >= A1.from && t < A1.from + A1.duration;
  const x = lin(t, [A1.from, A1.from + A1.duration], [300, 780]);
  const phase = (x / 120) * Math.PI; // passo casado com o deslocamento
  const gesture = Math.sin(frame / 9) * 12 + mouth * 140; // a mão do café sobe nas sílabas fortes
  const cup: [number, number] = [-200 + gesture * 0.3, 330 - gesture];
  return (
    <AbsoluteFill style={{background: '#7FA6C9', transform: `scale(${1.04 + (t - A1.from) * 0.004})`}}>
      <svg width={1080} height={1920} style={{transform: `translateX(${-(x - 540) * 0.3}px) scale(1.15)`}}>
        <rect width={1080} height={1920} fill="#7FA6C9" />
        <circle cx={880} cy={300} r={90} fill="#FFE6A0" opacity={0.85} />
        <rect y={1050} width={1080} height={870} fill="#5A5E66" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 280} y={1560} width={170} height={14} fill="#E8E4DC" opacity={0.6} />)}
        <g transform="translate(-40 760) scale(1.5)">
          <path d="M 0 210 L 20 130 Q 40 90 120 80 L 300 70 Q 380 70 420 130 L 470 140 Q 500 150 500 200 L 500 240 L 0 240 Z" fill="#1C2430" />
          <path d="M 120 95 L 290 86 Q 350 86 380 130 L 90 135 Z" fill="#9FC4E8" opacity={0.8} />
          <circle cx={110} cy={240} r={44} fill="#0E0E12" />
          <circle cx={390} cy={240} r={44} fill="#0E0E12" />
        </g>
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${540 + (x - 540) * 0.7} ${430}) scale(0.72)`}>
          <Person who="marcelo" id="marcelo" pose="stand" expr={EXPRS.smug} mouth={mouth} walk={talking ? phase : undefined} headTilt={Math.sin(frame / 13) * 3 + mouth * 8} look={{x: 0.25, y: 0.15}} arms={{left: {elbow: [-240, 470], hand: cup}, right: {elbow: [240, 380], hand: [100, 140]}}} holdPhone="right" phoneGlow={0.6} blinkSeed={8} idleSeed={4} />
          <g transform={`translate(${cup[0]} ${cup[1] - 70})`}>
            <path d="M -32 -40 L 32 -40 L 24 50 L -24 50 Z" fill="#F4F1EA" />
            <rect x={-36} y={-52} width={72} height={16} rx={6} fill="#5A3A22" />
            <rect x={-30} y={-6} width={60} height={22} fill="#2F6F6A" />
          </g>
          <g transform="translate(0 -78)">
            <rect x={-82} y={-20} width={70} height={34} rx={14} fill="#111" />
            <rect x={12} y={-20} width={70} height={34} rx={14} fill="#111" />
            <rect x={-14} y={-10} width={28} height={8} fill="#111" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Ponto de ônibus: ela sentada, com a caixa de papelão. */
const BusStop: React.FC<{t: number; warm?: boolean; expr: Expr}> = ({t, warm, expr}) => {
  const frame = useCurrentFrame();
  const tap = Math.sin(frame * 1.9) * 4;
  const bus = ((t * 300) % 3000) - 1100;
  return (
    <AbsoluteFill style={{background: '#2A3040', transform: `scale(${1.03 + Math.sin(frame / 80) * 0.01})`}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill={warm ? '#3A3040' : '#2A3040'} />
        <rect x={40} y={120} width={620} height={1000} fill="#1E2230" />
        {Array.from({length: 24}).map((_, i) => <rect key={i} x={80 + (i % 4) * 140} y={170 + Math.floor(i / 4) * 150} width={90} height={110} fill="#FFE6A0" opacity={0.12 + rand(i) * 0.25} />)}
        <rect y={1120} width={1080} height={800} fill="#3A3C44" />
        <rect y={1120} width={1080} height={20} fill="#55575F" />
        <g transform={`translate(${bus} 900)`} opacity={0.55}>
          <rect width={900} height={230} rx={30} fill="#C9463D" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={50 + i * 165} y={36} width={130} height={90} rx={10} fill="#BFD4FF" opacity={0.6} />)}
        </g>
        <rect x={160} y={520} width={880} height={26} fill="#6A6E7A" />
        <rect x={190} y={546} width={18} height={900} fill="#6A6E7A" />
        <rect x={1000} y={546} width={18} height={900} fill="#6A6E7A" />
        <rect x={230} y={1260} width={760} height={34} rx={10} fill="#8A6A4A" />
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(470 700) scale(0.7)">
          <Person who="narradora" id="dani2" pose="sit" expr={expr} headTilt={Math.sin(frame / 50) * 5 - 4} look={{x: Math.abs(bus - 100) < 300 ? 0.8 : Math.sin(frame / 70) * 0.15, y: Math.abs(bus - 100) < 300 ? 0.1 : 0.85}} arms={{left: {elbow: [-200, 520], hand: [-50, 440 + tap]}, right: {elbow: [200, 520], hand: [50, 450 - tap]}}} holdPhone="left" phoneGlow={1} blinkSeed={3} />
        </g>
        <g transform="translate(720 1110) scale(1.5)">
          <rect x={20} y={0} width={150} height={100} fill="#B88A5A" />
          <path d="M 20 0 L 0 -26 L 150 -26 L 170 0 Z" fill="#9A7048" />
          <rect x={40} y={-40} width={40} height={50} fill="#E8E4DC" />
          <rect x={46} y={-34} width={28} height={32} fill="#7FA6C9" />
          <rect x={110} y={-30} width={34} height={40} rx={4} fill="#2EC4B6" />
          <path d="M 95 -20 Q 80 -80 110 -100 M 95 -20 Q 120 -70 140 -80" stroke="#4A8A4A" strokeWidth={8} fill="none" />
          <text x={95} y={70} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={18} fill="#6A4A2A">8 ANOS</text>
        </g>
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at 45% 45%, rgba(${warm ? '255,190,120' : '90,150,255'},0.22), rgba(0,0,0,0) 35%)`, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/** Rita escondida no banheiro da empresa, de corpo inteiro, digitando e olhando pra porta. */
export const RitaBathroom: React.FC = () => {
  const frame = useCurrentFrame();
  const tap = Math.sin(frame * 1.9) * 6;
  const glance = Math.sin(frame / 20) > 0.5 ? 0.9 : -0.1;
  const rx = 430 + Math.sin(frame / 38) * 90;
  return (
    <AbsoluteFill style={{background: '#26302E'}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#26302E" />
        {Array.from({length: 12}).map((_, i) => <rect key={`v${i}`} x={i * 100} y={0} width={4} height={1920} fill="#1C2422" />)}
        {Array.from({length: 20}).map((_, i) => <rect key={`h${i}`} x={0} y={i * 100} width={1080} height={4} fill="#1C2422" />)}
        <rect x={760} y={300} width={300} height={1200} fill="#3A4A46" />
        <rect x={780} y={880} width={20} height={90} rx={8} fill="#B49A6A" />
        <rect y={1500} width={1080} height={420} fill="#1A1F1E" />
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${rx} 430) scale(0.72)`}>
          <Person who="nar2" id="rita" pose="stand" expr={EXPRS.worried} walk={(rx / 120) * Math.PI} look={{x: glance, y: glance > 0 ? 0 : 0.85}} headTilt={glance > 0 ? 8 : 0} arms={{left: {elbow: [-200, 520], hand: [-50, 440 + tap]}, right: {elbow: [200, 520], hand: [50, 450 - tap]}}} holdPhone="left" phoneGlow={1} blinkSeed={5} idleSeed={2} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** O papel do RH em close. */
export const Papel: React.FC<{t: number; at: number}> = ({t, at}) => {
  const hl = lin(t, [at + 0.9, at + 1.3], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#0E0E16', alignItems: 'center', paddingTop: 230}}>
      <div style={{width: 820, background: '#F4F1EA', padding: '50px 56px', boxSizing: 'border-box', fontFamily: sans, color: '#1A1A24', transform: `rotate(-2deg) scale(${1 + (t - at) * 0.012})`, boxShadow: '0 40px 120px rgba(0,0,0,0.7)'}}>
        <div style={{fontWeight: 800, fontSize: 52, textAlign: 'center', letterSpacing: 2}}>PEDIDO DE DEMISSÃO</div>
        <div style={{fontSize: 38, lineHeight: 1.4, marginTop: 30}}>
          Eu, <b>Daniela S.</b>, venho, por{' '}
          <span style={{background: `rgba(255,79,139,${0.35 * hl})`, outline: `5px solid rgba(255,79,139,${hl})`, borderRadius: 6, padding: '0 4px', fontWeight: 700}}>livre e espontânea vontade</span>, solicitar meu desligamento da empresa Ramos Distribuidora.
        </div>
        <div style={{marginTop: 70, borderTop: '3px solid #1A1A24', width: 420, paddingTop: 8, fontSize: 30}}>Assinatura</div>
      </div>
    </AbsoluteFill>
  );
};

export const Stamp: React.FC<{t: number; at: number; text: string; top?: number; color?: string}> = ({t, at, text, top = 260, color = C.yellow}) => {
  const {fps} = useVideoConfig();
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: 540, top, transform: `translateX(-50%) scale(${spring({frame: Math.round((t - at) * 30), fps, config: {damping: 9, stiffness: 220}})}) rotate(-4deg)`, padding: '14px 40px', borderRadius: 24, background: color, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 110, boxShadow: '0 10px 40px rgba(0,0,0,0.6)', whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};

/* ---------- Cenas ---------- */
const Hook: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lines = [
    {t: '8 ANOS DE EMPRESA.', at: 0},
    {t: 'DEMITIDA POR UM ÁUDIO DE', at: 1.9},
    {t: '14 SEGUNDOS.', at: 3.3, hi: true},
  ];
  return (
    <AbsoluteFill style={{background: '#07070F'}}>
      <AbsoluteFill style={{transform: `scale(${0.95 + t * 0.012})`, filter: 'brightness(0.9)'}}>
        <div style={{position: 'absolute', left: 0, top: 560, width: 1080, height: 1360}}>
          <Phone t={-1} {...GRUPO} msgs={GROUP_MSGS.slice(0, 2)} tilt={-3} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,7,15,0.92) 0%, rgba(7,7,15,0.5) 38%, rgba(7,7,15,0) 55%)'}} />
      <div style={{position: 'absolute', left: SAFE.left - 40, width: SAFE.right - SAFE.left + 80, top: SAFE.top - 40, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 80, lineHeight: 1.08, color: C.cream, letterSpacing: -2}}>
        {lines.map((w, i) => {
          const s = spring({frame: frame - f(w.at) + 6, fps, config: {damping: 14, stiffness: 260}});
          return (
            <div key={i} style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: frame >= f(w.at) ? 1 : 0, marginTop: w.hi ? 16 : 0}}>
              <span style={{background: w.hi ? C.pink : 'transparent', padding: w.hi ? '0 26px' : 0, borderRadius: 14, fontSize: w.hi ? 124 : 80, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.9)'}}>{w.t}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const AudioGrupo: React.FC<P> = ({start}) => {
  const t = useT(start);
  // o áudio toca no celular dela; vai para o Marcelo gravando, para a catraca no "crachá" e de volta pra ele
  const lt = t - (M.cracha - 0.1);
  const lobby = (
    <Lobby t={t} denied={t >= DENIED}>
      <DaniLobby t={lt} walkUntil={0.45} reading={false} denied={t >= DENIED} deniedAt={DENIED - (M.cracha - 0.1)} expr={t >= DENIED ? EXPR.shock : EXPR.tired} />
      <Denied at={DENIED} t={t} />
    </Lobby>
  );
  const phone = <AbsoluteFill style={{background: '#0A0B16'}}><Phone t={t} {...GRUPO} msgs={GROUP_MSGS.slice(0, 2)} tilt={0} /></AbsoluteFill>;
  const park = <MarceloParking t={t} />;
  if (t < M.cracha - 0.1) return <Swap t={t} at={M.a1 + 1.6} a={phone} b={park} kind="whip" />;
  if (t < M.clientes) return <Swap t={t} at={M.cracha - 0.1} a={park} b={lobby} kind="zoom" />;
  return <Swap t={t} at={M.clientes} a={lobby} b={park} kind="whip" />;
};

const DENIED = M.cracha + 0.45; // ela chega na catraca, encosta o crachá e só então nega

const Catraca: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const sh = t < M.n1 + 0.4 ? shake(frame, 0, 12, 12) : {x: 0, y: 0};
  return (
    <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${1.02 + (t - M.n1) * 0.012})`}}>
      <Lobby t={t} denied>
        <DaniLobby t={t} reading denied expr={t >= M.recepcao ? EXPRS.sad : EXPRS.shock} lookX={t >= M.recepcao ? Math.sin((t - M.recepcao) * 2.2) * 0.8 : undefined} />
        <Denied at={0} t={t} />
      </Lobby>
    </AbsoluteFill>
  );
};

const Grupo: React.FC<P> = ({start}) => {
  const t = useT(start);
  return (
    <AbsoluteFill style={{background: '#0A0B16'}}>
      <Phone t={t} {...GRUPO} msgs={GROUP_MSGS} typing={[]} kicked={M.tirou} />
    </AbsoluteFill>
  );
};

const Ponto: React.FC<P> = ({start}) => {
  const t = useT(start);
  return (
    <Swap t={t} at={M.mensagem - 0.3} kind="up" a={<BusStop t={t} expr={EXPRS.sad} />} b={
      <AbsoluteFill style={{background: '#0A0B16'}}>
        <Phone t={t} {...RITA} msgs={RITA_MSGS} typing={[[M.mensagem - 0.9, M.mensagem], [M.digitar, M.naoassina - 0.1]]} />
      </AbsoluteFill>
    } />
  );
};

const Papelada: React.FC<P> = ({start}) => {
  const t = useT(start);
  const phone = <AbsoluteFill style={{background: '#0A0B16'}}><Phone t={t} {...RITA} msgs={RITA_MSGS} typing={[[M.n4 - 0.5, M.naoassina - 0.1]]} /></AbsoluteFill>;
  const papel = <Papel t={t} at={M.pedido} />;
  if (t < M.quarenta - 0.1) return <Swap t={t} at={M.pedido - 0.05} a={phone} b={papel} kind="zoom" />;
  return (
    <Swap t={t} at={M.quarenta - 0.1} a={papel} kind="zoom" b={
      <CloseUp who="narradora" id="dani-c" expr={EXPRS.sad} tears={lin(t, [M.quarenta, M.quarenta + 1], [0, 1])} look={{x: 0, y: 0.3}} zoom={1 + (t - M.quarenta) * 0.015}>
        <Stamp t={t} at={M.quarenta} text="− R$ 41.000" />
      </CloseUp>
    } />
  );
};

const Oferta: React.FC<P> = ({start}) => {
  const t = useT(start);
  return (
    <Swap t={t} at={M.segundo - 0.1} kind="whip"
      a={<AbsoluteFill style={{background: '#14101A'}}><Phone t={t} {...MARCELO} msgs={MARCELO_MSGS.slice(0, 2)} /></AbsoluteFill>}
      b={<CloseUp who="narradora" id="dani-h" expr={EXPRS.helpful} light="#B0805A" look={{x: 0.1, y: 0.4}} zoom={1.02 + (t - M.segundo) * 0.01} />}
    />
  );
};

const Ameaca: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const mouth = useMouth('demitida01/a2.mp3', frame, f(A2.from - start), f(A2.from + A2.duration - start));
  return (
    <Swap t={t} at={A2.from + 0.9} kind="zoom"
      a={<AbsoluteFill style={{background: '#14101A'}}><Phone t={t} {...MARCELO} msgs={MARCELO_MSGS} /></AbsoluteFill>}
      b={
        <CloseUp who="marcelo" id="marcelo-c" expr={EXPRS.serious} mouth={mouth} light="#5A1A24" zoom={1 + ease(t, [A2.from, A2.from + A2.duration], [0, 0.14])}>
          <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 30%, rgba(60,0,10,0.6) 85%)'}} />
        </CloseUp>
      }
    />
  );
};

const Final: React.FC<P> = ({start}) => {
  const t = useT(start);
  const phone = (
    <AbsoluteFill style={{background: '#0A0B16'}}>
      <Phone t={t} {...MARCELO} msgs={MARCELO_MSGS} notify={{at: M.proxima - 0.5, name: 'Rita 💜', text: 'Eu sou a próxima da lista.'}} />
    </AbsoluteFill>
  );
  if (t < M.assinar - 0.1) return <Swap t={t} at={M.proxima - 0.6} a={<RitaBathroom />} b={phone} kind="up" />;
  return <Swap t={t} at={M.assinar - 0.1} a={phone} kind="zoom" b={<CloseUp who="narradora" id="dani-d" expr={EXPRS.determined} look={{x: 0, y: 0}} zoom={1 + (t - M.assinar) * 0.03} light="#4A3A6A" />} />;
};

const SCENES: {C: React.FC<P>; start: number; end: number; kind: Kind}[] = [
  {C: Hook, start: 0, end: M.a1, kind: 'zoom'},
  {C: AudioGrupo, start: M.a1, end: M.n1, kind: 'zoom'},
  {C: Catraca, start: M.n1, end: M.n2, kind: 'whip'},
  {C: Grupo, start: M.n2, end: M.n3, kind: 'up'},
  {C: Ponto, start: M.n3, end: M.n4, kind: 'whip'},
  {C: Papelada, start: M.n4, end: M.n5, kind: 'whip'},
  {C: Oferta, start: M.n5, end: M.a2, kind: 'whip'},
  {C: Ameaca, start: M.a2, end: M.n6, kind: 'zoom'},
  {C: Final, start: M.n6, end: M.dilema, kind: 'whip'},
];
/** Cena que entra por cima da anterior; a anterior continua viva por TR segundos embaixo e sai junto. */
export const SceneWrap: React.FC<{len: number; kind: Kind; next?: Kind; first: boolean; children: React.ReactNode}> = ({len, kind, next, first, children}) => {
  const fr = useCurrentFrame();
  const pin = first ? 1 : ease(fr, [0, f(TR)], [0, 1]);
  const pout = next ? ease(fr, [len, len + f(TR)], [0, 1]) : 0;
  const style = pin < 1 ? inStyle(kind, pin) : pout > 0 ? outStyle(next!, pout) : undefined;
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

// viradas fortes (onde antes havia 1 s de preto): entram com glitch e impacto
const TURNS = [M.n3, M.n6];
const CUTS = [...SCENES.slice(1).map((x) => x.start), M.a1 + 1.6, M.cracha - 0.1, M.clientes, M.mensagem - 0.3, M.pedido - 0.05, M.quarenta - 0.1, M.segundo - 0.1, A2.from + 0.9, M.proxima - 0.6, M.assinar - 0.1];
const GLITCH = [...TURNS, DENIED, M.tirou, M.apagou + 0.2, M.pedido, A2.from + 0.9];
const FLASH = [DENIED, M.quarenta, M.assinar];

const Hits: React.FC = () => {
  const frame = useCurrentFrame();
  const g = GLITCH.some((s) => frame >= f(s) && frame < f(s) + 6);
  const fl = FLASH.some((s) => frame >= f(s) && frame < f(s) + 2);
  return (
    <>
      {g && [0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: rand(frame * 7 + i) * 1800, height: 20 + rand(frame + i) * 90, background: i % 2 ? 'rgba(46,196,182,0.38)' : 'rgba(255,79,139,0.38)', mixBlendMode: 'screen', transform: `translateX(${(rand(frame + i * 3) - 0.5) * 120}px)`}} />)}
      {fl && <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.85}} />}
    </>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number; dur?: number; loop?: boolean}> = ({at, src, vol, dur, loop}) => (
  <Sequence from={f(at)} durationInFrames={dur ? Math.max(1, f(dur)) : undefined} name={src}>
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} loop={loop} />
  </Sequence>
);

// Trilha: entra depois do áudio animado do Marcelo, some no alívio e no preto, volta mais alta na ameaça
const tense = (fr: number) => {
  const t = fr / 30;
  if (t >= M.dilema || t < M.n1) return 0;
  if (t >= M.n5 && t < M.a2) return 0;
  return t >= M.a2 ? 0.28 : t >= M.n3 ? 0.22 : 0.18;
};

export const Demitida01: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const g = GLITCH.some((s) => frame >= f(s) && frame < f(s) + 6) ? {x: (rand(frame) - 0.5) * 50, filter: `hue-rotate(${rand(frame + 1) * 90}deg) contrast(1.3)`} : {x: 0, filter: undefined};
  return (
    <AbsoluteFill style={{background: '#05050F'}}>
      <AbsoluteFill style={{transform: `translateX(${g.x}px)`, filter: g.filter}}>
        {SCENES.map(({C: S, start, end, kind}, i) => (
          <Sequence key={i} from={f(start)} durationInFrames={f(end) - f(start) + (i < SCENES.length - 1 ? f(TR) : 0)} name={`Cena ${i + 1}`}>
            <SceneWrap len={f(end) - f(start)} kind={kind} next={SCENES[i + 1]?.kind} first={i === 0}>
              <S start={start} />
            </SceneWrap>
          </Sequence>
        ))}
        <Grade />
        <Vignette strength={0.6} />
        <Grain />
      </AbsoluteFill>
      <Sequence from={f(M.dilema)} name="Dilema">
        <Dilema label="DEMITIDA POR ÁUDIO · EP01" a="Assino e levo os R$ 9 mil." b="Não assino e coloco ele na justiça." aT={f(M.aT - M.dilema)} bT={f(M.bT - M.dilema)} cT={f(M.cT - M.dilema)} />
      </Sequence>
      <Captions words={T.words} hidden={[[0, M.a1], [M.dilema, M.end + 1]]} />
      <Hits />

      {T.audio.map((a) => (
        <Sequence key={a.id} from={f(a.from)} durationInFrames={Math.ceil(a.duration * 30) + 2} name={`voz ${a.id}`}>
          <Audio src={staticFile(a.src)} volume={a.speaker === 'narradora' ? 1 : 1.05} />
        </Sequence>
      ))}
      <Audio src={staticFile('sfx/trilha.mp3')} volume={tense} loop />
      <Sequence from={f(M.n5)} durationInFrames={f(M.a2 - M.n5)} name="Trilha quente (alívio)">
        <Audio src={staticFile('sfx/trilha_quente.mp3')} volume={(fr) => 0.28 * lin(fr, [0, 15], [0, 1])} />
      </Sequence>
      <Sequence from={f(M.dilema)} name="Trilha do dilema">
        <Audio src={staticFile('sfx/trilha.mp3')} volume={(fr) => lin(fr, [0, 6, f(M.cT - M.dilema) + 50, f(M.cT - M.dilema) + 65], [0.18, 0.18, 0.18, 0])} />
      </Sequence>
      <Sequence from={0} durationInFrames={f(M.n3)} name="Recepção">
        <Audio src={staticFile('sfx/escritorio.mp3')} volume={0.14} loop />
      </Sequence>
      <Sequence from={f(M.n3)} durationInFrames={f(M.n4 - M.n3)} name="Rua">
        <Audio src={staticFile('sfx/onibus.mp3')} volume={0.1} loop />
      </Sequence>
      <Sfx at={0} src="msg_recebida" vol={0.5} />
      <Sfx at={DENIED} src="impacto" vol={0.85} />
      <Sfx at={M.joinha} src="msg_recebida" vol={0.6} />
      <Sfx at={M.escrevi} src="digitando" vol={0.4} dur={2.2} loop />
      <Sfx at={M.escrevi + 2.2} src="msg_enviada" vol={0.6} />
      <Sfx at={M.tirou} src="impacto" vol={0.7} />
      <Sfx at={M.tirou} src="glitch" vol={0.4} />
      {TURNS.map((b) => <Sfx key={b} at={b} src="impacto" vol={0.85} />)}
      <Sfx at={M.mensagem} src="msg_recebida" vol={0.6} />
      <Sfx at={M.apagou + 0.2} src="puxao" vol={0.5} />
      <Sfx at={M.naoassina - 0.1} src="msg_recebida" vol={0.6} />
      <Sfx at={M.pedido} src="papel" vol={0.7} />
      <Sfx at={M.pedido} src="impacto" vol={0.6} />
      <Sfx at={M.quarenta} src="impacto" vol={0.8} />
      <Sfx at={M.sem - 0.1} src="msg_recebida" vol={0.6} />
      <Sfx at={A2.from - 0.3} src="msg_recebida" vol={0.6} />
      <Sfx at={M.proxima - 0.5} src="msg_recebida" vol={0.85} />
      <Sfx at={M.assinar} src="coracao" vol={0.7} dur={M.dilema - M.assinar} loop />
      {CUTS.map((c) => <Sfx key={`c${c}`} at={c} src="puxao" vol={0.2} />)}
    </AbsoluteFill>
  );
};
