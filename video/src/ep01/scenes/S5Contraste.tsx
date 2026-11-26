import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Layer} from '../../components/Parallax';
import {EXPR, Person, PersonBack, SKIN} from '../../components/Characters';
import {ease, f, lin, rand} from '../../lib/anim';
import {M} from '../marks';

const fadeIn = (fr: number, n = 6) => lin(fr, [0, n], [0, 1]);

/** Mãe fazendo faxina num corredor que não é o dela. */
const Cida: React.FC<{fr: number; dur: number}> = ({fr, dur}) => {
  const cam = {zoom: ease(fr, [0, dur], [1.32, 1.06], Easing.out(Easing.quad)), x: ease(fr, [0, dur], [40, 0]), y: ease(fr, [0, dur], [-60, 0])};
  const sweat = lin(fr, [20, 70], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#20242C', opacity: fadeIn(fr)}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#2B3038" />
          <polygon points="0,0 380,520 380,1180 0,1920" fill="#353B45" />
          <polygon points="1080,0 700,520 700,1180 1080,1920" fill="#323842" />
          <rect x={380} y={520} width={320} height={660} fill="#1E2229" />
          <rect x={460} y={600} width={160} height={520} fill="#3A2E28" />
          {/* portas de apartamento */}
          <polygon points="80,560 250,700 250,1300 80,1460" fill="#5C4636" />
          <polygon points="1000,560 830,700 830,1300 1000,1460" fill="#5C4636" />
          <text x={150} y={760} fontFamily="Poppins" fontWeight={700} fontSize={34} fill="#C9B48A" transform="skewY(18)">302</text>
          {/* piso quadriculado em perspectiva */}
          {Array.from({length: 9}).map((_, row) =>
            Array.from({length: 8}).map((__, col) => {
              const y0 = 1180 + Math.pow(row / 9, 1.6) * 740;
              const y1 = 1180 + Math.pow((row + 1) / 9, 1.6) * 740;
              const w0 = 320 + (row / 9) * 760 * 1.4;
              const w1 = 320 + ((row + 1) / 9) * 760 * 1.4;
              const x0a = 540 - w0 / 2 + (w0 / 8) * col;
              const x0b = x0a + w0 / 8;
              const x1a = 540 - w1 / 2 + (w1 / 8) * col;
              const x1b = x1a + w1 / 8;
              return <polygon key={`${row}-${col}`} points={`${x0a},${y0} ${x0b},${y0} ${x1b},${y1} ${x1a},${y1}`} fill={(row + col) % 2 ? '#C8C6BE' : '#8F8D86'} />;
            }),
          )}
          <rect x={430} y={60} width={220} height={26} rx={10} fill="#DDE8F0" opacity={0.85} />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <g transform="translate(560 640) scale(0.74)">
            <ellipse cx={20} cy={1460} rx={360} ry={50} fill="#000" opacity={0.3} />
            {/* rodo/esfregão */}
            <path d="M -220 250 L -330 1440" stroke="#8C6B45" strokeWidth={20} strokeLinecap="round" />
            <ellipse cx={-334} cy={1450} rx={120} ry={34} fill="#D6D2C4" />
            {/* balde */}
            <polygon points="250,1230 480,1230 450,1460 280,1460" fill="#2D6CB5" />
            <ellipse cx={365} cy={1230} rx={115} ry={28} fill="#6FA6D9" />
            <path d="M 255 1230 Q 365 1090 475 1230" fill="none" stroke="#1E3F66" strokeWidth={10} />
            <Person who="cida" id="s5c" expr={EXPR.tired} look={{x: -0.2, y: 0.6}} apron pose="stand" arms={{left: {elbow: [-250, 470], hand: [-230, 300]}, right: {elbow: [210, 520], hand: [120, 640]}}} headTilt={5} blinkSeed={4} />
            <path d="M 70 -60 q 10 22 0 30 q -10 -8 0 -30" fill="#BFE3FF" opacity={sweat} />
          </g>
        </svg>
      </Layer>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(190,220,255,0.12), rgba(0,0,0,0) 40%)'}} />
    </AbsoluteFill>
  );
};

