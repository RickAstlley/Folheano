import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {Layer} from '../../components/Parallax';
import {EXPR, Head, mixExpr, Person, SKIN, useBlink} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {C, sans} from '../../theme';
import {ease, f, lin} from '../../lib/anim';
import {M, T} from '../marks';
import {OfficeBack} from '../Office';
import {OfficeScene} from '../three/Office3D';

type P = {dur: number; start: number};

/* ---------- 6. Flashback: o pedido de aumento ---------- */
export const H6Flashback: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const no = r(34.85);
  const shakeHead = frame > no && frame < no + 24 ? Math.sin((frame - no) / 2.2) * 4 : 0;
  const cam = {zoom: ease(frame, [0, dur], [1.08, 1.2]), x: ease(frame, [0, dur], [40, -40]), y: 0};
  const narExpr = mixExpr(EXPR.curious, EXPR.sad, lin(frame, [no, no + 10], [0, 1]));
  return (
    <AbsoluteFill style={{filter: 'sepia(0.45) saturate(0.7) contrast(1.05)'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#3A3346" />
          <rect x={140} y={360} width={360} height={260} fill="#C9B48A" opacity={0.4} />
          <rect x={620} y={340} width={300} height={420} fill="#8FB4D9" opacity={0.6} />
          <rect y={1320} width={1080} height={600} fill="#2E2A36" />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.55}>
        <svg width={1080} height={1920}>
          <g transform="translate(360 720) scale(0.72)">
            <g transform={`rotate(${shakeHead} 0 200)`}>
              <Person who="gerente" id="h6g" pose="sit" expr={EXPR.serious} look={{x: 0.6, y: 0.1}} arms={{left: {elbow: [-200, 520], hand: [-80, 680]}, right: {elbow: [200, 520], hand: [80, 680]}}} blinkSeed={2} />
            </g>
          </g>
          {/* mesa da gerente cobre as pernas dela */}
          <rect x={60} y={1150} width={640} height={50} rx={10} fill="#5A3B2A" />
          <rect x={90} y={1200} width={580} height={420} fill="#4A3022" />
          <rect x={160} y={1080} width={150} height={70} rx={6} fill="#F7F3EA" />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.75}>
        <svg width={1080} height={1920}>
          <ellipse cx={810} cy={1840} rx={240} ry={30} fill="#000" opacity={0.3} />
          <g transform="translate(810 900) scale(0.68)">
            <Person who="nar2" id="h6n" pose="sit" expr={narExpr} look={{x: -0.8, y: 0}} arms={{left: {elbow: [-200, 560], hand: [-80, 700]}, right: {elbow: [200, 560], hand: [80, 700]}}} blinkSeed={5} />
          </g>
        </svg>
      </Layer>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 170}}>
        <div style={{fontFamily: sans, fontWeight: 700, fontSize: 40, letterSpacing: 10, color: C.cream, opacity: 0.85, background: 'rgba(0,0,0,0.35)', padding: '10px 26px', borderRadius: 12}}>MÊS PASSADO</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 7. A assinatura e a data ---------- */
