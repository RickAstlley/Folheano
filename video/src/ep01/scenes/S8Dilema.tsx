import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LogoMark} from '../../components/Logo';
import {C, sans, serif} from '../../theme';
import {ease, f, lin} from '../../lib/anim';
import {T} from '../marks';

const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;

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
    <div style={{fontFamily: sans, fontWeight: 700, fontSize: 64, lineHeight: 1.12, color: C.cream}}>{text}</div>
  </div>
);

export const S8Dilema: React.FC<{dur: number; start: number}> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (sec: number) => f(sec - start);
  const aT = r(at('A', start));
  const bT = r(at('B', start));
  const cT = r(at('Comenta', start));
  const pa = spring({frame: frame - aT + 2, fps, config: {damping: 16, stiffness: 120}});
  const pb = spring({frame: frame - bT + 2, fps, config: {damping: 16, stiffness: 120}});
  const pc = spring({frame: frame - cT + 2, fps, config: {damping: 12, stiffness: 160}});
  const pulse = 1 + 0.04 * Math.sin((frame - cT) / 5) * lin(frame, [cT, cT + 10], [0, 1]);
  const grow = ease(frame, [0, 18], [0, 1], Easing.out(Easing.back(1.4)));
  const fadeIn = lin(frame, [0, 10], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.navy, opacity: fadeIn}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${30 + Math.sin(frame / 40) * 10}% 35%, ${C.teal}22, transparent 45%), radial-gradient(circle at ${70 + Math.cos(frame / 45) * 10}% 65%, ${C.pink}22, transparent 45%)`,
        }}
      />
      <AbsoluteFill style={{alignItems: 'center'}}>
        <div style={{marginTop: 150, transform: `scale(${0.6 + 0.4 * grow})`}}>
          <LogoMark size={170} grow={grow} />
        </div>
        <div style={{marginTop: 20, fontFamily: sans, fontWeight: 600, fontSize: 34, letterSpacing: 8, color: C.yellow}}>EP. 01 · O SALDO</div>
        <div style={{marginTop: 60, fontFamily: serif, fontWeight: 700, fontSize: 104, color: C.cream}}>O que eu faço?</div>
        <div style={{marginTop: 70, display: 'flex', flexDirection: 'column', gap: 46}}>
          <Card letter="A" text="Conto tudo no almoço." color={C.teal} p={pa} fromLeft />
          <Card letter="B" text="Fico calada e investigo sozinha." color={C.pink} p={pb} fromLeft={false} />
        </div>
        <div
          style={{
            marginTop: 90,
            padding: '26px 64px',
            borderRadius: 999,
            background: C.yellow,
            color: C.navy,
            fontFamily: sans,
            fontWeight: 800,
            fontSize: 66,
            transform: `scale(${pc * pulse})`,
            opacity: pc,
          }}
        >
          COMENTA A OU B
        </div>
        <div style={{marginTop: 34, fontFamily: sans, fontWeight: 500, fontSize: 36, color: 'rgba(255,246,234,0.8)', opacity: pc}}>A mais votada vira o próximo episódio.</div>
        <div style={{position: 'absolute', bottom: 120, fontFamily: sans, fontWeight: 500, fontSize: 30, color: 'rgba(255,246,234,0.5)'}}>história fictícia · episódio novo todo dia às 20h</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
