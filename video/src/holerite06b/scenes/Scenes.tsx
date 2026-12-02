import React from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {EXPR, mixExpr} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {useMouth} from '../../components/LipSync';
import {SAFE} from '../../components/SafeZone';
import {C, sans, serif} from '../../theme';
import {f, lin, shake} from '../../lib/anim';
import {D, M, T} from '../marks';
import {M as M5} from '../../holerite05a/marks';
import {CloseUp, HookText} from '../../holerite03a/scenes/Scenes';
import {Parking, Q4Diretor, Q7Celular, Rec, Recorder} from '../../holerite05a/scenes/Scenes';

type P = {dur: number; start: number};
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;

/** Leitor de crachá da portaria: acesso negado. */
const Catraca: React.FC<{denied: number; card: number}> = ({denied, card}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #1B1E2A, #0D0F16)'}}>
    <div style={{position: 'absolute', left: 540 - 230, top: 330, width: 460, height: 700, borderRadius: 40, background: '#2A2E3B', border: '10px solid #3A3F4F', boxShadow: '0 40px 90px rgba(0,0,0,0.6)'}}>
      <div style={{margin: '60px auto 0', width: 340, height: 200, borderRadius: 20, background: denied ? `rgba(229,72,77,${0.25 + 0.75 * denied})` : '#14202A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: sans, color: C.cream, boxShadow: denied ? `0 0 ${80 * denied}px rgba(229,72,77,0.8)` : 'none'}}>
        <div style={{fontSize: 90, fontWeight: 800, lineHeight: 1}}>{denied ? '✕' : '•'}</div>
        <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 1, marginTop: 8, whiteSpace: 'nowrap', opacity: denied}}>ACESSO NEGADO</div>
      </div>
      <div style={{margin: '70px auto 0', width: 220, height: 220, borderRadius: 110, border: '8px solid #4A5063', background: '#22252F'}} />
    </div>
    <div style={{position: 'absolute', left: 540 - 110, top: 1200 - card * 420, width: 220, height: 300, borderRadius: 18, background: '#F4F1EA', transform: `rotate(${-8 + card * 8}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
      <div style={{height: 64, background: '#1E3A5F', borderRadius: '18px 18px 0 0'}} />
      <div style={{width: 100, height: 100, borderRadius: 50, background: '#7A4E35', margin: '24px auto 0'}} />
      <div style={{width: 140, height: 16, background: '#B9B2A5', margin: '24px auto 0', borderRadius: 6}} />
    </div>
  </AbsoluteFill>
);

/* ---------- 1. Gancho: fora do carro, gravação no bolso / crachá negado ---------- */
export const T1Hook: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const c0 = f(M.cracha);
  if (frame >= c0) {
    const c = frame - c0;
    const no = f(at('abria', 0)) - c0;
    const sh = shake(c, no, 12, 14);
    return (
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${1 + c * 0.0015})`}}>
        <Catraca denied={lin(c, [no, no + 4], [0, 1])} card={lin(c, [0, no], [0, 1])} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1.05 + frame * 0.0015})`, filter: `brightness(${lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [0.45, 1])})`}}>
        <Parking lights={0} dim={0.15} />
      </AbsoluteFill>
      <Rec secs={190 + frame / 30} />
      <HookText end={D.hookTextEnd} words={[{t: 'SAÍ DO CARRO', br: true}, {t: 'COM A', br: true}, {t: 'GRAVAÇÃO', hi: true}]} />
    </AbsoluteFill>
  );
};

/* ---------- 2. Anteriormente (cenas do EP05-A) ---------- */
export const T2Recap: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const half = Math.round(dur * 0.5);
  const flash = lin(frame, [half - 3, half, half + 4], [0, 0.7, 0]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'sepia(0.4) saturate(0.65) brightness(0.92) contrast(1.05)'}}>
        <Sequence durationInFrames={half} layout="none">
          <Sequence from={-f(M5.assine - M5.d1)} layout="none">
            <Q4Diretor dur={f(M5.n3 - M5.d1)} start={M5.d1} />
          </Sequence>
        </Sequence>
        <Sequence from={half} layout="none">
          <Sequence from={-f(M5.foto - M5.n4)} layout="none">
            <Q7Celular dur={f(M5.n5 - M5.n4)} start={M5.n4} />
          </Sequence>
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,15,0.85) 0%, rgba(5,5,15,0) 22%)'}} />
      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top - 60}}>
        <div style={{fontFamily: sans, fontWeight: 800, fontSize: 46, letterSpacing: 10, color: C.navy, background: C.cream, padding: '12px 30px', borderRadius: 12}}>ANTERIORMENTE</div>
        <div style={{marginTop: 14, fontFamily: sans, fontWeight: 600, fontSize: 32, letterSpacing: 6, color: C.cream, opacity: 0.85}}>O HOLERITE · EP. 05</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. Abertura B: "não" e a advogada ---------- */
export const T3AberturaB: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const badge = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 150}});
  const badgeOut = lin(frame, [70, 82], [1, 0]);
  if (frame >= r(M.oito)) {
    const c = frame - r(M.oito);
    const s1 = spring({frame: c - 4, fps, config: {damping: 14, stiffness: 140}});
    return (
      <AbsoluteFill style={{background: '#2A2620'}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, rgba(255,230,190,0.28), rgba(0,0,0,0.7) 80%)'}} />
        <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 20, opacity: s1}}>
          <div style={{background: '#C9A66B', color: '#2A1E10', fontFamily: serif, fontWeight: 700, fontSize: 50, padding: '18px 40px', borderRadius: 8, letterSpacing: 3, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>ADVOCACIA TRABALHISTA</div>
        </AbsoluteFill>
        <AbsoluteFill style={{transform: `translateY(${120 + (1 - s1) * 600}px) scale(0.72)`}}>
          <Recorder secs={c / 30} level={0.35} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const no = spring({frame: frame - r(M.nao), fps, config: {damping: 8, stiffness: 240}});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1 + frame * 0.0012})`}}>
        <Parking lights={0.15} dim={0.1} />
      </AbsoluteFill>
      <Rec secs={180 + frame / 30} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 520, opacity: no * lin(frame, [r(M.oito) - 8, r(M.oito)], [1, 0])}}>
        <div style={{transform: `scale(${2.2 - 1.2 * no}) rotate(-6deg)`, fontFamily: serif, fontWeight: 700, fontSize: 200, color: C.pink, textShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>“NÃO.”</div>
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

/* ---------- 4. A advogada: "essa gravação é ouro" ---------- */
export const T4Advogada: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = useMouth('holerite06b/a1.mp3', frame, 0);
  const a = spring({frame: frame - 30, fps, config: {damping: 10, stiffness: 200}});
  return (
    <CloseUp who="cida" id="t4a" expr={{...EXPR.serious, eyeOpen: 0.95, smile: 0.1}} look={{x: 0.2, y: 0}} mouth={m} zoom={1.02 + frame * 0.0015}>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top - 40}}>
        <div style={{opacity: a, transform: `scale(${0.8 + 0.2 * a})`, display: 'flex', alignItems: 'center', gap: 14, fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream, background: 'rgba(18,18,43,0.85)', border: `4px solid ${C.yellow}`, borderRadius: 18, padding: '10px 24px'}}>
          <span style={{color: C.yellow}}>★</span>GRAVAÇÃO
        </div>
      </AbsoluteFill>
    </CloseUp>
  );
};