/** Irmão com o caderno fechado: trancou a faculdade. */
const Leo: React.FC<{fr: number; dur: number}> = ({fr, dur}) => {
  const cam = {zoom: ease(fr, [0, dur], [1.0, 1.16]), x: 0, y: ease(fr, [0, dur], [0, 70])};
  return (
    <AbsoluteFill style={{background: '#1A1A2C', opacity: fadeIn(fr)}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#232038" />
          <rect x={120} y={380} width={300} height={400} fill="#3A2F52" opacity={0.7} transform="rotate(-3 270 580)" />
          <circle cx={270} cy={560} r={90} fill="#5E4B7E" opacity={0.6} />
          <rect x={700} y={500} width={260} height={30} fill="#3A3150" />
          <rect x={720} y={420} width={40} height={80} fill="#7A5C3C" />
          <rect x={770} y={440} width={34} height={60} fill="#4C6A8C" />
          <rect x={814} y={410} width={46} height={90} fill="#8C3F4A" />
          <rect y={1500} width={1080} height={420} fill="#17141F" />
          {/* mochila encostada */}
          <rect x={80} y={1240} width={240} height={300} rx={60} fill="#3F5E4E" />
          <rect x={120} y={1330} width={160} height={110} rx={24} fill="#35503F" />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <rect x={240} y={1250} width={800} height={160} rx={40} fill="#4B3A5E" />
          <rect x={240} y={1400} width={800} height={120} fill="#3A2C4A" />
          <g transform="translate(640 700) scale(0.82)">
            <ellipse cx={0} cy={1240} rx={300} ry={40} fill="#000" opacity={0.3} />
            <Person who="leo" id="s5l" expr={EXPR.sad} look={{x: 0.05, y: 0.95}} pose="sit" arms={{left: {elbow: [-200, 560], hand: [-80, 700]}, right: {elbow: [200, 560], hand: [80, 700]}}} headTilt={8} blinkSeed={6} />
            {/* caderno fechado no colo */}
            <g transform="translate(0 700) rotate(-4)">
              <rect x={-150} y={-30} width={300} height={200} rx={10} fill="#C9463D" />
              <rect x={-150} y={-30} width={22} height={200} fill="#9C3029" />
              <text x={10} y={70} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={30} fill="#F3E3D3">CÁLCULO I</text>
            </g>
            <circle cx={-80} cy={690} r={34} fill={SKIN.leo} />
            <circle cx={80} cy={690} r={34} fill={SKIN.leo} />
          </g>
        </svg>
      </Layer>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 75% 20%, rgba(255,190,120,0.18), rgba(0,0,0,0) 50%)'}} />
    </AbsoluteFill>
  );
};

