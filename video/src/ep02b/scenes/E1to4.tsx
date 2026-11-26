import {AbsoluteFill, Easing, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layer} from '../../components/Parallax';
import {EXPR, mixExpr, Person, PersonBack, SKIN} from '../../components/Characters';
import {C, sans, serif} from '../../theme';
import {ease, f, lin, rand} from '../../lib/anim';
import {D, M} from '../marks';
import {S3Saldo} from '../../ep01/scenes/S3Saldo';
import {Night, S6Portao} from '../../ep01/scenes/S6Portao';

type P = {dur: number; start: number};

/** Jaqueta escura do pai pendurada, com o forro vinho e o envelope aparecendo. */
const Jacket: React.FC<{open?: number}> = ({open = 1}) => (
  <g>
    <path d="M 0 -60 L -150 40 M 0 -60 L 150 40" stroke="#B9B2A5" strokeWidth={10} fill="none" />
    <path d="M 0 -110 q 30 0 30 30 q 0 22 -30 30" stroke="#B9B2A5" strokeWidth={8} fill="none" />
    <path d="M -230 60 C -230 0 -120 -20 0 -20 C 120 -20 230 0 230 60 L 250 720 L -250 720 Z" fill="#22232F" />
    <path d={`M -40 -10 L ${-40 - 90 * open} 720 L 40 720 L 40 -10 Z`} fill="#5A2230" />
    <g transform={`translate(${-90 - 30 * open} 260) rotate(-8)`}>
      <rect x={-60} y={-40} width={120} height={84} rx={6} fill="#E9DFC8" />
      <path d="M -60 -40 L 0 2 L 60 -40" fill="none" stroke="#B9AE97" strokeWidth={4} />
    </g>
    <path d="M -40 -10 L -120 160 L -60 160 L 0 40 Z M 40 -10 L 120 160 L 60 160 L 0 40 Z" fill="#16161F" />
    <path d="M 40 -10 L 60 720 L 20 720 L 0 40 Z" fill="#16161F" />
    <path d="M -230 60 L -300 640 M 230 60 L 300 640" stroke="#22232F" strokeWidth={90} strokeLinecap="round" />
  </g>
);

/* ---------- 1. Gancho ---------- */
export const E1Hook: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cam = {zoom: ease(frame, [0, dur], [1, 1.22], Easing.out(Easing.quad)), x: ease(frame, [0, dur], [0, 70]), y: ease(frame, [0, dur], [-30, 120])};
  const words: {t: string; hi?: boolean; br?: boolean; small?: boolean}[] = [
    {t: 'ACHEI UM', br: true}, {t: 'ENVELOPE', hi: true, br: true}, {t: 'NO BOLSO'}, {t: 'DO MEU PAI.', br: true}, {t: 'E agora tudo faz menos sentido.', small: true},
  ];
  const out = lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [1, 0]);
  return (
    <AbsoluteFill style={{background: '#0E0D1A'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#1A1828" />
          <rect x={300} y={300} width={480} height={1500} rx={8} fill="#2A2638" />
          <circle cx={700} cy={1080} r={18} fill="#B9A26A" />
        </svg>
      </Layer>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 40% at 50% 60%, rgba(255,190,110,0.25), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <g transform="translate(540 980) scale(1.05)">
            <Jacket />
          </g>
        </svg>
      </Layer>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 280, opacity: out}}>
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
                    fontSize: w.hi ? 150 : w.small ? 60 : 112,
                    fontWeight: w.small ? 600 : 800,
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

/* ---------- 2. Recapitulação rápida (cenas reais do EP01) ---------- */
export const E2Recap: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const half = Math.round(dur * 0.5);
  const flash = lin(frame, [half - 3, half, half + 4], [0, 0.7, 0]);
  const lines = Math.floor(frame / 2) % 2;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'sepia(0.4) saturate(0.65) brightness(0.92) contrast(1.05)'}}>
        <Sequence durationInFrames={half} layout="none">
          {/* o saldo subindo no celular */}
          <Sequence from={-f(0.95)} layout="none">
            <S3Saldo dur={f(17.9 - 12.55)} start={12.55} />
          </Sequence>
        </Sequence>
        <Sequence from={half} layout="none">
          {/* o pai cochichando no portão */}
          <Sequence from={-160} layout="none">
            <S6Portao dur={f(45.89 - 34.74)} start={34.74} />
          </Sequence>
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: `repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent ${lines ? 6 : 5}px)`}} />
      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,15,0.85) 0%, rgba(5,5,15,0) 22%)'}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 150}}>
        <div style={{fontFamily: sans, fontWeight: 800, fontSize: 46, letterSpacing: 10, color: C.navy, background: C.cream, padding: '12px 30px', borderRadius: 12}}>ANTERIORMENTE</div>
        <div style={{marginTop: 14, fontFamily: sans, fontWeight: 600, fontSize: 32, letterSpacing: 6, color: C.cream, opacity: 0.85}}>EP. 01 · O SALDO</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- Portão (mesmo plano do EP01) ---------- */
