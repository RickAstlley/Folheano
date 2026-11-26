import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Layer} from '../../components/Parallax';
import {EXPR, mixExpr, Person} from '../../components/Characters';
import {ease, f, lin} from '../../lib/anim';
import {M} from '../marks';

export const S2Descoberta: React.FC<{dur: number; start: number}> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (sec: number) => f(sec - start);
  const cam = {
    zoom: ease(frame, [0, dur], [1.02, 1.42], Easing.inOut(Easing.sin)),
    x: ease(frame, [0, dur], [0, -210]),
    y: ease(frame, [0, dur], [0, 60]),
  };
  const nuncaSabe = r(11.2);
  const ve = r(M.s3 - 0.6);
  const arExpr = mixExpr(EXPR.confused, EXPR.neutral, lin(frame, [r(9.3), r(9.9)], [0, 1]));
  const naExpr = mixExpr(mixExpr(EXPR.helpful, EXPR.helpful, 0), EXPR.curious, lin(frame, [ve, ve + 8], [0, 1]));
  const smile = lin(frame, [nuncaSabe, nuncaSabe + 6, nuncaSabe + 30, nuncaSabe + 40], [0, 0.3, 0.3, 0]);
  const glow = 0.6 + 0.4 * lin(frame, [ve, ve + 10], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#141026'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <defs>
            <linearGradient id="w2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2A2342" />
              <stop offset="1" stopColor="#181427" />
            </linearGradient>
            <radialGradient id="lamp2" cx="0.12" cy="0.38" r="0.55">
              <stop offset="0" stopColor="#FFB867" stopOpacity={0.45} />
              <stop offset="1" stopColor="#FFB867" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width={1080} height={1920} fill="url(#w2)" />
          {/* janela à noite */}
          <rect x={700} y={360} width={300} height={420} rx={8} fill="#0B1433" stroke="#3A3352" strokeWidth={18} />
          <circle cx={900} cy={450} r={34} fill="#E9E4D0" opacity={0.85} />
          <path d="M 850 360 L 850 780 M 700 570 L 1000 570" stroke="#3A3352" strokeWidth={12} />
          {/* foto de família na parede */}
          <rect x={320} y={420} width={250} height={190} rx={6} fill="#C9B48A" />
          <rect x={336} y={436} width={218} height={158} fill="#5A6C7A" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx={380 + i * 44} cy={500} r={15} fill="#2C2430" />
              <rect x={364 + i * 44} y={518} width={32} height={60} rx={12} fill="#2C2430" />
            </g>
          ))}
          {/* luminária de pé */}
          <path d="M 120 760 L 120 1300" stroke="#1A1520" strokeWidth={12} />
          <path d="M 60 760 L 180 760 L 150 660 L 90 660 Z" fill="#E8C48A" />
          <rect width={1080} height={1920} fill="url(#lamp2)" />
          <rect y={1560} width={1080} height={360} fill="#1A1220" />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.4}>
        <svg width={1080} height={1920}>
          {/* sofá */}
          <rect x={60} y={1050} width={960} height={330} rx={70} fill="#4E2F36" />
          <rect x={20} y={1200} width={1040} height={330} rx={80} fill="#5E3940" />
          <rect x={20} y={1200} width={1040} height={60} rx={30} fill="#6E454C" />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.62}>
        <svg width={1080} height={1920}>
          <defs>
            <clipPath id="sofaClip2">
              <rect x={0} y={0} width={1080} height={1430} />
            </clipPath>
          </defs>
          <g clipPath="url(#sofaClip2)">
            <g transform="translate(330 800) scale(0.92)">
              <Person
                who="arlindo"
                id="s2a"
                expr={arExpr}
                look={{x: 0.15, y: 0.75}}
                arms={{left: {elbow: [-200, 520], hand: [-30, 560]}, right: {elbow: [200, 530], hand: [40, 600]}}}
                holdPhone="left"
                phoneGlow={glow}
                headTilt={4}
                blinkSeed={2}
              />
            </g>
            <g transform="translate(770 840) scale(0.88) rotate(-7)">
              <Person
                who="narradora"
                id="s2n"
                expr={{...naExpr, smile: naExpr.smile + smile}}
                look={{x: -0.85, y: 0.55}}
                arms={{left: {elbow: [-230, 430], hand: [-400, 470]}, right: {elbow: [190, 520], hand: [90, 640]}}}
                headTilt={-6}
                blinkSeed={5}
              />
            </g>
          </g>
        </svg>
      </Layer>
      {/* luz azul do celular nos rostos */}
      <AbsoluteFill style={{background: `radial-gradient(circle at 34% 46%, rgba(80,140,255,${0.28 * glow}), rgba(0,0,0,0) 28%)`, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};
