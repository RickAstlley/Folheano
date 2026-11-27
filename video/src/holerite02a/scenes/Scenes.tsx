import React from 'react';
import {AbsoluteFill, Easing, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Layer} from '../../components/Parallax';
import {EXPR, Expr, Head, Person, SKIN, Who, mixExpr, useBlink} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {useMouth} from '../../components/LipSync';
import {SAFE} from '../../components/SafeZone';
import {C, sans, serif} from '../../theme';
import {ease, f, lin, rand, shake} from '../../lib/anim';
import {D, M, T} from '../marks';
import {OfficeBack, Payslip} from '../../holerite01/Office';
import {OfficeScene} from '../../holerite01/three/Office3D';
import {H4Holerites} from '../../holerite01/scenes/H1to5';
import {H7Assinatura} from '../../holerite01/scenes/H6to10';

type P = {dur: number; start: number};
const CLOTH: Record<string, string> = {paula: '#7FB3D5', nar2: '#8E7CC3'};

/** Close de rosto com boca sincronizada, palidez e lágrimas opcionais. */
const CloseUp: React.FC<{who: Who; expr: Expr; look: {x: number; y: number}; mouth?: number; tears?: number; pale?: number; light?: string; zoom?: number; id: string}> = ({who, expr, look, mouth = 0, tears = 0, pale = 0, light = '#5A6E90', zoom = 1, id}) => {
  const frame = useCurrentFrame();
  const blink = useBlink(who === 'paula' ? 2 : 6);
  const drop = (frame % 40) / 40;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 22%, ${light} 0%, #191B2C 75%)`}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, filter: pale ? `saturate(${1 - 0.45 * pale}) brightness(${1 + 0.12 * pale})` : undefined}}>
        <svg width={1080} height={1920}>
          <path d="M 120 1920 C 120 1440 330 1290 540 1290 C 750 1290 960 1440 960 1920 Z" fill={CLOTH[who] ?? '#555'} />
          {who === 'paula' && <path d="M 440 1292 L 540 1390 L 640 1292 Z" fill="#EAF3FA" />}
          {who === 'nar2' && <path d="M 480 1292 L 540 1380 L 600 1292 Z" fill="#55311E" />}
          <g transform="translate(540 820) scale(2.6)">
            <Head who={who} expr={{...expr, mouthOpen: Math.max(expr.mouthOpen, mouth)}} look={look} blink={blink} id={id} light={0.5} />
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
    </AbsoluteFill>
  );
};

