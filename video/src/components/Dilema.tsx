import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LogoMark} from './Logo';
import {C, sans, serif} from '../theme';
import {ease, lin} from '../lib/anim';

const Card: React.FC<{letter: string; text: string; color: string; p: number; fromLeft: boolean}> = ({letter, text, color, p, fromLeft}) => (
  <div
    style={{
      width: 920,
      display: 'flex',
      alignItems: 'center',
      gap: 34,
      padding: '38px 44px',
      borderRadius: 40,
      background: 'rgba(255,246,234,0.06)',
      border: `4px solid ${color}`,
      boxShadow: `0 0 60px ${color}44`,
      transform: `translateX(${(1 - p) * (fromLeft ? -1200 : 1200)}px)`,
      opacity: p,
    }}
  >
    <div style={{width: 150, height: 150, borderRadius: 75, background: color, color: C.navy, fontFamily: serif, fontWeight: 700, fontSize: 104, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      {letter}
    </div>
    <div style={{fontFamily: sans, fontWeight: 700, fontSize: 60, lineHeight: 1.12, color: C.cream}}>{text}</div>
  </div>
);

/** Tela final do dilema. `aT`, `bT`, `cT`: frames (relativos à cena) em que A, B e "Comenta" são falados. */
export const Dilema: React.FC<{label: string; a: string; b: string; aT: number; bT: number; cT: number}> = ({label, a, b, aT, bT, cT}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pa = spring({frame: frame - aT + 2, fps, config: {damping: 16, stiffness: 120}});
  const pb = spring({frame: frame - bT + 2, fps, config: {damping: 16, stiffness: 120}});
  const pc = spring({frame: frame - cT + 2, fps, config: {damping: 12, stiffness: 160}});
  const pulse = 1 + 0.04 * Math.sin((frame - cT) / 5) * lin(frame, [cT, cT + 10], [0, 1]);
  const grow = ease(frame, [0, 18], [0, 1], Easing.out(Easing.back(1.4)));
  return (
    <AbsoluteFill style={{background: C.navy, opacity: lin(frame, [0, 10], [0, 1])}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${30 + Math.sin(frame / 40) * 10}% 35%, ${C.teal}22, transparent 45%), radial-gradient(circle at ${70 + Math.cos(frame / 45) * 10}% 65%, ${C.pink}22, transparent 45%)`,
        }}
      />
      <AbsoluteFill style={{alignItems: 'center'}}>
        <div style={{marginTop: 130}}>
          <LogoMark size={200} grow={grow} />
        </div>
        <div style={{marginTop: 20, fontFamily: sans, fontWeight: 600, fontSize: 34, letterSpacing: 8, color: C.yellow}}>{label}</div>
        <div style={{marginTop: 60, fontFamily: serif, fontWeight: 700, fontSize: 104, color: C.cream}}>O que eu faço?</div>
        <div style={{marginTop: 70, display: 'flex', flexDirection: 'column', gap: 46}}>
          <Card letter="A" text={a} color={C.teal} p={pa} fromLeft />
          <Card letter="B" text={b} color={C.pink} p={pb} fromLeft={false} />
        </div>
        <div style={{marginTop: 90, padding: '26px 64px', borderRadius: 999, background: C.yellow, color: C.navy, fontFamily: sans, fontWeight: 800, fontSize: 66, transform: `scale(${pc * pulse})`, opacity: pc}}>
          COMENTA A OU B
        </div>
        <div style={{marginTop: 34, fontFamily: sans, fontWeight: 500, fontSize: 36, color: 'rgba(255,246,234,0.8)', opacity: pc}}>A mais votada vira o próximo episódio.</div>
        <div style={{position: 'absolute', bottom: 120, fontFamily: sans, fontWeight: 500, fontSize: 30, color: 'rgba(255,246,234,0.5)'}}>história fictícia · episódio novo todo dia às 20h</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
