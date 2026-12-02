import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, mixExpr} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {useMouth} from '../../components/LipSync';
import {SAFE} from '../../components/SafeZone';
import {C, sans, serif} from '../../theme';
import {ease, f, lin, shake} from '../../lib/anim';
import {D, M, T} from '../marks';
import {Payslip} from '../../holerite01/Office';
import {CloseUp, HookText} from '../../holerite03a/scenes/Scenes';
import {Phone} from '../../holerite04b/scenes/Scenes';

type P = {dur: number; start: number};
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;

/** E-mail da empresa: dispensa por justa causa. */
const Mail: React.FC<{hlSubject?: number; hlName?: number}> = ({hlSubject = 0, hlName = 0}) => (
  <div style={{width: 820, padding: 40, background: '#F4F6FA', borderRadius: 18, boxSizing: 'border-box', fontFamily: sans, boxShadow: '0 0 120px rgba(150,180,255,0.3)'}}>
    <div style={{fontSize: 24, color: '#7A8090', fontWeight: 600}}>Caixa de entrada · 07:42</div>
    <div style={{marginTop: 14, fontSize: 26, color: '#555'}}>De: <b>RH · Recursos Humanos</b></div>
    <div style={{marginTop: 8, fontSize: 26, color: '#555', display: 'flex', alignItems: 'center', gap: 10}}>
      Para:
      <span style={{display: 'inline-block', width: 300, height: 34, background: '#1A1A1A', borderRadius: 6, boxShadow: hlName ? `0 0 0 ${8 * hlName}px rgba(255,79,139,0.85)` : 'none'}} />
    </div>
    <div style={{marginTop: 22, display: 'inline-block', fontSize: 38, fontWeight: 800, color: '#111', padding: '6px 12px', borderRadius: 8, background: `rgba(255,79,139,${0.85 * hlSubject})`}}>Comunicado de dispensa por justa causa</div>
    <div style={{marginTop: 22, fontSize: 28, color: '#222', lineHeight: 1.4}}>
      Prezada colaboradora, informamos o seu desligamento por justa causa, com efeito imediato, por quebra de confiança.
    </div>
  </div>
);

/* ---------- 1. Gancho: o e-mail da justa causa ---------- */
export const R1Hook: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const hit = f(at('justa', 0));
  const stamp = spring({frame: frame - hit, fps, config: {damping: 8, stiffness: 260}});
  const sh = shake(frame, hit, 12, 14);
  return (
    <AbsoluteFill style={{background: '#0B0C14'}}>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 330, transform: `translate(${sh.x}px, ${sh.y}px) scale(${1 + frame * 0.0012})`, filter: `brightness(${lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [0.35, 1])})`}}>
        <Mail hlSubject={lin(frame, [hit, hit + 8], [0, 1])} />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 820}}>
        <div style={{opacity: stamp, transform: `rotate(-10deg) scale(${2.4 - 1.4 * stamp})`, border: `10px solid ${C.pink}`, color: C.pink, fontFamily: sans, fontWeight: 800, fontSize: 96, padding: '10px 36px', borderRadius: 18, background: 'rgba(18,18,43,0.85)', letterSpacing: 4}}>JUSTA CAUSA</div>
      </AbsoluteFill>
      <HookText end={D.hookTextEnd} words={[{t: 'EU'}, {t: 'NÃO', hi: true}, {t: 'FUI', br: true}, {t: 'NO ESTACIONAMENTO.', small: true}]} />
    </AbsoluteFill>
  );
};