const GateSet: React.FC<{frame: number}> = ({frame}) => (
  <svg width={1080} height={1920}>
    <rect y={820} width={1080} height={760} fill="#3A3550" />
    <rect y={820} width={1080} height={30} fill="#4A4562" />
    <rect x={140} y={880} width={560} height={700} fill="#0C0E1C" />
    <rect y={1580} width={1080} height={340} fill="#1C1B26" />
    <rect x={950} y={420} width={20} height={1180} fill="#2A2D3D" />
    <path d="M 960 430 Q 960 380 880 380 L 860 380" fill="none" stroke="#2A2D3D" strokeWidth={14} />
    <ellipse cx={860} cy={400} rx={46} ry={16} fill="#FFD27A" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={880 + Math.sin(frame / 7 + i * 2) * 50} cy={560 + Math.cos(frame / 5 + i) * 40} r={4} fill="#FFE9B8" opacity={0.8} />
    ))}
  </svg>
);
const GateBars: React.FC<{openK: number}> = ({openK}) => (
  <svg width={1080} height={1920}>
    <g transform={`translate(140 0) scale(${1 - openK * 0.55} 1)`}>
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={20 + i * 46} y={900} width={12} height={680} fill="#1E2236" />
      ))}
      <rect x={0} y={900} width={560} height={14} fill="#272B42" />
      <rect x={0} y={1250} width={560} height={12} fill="#272B42" />
    </g>
  </svg>
);

