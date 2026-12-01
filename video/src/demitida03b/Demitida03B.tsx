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
import {CloseUp, EXPRS, Kind, MARCELO, Msg, Phone, RITA, SceneWrap, Stamp, Swap} from '../demitida01/Demitida01';
import {Bedroom, Call, LawOffice} from '../demitida02b/Demitida02B';
import T from './timeline.json';

/* Demitida por áudio · EP03-B (Modelo Novela): ela recusou os R$ 25 mil; o Marcelo recolhe os celulares, mas a Rita apagou tudo
   antes. Ele não acha nada, só desconfia. O relógio da Rita gravou a ordem dele; ele viu o relógio piscando e ameaça com a polícia. */

const M = T.marks;
type P = {start: number};
const useT = (start: number) => start + useCurrentFrame() / 30;
const M3 = T.audio.find((a) => a.id === 'm3')!;
const M4 = T.audio.find((a) => a.id === 'm4')!;
const dark = (children: React.ReactNode, bg = '#0A0B16') => <AbsoluteFill style={{background: bg}}>{children}</AbsoluteFill>;

/* ---------- Peças novas ---------- */

/** Caixa com os celulares recolhidos da equipe. */
const PhoneBox: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: 'brightness(0.8)'}}>
      <g transform={`translate(540 1250) scale(${1 + t * 0.012}) translate(-540 -1250)`}>
        {Array.from({length: 7}).map((_, i) => {
          const shake = t >= M.celular ? Math.sin(frame / 2 + i) * 3 : 0;
          return (
            <g key={i} transform={`translate(${300 + i * 72 + shake} ${1010 + (i % 2) * 30}) rotate(${(i - 3) * 6})`}>
              <rect width={120} height={230} rx={20} fill="#15161F" stroke="#3A3C4A" strokeWidth={6} />
              <rect x={10} y={16} width={100} height={190} rx={10} fill={i === 3 ? '#2A3350' : '#1E2030'} />
            </g>
          );
        })}
        <path d="M 250 1150 L 830 1150 L 790 1420 L 290 1420 Z" fill="#8A6A44" />
        <path d="M 250 1150 L 830 1150 L 800 1190 L 280 1190 Z" fill="#6E5234" />
        <text x={540} y={1320} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={40} fill="#3A2A18">CELULARES · COMERCIAL</text>
      </g>
    </svg>
  );
};

/** Porta da casa da Rita à noite: a porta abre e ela aparece na luz de dentro. */
const RitaDoor: React.FC<{t: number}> = ({t}) => {
  const open = ease(t, [M.porta - 0.2, M.porta + 0.6], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#0B0E1A', transform: `scale(${1.02 + (t - M.n4) * 0.01})`}}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#121828" />
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={0} y={i * 110} width={1080} height={4} fill="#0B0F1C" />)}
        <rect x={230} y={260} width={620} height={1300} fill="#E9C98A" opacity={0.15 + open * 0.75} />
        <rect x={210} y={240} width={660} height={30} fill="#2A2018" />
        <rect x={210} y={240} width={30} height={1330} fill="#2A2018" />
        <rect x={840} y={240} width={30} height={1330} fill="#2A2018" />
        <rect y={1560} width={1080} height={360} fill="#1A1A22" />
      </svg>
      {open > 0.05 && (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform="translate(540 500) scale(0.74)">
            <Person who="nar2" id="rita-porta" pose="stand" expr={EXPRS.sad} look={{x: 0, y: 0.2}} headTilt={-4} arms={{left: {elbow: [-200, 470], hand: [-140, 620]}, right: {elbow: [230, 400], hand: [330, 260]}}} blinkSeed={5} idleSeed={2} />
          </g>
        </svg>
      )}
      {/* a folha da porta gira para dentro */}
      <div style={{position: 'absolute', left: 240, top: 270, width: 600, height: 1290, background: 'linear-gradient(90deg, #4A3424, #3A281C)', transformOrigin: 'left center', transform: `perspective(1600px) rotateY(${-open * 80}deg)`, boxShadow: 'inset 0 0 0 14px #2E2016'}}>
        <div style={{position: 'absolute', right: 50, top: 640, width: 34, height: 34, borderRadius: 17, background: '#C9B48A'}} />
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, rgba(255,210,140,0.18), rgba(0,0,0,0) 45%)', opacity: open}} />
    </AbsoluteFill>
  );
};

