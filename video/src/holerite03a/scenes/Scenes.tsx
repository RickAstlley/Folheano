import React from 'react';
import {AbsoluteFill, Easing, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Layer} from '../../components/Parallax';
import {EXPR, Expr, Head, Person, Who, mixExpr, useBlink} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {useMouth} from '../../components/LipSync';
import {SAFE} from '../../components/SafeZone';
import {C, sans, serif} from '../../theme';
import {ease, f, lin, shake} from '../../lib/anim';
import {D, M, T} from '../marks';
import {M as M2} from '../../holerite02a/marks';
import {OfficeBack, Payslip} from '../../holerite01/Office';
import {OfficeScene} from '../../holerite01/three/Office3D';
import {G5Projeto, G7Email} from '../../holerite02a/scenes/Scenes';

type P = {dur: number; start: number};
const CLOTH: Record<string, string> = {nar2: '#8E7CC3', bia: '#E07A5F', gerente: '#6E2337', paula: '#7FB3D5', arlindo: '#22232F', cida: '#2F3B52'};

/** Close de rosto com boca sincronizada (mesmo enquadramento do EP02-A). */
export const CloseUp: React.FC<{who: Who; expr: Expr; look: {x: number; y: number}; mouth?: number; tears?: number; light?: string; zoom?: number; id: string; children?: React.ReactNode}> = ({who, expr, look, mouth = 0, tears = 0, light = '#5A6E90', zoom = 1, id, children}) => {
  const frame = useCurrentFrame();
  const blink = useBlink(who === 'gerente' ? 5 : 3);
  const drop = (frame % 40) / 40;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 22%, ${light} 0%, #191B2C 75%)`}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <svg width={1080} height={1920}>
          <path d="M 120 1920 C 120 1440 330 1290 540 1290 C 750 1290 960 1440 960 1920 Z" fill={CLOTH[who] ?? '#555'} />
          {who === 'nar2' && <path d="M 480 1292 L 540 1380 L 600 1292 Z" fill="#55311E" />}
          {who === 'gerente' && <path d="M 450 1292 L 540 1420 L 630 1292 Z" fill="#F2EDE4" />}
          {who === 'arlindo' && <path d="M 470 1292 L 540 1400 L 610 1292 Z" fill="#E8E6E0" />}
          {who === 'arlindo' && <path d="M 528 1310 L 552 1310 L 560 1460 L 540 1490 L 520 1460 Z" fill="#5A1F2B" />}
          {who === 'cida' && <path d="M 470 1292 L 540 1390 L 610 1292 Z" fill="#F2EDE4" />}
          {who === 'bia' && <rect x={500} y={1330} width={80} height={110} rx={8} fill="#2F3B52" />}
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
      {children}
    </AbsoluteFill>
  );
};

/** Tela do monitor da gerente: o e-mail de denúncia encaminhado. */
const EmailScreen: React.FC<{hl: number}> = ({hl}) => (
  <div style={{width: 820, height: 560, background: '#F4F6FA', borderRadius: 8, padding: 34, fontFamily: sans, boxSizing: 'border-box'}}>
    <div style={{fontSize: 24, color: '#7A8090', fontWeight: 600}}>Caixa de entrada · R. Moura</div>
    <div style={{marginTop: 18, fontSize: 40, fontWeight: 800, color: '#111'}}>ENC: Denúncia — gerência</div>
    <div style={{marginTop: 16, display: 'inline-block', fontSize: 28, fontWeight: 700, color: '#111', padding: '6px 12px', borderRadius: 8, background: `rgba(255,79,139,${0.85 * hl})`}}>De: RH · Recursos Humanos</div>
    <div style={{fontSize: 26, color: '#555', marginTop: 10}}>Enviado às 16:58</div>
    <div style={{marginTop: 24, fontSize: 28, color: '#222', lineHeight: 1.35}}>
      Moura, segue a denúncia que recebi agora. Achei melhor você saber antes.
    </div>
    <div style={{marginTop: 22, padding: 16, borderLeft: '6px solid #C9CED8', fontSize: 24, color: '#666'}}>
      ---- Mensagem original ----<br />Assunto: Denúncia — projeto Atendimento Novo
    </div>
  </div>
);