/* ---------- 3. Abertura B: calada no almoço, o pai sai mais cedo ---------- */
export const E3AberturaB: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const sob = r(M.sobremesa);
  const gate = r(M.portao);
  const badge = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 150}});
  const badgeOut = lin(frame, [50, 62], [1, 0]);
  const blinkLines = (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 260, opacity: badgeOut}}>
      <div style={{transform: `scale(${badge})`, display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(16,22,48,0.85)', border: `4px solid ${C.pink}`, borderRadius: 28, padding: '22px 36px'}}>
        <span style={{fontFamily: sans, fontWeight: 800, fontSize: 44, color: C.cream, letterSpacing: 2}}>VOCÊS ESCOLHERAM</span>
        <span style={{width: 96, height: 96, borderRadius: 48, background: C.pink, color: C.navy, fontFamily: serif, fontWeight: 700, fontSize: 70, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>B</span>
      </div>
    </AbsoluteFill>
  );

  if (frame >= gate) {
    const g = frame - gate;
    const gd = dur - gate;
    const walk = ease(g, [0, gd], [0, 1], Easing.inOut(Easing.sin));
    const cam = {zoom: ease(g, [0, gd], [1.05, 1.18]), x: 0, y: 0};
    return (
      <AbsoluteFill style={{background: '#070A1C'}}>
        <Layer cam={cam} depth={0}>
          <Night frame={frame} />
        </Layer>
        <Layer cam={cam} depth={0.35}>
          <GateSet frame={frame} />
        </Layer>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 55% 60% at 80% 32%, rgba(255,200,110,0.32), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
        <Layer cam={cam} depth={0.45}>
          <svg width={1080} height={1920}>
            <g transform={`translate(${520 - walk * 260} ${1000 - walk * 40}) scale(${0.52 - walk * 0.14})`}>
              <PersonBack who="arlindo" />
            </g>
          </svg>
        </Layer>
        <Layer cam={cam} depth={0.38}>
          <GateBars openK={lin(g, [0, 12, gd - 10, gd], [0, 1, 1, 0.6])} />
        </Layer>
      </AbsoluteFill>
    );
  }

  const standing = frame >= sob;
  const st = lin(frame, [sob, sob + 10], [0, 1]);
  const cam = {zoom: ease(frame, [0, gate], [1.04, 1.2]), x: ease(frame, [0, gate], [0, -20]), y: 0};
  return (
    <AbsoluteFill style={{background: '#20182A'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#3A2E3C" />
          <rect x={380} y={330} width={320} height={240} rx={6} fill="#C9B48A" opacity={0.5} />
          <rect x={60} y={420} width={220} height={320} fill="#E8D9B0" opacity={0.25} />
          <rect y={1500} width={1080} height={420} fill="#2A1D16" />
        </svg>
      </Layer>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 40% at 50% 20%, rgba(255,201,138,0.3), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <Layer cam={cam} depth={0.55}>
        <svg width={1080} height={1920}>
          <g transform="translate(200 830) scale(0.6)">
            <Person who="cida" id="e3c" pose="sit" expr={standing ? EXPR.worried : EXPR.tired} look={standing ? {x: 0.9, y: -0.3} : {x: 0, y: 0.7}} arms={{left: {elbow: [-200, 520], hand: [-80, 640]}, right: {elbow: [200, 520], hand: [80, 640]}}} blinkSeed={4} />
          </g>
          <g transform={`translate(540 ${800 - st * 150}) scale(0.62)`}>
            <Person
              who="arlindo"
              id="e3a"
              pose={standing ? 'stand' : 'sit'}
              expr={standing ? EXPR.tense : EXPR.serious}
              look={standing ? {x: -0.9, y: 0} : {x: -0.85, y: 0.45}}
              arms={standing ? {left: {elbow: [-200, 470], hand: [-120, 620]}, right: {elbow: [230, 260], hand: [120, 60]}} : {left: {elbow: [-200, 520], hand: [-80, 640]}, right: {elbow: [200, 520], hand: [80, 640]}}}
              blinkSeed={2}
            />
            {standing && <rect x={90} y={-10} width={56} height={110} rx={10} fill="#111" />}
          </g>
          <g transform="translate(880 840) scale(0.58)">
            <Person who="narradora" id="e3n" pose="sit" expr={mixExpr(EXPR.worried, EXPR.tense, standing ? 1 : 0)} look={{x: -0.9, y: standing ? -0.2 : 0}} arms={{left: {elbow: [-200, 520], hand: [-80, 640]}, right: {elbow: [200, 520], hand: [80, 640]}}} blinkSeed={9} />
          </g>
          {/* mesa com a toalha xadrez */}
          <rect x={20} y={1230} width={1040} height={320} fill="#A8423E" />
          {Array.from({length: 13}).map((_, i) => (
            <rect key={i} x={20 + i * 80} y={1230} width={40} height={320} fill="#E9E1D3" opacity={0.55} />
          ))}
          {Array.from({length: 4}).map((_, i) => (
            <rect key={`h${i}`} x={20} y={1230 + i * 80} width={1040} height={40} fill="#E9E1D3" opacity={0.3} />
          ))}
          {[200, 540, 880].map((x) => (
            <ellipse key={x} cx={x} cy={1270} rx={110} ry={26} fill="#F4F1EA" />
          ))}
          <ellipse cx={370} cy={1262} rx={70} ry={30} fill="#7A2E24" />
        </svg>
      </Layer>
      {blinkLines}
    </AbsoluteFill>
  );
};

/* ---------- 4. O varal e a jaqueta ---------- */
export const E4Varal: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const env = r(M.envelope);
  if (frame >= env) {
    // close: a mão tirando o envelope do bolso de dentro
    const e = frame - env;
    const pull = ease(e, [6, 40], [0, 1], Easing.out(Easing.cubic));
    return (
      <AbsoluteFill style={{background: '#16141F'}}>
        <AbsoluteFill style={{transform: `scale(${1 + e * 0.0025})`}}>
          <svg width={1080} height={1920}>
            <rect width={1080} height={1920} fill="#22232F" />
            <path d="M 180 0 L 900 0 L 840 1920 L 240 1920 Z" fill="#5A2230" />
            <path d="M 180 0 L 240 1920" stroke="#16161F" strokeWidth={60} />
            <rect x={300} y={980} width={480} height={320} rx={20} fill="#4A1C28" />
            <g transform={`translate(540 ${1080 - pull * 420}) rotate(${-6 + pull * 4})`}>
              <rect x={-230} y={-150} width={460} height={300} rx={14} fill="#E9DFC8" />
              <path d="M -230 -150 L 0 20 L 230 -150" fill="none" stroke="#B9AE97" strokeWidth={6} />
            </g>
            <rect x={300} y={1180} width={480} height={160} fill="#4A1C28" />
            <circle cx={520 + 40} cy={1080 - pull * 420 + 170} r={110} fill={SKIN.narradora} />
            <path d={`M 560 ${1080 - pull * 420 + 250} L 640 1920`} stroke="#2F6F6A" strokeWidth={200} />
          </svg>
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 30%, rgba(255,200,110,0.18), rgba(0,0,0,0) 60%)', mixBlendMode: 'screen'}} />
      </AbsoluteFill>
    );
  }
  const cam = {zoom: ease(frame, [0, env], [1.0, 1.3]), x: ease(frame, [0, env], [0, 150]), y: ease(frame, [0, env], [0, -60])};
  const sway = (i: number) => Math.sin(frame / 14 + i) * 4;
  return (
    <AbsoluteFill style={{background: '#070A1C'}}>
      <Layer cam={cam} depth={0}>
        <Night frame={frame} />
      </Layer>
      <Layer cam={cam} depth={0.35}>
        <svg width={1080} height={1920}>
          <rect y={900} width={1080} height={700} fill="#2E2A40" />
          <rect y={1580} width={1080} height={340} fill="#1E1C28" />
          <rect x={720} y={1000} width={200} height={300} fill="#FFC27A" opacity={0.35} />
          <line x1={0} y1={760} x2={1080} y2={800} stroke="#CFC8B8" strokeWidth={4} />
          {[90, 260, 420].map((x, i) => (
            <g key={x} transform={`rotate(${sway(i)} ${x} 770)`}>
              <rect x={x - 70} y={770} width={140} height={i === 1 ? 220 : 160} rx={8} fill={['#C9463D', '#E9E1D3', '#3E7A4F'][i]} />
            </g>
          ))}
        </svg>
      </Layer>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 40% at 75% 55%, rgba(255,190,110,0.22), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <ellipse cx={540} cy={1790} rx={420} ry={36} fill="#000" opacity={0.35} />
          <g transform="translate(330 900) scale(0.58)">
            <Person who="cida" id="e4c" pose="stand" expr={EXPR.tired} look={{x: -0.4, y: -0.6}} arms={{left: {elbow: [-220, 200], hand: [-160, -60]}, right: {elbow: [220, 200], hand: [160, -60]}}} blinkSeed={3} />
          </g>
          <g transform="translate(770 920) scale(0.56)">
            <Person who="narradora" id="e4n" pose="stand" expr={mixExpr(EXPR.neutral, EXPR.curious, lin(frame, [env - 30, env], [0, 1]))} look={{x: -0.2, y: 0.7}} arms={{left: {elbow: [-200, 460], hand: [-60, 520]}, right: {elbow: [200, 460], hand: [60, 520]}}} blinkSeed={7} />
            <g transform="translate(0 600) scale(0.55)">
              <Jacket open={0.5} />
            </g>
          </g>
        </svg>
      </Layer>
    </AbsoluteFill>
  );
};