/** Pai no ponto de ônibus de madrugada, e o close no cartão gasto. */
const Onibus: React.FC<{fr: number; dur: number; cardAt: number}> = ({fr, dur, cardAt}) => {
  if (fr < cardAt) {
    const cam = {zoom: ease(fr, [0, cardAt], [1.0, 1.12]), x: ease(fr, [0, cardAt], [0, 30]), y: 0};
    const busX = ease(fr, [24, 70], [1500, -1700], Easing.inOut(Easing.quad));
    return (
      <AbsoluteFill style={{opacity: fadeIn(fr)}}>
        <Layer cam={cam} depth={0}>
          <svg width={1080} height={1920}>
            <defs>
              <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#141B3D" />
                <stop offset="0.55" stopColor="#3A3A6A" />
                <stop offset="0.75" stopColor="#B4664E" />
                <stop offset="1" stopColor="#E3995F" />
              </linearGradient>
            </defs>
            <rect width={1080} height={1920} fill="url(#dawn)" />
            {Array.from({length: 9}).map((_, i) => (
              <rect key={i} x={i * 130 - 20} y={1050 - rand(i) * 380} width={120} height={900} fill="#151629" />
            ))}
            {Array.from({length: 30}).map((_, i) => (
              <rect key={`w${i}`} x={(i % 9) * 130 + 20 + (i % 2) * 40} y={1100 - rand(i % 9) * 380 + Math.floor(i / 9) * 70 + 40} width={22} height={30} fill="#FFC27A" opacity={rand(i + 4) > 0.5 ? 0.7 : 0.1} />
            ))}
            <rect y={1480} width={1080} height={440} fill="#24232E" />
            <rect y={1480} width={1080} height={14} fill="#55515E" />
          </svg>
        </Layer>
        <Layer cam={cam} depth={0.45}>
          <svg width={1080} height={1920}>
            {/* abrigo do ponto */}
            <rect x={120} y={700} width={18} height={800} fill="#5A5F6E" />
            <rect x={880} y={700} width={18} height={800} fill="#5A5F6E" />
            <rect x={100} y={680} width={820} height={40} rx={8} fill="#6D7383" />
            <rect x={860} y={760} width={150} height={90} rx={10} fill="#2E6FB5" />
            <text x={935} y={818} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#FFFFFF">PONTO</text>
          </svg>
        </Layer>
        <Layer cam={cam} depth={0.65}>
          <svg width={1080} height={1920}>
            <ellipse cx={540} cy={1760} rx={200} ry={28} fill="#000" opacity={0.35} />
            <g transform="translate(540 700) scale(0.72)">
              <PersonBack who="arlindo" bag />
            </g>
          </svg>
        </Layer>
        <Layer cam={cam} depth={1} blur={6}>
          <svg width={1080} height={1920}>
            <g transform={`translate(${busX} 900)`}>
              <rect width={1500} height={760} rx={60} fill="#C9C2B0" />
              <rect y={520} width={1500} height={90} fill="#3E7A4F" />
              {Array.from({length: 5}).map((_, i) => (
                <rect key={i} x={60 + i * 285} y={80} width={240} height={300} rx={20} fill="#2A3346" />
              ))}
              <circle cx={40} cy={640} r={50} fill="#FFF3C4" />
            </g>
          </svg>
        </Layer>
      </AbsoluteFill>
    );
  }
  const c = fr - cardAt;
  const zoom = ease(c, [0, dur - cardAt], [1.0, 1.18]);
  const rot = ease(c, [0, dur - cardAt], [-6, -2]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #B0664A 0%, #2A2440 70%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', filter: 'blur(18px)'}}>
        {Array.from({length: 14}).map((_, i) => (
          <circle key={i} cx={rand(i) * 1080} cy={rand(i + 4) * 1200} r={40 + rand(i + 8) * 60} fill="#FFC27A" opacity={0.25} />
        ))}
      </svg>
      <AbsoluteFill style={{transform: `scale(${zoom}) rotate(${rot}deg)`}}>
        <svg width={1080} height={1920}>
          <path d="M -100 1500 L 380 1200" stroke="#22232F" strokeWidth={300} strokeLinecap="round" />
          <g transform="translate(560 1020) rotate(-14)">
            <rect x={-330} y={-210} width={660} height={420} rx={36} fill="#2F6CB0" />
            <rect x={-330} y={-210} width={660} height={420} rx={36} fill="url(#wear)" />
            <defs>
              <linearGradient id="wear" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.18} />
                <stop offset="1" stopColor="#000000" stopOpacity={0.25} />
              </linearGradient>
            </defs>
            <text x={-280} y={-110} fontFamily="Poppins" fontWeight={800} fontSize={46} fill="#EAF2FF">CARTÃO</text>
            <text x={-280} y={-56} fontFamily="Poppins" fontWeight={600} fontSize={34} fill="#CFE0FA">TRANSPORTE</text>
            <rect x={-280} y={20} width={110} height={84} rx={12} fill="#D8B45A" />
            <text x={-280} y={170} fontFamily="Poppins" fontSize={30} fill="#CFE0FA" letterSpacing={4}>•••• 0417</text>
            {Array.from({length: 22}).map((_, i) => (
              <path key={i} d={`M ${-320 + rand(i) * 640} ${-200 + rand(i + 1) * 400} l ${40 + rand(i + 2) * 120} ${(rand(i + 3) - 0.5) * 30}`} stroke="#FFFFFF" strokeWidth={2} opacity={0.35} />
            ))}
            <circle cx={-300} cy={-180} r={50} fill="#5A88C4" opacity={0.6} />
          </g>
          {/* polegar e dedos */}
          <ellipse cx={330} cy={1260} rx={150} ry={95} fill={SKIN.arlindo} transform="rotate(-30 330 1260)" />
          <ellipse cx={820} cy={1120} rx={110} ry={70} fill={SKIN.arlindo} transform="rotate(-20 820 1120)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const S5Contraste: React.FC<{dur: number; start: number}> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const b = f(M.s5b - start);
  const c = f(M.s5c - start);
  const card = f(M.busCard - M.s5c);
  if (frame < b) return <Cida fr={frame} dur={b} />;
  if (frame < c) return <Leo fr={frame - b} dur={c - b} />;
  return <Onibus fr={frame - c} dur={dur - c} cardAt={card} />;
};