const HookText: React.FC<{words: {t: string; hi?: boolean; br?: boolean; small?: boolean}[]}> = ({words}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [1, 0]);
  return (
    <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top + 40, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: C.cream, letterSpacing: -2, opacity: out}}>
      {words.map((w, i) => {
        const s = spring({frame: frame + 14 - i * 2, fps, config: {damping: 14, stiffness: 180}});
        return (
          <span key={i}>
            <span style={{display: 'inline-block', margin: '0 10px', padding: w.hi ? '0 20px' : 0, background: w.hi ? C.yellow : 'transparent', color: w.hi ? C.navy : C.cream, fontSize: w.hi ? 128 : w.small ? 62 : 96, borderRadius: 10, transform: `translateY(${(1 - s) * 40}px) scale(${0.85 + 0.15 * s})`, opacity: s, textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.85)'}}>{w.t}</span>
            {w.br && <br />}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- 1. Gancho: a mesa do refeitório ---------- */
export const G1Hook: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const cam = {zoom: ease(frame, [0, dur], [1, 1.22], Easing.out(Easing.quad)), x: 0, y: ease(frame, [0, dur], [-20, 100])};
  return (
    <AbsoluteFill style={{background: '#15182A'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#222536" />
          <rect y={1000} width={1080} height={920} fill="#C9C2B4" />
          <ellipse cx={540} cy={1380} rx={620} ry={360} fill="#FFF3D6" opacity={0.25} />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <rect x={170} y={1120} width={740} height={520} rx={30} fill="#8A6E58" opacity={0.9} />
          <g transform="translate(330 1170) rotate(-5) scale(0.5)">
            <Payslip name="PAULA R. SANTOS" value="R$ 7.800,00" highlight={1} />
          </g>
          {[[230, 1210], [820, 1250]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse rx={70} ry={22} fill="#000" opacity={0.25} cy={70} />
              <path d="M -50 -60 L 50 -60 L 40 60 L -40 60 Z" fill="#F4F1EA" />
              <rect x={-54} y={-74} width={108} height={18} rx={6} fill="#5A3B2A" />
            </g>
          ))}
          {/* lenço de papel amassado */}
          <g transform="translate(790 1520)">
            {Array.from({length: 7}).map((_, i) => (
              <circle key={i} cx={Math.cos(i) * 34} cy={Math.sin(i * 1.7) * 22} r={30 + (i % 3) * 6} fill="#F7F7F2" stroke="#DADAD2" strokeWidth={2} />
            ))}
          </g>
        </svg>
      </Layer>
      <HookText words={[{t: 'PERGUNTEI POR QUE', br: true}, {t: 'MINHA AMIGA GANHA'}, {t: 'O'}, {t: 'DOBRO.', hi: true, br: true}, {t: 'Ela chorou.', small: true}]} />
    </AbsoluteFill>
  );
};

/* ---------- 2. Recapitulação (cenas do EP01) ---------- */
export const G2Recap: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const half = Math.round(dur * 0.5);
  const flash = lin(frame, [half - 3, half, half + 4], [0, 0.7, 0]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'sepia(0.4) saturate(0.65) brightness(0.92) contrast(1.05)'}}>
        <Sequence durationInFrames={half} layout="none">
          <Sequence from={-f(4.45)} layout="none">
            <H4Holerites dur={f(28.09 - 20.54)} start={20.54} />
          </Sequence>
        </Sequence>
        <Sequence from={half} layout="none">
          <Sequence from={-f(7.0)} layout="none">
            <H7Assinatura dur={f(46.73 - 36.89)} start={36.89} />
          </Sequence>
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,15,0.85) 0%, rgba(5,5,15,0) 22%)'}} />
      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top - 60}}>
        <div style={{fontFamily: sans, fontWeight: 800, fontSize: 46, letterSpacing: 10, color: C.navy, background: C.cream, padding: '12px 30px', borderRadius: 12}}>ANTERIORMENTE</div>
        <div style={{marginTop: 14, fontFamily: sans, fontWeight: 600, fontSize: 32, letterSpacing: 6, color: C.cream, opacity: 0.85}}>O HOLERITE · EP. 01</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. Abertura A: a pergunta no almoço ---------- */
