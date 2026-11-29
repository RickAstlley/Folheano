import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from '../components/Captions';
import {EXPR, Person} from '../components/Characters';
import {Dilema} from '../components/Dilema';
import {useMouth} from '../components/LipSync';
import {Grade, Grain, Vignette} from '../components/Overlays';
import {SAFE} from '../components/SafeZone';
import {C, sans} from '../theme';
import {ease, f, lin, rand} from '../lib/anim';
import {CloseUp, DaniLobby, Denied, EXPRS, GRUPO, Kind, Lobby, Msg, Papel, Phone, RITA, SceneWrap, Stamp, Swap} from '../demitida01/Demitida01';
import T from './timeline.json';

/* Demitida por áudio · EP02-B (Modelo Novela): o público escolheu B, ela não assina e vai à justiça.
   Reaproveita as peças do EP01 (celular, closes, catraca, papel, transições). */

const M = T.marks;
type P = {start: number};
const useT = (start: number) => start + useCurrentFrame() / 30;
const M1 = T.audio.find((a) => a.id === 'm1')!;
const dark = (children: React.ReactNode, bg = '#0A0B16') => <AbsoluteFill style={{background: bg}}>{children}</AbsoluteFill>;

/* ---------- Cenários ---------- */

/** Sala do RH: a moça do RH atrás da mesa, a Dani em pé; o papel desliza pela mesa. */
const RHRoom: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  // papel e caneta: vão até ela e voltam
  const paper = 210 + ease(t, [M.empurrou, M.empurrou + 0.6], [0, 1]) * 300 - ease(t, [M.volta, M.volta + 0.5], [0, 1]) * 300;
  const pushing = t >= M.volta - 0.1 && t < M.volta + 0.6;
  const reach = pushing ? Math.sin(lin(t, [M.volta - 0.1, M.volta + 0.6], [0, Math.PI])) : 0;
  const rhExpr = t >= M.volta + 0.3 ? EXPR.serious : EXPR.helpful;
  return (
    <AbsoluteFill style={{background: '#2B2F3E', transform: `scale(${1.03 + Math.sin(frame / 90) * 0.01})`}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#2B2F3E" />
        <rect x={120} y={260} width={420} height={360} fill="#5A6A80" />
        {Array.from({length: 9}).map((_, i) => <rect key={i} x={120} y={270 + i * 38} width={420} height={14} fill="#D8DCE4" opacity={0.55} />)}
        <rect x={640} y={330} width={180} height={120} rx={8} fill="#1E2230" />
        <text x={730} y={400} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#C9B48A">RH</text>
        <rect y={1500} width={1080} height={420} fill="#22242E" />
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(330 560) scale(0.7)">
          <Person who="gerente" id="rh" pose="bust" expr={rhExpr} look={{x: 0.6, y: 0.3}} blinkSeed={6} idleSeed={3} headTilt={t >= M.volta + 0.3 ? -4 : 3} />
        </g>
        {/* mesa */}
        <rect x={40} y={1090} width={760} height={60} rx={10} fill="#6A4A32" />
        <rect x={60} y={1150} width={720} height={360} fill="#553A27" />
        <g transform={`translate(${paper} 1040) rotate(-4)`}>
          <rect width={170} height={60} fill="#F4F1EA" />
          <rect x={20} y={14} width={110} height={8} fill="#B8B2A6" />
          <rect x={20} y={32} width={80} height={8} fill="#B8B2A6" />
          <rect x={120} y={52} width={80} height={10} rx={5} fill="#1A1A24" transform="rotate(-12 120 52)" />
        </g>
        <g transform={`translate(${790 - reach * 40} 430) scale(0.72)`}>
          <Person who="narradora" id="dani" pose="stand" expr={t >= M.quiserem ? EXPRS.determined : EXPR.tense} look={{x: -0.7, y: t < M.quiserem ? 0.5 : 0}} headTilt={-3} arms={{left: {elbow: [-260 - reach * 80, 470], hand: [-330 - reach * 220, 560 + reach * 60]}, right: {elbow: [200, 520], hand: [140, 640]}}} blinkSeed={3} idleSeed={1} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Marcelo aparece na porta do RH, encostado no batente. */
const MarceloDoor: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  const mouth = useMouth('demitida02b/m1.mp3', frame, f(M1.from - t + frame / 30), f(M1.from + M1.duration - t + frame / 30));
  const enter = ease(t, [M1.from - 0.1, M1.from + 0.5], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#20222F', transform: `scale(${1.02 + (t - M1.from) * 0.01})`}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#2B2F3E" />
        <rect x={250} y={240} width={580} height={1300} fill="#E8D8B0" opacity={0.85} />
        <rect x={230} y={220} width={620} height={30} fill="#4A3A2A" />
        <rect x={230} y={220} width={30} height={1320} fill="#4A3A2A" />
        <rect x={820} y={220} width={30} height={1320} fill="#4A3A2A" />
        <rect y={1500} width={1080} height={420} fill="#22242E" />
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${380 + enter * 180} 470) scale(0.72)`}>
          <Person who="marcelo" id="marcelo" pose="stand" expr={EXPRS.smug} mouth={mouth} walk={enter < 1 ? enter * 4 * Math.PI : undefined} headTilt={mouth * 8 + 4} look={{x: -0.3, y: 0.1}} arms={{left: {elbow: [-250, 440], hand: [-200, 300]}, right: {elbow: [260, 420], hand: [300, 200 + Math.sin(frame / 14) * 6]}}} blinkSeed={8} idleSeed={4} />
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

/** Escritório da advogada: estante, placa, ela em pé gesticulando, a Dani sentada. */
const LawOffice: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  const talk = Math.sin(frame / 8) * 30;
  return (
    <AbsoluteFill style={{background: '#2A2620', transform: `scale(${1.02 + Math.sin(frame / 80) * 0.01})`}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#2E2A24" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={60} y={200 + r * 220} width={960} height={18} fill="#4A3A2A" />
            {Array.from({length: 22}).map((_, i) => <rect key={i} x={70 + i * 43 + rand(i + r * 30) * 6} y={200 + r * 220 - 120 - rand(i * 3 + r) * 40} width={34} height={120 + rand(i * 3 + r) * 40} fill={['#7A2E2E', '#2E4A6A', '#6A5A2E', '#3A5A3A'][(i + r) % 4]} opacity={0.75} />)}
          </g>
        ))}
        <rect x={340} y={1040} width={400} height={70} rx={8} fill="#C9B48A" />
        <text x={540} y={1084} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={28} fill="#2A2018">Dra. Lúcia Prado · Trabalhista</text>
        <rect y={1500} width={1080} height={420} fill="#1E1B17" />
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(330 430) scale(0.72)">
          <Person who="cida" id="advogada" pose="stand" expr={t >= M.cade ? EXPR.serious : EXPR.curious} look={{x: 0.6, y: 0}} headTilt={t >= M.cade ? 0 : 5} arms={{left: {elbow: [-230, 470], hand: [-120, 560]}, right: {elbow: [250, 400], hand: [260 + talk * 0.4, 260 - Math.abs(talk)]}}} blinkSeed={4} idleSeed={5} />
        </g>
        <g transform="translate(790 700) scale(0.66)">
          <Person who="narradora" id="dani-sit" pose="sit" expr={t >= M.cade ? EXPR.worried : EXPR.tense} look={{x: -0.7, y: 0}} arms={{left: {elbow: [-200, 520], hand: [-60, 600]}, right: {elbow: [200, 520], hand: [60, 600]}}} blinkSeed={3} idleSeed={1} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Quarto de noite: ela sentada na cama, só a luz do celular. */
const Bedroom: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#0E1220'}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#0E1220" />
        <rect x={620} y={260} width={320} height={420} fill="#1A2440" />
        <circle cx={820} cy={380} r={50} fill="#E8E4DC" opacity={0.7} />
        <rect x={620} y={460} width={320} height={10} fill="#0E1220" />
        <rect x={775} y={260} width={10} height={420} fill="#0E1220" />
        <rect x={80} y={1180} width={920} height={120} rx={30} fill="#2A3350" />
        <rect x={80} y={1300} width={920} height={300} fill="#1E2640" />
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(520 640) scale(0.7)">
          <Person who="narradora" id="dani-cama" pose="sit" expr={EXPR.tired} headTilt={Math.sin(frame / 50) * 4 - 6} look={{x: 0, y: 0.85}} arms={{left: {elbow: [-200, 520], hand: [-50, 440]}, right: {elbow: [200, 520], hand: [50, 450]}}} holdPhone="left" phoneGlow={1} blinkSeed={3} />
        </g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 48% 40%, rgba(120,170,255,0.25), rgba(0,0,0,0) 30%)', mixBlendMode: 'screen', opacity: 0.8 + 0.2 * Math.sin(t * 3)}} />
    </AbsoluteFill>
  );
};

/** Tela de ligação do advogado da empresa. */
const Call: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  const sec = Math.max(0, Math.floor(t - M.n6));
  const ring = t < M.n6 + 0.8;
  return (
    <AbsoluteFill style={{background: '#0A0B16'}}>
      <div style={{position: 'absolute', left: 150, top: 150, width: 780, height: 980, borderRadius: 70, background: 'linear-gradient(180deg, #1B2A44, #0E1226)', border: '18px solid #1B1E2E', boxShadow: '0 40px 120px rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 110, boxSizing: 'border-box', fontFamily: sans, color: '#F9EDCE'}}>
        <div style={{width: 200, height: 200, borderRadius: 100, background: '#5A6A80', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 96, fontWeight: 800, transform: `scale(${ring ? 1 + Math.abs(Math.sin(frame / 4)) * 0.06 : 1})`, boxShadow: ring ? `0 0 0 ${10 + Math.abs(Math.sin(frame / 4)) * 30}px rgba(46,196,182,0.2)` : 'none'}}>F</div>
        <div style={{marginTop: 40, fontWeight: 800, fontSize: 54}}>Dr. Fábio</div>
        <div style={{fontSize: 34, opacity: 0.7}}>Jurídico · Ramos Distribuidora</div>
        <div style={{marginTop: 24, fontSize: 40, color: C.teal}}>{ring ? 'chamando…' : `00:${String(sec).padStart(2, '0')}`}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Cenas ---------- */
const Hook: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lines = [
    {t: 'EU NÃO ASSINEI.', at: 0, hi: true},
    {t: 'E ELE CUMPRIU', at: 1.75},
    {t: 'A PROMESSA.', at: 2.4},
  ];
  return (
    <AbsoluteFill style={{background: '#07070F'}}>
      <AbsoluteFill style={{transform: `translateY(720px) scale(${1.05 + t * 0.02})`, filter: 'brightness(0.5)'}}>
        <Papel t={t} at={-5} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: SAFE.left - 40, width: SAFE.right - SAFE.left + 80, top: SAFE.top + 40, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 86, lineHeight: 1.1, color: C.cream, letterSpacing: -2}}>
        {lines.map((w, i) => {
          const s = spring({frame: frame - f(w.at) + 6, fps, config: {damping: 14, stiffness: 260}});
          return (
            <div key={i} style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: frame >= f(w.at) ? 1 : 0, marginBottom: w.hi ? 26 : 0}}>
              <span style={{background: w.hi ? C.pink : 'transparent', padding: w.hi ? '0 26px' : 0, borderRadius: 14, fontSize: w.hi ? 110 : 86, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.9)'}}>{w.t}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Recap: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const lobby = (
    <Lobby t={9} denied>
      <DaniLobby t={9} reading={false} denied expr={EXPR.shock} />
      <Denied at={-1} t={9} />
    </Lobby>
  );
  const voice: Msg[] = [{from: 'marcelo', sender: 'Marcelo (Gerente)', at: -1, voice: {start: M.audio, dur: 14}}];
  const phone = dark(<Phone t={t} {...GRUPO} msgs={voice} />);
  const papel = <Papel t={t} at={M.papel - 0.6} />;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'grayscale(0.85) sepia(0.25) brightness(0.8)'}}>
        {t < M.papel ? <Swap t={t} at={M.audio - 0.1} a={lobby} b={phone} kind="whip" /> : <Swap t={t} at={M.papel} a={phone} b={papel} kind="zoom" />}
      </AbsoluteFill>
      <div style={{position: 'absolute', top: SAFE.top - 40, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: C.yellow, opacity: 0.6 + 0.4 * Math.abs(Math.sin(frame / 12))}}>ANTERIORMENTE</div>
    </AbsoluteFill>
  );
};

const AberturaB: React.FC<P> = ({start}) => {
  const t = useT(start);
  const {fps} = useVideoConfig();
  const pill = t < M.nove + 1.2;
  const s = spring({frame: Math.round((t - M.n1) * 30), fps, config: {damping: 12, stiffness: 200}});
  const room = <RHRoom t={t} />;
  const close = <CloseUp who="narradora" id="dani-firme" expr={EXPRS.determined} look={{x: -0.2, y: 0}} light="#3A5A6A" zoom={1 + (t - M.quiserem) * 0.02} />;
  return (
    <AbsoluteFill>
      {t < M.quiserem ? room : <Swap t={t} at={M.quiserem} a={room} b={close} kind="zoom" />}
      {pill && (
        <div style={{position: 'absolute', top: SAFE.top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: lin(t, [M.nove + 0.9, M.nove + 1.2], [1, 0])}}>
          <div style={{transform: `scale(${s})`, padding: '18px 44px', borderRadius: 60, background: C.pink, fontFamily: sans, fontWeight: 800, fontSize: 56, color: C.cream, boxShadow: '0 10px 40px rgba(255,79,139,0.5)'}}>VOCÊS ESCOLHERAM B</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Porta: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const mouth = useMouth('demitida02b/m1.mp3', frame, 0, f(M1.duration));
  return (
    <Swap t={t} at={M.depois - 0.1} kind="zoom" a={<MarceloDoor t={t} />} b={
      <CloseUp who="marcelo" id="marcelo-c" expr={EXPRS.serious} mouth={mouth} light="#5A1A24" zoom={1 + (t - M.depois) * 0.04}>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 30%, rgba(60,0,10,0.6) 85%)'}} />
      </CloseUp>
    } />
  );
};

const LUMEN = {name: 'Lumen Logística', sub: 'RH · conta comercial', avatar: 'L', color: '#2EC4B6'};
const Vaga: React.FC<P> = ({start}) => {
  const t = useT(start);
  const msgs: Msg[] = [
    {from: 'rita', text: 'Oi, Daniela! Entrevista confirmada para amanhã às 14h ✅', at: -9, old: true, hi: t >= M.ontem},
    {from: 'rita', text: 'Daniela, infelizmente a vaga já foi preenchida.', at: M.vaga - 0.1, bomb: true},
  ];
  return dark(<Phone t={t} {...LUMEN} msgs={msgs} time="11:02" />);
};

const Advogada: React.FC<P> = ({start}) => {
  const t = useT(start);
  return (
    <Swap t={t} at={M.cade - 0.1} kind="zoom" a={<LawOffice t={t} />} b={
      <CloseUp who="cida" id="advogada-c" expr={EXPR.serious} look={{x: 0, y: 0}} light="#6A5A3A" zoom={1 + (t - M.cade) * 0.02}>
        <Stamp t={t} at={M.prova} text="PROVA" top={250} />
      </CloseUp>
    } />
  );
};

const SemAudio: React.FC<P> = ({start}) => {
  const t = useT(start);
  const grupo: Msg[] = [
    {from: 'marcelo', sender: 'Marcelo (Gerente)', text: '🚫 Áudio indisponível', at: -9, old: true},
    {from: 'sys', text: 'Marcelo removeu você', at: -5},
  ];
  const pedido: Msg[] = [
    {from: 'rita', text: 'Almoço amanhã? 🍝', at: -9, old: true},
    {from: 'me', text: 'Bora!', at: -9, old: true},
    {from: 'me', text: 'Rita, você ainda tem o áudio? Preciso dele 🙏', at: M.mandei + 0.3},
  ];
  const g = dark(<Phone t={t} {...GRUPO} msgs={grupo} kicked={-1} time="16:40" />);
  const r = dark(<Phone t={t} {...RITA} sub={t >= M.visualizou ? 'online' : 'visto por último às 16:12'} msgs={pedido} time="16:41" />);
  const sad = <CloseUp who="narradora" id="dani-sem" expr={EXPRS.sad} look={{x: 0, y: 0.6}} light="#3A4A6A" zoom={1 + (t - M.naorespondeu) * 0.02} />;
  if (t < M.so + 0.4) return <Swap t={t} at={M.so - 0.1} a={g} b={r} kind="whip" />;
  return <Swap t={t} at={M.naorespondeu} a={r} b={sad} kind="zoom" />;
};

const Noite: React.FC<P> = ({start}) => {
  const t = useT(start);
  const msgs: Msg[] = [
    {from: 'me', text: 'Rita, você ainda tem o áudio? Preciso dele 🙏', at: -9, old: true},
    {from: 'rita', at: M.arquivo + 0.1, voice: {start: 999, dur: 14}, bomb: true},
    {from: 'rita', text: 'Ele vai saber que fui eu.', at: M.ele - 0.1, bomb: true},
  ];
  return <Swap t={t} at={M.arquivo - 0.2} kind="up" a={<Bedroom t={t} />} b={dark(<Phone t={t} {...RITA} msgs={msgs} time="22:00" />, '#070812')} />;
};

const Ligacao: React.FC<P> = ({start}) => {
  const t = useT(start);
  const call = (
    <AbsoluteFill>
      <Call t={t} />
      <Stamp t={t} at={M.vinte} text="R$ 25.000" top={780} />
      {t >= M.desistir && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 46, color: C.pink, opacity: lin(t, [M.desistir, M.desistir + 0.3], [0, 1])}}>se desistir de tudo e apagar o áudio</div>
      )}
    </AbsoluteFill>
  );
  const notify = dark(<Phone t={t} {...RITA} msgs={[{from: 'rita', text: 'Ele vai saber que fui eu.', at: -9, old: true}]} time="09:15" notify={{at: M.chamou - 0.2, name: 'Rita 💜', text: 'Ele me chamou na sala dele. Agora.'}} />);
  const close = <CloseUp who="narradora" id="dani-choque" expr={EXPR.shock} look={{x: 0, y: 0}} light="#5A3A6A" zoom={1 + (t - M.agora) * 0.05} />;
  if (t < M.agora) return <Swap t={t} at={M.rita - 0.1} a={call} b={notify} kind="up" />;
  return <Swap t={t} at={M.agora} a={notify} b={close} kind="zoom" />;
};

const SCENES: {C: React.FC<P>; start: number; end: number; kind: Kind}[] = [
  {C: Hook, start: 0, end: M.recap, kind: 'zoom'},
  {C: Recap, start: M.recap, end: M.n1, kind: 'zoom'},
  {C: AberturaB, start: M.n1, end: M.m1, kind: 'whip'},
  {C: Porta, start: M.m1, end: M.n2, kind: 'whip'},
  {C: Vaga, start: M.n2, end: M.n3, kind: 'up'},
  {C: Advogada, start: M.n3, end: M.n4, kind: 'whip'},
  {C: SemAudio, start: M.n4, end: M.n5, kind: 'whip'},
  {C: Noite, start: M.n5, end: M.n6, kind: 'whip'},
  {C: Ligacao, start: M.n6, end: M.dilema, kind: 'whip'},
];
const TR_F = 9;

const GLITCH = [M.recap, M.n1, M.vaga, M.naorespondeu, M.n5, M.agora];
const FLASH = [M.prova, M.vinte, M.agora];
const Hits: React.FC = () => {
  const frame = useCurrentFrame();
  const g = GLITCH.some((s) => frame >= f(s) && frame < f(s) + 6);
  const fl = FLASH.some((s) => frame >= f(s) && frame < f(s) + 2);
  return (
    <>
      {g && [0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: rand(frame * 7 + i) * 1800, height: 20 + rand(frame + i) * 90, background: i % 2 ? 'rgba(46,196,182,0.38)' : 'rgba(255,79,139,0.38)', mixBlendMode: 'screen', transform: `translateX(${(rand(frame + i * 3) - 0.5) * 120}px)`}} />)}
      {fl && <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.7}} />}
    </>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number; dur?: number; loop?: boolean}> = ({at, src, vol, dur, loop}) => (
  <Sequence from={f(at)} durationInFrames={dur ? Math.max(1, f(dur)) : undefined} name={src}>
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} loop={loop} />
  </Sequence>
);

// Trilha tensa baixa o tempo todo, sobe um pouco à noite e na ligação, some na tela do dilema
const tense = (fr: number) => {
  const t = fr / 30;
  if (t >= M.dilema) return 0;
  return t >= M.n6 ? 0.26 : t >= M.n5 ? 0.22 : 0.17;
};

export const Demitida02B: React.FC = () => {
  const frame = useCurrentFrame();
  const g = GLITCH.some((s) => frame >= f(s) && frame < f(s) + 6) ? {x: (rand(frame) - 0.5) * 40, filter: 'contrast(1.3) saturate(1.4)'} : {x: 0, filter: undefined};
  return (
    <AbsoluteFill style={{background: '#05050F'}}>
      <AbsoluteFill style={{transform: `translateX(${g.x}px)`, filter: g.filter}}>
        {SCENES.map(({C: S, start, end, kind}, i) => (
          <Sequence key={i} from={f(start)} durationInFrames={f(end) - f(start) + (i < SCENES.length - 1 ? TR_F : 0)} name={`Cena ${i + 1}`}>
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
        <Dilema label="DEMITIDA POR ÁUDIO · EP02" a="Aceito os R$ 25 mil e acabo com isso." b="Recuso e entro na justiça, mesmo arriscando a Rita." aT={f(M.aT - M.dilema)} bT={f(M.bT - M.dilema)} cT={f(M.cT - M.dilema)} />
      </Sequence>
      <Captions words={T.words} hidden={[[0, M.recap], [M.dilema, M.end + 1]]} />
      <Hits />

      {T.audio.map((a) => (
        <Sequence key={a.id} from={f(a.from)} durationInFrames={Math.ceil(a.duration * 30) + 2} name={`voz ${a.id}`}>
          <Audio src={staticFile(a.src)} volume={a.speaker === 'narradora' ? 1 : 1.05} />
        </Sequence>
      ))}
      <Audio src={staticFile('sfx/trilha.mp3')} volume={tense} loop />
      <Sequence from={f(M.dilema)} name="Trilha do dilema">
        <Audio src={staticFile('sfx/trilha.mp3')} volume={(fr) => lin(fr, [0, 6, f(M.cT - M.dilema) + 50, f(M.cT - M.dilema) + 65], [0.18, 0.18, 0.18, 0])} />
      </Sequence>
      <Sequence from={f(M.n1)} durationInFrames={f(M.n2 - M.n1)} name="Escritório">
        <Audio src={staticFile('sfx/escritorio.mp3')} volume={0.12} loop />
      </Sequence>
      <Sfx at={0} src="impacto" vol={0.8} />
      <Sfx at={M.recap} src="puxao" vol={0.5} />
      <Sfx at={M.audio} src="msg_recebida" vol={0.4} />
      <Sfx at={M.papel} src="papel" vol={0.6} />
      <Sfx at={M.empurrou} src="papel" vol={0.7} />
      <Sfx at={M.volta} src="papel" vol={0.8} />
      <Sfx at={M.m1 - 0.3} src="portao" vol={0.35} />
      <Sfx at={M.vaga - 0.1} src="msg_recebida" vol={0.7} />
      <Sfx at={M.vaga} src="impacto" vol={0.6} />
      <Sfx at={M.prova} src="impacto" vol={0.8} />
      <Sfx at={M.mandei + 0.3} src="msg_enviada" vol={0.6} />
      <Sfx at={M.naorespondeu} src="coracao" vol={0.5} dur={M.n5 - M.naorespondeu} loop />
      <Sfx at={M.arquivo + 0.1} src="msg_recebida" vol={0.8} />
      <Sfx at={M.ele - 0.1} src="msg_recebida" vol={0.8} />
      <Sfx at={M.vinte} src="impacto" vol={0.8} />
      <Sfx at={M.chamou - 0.2} src="msg_recebida" vol={0.9} />
      <Sfx at={M.agora} src="impacto" vol={0.9} />
      <Sfx at={M.agora} src="coracao" vol={0.7} dur={M.dilema - M.agora} loop />
      {SCENES.slice(1).map((x) => <Sfx key={x.start} at={x.start} src="puxao" vol={0.2} />)}
    </AbsoluteFill>
  );
};
