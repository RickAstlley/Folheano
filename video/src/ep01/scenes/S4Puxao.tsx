import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Head, EXPR, mixExpr, useBlink, SKIN} from '../../components/Characters';
import {ease, f, lin, shake} from '../../lib/anim';
import {M} from '../marks';

const PhoneInHand: React.FC<{x: number; y: number; rot: number; skin: string; blur: number}> = ({x, y, rot, skin, blur}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} style={{filter: blur ? `blur(${blur}px)` : undefined}}>
    <rect x={-120} y={-230} width={240} height={460} rx={34} fill="#111118" />
    <rect x={-106} y={-212} width={212} height={424} rx={24} fill="#16275A" />
    <text x={-80} y={-120} fontFamily="Poppins" fontSize={22} fill="rgba(255,255,255,0.7)">Saldo disponível</text>
    <text x={-80} y={-80} fontFamily="Poppins" fontWeight={700} fontSize={30} fill="#FFC93C">R$ 4.200.000,00</text>
    <circle cx={0} cy={200} r={90} fill={skin} />
  </g>
);

export const S4Puxao: React.FC<{dur: number; start: number}> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (sec: number) => f(sec - start);
  const yank = r(M.yank);
  const cut = r(M.rapido - 0.05);
  const blinkN = useBlink(3);
  const blinkA = useBlink(7);

  if (frame < cut) {
    // Close na narradora congelada
    const snap = ease(frame, [yank - 2, yank + 3], [0, 1], Easing.out(Easing.cubic));
    const zoom = ease(frame, [0, yank], [1.0, 1.06]) + snap * 0.12;
    const sh = shake(frame, yank, 12, 18);
    const grab = ease(frame, [yank - 6, yank], [0, 1], Easing.in(Easing.quad));
    const away = ease(frame, [yank, yank + 6], [0, 1], Easing.in(Easing.cubic));
    const handX = -500 + grab * 960 - away * 1300;
    const phoneX = 720 - away * 1300;
    const blur = away > 0 && away < 1 ? 26 : 0;
    const tremble = frame > yank + 6 ? Math.sin(frame * 2.1) * 4 : 0;
    const expr = mixExpr(EXPR.shock, {...EXPR.shock, eyeOpen: 1.45, mouthOpen: 0.75}, snap);
    return (
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #2B2346 0%, #0B0A16 75%)'}}>
        <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})`}}>
          <svg width={1080} height={1920}>
            <g transform="translate(540 760) scale(2.9)">
              <Head who="narradora" expr={expr} look={{x: 0.15, y: 0.55}} blink={frame < yank ? blinkN : 0} id="s4n" />
            </g>
            {/* mão dela, sem o celular depois do puxão */}
            <circle cx={720 + tremble} cy={1700} r={95} fill={SKIN.narradora} />
            {away < 1 && <PhoneInHand x={phoneX} y={1500} rot={-8 - away * 20} skin={SKIN.narradora} blur={blur} />}
            {/* braço do pai (manga escura) entrando pela esquerda */}
            {grab > 0 && away < 1 && (
              <g style={{filter: blur ? `blur(${blur}px)` : undefined}}>
                <path d={`M ${handX - 900} 1640 L ${handX - 60} 1520`} stroke="#22232F" strokeWidth={180} strokeLinecap="round" />
                <circle cx={handX} cy={1510} r={100} fill={SKIN.arlindo} />
              </g>
            )}
          </svg>
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 66% 78%, rgba(80,140,255,0.25), rgba(0,0,0,0) 30%)', opacity: 1 - away}} />
      </AbsoluteFill>
    );
  }
  // Close no pai, tenso, celular apertado no peito
  const fr = frame - cut;
  const zoom = ease(fr, [0, dur - cut], [1.0, 1.12]);
  const look = {x: ease(fr, [0, 10], [0.4, -0.85]), y: 0.15};
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 25%, #3A2A2A 0%, #0D0A10 70%)'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <svg width={1080} height={1920}>
          <path d="M 80 1920 C 80 1450 300 1300 540 1300 C 780 1300 1000 1450 1000 1920 Z" fill="#22232F" />
          <path d="M 440 1300 L 540 1460 L 640 1300 Z" fill="#8FA3B8" />
          <g transform="translate(540 820) scale(2.7)">
            <Head who="arlindo" expr={mixExpr(EXPR.tense, EXPR.serious, lin(fr, [10, 30], [0, 1]))} look={look} blink={blinkA} id="s4a" light={0.8} />
          </g>
          <g transform="translate(560 1640) rotate(-12)">
            <rect x={-110} y={-200} width={220} height={400} rx={30} fill="#111118" />
            <circle cx={-40} cy={60} r={95} fill={SKIN.arlindo} />
            <circle cx={70} cy={40} r={85} fill={SKIN.arlindo} />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(115deg, rgba(255,170,90,0.18), rgba(0,0,0,0) 45%)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};