export const H7Assinatura: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const sig = lin(frame, [r(M.assinatura) - 4, r(M.assinatura) + 26], [0, 1]);
  const cal = ease(frame, [r(M.tresDias) - 4, r(M.tresDias) + 10], [0, 1], Easing.out(Easing.back(1.3)));
  const arrow = lin(frame, [r(M.tresDias) + 10, r(M.tresDias) + 30], [0, 1]);
  const pan = ease(frame, [0, r(M.assinatura)], [0, 1]);
  const zoom = 1.05 + pan * 0.15 - cal * 0.12;
  const days = Array.from({length: 31}, (_, i) => i + 1);
  return (
    <AbsoluteFill style={{background: '#14172A'}}>
      <AbsoluteFill style={{transform: `scale(${zoom}) translateY(${(1 - pan) * 160 - 330}px)`}}>
        <svg width={1080} height={1920}>
          <g transform="translate(120 360) rotate(-2)">
            <rect width={840} height={1100} rx={10} fill="#F7F3EA" />
            {Array.from({length: 6}).map((_, i) => (
              <rect key={i} x={50} y={60 + i * 70} width={600 - i * 40} height={20} rx={6} fill="#D8D2C4" />
            ))}
            <rect x={40} y={500} width={760} height={110} rx={12} fill="#FFC93C" opacity={0.6} />
            <text x={70} y={575} fontFamily="Poppins" fontWeight={800} fontSize={56} fill="#111">R$ 7.800,00</text>
            <text x={60} y={720} fontFamily="Poppins" fontWeight={600} fontSize={32} fill="#3A3A3A">APROVADO POR:</text>
            <path
              d="M 80 840 C 120 760 160 900 200 820 C 230 760 250 860 290 800 C 320 760 340 850 380 810 C 420 780 470 830 560 790"
              fill="none"
              stroke="#1B3A8C"
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray={900}
              strokeDashoffset={900 * (1 - sig)}
            />
            <line x1={60} y1={870} x2={640} y2={870} stroke="#3A3A3A" strokeWidth={3} />
            <text x={60} y={915} fontFamily="Poppins" fontSize={30} fill="#3A3A3A">R. Moura · Gerente</text>
            <text x={60} y={1010} fontFamily="Poppins" fontWeight={700} fontSize={40} fill="#B3261E">DATA: 14/10/2026</text>
            <rect x={52} y={970} width={420} height={56} rx={10} fill="none" stroke="#B3261E" strokeWidth={4} opacity={cal} />
          </g>
        </svg>
      </AbsoluteFill>
      {/* calendário: conversa dia 11, aprovação dia 14 */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 140, opacity: cal}}>
        <div style={{transform: `scale(${0.7 + 0.3 * cal})`, width: 760, background: C.cream, borderRadius: 30, padding: 30, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: sans, fontWeight: 800, fontSize: 44, color: C.navy, textAlign: 'center', marginBottom: 14}}>OUTUBRO</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8}}>
            {days.map((d) => {
              const talk = d === 11;
              const appr = d === 14;
              return (
                <div
                  key={d}
                  style={{
                    height: 72,
                    borderRadius: 36,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: sans,
                    fontWeight: talk || appr ? 800 : 500,
                    fontSize: 32,
                    color: talk || appr ? C.navy : '#6A6A7A',
                    background: talk ? C.teal : appr ? C.pink : 'transparent',
                    opacity: appr ? arrow : 1,
                  }}
                >
                  {d}
                </div>
              );
            })}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16, fontFamily: sans, fontWeight: 700, fontSize: 30}}>
            <span style={{color: '#1C8C82'}}>● nossa conversa</span>
            <span style={{color: '#D93A5C', opacity: arrow}}>● aumento dela (+3 dias)</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 8. A Paula chega com dois cafés ---------- */
const Cup: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -40 -60 L 40 -60 L 30 50 L -30 50 Z" fill="#F4F1EA" />
    <rect x={-44} y={-72} width={88} height={18} rx={6} fill="#5A3B2A" />
    <rect x={-42} y={-20} width={84} height={30} fill="#2EC4B6" />
  </g>
);