export const G3AberturaA: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const mouthN = useMouth('holerite02a/n1.mp3', frame, r(0), r(M.perguntaEnd)); // n1 começa no início do vídeo
  const badge = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 150}});
  const badgeOut = lin(frame, [50, 62], [1, 0]);
  const Badge = (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 30, opacity: badgeOut}}>
      <div style={{transform: `scale(${badge})`, display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(16,22,48,0.85)', border: `4px solid ${C.teal}`, borderRadius: 28, padding: '20px 32px'}}>
        <span style={{fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream, letterSpacing: 2}}>VOCÊS ESCOLHERAM</span>
        <span style={{width: 90, height: 90, borderRadius: 45, background: C.teal, color: C.navy, fontFamily: serif, fontWeight: 700, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>A</span>
      </div>
    </AbsoluteFill>
  );
  if (frame >= r(M.branca)) {
    const b = frame - r(M.branca);
    const lookX = b < 20 ? 0 : Math.sin((b - 20) / 8) * 0.9;
    return <CloseUp who="paula" id="g3p" expr={mixExpr(EXPR.shock, EXPR.worried, lin(b, [0, 20], [0, 1]))} look={{x: lookX, y: 0.1}} pale={lin(b, [0, 15], [0, 1])} zoom={1 + b * 0.0015} light="#6E8CB0" />;
  }
  if (frame >= r(M.pergunta) - 6) {
    const p = frame - r(M.pergunta);
    return <CloseUp who="nar2" id="g3n" expr={{...EXPR.serious, browAngle: -0.4}} look={{x: 0.35, y: 0}} mouth={mouthN} zoom={1.02 + Math.max(0, p) * 0.002} />;
  }
  const slide = ease(frame, [r(M.mesa), r(M.mesa) + 18], [0, 1], Easing.out(Easing.cubic));
  const cam = {zoom: ease(frame, [0, r(M.pergunta)], [1.0, 1.15]), x: 0, y: 30};
  return (
    <AbsoluteFill>
      <Layer cam={cam} depth={0}>
        <OfficeBack tint="#2E2A3E" />
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <ellipse cx={540} cy={1780} rx={520} ry={36} fill="#000" opacity={0.3} />
          <g transform="translate(330 760) scale(0.76)">
            <Person who="nar2" id="g3wn" pose="sit" expr={EXPR.serious} look={{x: 0.8, y: 0.2}} arms={{left: {elbow: [-200, 520], hand: [-90, 650]}, right: {elbow: [210, 500], hand: [260 + slide * 60, 640]}}} blinkSeed={3} />
          </g>
          <g transform="translate(760 760) scale(0.76)">
            <Person who="paula" id="g3wp" pose="sit" expr={mixExpr(EXPR.helpful, EXPR.worried, slide)} look={{x: -0.6, y: 0.5 * slide}} arms={{left: {elbow: [-210, 500], hand: [-120, 640]}, right: {elbow: [200, 520], hand: [90, 650]}}} blinkSeed={7} />
          </g>
          <rect x={60} y={1290} width={960} height={36} rx={10} fill="#E9E4DA" />
          <rect x={90} y={1326} width={18} height={420} fill="#B9B2A5" />
          <rect x={972} y={1326} width={18} height={420} fill="#B9B2A5" />
          {[[220, 1230], [860, 1230]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M -36 -50 L 36 -50 L 28 50 L -28 50 Z" fill="#F4F1EA" />
              <rect x={-40} y={-62} width={80} height={16} rx={6} fill="#5A3B2A" />
            </g>
          ))}
          <g transform={`translate(${380 + slide * 120} ${1150}) rotate(${-8 + slide * 6}) scale(0.24)`} opacity={lin(frame, [r(M.mesa) - 4, r(M.mesa)], [0, 1])}>
            <Payslip name="PAULA R. SANTOS" value="R$ 7.800,00" highlight={1} />
          </g>
        </svg>
      </Layer>
      {Badge}
    </AbsoluteFill>
  );
};

/* ---------- 4. A confissão ---------- */
export const G4Confissao: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const mP1 = useMouth('holerite02a/p1.mp3', frame, r(M.p1));
  const mN2 = useMouth('holerite02a/n2.mp3', frame, r(M.n2), r(M.p2));
  const mP2 = useMouth('holerite02a/p2.mp3', frame, r(M.p2));
  if (frame >= r(M.n2) && frame < r(M.p2)) {
    return <CloseUp who="nar2" id="g4n" expr={EXPR.tense} look={{x: 0.4, y: 0}} mouth={mN2} zoom={1.04} />;
  }
  if (frame >= r(M.p2)) {
    const rep = spring({frame: frame - r(M.relatorio) - 4, fps: 30, config: {damping: 15, stiffness: 120}});
    return (
      <AbsoluteFill>
        <CloseUp who="paula" id="g4p2" expr={EXPR.sad} look={{x: -0.3, y: 0.6}} mouth={mP2} zoom={1.02 + (frame - r(M.p2)) * 0.0015} light="#6E8CB0" />
        {/* o relatório que ela assinou */}
        <div style={{position: 'absolute', left: 540 - 300, top: 1440 - 380 * rep, width: 600, height: 380, background: '#F7F3EA', borderRadius: 14, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', transform: `rotate(${-4 + rep * 2}deg)`, padding: 34, fontFamily: sans, opacity: rep}}>
          <div style={{fontWeight: 800, fontSize: 30, color: '#1E3A5F', letterSpacing: 2}}>RELATÓRIO DE PROJETO</div>
          <div style={{fontWeight: 700, fontSize: 40, color: '#111', marginTop: 12}}>Atendimento Novo</div>
          <div style={{fontSize: 26, color: '#555', marginTop: 26}}>Responsável</div>
          <div style={{fontWeight: 700, fontSize: 36, color: '#111'}}>Paula R. Santos</div>
          <svg width={300} height={60} style={{marginTop: 10}}><path d="M 10 40 C 40 0 70 60 100 25 C 130 0 150 50 190 30 C 220 15 250 40 290 20" stroke="#1B3A8C" strokeWidth={5} fill="none" /></svg>
        </div>
      </AbsoluteFill>
    );
  }
  return <CloseUp who="paula" id="g4p1" expr={EXPR.whisper} look={{x: -0.5 + Math.sin(frame / 20) * 0.3, y: 0.1}} mouth={mP1} zoom={1 + frame * 0.0012} light="#6E8CB0" />;
};

/* ---------- 5. O projeto era dela ---------- */
export const G5Projeto: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  if (frame >= r(M.chorar)) {
    const c = frame - r(M.chorar);
    return <CloseUp who="paula" id="g5p" expr={mixExpr(EXPR.sad, {...EXPR.sad, eyeOpen: 0.5, smile: -0.8, mouthOpen: 0.15}, lin(c, [0, 20], [0, 1]))} look={{x: 0, y: 0.6}} tears={lin(c, [8, 25], [0, 1])} zoom={1.05 + c * 0.002} light="#56607A" />;
  }
  if (frame >= r(M.madrugada)) {
    // flashback: ela fazendo o projeto de madrugada
    const fr = frame - r(M.madrugada);
    const cam = {zoom: ease(fr, [0, r(M.chorar) - r(M.madrugada)], [1.15, 1.0]), x: 0, y: 0};
    return (
      <AbsoluteFill style={{filter: 'sepia(0.3) hue-rotate(190deg) saturate(0.8)'}}>
        <Layer cam={cam} depth={0}>
          <svg width={1080} height={1920}>
            <rect width={1080} height={1920} fill="#141A2E" />
            <rect x={680} y={360} width={260} height={360} fill="#0A1030" stroke="#2A3050" strokeWidth={14} />
            <circle cx={850} cy={450} r={28} fill="#E9E4D0" opacity={0.8} />
            <rect y={1400} width={1080} height={520} fill="#1C1A26" />
          </svg>
        </Layer>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 45% 30% at 45% 58%, rgba(120,170,255,0.3), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
        <Layer cam={cam} depth={0.6}>
          <svg width={1080} height={1920}>
            <g transform="translate(470 760) scale(0.72)">
              <Person who="nar2" id="g5n" pose="sit" expr={EXPR.tired} look={{x: 0.1, y: 0.7}} arms={{left: {elbow: [-200, 560], hand: [-60, 700 + Math.sin(fr * 1.9) * 6]}, right: {elbow: [200, 560], hand: [80, 700 - Math.sin(fr * 1.9) * 6]}}} blinkSeed={4} />
            </g>
            <rect x={140} y={1260} width={800} height={30} rx={8} fill="#5A4636" />
            <polygon points="320,1260 640,1260 610,1080 350,1080" fill="#2A2D3A" />
            <polygon points="340,1250 620,1250 595,1095 365,1095" fill="#3B5BDB" opacity={0.7} />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${720 + i * 60} 1215)`}>
                <path d="M -24 -40 L 24 -40 L 18 40 L -18 40 Z" fill="#E9E4DA" />
              </g>
            ))}
            <g transform="translate(220 1160)">
              <rect x={-70} y={-40} width={140} height={80} rx={14} fill="#111" />
              <text x={0} y={14} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={40} fill="#FF4E72">02:47</text>
            </g>
          </svg>
        </Layer>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 20}}>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 36, letterSpacing: 8, color: C.cream, background: 'rgba(0,0,0,0.35)', padding: '10px 24px', borderRadius: 12}}>3 MESES ANTES</div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  // o relatório: o nome dela vira o da Paula
  const stamp = spring({frame: frame - 18, fps, config: {damping: 8, stiffness: 260}});
  const sh = shake(frame, 22, 12, 12);
  return (
    <AbsoluteFill style={{background: '#14172A'}}>
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${1.05 + frame * 0.002})`}}>
        <div style={{position: 'absolute', left: 540 - 360, top: 250, width: 720, height: 820, background: '#F7F3EA', borderRadius: 14, padding: 50, fontFamily: sans, transform: 'rotate(-2deg)'}}>
          <div style={{fontWeight: 800, fontSize: 34, color: '#1E3A5F', letterSpacing: 3}}>RELATÓRIO DE PROJETO</div>
          <div style={{fontWeight: 800, fontSize: 60, color: '#111', marginTop: 20}}>Atendimento Novo</div>
          {Array.from({length: 5}).map((_, i) => (
            <div key={i} style={{height: 18, width: 560 - i * 50, background: '#D8D2C4', borderRadius: 6, marginTop: i ? 18 : 40}} />
          ))}
          <div style={{fontSize: 30, color: '#555', marginTop: 60}}>Responsável</div>
          <div style={{position: 'relative', height: 70, marginTop: 8}}>
            <div style={{position: 'absolute', width: 380, height: 46, top: 10, background: '#1A1A1A', borderRadius: 6}} />
            <div style={{position: 'absolute', left: -10, top: -6, padding: '6px 18px', border: `6px solid ${C.pink}`, color: C.pink, fontWeight: 800, fontSize: 44, transform: `rotate(-6deg) scale(${2.2 - 1.2 * stamp})`, opacity: stamp, background: 'rgba(247,243,234,0.85)', letterSpacing: 2}}>PAULA R. SANTOS</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 6. "Minha mãe tá doente" ---------- */
export const G6Choro: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const mP3 = useMouth('holerite02a/p3.mp3', frame, r(M.p3));
  const cut = r(M.mae + 0.9);
  if (frame >= cut) {
    return <CloseUp who="nar2" id="g6n" expr={mixExpr(EXPR.tense, EXPR.worried, lin(frame - cut, [0, 15], [0, 1]))} look={{x: 0.4, y: 0.1}} zoom={1.04 + (frame - cut) * 0.002} />;
  }
  return <CloseUp who="paula" id="g6p" expr={{...EXPR.sad, eyeOpen: 0.55, smile: -0.7}} look={{x: 0.3, y: 0.2}} mouth={mP3} tears={1} zoom={1.08 + frame * 0.0015} light="#56607A" />;
};