/** Pulso com o relógio: a luz vermelha de gravação piscando. */
const Watch: React.FC<{t: number; clock: string; gray?: boolean}> = ({t, clock, gray}) => {
  const frame = useCurrentFrame();
  const on = Math.floor(frame / 12) % 2 === 0;
  const bars = Array.from({length: 18}).map((_, i) => 0.25 + 0.75 * Math.abs(Math.sin(frame / 5 + i * 0.9)) * rand(i + Math.floor(frame / 3)));
  return (
    <AbsoluteFill style={{background: gray ? '#1A1A1A' : '#0E0F18', filter: gray ? 'grayscale(1) contrast(1.2)' : undefined, transform: `scale(${1.04 + t * 0.004}) rotate(${Math.sin(frame / 40) * 1.5}deg)`}}>
      <svg width={1080} height={1920} viewBox="0 250 1080 1920">
        <path d="M -100 900 Q 540 760 1180 860 L 1180 1240 Q 540 1150 -100 1300 Z" fill="#6E4129" />
        <rect x={380} y={620} width={320} height={820} rx={60} fill="#22222A" />
        <rect x={330} y={760} width={420} height={500} rx={110} fill="#111" stroke="#55555F" strokeWidth={14} />
        <rect x={365} y={795} width={350} height={430} rx={86} fill="#05060A" />
        <circle cx={540} cy={900} r={34} fill="#FF2A3D" opacity={on ? 1 : 0.25} />
        {on && <circle cx={540} cy={900} r={60} fill="#FF2A3D" opacity={0.25} />}
        <text x={540} y={990} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={54} fill="#F9EDCE">REC</text>
        <text x={540} y={1050} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={40} fill="#F9EDCE" opacity={0.75}>{clock}</text>
        {bars.map((h, i) => <rect key={i} x={395 + i * 16.5} y={1140 - h * 50} width={10} height={h * 100} rx={5} fill={C.teal} />)}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- Cenas ---------- */
const Hook: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lines = [
    {t: 'EU RECUSEI.', at: 0, hi: true},
    {t: 'E ELE FOI ATRÁS', at: M.atras},
    {t: 'DE QUEM ME AJUDOU.', at: M.celular - 0.9, pink: true},
  ];
  return (
    <AbsoluteFill style={{background: '#07070F'}}>
      <PhoneBox t={t} />
      <div style={{position: 'absolute', left: SAFE.left - 40, width: SAFE.right - SAFE.left + 80, top: SAFE.top + 40, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 86, lineHeight: 1.1, color: C.cream, letterSpacing: -2}}>
        {lines.map((w, i) => {
          const s = spring({frame: frame - f(w.at) + 6, fps, config: {damping: 14, stiffness: 260}});
          return (
            <div key={i} style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: frame >= f(w.at) ? 1 : 0, marginBottom: w.hi ? 26 : 0}}>
              <span style={{background: w.hi ? C.pink : 'transparent', padding: w.hi ? '0 26px' : 0, borderRadius: 14, fontSize: w.hi ? 110 : 86, color: w.pink ? C.pink : C.cream, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.9)'}}>{w.t}</span>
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
  const rita = dark(<Phone t={t} {...RITA} msgs={[{from: 'rita', at: -1, voice: {start: M.recapAudio, dur: 14}}, {from: 'rita', text: 'Ele vai saber que fui eu.', at: -1}]} time="22:00" />);
  const marcelo = <CloseUp who="marcelo" id="marcelo-recap" expr={EXPRS.serious} light="#5A1A24" zoom={1 + (t - M.jurou) * 0.03} />;
  const call = (
    <AbsoluteFill>
      <Call t={t} />
      <Stamp t={t} at={M.ofereceu + 0.8} text="R$ 25.000" top={780} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'grayscale(0.85) sepia(0.25) brightness(0.8)'}}>
        {t < M.ofereceu ? <Swap t={t} at={M.jurou - 0.1} a={rita} b={marcelo} kind="whip" /> : <Swap t={t} at={M.ofereceu} a={marcelo} b={call} kind="zoom" />}
      </AbsoluteFill>
      <div style={{position: 'absolute', top: SAFE.top - 40, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: C.yellow, opacity: 0.6 + 0.4 * Math.abs(Math.sin(frame / 12))}}>ANTERIORMENTE</div>
    </AbsoluteFill>
  );
};

const AberturaB: React.FC<P> = ({start}) => {
  const t = useT(start);
  const {fps} = useVideoConfig();
  const s = spring({frame: Math.round((t - M.n1) * 30), fps, config: {damping: 12, stiffness: 200}});
  const call = (
    <AbsoluteFill>
      <Call t={t} />
      <Stamp t={t} at={M.justica - 0.55} text="NÃO." top={800} color={C.pink} />
    </AbsoluteFill>
  );
  const close = (
    <CloseUp who="narradora" id="dani-firme" expr={EXPRS.determined} look={{x: -0.2, y: 0}} light="#3A5A6A" zoom={1 + (t - M.justica) * 0.02}>
      {t >= M.respondeu + 0.9 && <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 58, color: C.pink, textShadow: '0 8px 30px rgba(0,0,0,0.9)', opacity: lin(t, [M.respondeu + 0.9, M.respondeu + 1.2], [0, 1])}}>“Então depois não reclama.”</div>}
    </CloseUp>
  );
  return (
    <AbsoluteFill>
      <Swap t={t} at={M.justica + 0.4} a={call} b={close} kind="zoom" />
      {t < M.liguei + 0.6 && (
        <div style={{position: 'absolute', top: SAFE.top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: lin(t, [M.liguei + 0.3, M.liguei + 0.6], [1, 0])}}>
          <div style={{transform: `scale(${s})`, padding: '18px 44px', borderRadius: 60, background: C.pink, fontFamily: sans, fontWeight: 800, fontSize: 56, color: C.cream, boxShadow: '0 10px 40px rgba(255,79,139,0.5)'}}>VOCÊS ESCOLHERAM B</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Apagou: React.FC<P> = ({start}) => {
  const t = useT(start);
  // a Rita apaga para todos: do lado da Dani, cada balão vira "mensagem apagada"
  const msgs: Msg[] = [
    {from: 'rita', at: -9, old: true, voice: {start: 999, dur: 14}, deletedAt: M.apagou + 0.2},
    {from: 'rita', text: 'Ele vai saber que fui eu.', at: -9, old: true, deletedAt: M.apagou + 0.6},
    {from: 'me', text: 'Ninguém vai saber. Eu juro 🤞', at: -9, old: true},
    {from: 'rita', text: 'Ele tá recolhendo os celulares.', at: M.recolhendo - 0.1, bomb: true, deletedAt: M.apagou + 1.0},
  ];
  return (
    <AbsoluteFill>
      {dark(<Phone t={t} {...RITA} sub={t >= M.apagada ? 'visto por último às 14:03' : 'online'} msgs={msgs} time="14:02" />)}
      <Stamp t={t} at={M.apagada} text="APAGOU TUDO" top={1320} color={C.pink} />
    </AbsoluteFill>
  );
};

const Revista: React.FC<P> = ({start}) => {
  const t = useT(start);
  const msgs: Msg[] = [
    {from: 'rita', text: 'x', at: -9, old: true, deletedAt: -9},
    {from: 'me', text: 'Ninguém vai saber. Eu juro 🤞', at: -9, old: true},
    {from: 'rita', text: 'Ele olhou o meu celular na minha frente.', at: M.olhou - 0.1, bomb: true},
    {from: 'rita', text: 'Não achou nada.', at: M.nada - 0.1, bomb: true},
  ];
  const marcelo = (
    <CloseUp who="marcelo" id="marcelo-sabe" expr={EXPRS.serious} look={{x: 0.3, y: 0}} light="#5A1A24" zoom={1 + (t - M.sabe) * 0.04}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 30%, rgba(60,0,10,0.6) 85%)'}} />
      <Stamp t={t} at={M.provar} text="SEM PROVA" top={250} color={C.pink} />
    </CloseUp>
  );
  return <Swap t={t} at={M.sabe - 0.1} kind="zoom" a={dark(<Phone t={t} {...RITA} msgs={msgs} time="16:00" />)} b={marcelo} />;
};

const Porta: React.FC<P> = ({start}) => {
  const t = useT(start);
  const crying = <CloseUp who="nar2" id="rita-chora" expr={EXPRS.sad} tears={1} look={{x: 0, y: 0.3}} light="#6A5030" zoom={1 + (t - M.desculpa) * 0.02} />;
  const firm = <CloseUp who="nar2" id="rita-corta" expr={EXPRS.serious} tears={0.6} look={{x: 0, y: 0}} light="#6A5030" zoom={1.08 + (t - M.cortou) * 0.05} />;
  if (t < M.cortou) return <Swap t={t} at={M.desculpa - 0.1} kind="zoom" a={<RitaDoor t={t} />} b={crying} />;
  return <Swap t={t} at={M.cortou} kind="zoom" a={crying} b={firm} />;
};

const Relogio: React.FC<P> = ({start}) => {
  const t = useT(start);
  return <Swap t={t} at={M.relogio - 0.1} kind="up" a={<CloseUp who="nar2" id="rita-conta" expr={EXPRS.determined} tears={0.4} look={{x: 0.2, y: 0}} light="#6A5030" />} b={<Watch t={t - M.relogio} clock="14:52 · 3:12" />} />;
};

const Gravacao: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const mouth = useMouth('demitida03b/m3.mp3', frame, 0, f(M3.duration));
  const on = Math.floor(frame / 12) % 2 === 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'grayscale(1) contrast(1.25) brightness(0.9)'}}>
        <CloseUp who="marcelo" id="marcelo-grav" expr={t >= M.inventa ? EXPRS.smug : EXPRS.serious} mouth={mouth} light="#444" zoom={1 + (t - M.m3) * 0.03} />
      </AbsoluteFill>
      <div style={{position: 'absolute', top: SAFE.top - 20, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', fontFamily: sans, fontWeight: 800, fontSize: 36, color: C.cream}}>
        <div style={{width: 26, height: 26, borderRadius: 13, background: '#FF2A3D', opacity: on ? 1 : 0.3}} />
        GRAVAÇÃO · RELÓGIO DA RITA · 14:52
      </div>
      <Stamp t={t} at={M.inventa} text="INVENTADO" top={330} color={C.pink} />
    </AbsoluteFill>
  );
};

const Advogada: React.FC<P> = ({start}) => {
  const t = useT(start);
  const dani = <CloseUp who="narradora" id="dani-ouve" expr={EXPRS.determined} look={{x: 0, y: 0.2}} light="#3A5A6A" zoom={1 + (t - M.n6) * 0.02} />;
  const lucia = (
    <CloseUp who="cida" id="advogada-c" expr={EXPR.serious} look={{x: 0, y: 0}} light="#6A5A3A" zoom={1 + (t - M.muda) * 0.03}>
      <Stamp t={t} at={M.muda + 0.3} text="RETALIAÇÃO" top={250} />
    </CloseUp>
  );
  if (t < M.muda - 0.1) return <Swap t={t} at={M.advogada - 0.1} kind="whip" a={dani} b={<LawOffice t={t} />} />;
  return <Swap t={t} at={M.muda - 0.1} kind="zoom" a={<LawOffice t={t} />} b={lucia} />;
};

const MeiaNoite: React.FC<P> = ({start}) => {
  const t = useT(start);
  const msgs: Msg[] = [
    {from: 'marcelo', text: 'Sem ressentimento, Dani. Assina e leva nove mil.', at: -9, old: true},
    {from: 'marcelo', at: M.m4 - 0.6, voice: {start: M.m4, dur: M4.duration}, bomb: true},
  ];
  return <Swap t={t} at={M.n7 + 1.4} kind="up" a={<Bedroom t={t} />} b={dark(<Phone t={t} {...MARCELO} msgs={msgs} time="00:00" />, '#070812')} />;
};

const Ameaca: React.FC<P> = ({start}) => {
  const t = useT(start);
  const frame = useCurrentFrame();
  const mouth = useMouth('demitida03b/m4.mp3', frame, 0, f(M4.duration));
  // flashback: o que o Marcelo viu na sala, o relógio piscando no pulso dela
  const flash = (
    <AbsoluteFill>
      <Watch t={t - M.m4} clock="14:52 · 0:41" gray />
      <div style={{position: 'absolute', top: SAFE.top - 20, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 36, letterSpacing: 6, color: C.cream, opacity: 0.8}}>NA SALA DO MARCELO · 14:52</div>
    </AbsoluteFill>
  );
  const marcelo = (
    <CloseUp who="marcelo" id="marcelo-ameaca" expr={t >= M.sexta ? EXPRS.serious : EXPRS.smug} mouth={mouth} light="#5A1A24" zoom={1 + (t - M.crime) * 0.04}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, rgba(0,0,0,0) 30%, rgba(60,0,10,0.6) 85%)'}} />
      <Stamp t={t} at={M.sexta + 0.6} text="ATÉ SEXTA" top={250} color={C.pink} />
    </CloseUp>
  );
  const rita = <CloseUp who="nar2" id="rita-medo" expr={EXPR.shock} look={{x: 0.5, y: 0}} light="#5A3A6A" zoom={1 + (t - M.delegacia) * 0.06} />;
  if (t < M.crime + 0.4) return <Swap t={t} at={M.crime - 0.1} kind="zoom" a={flash} b={marcelo} />;
  return <Swap t={t} at={M.delegacia + 0.5} kind="zoom" a={marcelo} b={rita} />;
};

const SCENES: {C: React.FC<P>; start: number; end: number; kind: Kind}[] = [
  {C: Hook, start: 0, end: M.recap, kind: 'zoom'},
  {C: Recap, start: M.recap, end: M.n1, kind: 'zoom'},
  {C: AberturaB, start: M.n1, end: M.n2, kind: 'whip'},
  {C: Apagou, start: M.n2, end: M.n3, kind: 'whip'},
  {C: Revista, start: M.n3, end: M.n4, kind: 'up'},
  {C: Porta, start: M.n4, end: M.n5, kind: 'whip'},
  {C: Relogio, start: M.n5, end: M.m3, kind: 'zoom'},
  {C: Gravacao, start: M.m3, end: M.n6, kind: 'whip'},
  {C: Advogada, start: M.n6, end: M.n7, kind: 'whip'},
  {C: MeiaNoite, start: M.n7, end: M.m4, kind: 'up'},
  {C: Ameaca, start: M.m4, end: M.dilema, kind: 'whip'},
];
const TR_F = 9;

const GLITCH = [M.recap, M.n1, M.apagou, M.sabe, M.cortou, M.m3, M.inventa, M.m4, M.delegacia];
const FLASH = [M.celular, M.apagada, M.relogio, M.muda, M.sexta + 0.6];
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

// Trilha tensa baixa, quase some na gravação (para ouvir o Marcelo), sobe na ameaça e some no dilema
const tense = (fr: number) => {
  const t = fr / 30;
  if (t >= M.dilema) return 0;
  if (t >= M.m3 && t < M.n6) return 0.1;
  return t >= M.m4 ? 0.26 : t >= M.n4 ? 0.21 : 0.17;
};

export const Demitida03B: React.FC = () => {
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
        <Dilema label="DEMITIDA POR ÁUDIO · EP03" a="Retiro o processo pra proteger a Rita." b="Mantenho o processo e uso a gravação, mesmo com a ameaça." aT={f(M.aT - M.dilema)} bT={f(M.bT - M.dilema)} cT={f(M.cT - M.dilema)} />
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
      <Sfx at={0} src="impacto" vol={0.8} />
      <Sfx at={M.celular} src="impacto" vol={0.7} />
      <Sfx at={M.recap} src="puxao" vol={0.5} />
      <Sfx at={M.ofereceu + 0.8} src="impacto" vol={0.5} />
      <Sfx at={M.justica - 0.55} src="impacto" vol={0.7} />
      <Sfx at={M.recolhendo - 0.1} src="msg_recebida" vol={0.8} />
      <Sfx at={M.apagou + 0.2} src="glitch" vol={0.5} />
      <Sfx at={M.apagada} src="impacto" vol={0.7} />
      <Sfx at={M.olhou - 0.1} src="msg_recebida" vol={0.8} />
      <Sfx at={M.nada - 0.1} src="msg_recebida" vol={0.8} />
      <Sfx at={M.provar} src="impacto" vol={0.8} />
      <Sfx at={M.n4 + 0.3} src="batida" vol={0.6} />
      <Sfx at={M.porta - 0.2} src="portao" vol={0.35} />
      <Sfx at={M.cortou} src="impacto" vol={0.6} />
      <Sfx at={M.relogio} src="relogio" vol={0.5} dur={M.m3 - M.relogio} />
      <Sfx at={M.inventa} src="impacto" vol={0.7} />
      <Sfx at={M.muda + 0.3} src="impacto" vol={0.8} />
      <Sfx at={M.m4 - 0.6} src="msg_recebida" vol={0.8} />
      <Sfx at={M.sexta + 0.6} src="impacto" vol={0.8} />
      <Sfx at={M.delegacia + 0.5} src="coracao" vol={0.7} dur={M.dilema - M.delegacia - 0.5} loop />
      {SCENES.slice(1).map((x) => <Sfx key={x.start} at={x.start} src="puxao" vol={0.2} />)}
    </AbsoluteFill>
  );
};