export const H8Cafes: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const audio = useAudioData(staticFile('holerite01/paula.mp3'));
  const blinkN = useBlink(6);
  const blinkP = useBlink(2);
  const closeP = r(M.paula - 0.15);
  const closeN = r(M.paulaEnd + 0.6);
  const wide2 = r(M.costas - 0.4);

  if (frame >= closeP && frame < closeN) {
    let mouth = 0;
    const local = frame - r(M.paula);
    if (audio && local >= 0) {
      const v = visualizeAudio({fps, frame: local, audioData: audio, numberOfSamples: 32});
      mouth = Math.min(0.6, (v.slice(0, 12).reduce((a, b) => a + b, 0) / 12) * 9);
    }
    const fr = frame - closeP;
    return (
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 20%, #6E8CB0 0%, #22263A 75%)'}}>
        <AbsoluteFill style={{transform: `scale(${1 + fr * 0.002})`}}>
          <svg width={1080} height={1920}>
            <path d="M 60 1920 C 60 1420 300 1260 540 1260 C 780 1260 1020 1420 1020 1920 Z" fill="#7FB3D5" />
            <path d="M 440 1262 L 540 1360 L 640 1262 Z" fill="#EAF3FA" />
            <g transform="translate(540 790) scale(2.7)">
              <Head who="paula" expr={{...EXPR.helpful, smile: 0.75, mouthOpen: Math.max(0.05, mouth)}} look={{x: 0.4, y: 0}} blink={blinkP} id="h8pc" light={0.4} />
            </g>
            <Cup x={300} y={1600} />
            <Cup x={780} y={1620} />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  if (frame >= closeN && frame < wide2) {
    const fr = frame - closeN;
    const forced = {...EXPR.worried, smile: 0.35, browAngle: 0.7};
    return (
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 20%, #5A6E90 0%, #1E2134 75%)'}}>
        <AbsoluteFill style={{transform: `scale(${1.02 + fr * 0.003})`}}>
          <svg width={1080} height={1920}>
            <path d="M 60 1920 C 60 1420 300 1260 540 1260 C 780 1260 1020 1420 1020 1920 Z" fill="#8E7CC3" />
            <path d="M 480 1262 L 540 1350 L 600 1262 Z" fill="#55311E" />
            <g transform="translate(540 790) scale(2.7)">
              <Head who="nar2" expr={forced} look={{x: -0.45, y: 0.05}} blink={blinkN} id="h8nc" light={0.6} />
            </g>
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  // plano aberto: Paula entra pela esquerda; depois a narradora esconde o papel nas costas
  const enter = ease(frame, [0, r(49.7)], [-700, 0], Easing.out(Easing.cubic));
  const hidden = frame >= wide2;
  const cam = {zoom: hidden ? 1.12 : ease(frame, [0, closeP], [1.0, 1.1]), x: hidden ? 60 : 0, y: 0};
  return (
    <AbsoluteFill>
      <Layer cam={cam} depth={0}>
        <OfficeBack />
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <ellipse cx={540} cy={1790} rx={460} ry={36} fill="#000" opacity={0.3} />
          <g transform={`translate(${330 + enter} 760) scale(0.68)`}>
            <Person who="paula" id="h8p" pose="stand" expr={{...EXPR.helpful, smile: 0.7}} look={{x: 0.8, y: 0}} arms={{left: {elbow: [-200, 480], hand: [-120, 440]}, right: {elbow: [200, 480], hand: [140, 430]}}} blinkSeed={1} />
            <Cup x={-120} y={400} />
            <Cup x={140} y={390} />
          </g>
          <g transform="translate(770 770) scale(0.66)">
            <Person
              who="nar2"
              id="h8n"
              pose="stand"
              expr={hidden ? {...EXPR.worried, smile: 0.3} : mixExpr(EXPR.sad, EXPR.shock, lin(frame, [r(48), r(48.4)], [0, 1]))}
              look={{x: -0.8, y: hidden ? 0 : 0.4}}
              arms={hidden ? {left: {elbow: [-200, 480], hand: [-120, 640]}, right: {elbow: [240, 470], hand: [170, 640]}} : {left: {elbow: [-200, 470], hand: [-60, 520]}, right: {elbow: [200, 470], hand: [60, 520]}}}
              blinkSeed={8}
            />
            {!hidden && (
              <g transform="translate(0 470)">
                <rect x={-90} y={-120} width={180} height={230} rx={6} fill="#F7F3EA" />
                <rect x={-90} y={-120} width={180} height={30} rx={6} fill="#1E3A5F" />
                <circle cx={-60} cy={50} r={34} fill={SKIN.nar2} />
                <circle cx={60} cy={50} r={34} fill={SKIN.nar2} />
              </g>
            )}
            {hidden && <rect x={200} y={560} width={60} height={150} rx={4} fill="#F7F3EA" transform="rotate(8 230 635)" />}
          </g>
        </svg>
      </Layer>
    </AbsoluteFill>
  );
};

/* ---------- 9. Escritório vazio (3D) ---------- */
export const H9Decidir: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const dimAt = f(M.decidirEnd - start) - 4;
  return (
    <AbsoluteFill style={{background: '#0D0E18'}}>
      <ThreeCanvas width={1080} height={1920} camera={{fov: 42, position: [0, 1.3, 2.4]}} gl={{antialias: true}}>
        <OfficeScene dur={dur} dimAt={dimAt} />
      </ThreeCanvas>
      <AbsoluteFill style={{background: '#05050F', opacity: lin(frame, [dimAt, dur - 1], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- 10. Dilema ---------- */
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;

export const H10Dilema: React.FC<P> = ({start}) => (
  <Dilema
    label="O HOLERITE · EP. 01"
    a="Pergunto pra Paula, olhando no olho."
    b="Vou direto na gerente e peço o mesmo salário."
    aT={f(at('A', start) - start)}
    bT={f(at('B', start) - start)}
    cT={f(at('Comenta', start) - start)}
  />
);