/* ---------- 3. Abertura B: celular desligado, a advogada no dia seguinte ---------- */
export const R3AberturaB: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const badge = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 150}});
  const badgeOut = lin(frame, [70, 82], [1, 0]);
  if (frame >= r(M.manha)) {
    const c = frame - r(M.manha);
    const s1 = spring({frame: c - 6, fps, config: {damping: 14, stiffness: 140}});
    const s2 = spring({frame: frame - r(at('holerites', M.manha)), fps, config: {damping: 14, stiffness: 140}});
    return (
      <AbsoluteFill style={{background: '#2A2620'}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, rgba(255,230,190,0.28), rgba(0,0,0,0.7) 80%)'}} />
        <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 20, opacity: s1}}>
          <div style={{background: '#C9A66B', color: '#2A1E10', fontFamily: serif, fontWeight: 700, fontSize: 50, padding: '18px 40px', borderRadius: 8, letterSpacing: 3, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>ADVOCACIA TRABALHISTA</div>
        </AbsoluteFill>
        <svg width={1080} height={1920} style={{position: 'absolute', transform: `scale(${1 + c * 0.0012})`}}>
          <g transform={`translate(110 ${440 + (1 - s2) * 900}) rotate(-6) scale(0.42)`}>
            <Payslip name="" value="R$ 3.900,00" highlight={1} color="#FF4E72" />
          </g>
          <g transform={`translate(560 ${420 + (1 - s2) * 900}) rotate(5) scale(0.42)`}>
            <Payslip name="PAULA R. SANTOS" value="R$ 7.800,00" highlight={1} />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  const off = r(M.desliguei) + 8;
  const buzz = frame < off ? Math.sin(frame * 3) * 10 * (frame % 30 < 18 ? 1 : 0) : 0;
  return (
    <AbsoluteFill style={{background: '#0C0E18'}}>
      <AbsoluteFill style={{transform: `scale(${1 + frame * 0.0015})`}}>
        <Phone buzz={buzz} />
        <div style={{position: 'absolute', left: 540 - 300, top: 380, width: 600, height: 1150, borderRadius: 70, background: '#000', opacity: lin(frame, [off, off + 4], [0, 1])}} />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 30, opacity: badgeOut}}>
        <div style={{transform: `scale(${badge})`, display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(16,22,48,0.85)', border: `4px solid ${C.pink}`, borderRadius: 28, padding: '20px 32px'}}>
          <span style={{fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream, letterSpacing: 2}}>VOCÊS ESCOLHERAM</span>
          <span style={{width: 90, height: 90, borderRadius: 45, background: C.pink, color: C.navy, fontFamily: serif, fontWeight: 700, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>B</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 4. A advogada: falta uma testemunha ---------- */
export const R4Advogada: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = useMouth('holerite05b/a1.mp3', frame, 0);
  const a = spring({frame: frame - 10, fps, config: {damping: 14, stiffness: 150}});
  const b = spring({frame: frame - f(M.testemunha - start), fps, config: {damping: 10, stiffness: 200}});
  const tag = (txt: string, ok: boolean, p: number) => (
    <div style={{opacity: p, transform: `scale(${0.8 + 0.2 * p})`, display: 'flex', alignItems: 'center', gap: 14, fontFamily: sans, fontWeight: 800, fontSize: 38, color: C.cream, background: 'rgba(18,18,43,0.85)', border: `4px solid ${ok ? C.teal : C.pink}`, borderRadius: 18, padding: '10px 22px'}}>
      <span style={{color: ok ? C.teal : C.pink}}>{ok ? '✓' : '✗'}</span>
      {txt}
    </div>
  );
  return (
    <CloseUp who="cida" id="r4a" expr={{...EXPR.serious, eyeOpen: 0.9, smile: 0}} look={{x: 0.2, y: 0}} mouth={m} zoom={1.02 + frame * 0.0015}>
      <div style={{position: 'absolute', left: SAFE.left - 60, right: 1080 - SAFE.right - 60, top: SAFE.top - 40, display: 'flex', justifyContent: 'center', gap: 20}}>
        {tag('HOLERITES', true, a)}
        {tag('TESTEMUNHA', false, b)}
      </div>
    </CloseUp>
  );
};

/* ---------- 5. Ligando pra Paula ---------- */
export const R5Ligacao: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  if (frame >= r(M.ligou)) {
    const c = frame - r(M.ligou);
    return (
      <AbsoluteFill style={{background: '#0C0E18'}}>
        <AbsoluteFill style={{transform: `scale(${1 + c * 0.0015})`}}>
          <Phone name="Paula" />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  return <CloseUp who="nar2" id="r5n" expr={mixExpr(EXPR.worried, EXPR.sad, lin(frame, [0, 40], [0, 1]))} look={{x: -0.3, y: 0.3}} zoom={1.04 + frame * 0.002} />;
};

/* ---------- 6. Paula: "eu assinei um acordo" ---------- */
export const R6Paula: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = useMouth('holerite05b/p1.mp3', frame, 0);
  const doc = spring({frame: frame - f(M.acordo - start), fps, config: {damping: 15, stiffness: 120}});
  return (
    <CloseUp who="paula" id="r6p" expr={{...EXPR.sad, eyeOpen: 0.6, smile: -0.5}} look={{x: 0.1, y: 0.3}} mouth={m} tears={0.9} zoom={1.06 + frame * 0.0015} light="#4E6280">
      <div style={{position: 'absolute', left: 190, top: 1480 + (1 - doc) * 500, width: 700, padding: 36, background: '#F7F3EA', borderRadius: 10, transform: 'rotate(3deg)', boxSizing: 'border-box', fontFamily: sans, boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: serif, fontWeight: 700, fontSize: 38, color: '#111', textAlign: 'center'}}>ACORDO DE DESLIGAMENTO</div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 40, fontSize: 22, color: '#555'}}>
          <div style={{borderTop: '3px solid #333', width: 260, paddingTop: 8}}>Diretor</div>
          <div style={{borderTop: '3px solid #333', width: 260, paddingTop: 8}}>Paula R. Santos</div>
        </div>
      </div>
    </CloseUp>
  );
};

/* ---------- 7. O e-mail: o nome era o meu ---------- */
export const R7Email: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  if (frame < r(M.email)) {
    return <CloseUp who="nar2" id="r7n" expr={mixExpr(EXPR.sad, EXPR.shock, lin(frame, [0, 20], [0, 1]))} look={{x: 0, y: 0.1}} zoom={1.05 + frame * 0.002} />;
  }
  const c = frame - r(M.email);
  const hit = r(M.meu) - 4;
  const sh = shake(frame, hit, 14, 16);
  const z = ease(frame, [r(M.nome), hit], [1, 1.2]);
  return (
    <AbsoluteFill style={{background: '#0B0C14'}}>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 330, transform: `translate(${sh.x}px, ${sh.y}px) scale(${z + c * 0.0006})`, transformOrigin: '50% 25%'}}>
        <Mail hlSubject={lin(frame, [r(M.dispensa), r(M.dispensa) + 8], [0, 1])} hlName={lin(frame, [hit, hit + 6], [0, 1])} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: C.pink, opacity: lin(frame, [hit, hit + 2, hit + 10], [0, 0.5, 0]), mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ---------- 8. "Eles querem me demitir antes do processo." ---------- */
export const R8Decidir: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const dimAt = f(M.decidirEnd - start) - 4;
  return (
    <AbsoluteFill>
      <CloseUp who="nar2" id="r8n" expr={mixExpr(EXPR.tense, EXPR.worried, lin(frame, [0, 40], [0, 1]))} look={{x: Math.sin(frame / 16) * 0.3, y: 0.1}} zoom={1.04 + frame * 0.0025} />
      <AbsoluteFill style={{background: '#05050F', opacity: lin(frame, [dimAt, dur - 1], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- 9. Dilema ---------- */
export const R9Dilema: React.FC<P> = ({start}) => (
  <Dilema label="O HOLERITE · EP. 05" a="Peço pra Paula quebrar o acordo e testemunhar." b="Sigo sozinha, sem testemunha." aT={f(at('A', start) - start)} bT={f(at('B', start) - start)} cT={f(at('Comenta', start) - start)} />
);