export const Monitor: React.FC<{hl: number; turn?: number}> = ({hl, turn = 1}) => (
  <div style={{transform: `perspective(1800px) rotateY(${(1 - turn) * 80}deg)`}}>
    <div style={{padding: 26, background: '#15161E', borderRadius: 26, boxShadow: '0 0 120px rgba(150,180,255,0.35)'}}>
      <EmailScreen hl={hl} />
    </div>
    <div style={{margin: '0 auto', width: 140, height: 90, background: '#22232C'}} />
    <div style={{margin: '0 auto', width: 320, height: 22, borderRadius: 10, background: '#22232C'}} />
  </div>
);

export const HookText: React.FC<{words: {t: string; hi?: boolean; br?: boolean; small?: boolean}[]; end?: number}> = ({words, end = D.hookTextEnd}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = lin(frame, [f(end) - 8, f(end)], [1, 0]);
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

/* ---------- 1. Gancho: o e-mail encaminhado brilhando no escuro ---------- */
export const K1Hook: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const z = ease(frame, [0, dur], [0.95, 1.06], Easing.out(Easing.quad));
  const hl = lin(frame, [f(3.0), f(3.4)], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#07070F'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 30% at 50% 48%, rgba(110,140,220,0.28), rgba(0,0,0,0) 70%)'}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 600}}>
        <div style={{transform: `scale(${z * 0.82})`, transformOrigin: 'top center', filter: 'brightness(0.92)'}}>
          <Monitor hl={hl} />
        </div>
      </AbsoluteFill>
      <HookText words={[{t: 'DENUNCIEI', br: true}, {t: 'MINHA'}, {t: 'GERENTE', hi: true, br: true}, {t: 'pro RH.', small: true}]} />
    </AbsoluteFill>
  );
};

/* ---------- 2. Anteriormente (cenas do EP02-A) ---------- */
export const K2Recap: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const half = Math.round(dur * 0.5);
  const flash = lin(frame, [half - 3, half, half + 4], [0, 0.7, 0]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'sepia(0.4) saturate(0.65) brightness(0.92) contrast(1.05)'}}>
        <Sequence durationInFrames={half} layout="none">
          <G5Projeto dur={f(M2.p3 - M2.n3)} start={M2.n3} />
        </Sequence>
        <Sequence from={half} layout="none">
          <Sequence from={-f(0.4)} layout="none">
            <G7Email dur={f(M2.decidir - M2.n4)} start={M2.n4} />
          </Sequence>
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,15,0.85) 0%, rgba(5,5,15,0) 22%)'}} />
      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top - 60}}>
        <div style={{fontFamily: sans, fontWeight: 800, fontSize: 46, letterSpacing: 10, color: C.navy, background: C.cream, padding: '12px 30px', borderRadius: 12}}>ANTERIORMENTE</div>
        <div style={{marginTop: 14, fontFamily: sans, fontWeight: 600, fontSize: 32, letterSpacing: 6, color: C.cream, opacity: 0.85}}>O HOLERITE · EP. 02</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Duas pessoas sentadas frente a frente numa mesa (RH). */