/* ---------- 7. O e-mail da gerente ---------- */
export const G7Email: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const buzz = frame < 40 ? Math.sin(frame * 3) * 10 * (1 - frame / 40) : 0;
  const notif = spring({frame: frame - 14, fps, config: {damping: 13, stiffness: 160}});
  const hl = lin(frame, [r(M.email), r(M.email) + 10], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#8A6E58'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(255,240,210,0.25), rgba(0,0,0,0.5) 80%)'}} />
      <AbsoluteFill style={{transform: `scale(${1 + frame * 0.0012})`}}>
        <div style={{position: 'absolute', left: 540 - 300, top: 420, width: 600, height: 1150, borderRadius: 70, background: '#111118', border: '14px solid #22232F', transform: `translateX(${buzz}px) rotate(${-3 + buzz * 0.2}deg)`, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1B2C5E, #0F1A3A)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: sans, fontWeight: 300, fontSize: 130, color: '#F4F1EA'}}>12:58</div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 380, background: '#F7F3EA', borderRadius: 34, padding: '28px 30px', transform: `translateY(${(1 - notif) * -200}px)`, opacity: notif, fontFamily: sans}}>
            <div style={{fontWeight: 700, fontSize: 26, color: '#6A6458'}}>E-MAIL · agora</div>
            <div style={{fontWeight: 800, fontSize: 34, color: '#111', marginTop: 6}}>R. Moura · Gerente</div>
            <div style={{fontWeight: 600, fontSize: 32, color: '#111', marginTop: 10, lineHeight: 1.25, background: `rgba(255,201,60,${0.6 * hl})`, borderRadius: 8, padding: '4px 6px'}}>
              Passa na minha sala às 17h. Precisamos falar sobre o seu desempenho.
            </div>
          </div>
        </div>
        {buzz !== 0 && [0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 540 - 340 - i * 30, top: 400 - i * 30, width: 680 + i * 60, height: 1190 + i * 60, borderRadius: 90, border: '4px solid rgba(255,255,255,0.18)'}} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 8. Escritório vazio (3D) ---------- */
export const G8Decidir: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const dimAt = f(M.decidirEnd - start) - 4;
  return (
    <AbsoluteFill style={{background: '#0D0E18'}}>
      <ThreeCanvas width={1080} height={1920} camera={{fov: 42, position: [0, 1.7, 3.6]}} gl={{antialias: true}}>
        <OfficeScene dur={dur} dimAt={dimAt} />
      </ThreeCanvas>
      <AbsoluteFill style={{background: '#05050F', opacity: lin(frame, [dimAt, dur - 1], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- 9. Dilema ---------- */
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;
export const G9Dilema: React.FC<P> = ({start}) => (
  <Dilema label="O HOLERITE · EP. 02" a="Conto tudo pro RH." b="Vou na sala dela e finjo que não sei de nada." aT={f(at('A', start) - start)} bT={f(at('B', start) - start)} cT={f(at('Comenta', start) - start)} />
);
