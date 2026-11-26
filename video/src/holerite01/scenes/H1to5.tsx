import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Layer} from '../../components/Parallax';
import {EXPR, Head, mixExpr, Person} from '../../components/Characters';
import {C, sans} from '../../theme';
import {ease, f, lin, rand, shake} from '../../lib/anim';
import {D, M} from '../marks';
import {OfficeBack, Payslip} from '../Office';
import {PrinterScene} from '../three/Printer3D';

type P = {dur: number; start: number};

/* ---------- 1. Gancho: dois crachás iguais ---------- */
const Badge: React.FC<{who: 'paula' | 'nar2'; x: number; y: number; rot: number}> = ({who, x, y, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M 120 -260 L 120 -40" stroke="#2EC4B6" strokeWidth={26} />
    <rect x={0} y={-40} width={240} height={340} rx={22} fill="#F4F1EA" />
    <rect x={0} y={-40} width={240} height={70} rx={22} fill="#1E3A5F" />
    <text x={120} y={6} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={26} fill="#F4F1EA">EMPRESA</text>
    <rect x={50} y={50} width={140} height={150} rx={10} fill="#C9D6E2" />
    <g transform="translate(120 140) scale(0.36)">
      <Head who={who} expr={EXPR.neutral} id={`badge-${who}`} />
    </g>
    <rect x={40} y={220} width={160} height={16} rx={6} fill="#B9B2A5" />
    <text x={120} y={272} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={22} fill="#1E3A5F">ANALISTA JR.</text>
  </g>
);

export const H1Hook: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cam = {zoom: ease(frame, [0, dur], [1, 1.25], Easing.out(Easing.quad)), x: 0, y: ease(frame, [0, dur], [-20, 90])};
  const words: {t: string; hi?: boolean; br?: boolean; small?: boolean}[] = [
    {t: 'MINHA'}, {t: 'MELHOR'}, {t: 'AMIGA', br: true}, {t: 'GANHA O'}, {t: 'DOBRO', hi: true}, {t: 'DE MIM.', br: true}, {t: 'PRO MESMO TRABALHO.', small: true},
  ];
  const out = lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [1, 0]);
  return (
    <AbsoluteFill style={{background: '#14172A'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#1B1E33" />
          <rect y={1000} width={1080} height={920} fill="#6B4E3A" />
          {Array.from({length: 10}).map((_, i) => (
            <path key={i} d={`M 0 ${1040 + i * 90} L 1080 ${1020 + i * 92}`} stroke="#5A3F2E" strokeWidth={3} opacity={0.6} />
          ))}
          <ellipse cx={540} cy={1400} rx={640} ry={380} fill="#FFE2B0" opacity={0.18} />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          {/* teclado e canecas */}
          <rect x={120} y={1660} width={840} height={150} rx={18} fill="#2B2D3A" />
          {Array.from({length: 24}).map((_, i) => (
            <rect key={i} x={150 + (i % 12) * 66} y={1685 + Math.floor(i / 12) * 60} width={54} height={44} rx={8} fill="#3C3F50" />
          ))}
          <rect x={70} y={1160} width={120} height={140} rx={16} fill="#2EC4B6" />
          <rect x={890} y={1160} width={120} height={140} rx={16} fill="#2EC4B6" />
          <ellipse cx={540} cy={1600} rx={420} ry={30} fill="#000" opacity={0.25} />
          <Badge who="nar2" x={250} y={1260} rot={-5} />
          <Badge who="paula" x={590} y={1250} rot={4} />
        </svg>
      </Layer>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 300, opacity: out}}>
        <div style={{width: 980, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 112, lineHeight: 1.05, color: C.cream, letterSpacing: -2}}>
          {words.map((w, i) => {
            const s = spring({frame: frame + 14 - i * 2, fps, config: {damping: 14, stiffness: 180}});
            return (
              <span key={i}>
                <span
                  style={{
                    display: 'inline-block',
                    margin: '0 12px',
                    padding: w.hi ? '0 22px' : 0,
                    background: w.hi ? C.yellow : 'transparent',
                    color: w.hi ? C.navy : C.cream,
                    fontSize: w.hi ? 150 : w.small ? 70 : 112,
                    marginTop: w.small ? 18 : 0,
                    borderRadius: 10,
                    transform: `translateY(${(1 - s) * 40}px) scale(${0.85 + 0.15 * s})`,
                    opacity: s,
                    textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.85)',
                  }}
                >
                  {w.t}
                </span>
                {w.br && <br />}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 2. As duas na mesma mesa ---------- */
export const H2Amigas: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const cam = {zoom: ease(frame, [0, dur], [1.05, 1.25]), x: ease(frame, [0, dur], [-90, 90]), y: 40};
  const lunch = lin(frame, [r(12.6), r(13.2)], [0, 1]);
  const laugh = 0.45 + 0.15 * Math.sin(frame / 6);
  const happy = {...EXPR.helpful, smile: laugh, eyeOpen: 0.9};
  return (
    <AbsoluteFill>
      <Layer cam={cam} depth={0}>
        <OfficeBack />
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <ellipse cx={540} cy={1780} rx={520} ry={36} fill="#000" opacity={0.3} />
          {/* cadeiras */}
          {[330, 760].map((x) => (
            <g key={x}>
              <rect x={x - 150} y={760} width={300} height={420} rx={50} fill="#262838" />
              <rect x={x - 12} y={1300} width={24} height={300} fill="#1B1C27" />
            </g>
          ))}
          <g transform="translate(330 760) scale(0.78)">
            <Person who="nar2" id="h2n" pose="sit" expr={happy} look={{x: 0.7, y: 0.1}} arms={{left: {elbow: [-200, 520], hand: [-90, 650]}, right: {elbow: [210, 520], hand: [140, 640]}}} blinkSeed={3} />
          </g>
          <g transform="translate(760 760) scale(0.78)">
            <Person who="paula" id="h2p" pose="sit" expr={{...happy, smile: laugh + 0.1}} look={{x: -0.7, y: 0.1}} arms={{left: {elbow: [-210, 500], hand: [-220 - lunch * 120, 600]}, right: {elbow: [200, 520], hand: [90, 650]}}} blinkSeed={7} />
          </g>
          {/* mesa com pernas finas: dá pra ver as pernas delas */}
          <rect x={60} y={1290} width={960} height={36} rx={10} fill="#E9E4DA" />
          <rect x={90} y={1326} width={18} height={420} fill="#B9B2A5" />
          <rect x={972} y={1326} width={18} height={420} fill="#B9B2A5" />
          {/* monitores e marmita */}
          {/* notebooks baixos, sem cobrir o rosto */}
          {[200, 780].map((x) => (
            <g key={x}>
              <polygon points={`${x - 110},1290 ${x + 110},1290 ${x + 90},1200 ${x - 90},1200`} fill="#2A2D3A" />
              <polygon points={`${x - 84},1282 ${x + 84},1282 ${x + 70},1210 ${x - 70},1210`} fill="#3B5BDB" opacity={0.5} />
            </g>
          ))}
          <g transform={`translate(${560 - lunch * 60} 1230)`}>
            <rect x={-70} y={0} width={140} height={60} rx={12} fill="#E8A33D" />
            <rect x={-74} y={-10} width={148} height={20} rx={8} fill="#C98A2C" />
          </g>
        </svg>
      </Layer>
    </AbsoluteFill>
  );
};

/* ---------- 3. A impressora (3D) ---------- */
export const H3Impressora: React.FC<P> = ({dur, start}) => {
  const paperStart = f(17.9 - start);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #4A5878 0%, #1A1D30 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', filter: 'blur(16px)'}}>
        {Array.from({length: 12}).map((_, i) => (
          <rect key={i} x={rand(i) * 1000} y={200 + rand(i + 4) * 600} width={120} height={300} fill="#BFD3E6" opacity={0.12} />
        ))}
      </svg>
      <ThreeCanvas width={1080} height={1920} camera={{fov: 40, position: [3, 3, 7]}} gl={{antialias: true}}>
        <PrinterScene dur={dur} paperStart={paperStart} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

/* ---------- 4. Os dois holerites ---------- */
export const H4Holerites: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const hi = lin(frame, [r(M.sete), r(M.sete) + 6], [0, 1]);
  const mine = ease(frame, [r(M.meu) - 6, r(M.meu) + 8], [0, 1], Easing.out(Easing.cubic));
  const sh = shake(frame, r(M.sete) + 4, 12, 12);
  const zoom = ease(frame, [0, r(M.sete)], [1, 1.12]) - mine * 0.1;
  return (
    <AbsoluteFill style={{background: '#14172A'}}>
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})`}}>
        <svg width={1080} height={1920}>
          <g transform={`translate(${130 - mine * 90} ${170 - mine * 120}) rotate(${-3 - mine * 3})`}>
            <Payslip name="PAULA R. SANTOS" value="R$ 7.800,00" highlight={hi} />
          </g>
          <g transform={`translate(${130 + (1 - mine) * 1100 + 60} ${830}) rotate(4)`} opacity={mine}>
            <Payslip name="" value="R$ 3.900,00" highlight={mine} color="#FF4E72" />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#FFE7A8', opacity: lin(frame, [r(M.sete) + 3, r(M.sete) + 5, r(M.sete) + 12], [0, 0.3, 0]), mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ---------- 5. Parada no corredor ---------- */
export const H5Corredor: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const cam = {zoom: ease(frame, [0, dur], [1.0, 1.18]), x: 0, y: ease(frame, [0, dur], [0, -60])};
  return (
    <AbsoluteFill style={{background: '#20232F'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#262A38" />
          <polygon points="0,0 360,560 360,1240 0,1920" fill="#9FB4C8" opacity={0.25} />
          <polygon points="1080,0 720,560 720,1240 1080,1920" fill="#9FB4C8" opacity={0.25} />
          {[0.25, 0.55].map((k, i) => (
            <g key={i}>
              <line x1={k * 360} y1={k * 560} x2={k * 360} y2={1920 - k * 680} stroke="#5D6A80" strokeWidth={6} />
              <line x1={1080 - k * 360} y1={k * 560} x2={1080 - k * 360} y2={1920 - k * 680} stroke="#5D6A80" strokeWidth={6} />
            </g>
          ))}
          <rect x={360} y={560} width={360} height={680} fill="#1C1F2B" />
          <polygon points="0,1920 360,1240 720,1240 1080,1920" fill="#4A4858" />
          <rect x={470} y={80} width={140} height={24} rx={10} fill="#EEF3F8" opacity={0.85} />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <ellipse cx={540} cy={1770} rx={220} ry={30} fill="#000" opacity={0.35} />
          <g transform="translate(540 700) scale(0.74)">
            <Person who="nar2" id="h5n" pose="stand" expr={mixExpr(EXPR.shock, EXPR.sad, lin(frame, [20, 60], [0, 1]))} look={{x: 0, y: 0.8}} arms={{left: {elbow: [-200, 470], hand: [-60, 520]}, right: {elbow: [200, 470], hand: [60, 520]}}} blinkSeed={4} />
            <g transform="translate(0 470) rotate(-2)">
              <rect x={-90} y={-120} width={180} height={230} rx={6} fill="#F7F3EA" />
              <rect x={-90} y={-120} width={180} height={30} rx={6} fill="#1E3A5F" />
              <rect x={-70} y={50} width={140} height={30} rx={6} fill="#FFC93C" />
            </g>
            <circle cx={-60} cy={520} r={34} fill="#6E4129" />
            <circle cx={60} cy={520} r={34} fill="#6E4129" />
          </g>
        </svg>
      </Layer>
    </AbsoluteFill>
  );
};