const RHRoom: React.FC<{showNotebook: number; showSlip: number; zoom: number}> = ({showNotebook, showSlip, zoom}) => {
  const cam = {zoom, x: 0, y: 30};
  return (
    <AbsoluteFill>
      <Layer cam={cam} depth={0}>
        <OfficeBack tint="#263440" />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={380} y={200} width={320} height={70} rx={10} fill="#F2F6FA" />
          <text x={540} y={250} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#263440" letterSpacing={6}>RH</text>
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <ellipse cx={540} cy={1780} rx={520} ry={36} fill="#000" opacity={0.3} />
          <g transform="translate(300 760) scale(0.76)">
            <Person who="nar2" id="k3n" pose="sit" expr={EXPR.tense} look={{x: 0.8, y: 0.2}} arms={{left: {elbow: [-200, 520], hand: [-90, 650]}, right: {elbow: [210, 500], hand: [300, 640]}}} blinkSeed={3} />
          </g>
          <g transform="translate(790 760) scale(0.76)">
            <Person who="bia" id="k3r" pose="sit" expr={mixExpr(EXPR.neutral, EXPR.worried, showSlip)} look={{x: -0.6, y: 0.4 * showSlip}} arms={{left: {elbow: [-210, 500], hand: [-120, 640]}, right: {elbow: [200, 520], hand: [90, 650]}}} blinkSeed={8} />
          </g>
          <rect x={60} y={1290} width={960} height={36} rx={10} fill="#E9E4DA" />
          <rect x={90} y={1326} width={18} height={420} fill="#B9B2A5" />
          <rect x={972} y={1326} width={18} height={420} fill="#B9B2A5" />
          <g transform="translate(610 1215) rotate(-6) scale(0.16)" opacity={showSlip}>
            <Payslip name="PAULA R. SANTOS" value="R$ 7.800,00" highlight={1} />
          </g>
          <g opacity={showNotebook} transform={`translate(0 ${(1 - showNotebook) * 40})`}>
            <polygon points="230,1290 470,1290 450,1150 250,1150" fill="#2A2D3A" />
            <polygon points="245,1280 455,1280 438,1162 262,1162" fill="#3B5BDB" opacity={0.75} />
          </g>
        </svg>
      </Layer>
    </AbsoluteFill>
  );
};