/* ---------- 5. A portaria: crachá negado e a Moura esperando ---------- */
export const T5Portaria: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  if (frame >= r(M.moura)) {
    const c = frame - r(M.moura);
    return <CloseUp who="gerente" id="t5g" expr={{...EXPR.serious, smile: 0.1, eyeOpen: 0.8}} look={{x: 0, y: 0}} zoom={1.12 - Math.min(c, 30) * 0.003} light="#7A2E3E" />;
  }
  if (frame >= r(M.passou) - 20) {
    const c = frame - (r(M.passou) - 20);
    const no = r(at('passou', M.passou)) - (r(M.passou) - 20);
    const sh = shake(c, no, 10, 12);
    return (
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px)`}}>
        <Catraca denied={lin(c, [no, no + 4], [0, 1])} card={lin(c, [0, no], [0, 1])} />
      </AbsoluteFill>
    );
  }
  return <CloseUp who="nar2" id="t5n" expr={mixExpr(EXPR.neutral, EXPR.worried, lin(frame, [0, 40], [0, 1]))} look={{x: 0.2, y: 0}} zoom={1.04 + frame * 0.002} />;
};

/* ---------- 6. Moura: "você vai ser processada" ---------- */
export const T6Moura: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const m = useMouth('holerite06b/g1.mp3', frame, 0);
  return <CloseUp who="gerente" id="t6g" expr={{...EXPR.serious, smile: 0.2, eyeOpen: 0.75}} look={{x: 0, y: 0}} mouth={m} zoom={1.03 + frame * 0.002} light="#7A2E3E" />;
};

/** Selo sobre o gravador tocando a gravação. */
const Playback: React.FC<{label: string; color: string}> = ({label, color}) => (
  <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top - 40}}>
    <div style={{fontFamily: sans, fontWeight: 800, fontSize: 38, letterSpacing: 3, color: C.cream, background: 'rgba(18,18,43,0.85)', border: `4px solid ${color}`, borderRadius: 16, padding: '10px 24px'}}>{label}</div>
  </AbsoluteFill>
);

/* ---------- 7. O fim da gravação ---------- */
export const T7Fim: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  if (frame < r(M.fim)) {
    return <CloseUp who="nar2" id="t7n" expr={{...EXPR.whisper, smile: 0.1}} look={{x: -0.3, y: 0}} zoom={1.06 + frame * 0.002} />;
  }
  const c = frame - r(M.fim);
  const ring = frame >= r(M.tocou) ? Math.sin(c * 3) * 8 * ((frame - r(M.tocou)) % 24 < 14 ? 1 : 0) : 0;
  return (
    <AbsoluteFill style={{background: '#0B0C12'}}>
      <AbsoluteFill style={{transform: `translateX(${ring}px) scale(${1 + c * 0.001})`}}>
        <Recorder secs={38 + c / 30} level={0.12} />
      </AbsoluteFill>
      <Playback label="▶ FIM DA GRAVAÇÃO" color={C.yellow} />
    </AbsoluteFill>
  );
};

/* ---------- 8. A voz do diretor na gravação ---------- */
export const T8Audio: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const m = useMouth('holerite06b/d1.mp3', frame, 0);
  return (
    <AbsoluteFill style={{background: '#0B0C12'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(255,79,139,${0.12 + m * 0.3}), transparent 65%)`}} />
      <AbsoluteFill style={{transform: `scale(${1.08 + frame * 0.0015})`}}>
        <Recorder secs={44 + frame / 30} level={Math.min(1, m * 4)} />
      </AbsoluteFill>
      <Playback label="DIRETOR → “AMOR”" color={C.pink} />
    </AbsoluteFill>
  );
};

/* ---------- 9. Decidir ---------- */
export const T9Decidir: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const dimAt = f(M.decidirEnd - start) - 4;
  return (
    <AbsoluteFill>
      <CloseUp who="nar2" id="t9n" expr={mixExpr(EXPR.shock, EXPR.tense, lin(frame, [0, 30], [0, 1]))} look={{x: 0.3, y: 0.1}} zoom={1.04 + frame * 0.0025} />
      <AbsoluteFill style={{background: '#05050F', opacity: lin(frame, [dimAt, dur - 1], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- 10. Dilema ---------- */
export const T10Dilema: React.FC<P> = ({start}) => (
  <Dilema label="O HOLERITE · EP. 06" a="Mostro o áudio pra Moura, agora, na portaria." b="Fico calada e entrego tudo na justiça." aT={f(at('A', start) - start)} bT={f(at('B', start) - start)} cT={f(at('Comenta', start) - start)} />
);