/* ---------- 3. Abertura A: vocês mandaram contar pro RH ---------- */
export const K3AberturaA: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const badge = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 150}});
  const badgeOut = lin(frame, [70, 82], [1, 0]);
  // antes de entrar: o corredor escuro com a porta do RH
  if (frame < r(M.entrei)) {
    const z = ease(frame, [0, r(M.entrei)], [1, 1.35]);
    return (
      <AbsoluteFill style={{background: '#15172A'}}>
        <AbsoluteFill style={{transform: `scale(${z})`}}>
          <svg width={1080} height={1920}>
            <rect width={1080} height={1920} fill="#1C1F33" />
            <polygon points="0,1920 380,1200 700,1200 1080,1920" fill="#2B2C3C" />
            <rect x={380} y={560} width={320} height={640} fill="#3A4256" stroke="#11131F" strokeWidth={14} />
            <rect x={420} y={620} width={240} height={90} rx={8} fill="#F2F6FA" />
            <text x={540} y={680} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={50} fill="#263440" letterSpacing={6}>RH</text>
            <circle cx={660} cy={900} r={14} fill="#C9B27A" />
            <rect x={380} y={1190} width={320} height={14} fill="#FFF3D6" opacity={0.35} />
          </svg>
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 30, opacity: badgeOut}}>
          <div style={{transform: `scale(${badge})`, display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(16,22,48,0.85)', border: `4px solid ${C.teal}`, borderRadius: 28, padding: '20px 32px'}}>
            <span style={{fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream, letterSpacing: 2}}>VOCÊS ESCOLHERAM</span>
            <span style={{width: 90, height: 90, borderRadius: 45, background: C.teal, color: C.navy, fontFamily: serif, fontWeight: 700, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>A</span>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const e = frame - r(M.entrei);
  return <RHRoom zoom={1 + e * 0.0015} showSlip={lin(e, [10, 22], [0, 1])} showNotebook={lin(frame, [r(M.notebook) + 10, r(M.notebook) + 22], [0, 1])} />;
};

/* ---------- 4. A analista do RH e as provas ---------- */
const FILES = [
  ['atendimento_novo_v1.pptx', '12/07 · 02:47'],
  ['fluxo_clientes.xlsx', '19/07 · 03:12'],
  ['atendimento_novo_v7.pptx', '03/08 · 01:58'],
  ['apresentacao_final.pptx', '21/08 · 02:31'],
];
export const K4RH: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const mR1 = useMouth('holerite03a/r1.mp3', frame, r(M.r1));
  const mR2 = useMouth('holerite03a/r2.mp3', frame, r(M.r2));
  if (frame >= r(M.r2)) {
    const b = frame - r(M.r2);
    return <CloseUp who="bia" id="k4r2" expr={mixExpr(EXPR.helpful, EXPR.neutral, 0.4)} look={{x: 0.3, y: 0}} mouth={mR2} zoom={1.02 + b * 0.0012} light="#5E7A88" />;
  }
  if (frame >= r(M.n2)) {
    // o notebook com os arquivos criados de madrugada
    const n = frame - r(M.n2);
    const hl = lin(frame, [r(M.arquivos) + 20, r(M.arquivos) + 30], [0, 1]);
    const tag = spring({frame: frame - r(M.tres), fps, config: {damping: 9, stiffness: 220}});
    return (
      <AbsoluteFill style={{background: '#10131F'}}>
        <AbsoluteFill style={{transform: `scale(${1.02 + n * 0.0012})`}}>
          <div style={{position: 'absolute', left: 90, top: 400, width: 900, height: 640, background: '#1E2233', borderRadius: 26, padding: 24, boxShadow: '0 0 120px rgba(80,120,255,0.3)', boxSizing: 'border-box'}}>
            <div style={{background: '#F4F6FA', borderRadius: 10, height: '100%', padding: 30, fontFamily: sans, boxSizing: 'border-box'}}>
              <div style={{fontSize: 30, fontWeight: 800, color: '#1E3A5F'}}>Projeto · Atendimento Novo</div>
              <div style={{display: 'flex', fontSize: 22, color: '#7A8090', fontWeight: 700, marginTop: 22, paddingBottom: 8, borderBottom: '2px solid #D8DCE4'}}>
                <span style={{flex: 1}}>NOME</span><span style={{width: 230}}>CRIADO EM</span><span style={{width: 110}}>AUTOR</span>
              </div>
              {FILES.map(([name, when], i) => {
                const p = lin(frame, [r(M.n2) + 8 + i * 5, r(M.n2) + 16 + i * 5], [0, 1]);
                return (
                  <div key={name} style={{display: 'flex', alignItems: 'center', fontSize: 26, color: '#222', padding: '16px 0', borderBottom: '1px solid #E3E6EC', opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
                    <span style={{flex: 1, fontWeight: 600}}>{name}</span>
                    <span style={{width: 230, fontWeight: 700, borderRadius: 6, padding: '2px 6px', background: `rgba(255,201,60,${0.75 * hl})`}}>{when}</span>
                    <span style={{width: 110, fontWeight: 800, color: '#1E8F86'}}>EU</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{position: 'absolute', left: 140, top: 1040, width: 800, height: 34, background: '#2A2D3A', borderRadius: '0 0 30px 30px'}} />
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 200}}>
          <div style={{transform: `rotate(-4deg) scale(${tag})`, opacity: tag, fontFamily: sans, fontWeight: 800, fontSize: 54, color: C.navy, background: C.yellow, padding: '10px 28px', borderRadius: 14}}>3 MESES ANTES DA PAULA</div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  return <CloseUp who="bia" id="k4r1" expr={mixExpr(EXPR.worried, EXPR.serious, 0.5)} look={{x: 0.3, y: 0.1}} mouth={mR1} zoom={1 + frame * 0.0015} light="#5E7A88" />;
};

/* ---------- 5. A sala da Moura: o monitor ---------- */
export const K5Moura: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  if (frame >= r(M.tela)) {
    const t = frame - r(M.tela);
    const hl = lin(frame, [r(M.encaminhado), r(M.encaminhado) + 8], [0, 1]);
    const sh = shake(frame, r(M.encaminhado), 12, 10);
    return (
      <AbsoluteFill style={{background: '#08080F'}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 35% at 50% 40%, rgba(120,150,230,0.3), rgba(0,0,0,0) 70%)'}} />
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 300, transform: `translate(${sh.x}px, ${sh.y}px) scale(${1 + t * 0.0025})`}}>
          <Monitor hl={hl} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const turn = ease(frame, [r(M.monitor) + 6, r(M.monitor) + 26], [0, 1], Easing.inOut(Easing.cubic));
  const cam = {zoom: ease(frame, [0, r(M.tela)], [1.0, 1.12]), x: 0, y: 20};
  const look = frame < r(M.monitor) ? {x: 0.9, y: 0.2} : {x: 0.2 - turn * 0.2, y: 0};
  return (
    <AbsoluteFill>
      <Layer cam={cam} depth={0}>
        <OfficeBack tint="#2B1E28" />
      </Layer>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,6,12,0.55), rgba(20,6,12,0.2))'}} />
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <g transform="translate(540 700) scale(0.82)">
            <Person who="gerente" id="k5g" pose="sit" expr={mixExpr(EXPR.serious, EXPR.neutral, 0.3)} look={look} arms={{left: {elbow: [-200, 520], hand: [-80, 690]}, right: {elbow: [220, 500], hand: [300 - turn * 40, 640]}}} blinkSeed={5} />
          </g>
          <rect x={40} y={1300} width={1000} height={40} rx={10} fill="#5A3B2E" />
          <rect x={40} y={1340} width={1000} height={420} fill="#4A2F25" />
          <rect x={120} y={1240} width={260} height={60} rx={6} fill="#F7F3EA" />
          <text x={250} y={1282} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={30} fill="#3A2A22">R. MOURA</text>
        </svg>
      </Layer>
      <div style={{position: 'absolute', left: 560, top: 860, transform: 'scale(0.42)', transformOrigin: 'top left'}}>
        <Monitor hl={0} turn={turn} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. "Você achou mesmo...?" ---------- */
export const K6Frase: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const mG1 = useMouth('holerite03a/g1.mp3', frame, 0);
  return <CloseUp who="gerente" id="k6g" expr={{...EXPR.serious, smile: 0.12, eyeOpen: 0.78}} look={{x: 0, y: 0}} mouth={mG1} zoom={1 + frame * 0.002} light="#6A3A48" />;
};

/* ---------- 7. A gaveta: o pedido de demissão ---------- */
export const K7Demissao: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const slide = ease(frame, [r(M.papel), r(M.papel) + 22], [0, 1], Easing.out(Easing.cubic));
  const drawer = ease(frame, [4, 30], [0, 1]);
  const title = spring({frame: frame - r(M.demissao), fps, config: {damping: 10, stiffness: 200}});
  const name = lin(frame, [r(M.nome) + 6, r(M.nome) + 16], [0, 1]);
  const sh = shake(frame, r(M.demissao), 12, 12);
  return (
    <AbsoluteFill style={{background: '#4A2F25'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,230,200,0.22), rgba(0,0,0,0.6) 80%)'}} />
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${1 + frame * 0.0018})`}}>
        <div style={{position: 'absolute', left: 140, top: 1500 + drawer * 120, width: 800, height: 260, background: '#3A241C', border: '10px solid #2A1912', borderRadius: 12}}>
          <div style={{margin: '30px auto', width: 120, height: 20, borderRadius: 10, background: '#C9B27A'}} />
        </div>
        <div style={{position: 'absolute', left: 170, top: 1500 - slide * 1180, width: 740, height: 980, background: '#F7F3EA', borderRadius: 10, padding: 56, boxSizing: 'border-box', fontFamily: sans, transform: `rotate(${3 - slide * 4}deg)`, opacity: lin(slide, [0, 0.15], [0, 1]), boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: serif, fontWeight: 700, fontSize: 52, color: '#111', textAlign: 'center', transform: `scale(${0.9 + 0.1 * title})`, background: `rgba(255,79,139,${0.25 * title})`, borderRadius: 8, padding: '6px 0'}}>PEDIDO DE DEMISSÃO</div>
          <div style={{fontSize: 30, color: '#333', marginTop: 50, lineHeight: 1.6}}>Eu,</div>
          <div style={{position: 'relative', height: 60, marginTop: 6}}>
            <div style={{position: 'absolute', width: 460, height: 46, top: 6, background: '#1A1A1A', borderRadius: 6}} />
            <div style={{position: 'absolute', left: -14, top: -8, width: 488, height: 70, border: `6px solid ${C.yellow}`, borderRadius: 14, opacity: name}} />
          </div>
          <div style={{fontSize: 30, color: '#333', marginTop: 20, lineHeight: 1.6}}>venho, por livre e espontânea vontade, pedir meu desligamento da empresa a partir desta data.</div>
          {Array.from({length: 3}).map((_, i) => (
            <div key={i} style={{height: 16, width: 560 - i * 80, background: '#D8D2C4', borderRadius: 6, marginTop: 22}} />
          ))}
          <div style={{marginTop: 90, borderTop: '3px solid #333', width: 380, paddingTop: 10, fontSize: 24, color: '#555'}}>Assinatura</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 8. A ameaça ---------- */
export const K8Ameaca: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const mG2 = useMouth('holerite03a/g2.mp3', frame, 0);
  const rep = spring({frame: frame - r(M.falso), fps, config: {damping: 14, stiffness: 140}});
  const red = lin(frame, [r(M.justa), r(M.justa) + 6], [0, 1]);
  return (
    <CloseUp who="gerente" id="k8g" expr={mixExpr({...EXPR.serious, smile: 0.1}, {...EXPR.serious, browAngle: -0.8}, red)} look={{x: 0, y: 0.05}} mouth={mG2} zoom={1.04 + frame * 0.002} light={red > 0.5 ? '#7A2E3E' : '#6A3A48'}>
      <div style={{position: 'absolute', left: 540 - 300, top: 1620 - 360 * rep, width: 600, height: 380, background: '#F7F3EA', borderRadius: 14, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', transform: `rotate(${-4 + rep * 2}deg)`, padding: 34, fontFamily: sans, opacity: rep, boxSizing: 'border-box'}}>
        <div style={{fontWeight: 800, fontSize: 30, color: '#1E3A5F', letterSpacing: 2}}>RELATÓRIO DE PROJETO</div>
        <div style={{fontWeight: 700, fontSize: 40, color: '#111', marginTop: 12}}>Atendimento Novo</div>
        <div style={{fontSize: 26, color: '#555', marginTop: 26}}>Responsável</div>
        <div style={{fontWeight: 700, fontSize: 36, color: '#111'}}>Paula R. Santos</div>
        <svg width={300} height={60} style={{marginTop: 10}}><path d="M 10 40 C 40 0 70 60 100 25 C 130 0 150 50 190 30 C 220 15 250 40 290 20" stroke="#1B3A8C" strokeWidth={5} fill="none" /></svg>
      </div>
    </CloseUp>
  );
};

/* ---------- 9. Ela pensando na Paula ---------- */
export const K9Paula: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const mN = useMouth('holerite03a/n5.mp3', frame, 0);
  return <CloseUp who="nar2" id="k9n" expr={mixExpr(EXPR.tense, EXPR.sad, lin(frame, [0, 30], [0, 1]))} look={{x: 0.2, y: 0.4}} mouth={mN * 0.4} tears={lin(frame, [60, 90], [0, 0.8])} zoom={1.04 + frame * 0.0018} />;
};

/* ---------- 10. Escritório vazio (3D) ---------- */
export const K10Decidir: React.FC<P> = ({dur, start}) => {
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

/* ---------- 11. Dilema ---------- */
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;
export const K11Dilema: React.FC<P> = ({start}) => (
  <Dilema label="O HOLERITE · EP. 03" a="Assino e salvo a Paula." b="Não assino e vou até o fim." aT={f(at('A', start) - start)} bT={f(at('B', start) - start)} cT={f(at('Comenta', start) - start)} />
);
