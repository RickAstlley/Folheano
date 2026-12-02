import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Layer} from '../../components/Parallax';
import {EXPR, mixExpr, Person} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {C, sans, serifItalic} from '../../theme';
import {ease, f, lin, shake} from '../../lib/anim';
import {M, T} from '../marks';

type P = {dur: number; start: number};

const MONTHS = Array.from({length: 36}, (_, i) => {
  const m = ((10 + i) % 12) + 1; // começa em 11/2023
  const y = 2023 + Math.floor((10 + i) / 12);
  return `05/${String(m).padStart(2, '0')}/${y}`;
});

const Slip: React.FC<{date: string; hiValue?: number; hiName?: number}> = ({date, hiValue = 0, hiName = 0}) => (
  <g>
    <rect x={0} y={0} width={760} height={460} rx={12} fill="#F4EEDC" />
    <rect x={0} y={0} width={760} height={80} rx={12} fill="#2F5D50" />
    <text x={34} y={52} fontFamily="Poppins" fontWeight={700} fontSize={30} fill="#F4EEDC" letterSpacing={2}>COMPROVANTE DE DEPÓSITO</text>
    <text x={34} y={130} fontFamily="Poppins" fontSize={24} fill="#6A6458">DATA</text>
    <text x={34} y={166} fontFamily="Poppins" fontWeight={600} fontSize={32} fill="#222">{date}</text>
    <rect x={20} y={196} width={720} height={100} rx={10} fill="#FFC93C" opacity={hiValue} />
    <text x={34} y={232} fontFamily="Poppins" fontSize={24} fill="#6A6458">VALOR</text>
    <text x={34} y={280} fontFamily="Poppins" fontWeight={800} fontSize={48} fill="#111">R$ 8.000,00</text>
    <rect x={20} y={318} width={720} height={110} rx={10} fill="#FF4E72" opacity={hiName * 0.85} />
    <text x={34} y={354} fontFamily="Poppins" fontSize={24} fill={hiName > 0.5 ? '#FFF' : '#6A6458'}>FAVORECIDO</text>
    <text x={34} y={404} fontFamily="Poppins" fontWeight={700} fontSize={38} fill={hiName > 0.5 ? '#FFF' : '#222'}>SÔNIA APARECIDA RIBEIRO</text>
  </g>
);

/* ---------- 5. Os comprovantes ---------- */
export const E5Comprovantes: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const hiV = lin(frame, [r(M.oito), r(M.oito) + 6], [0, 1]);
  const many = lin(frame, [r(M.todoMes), r(M.tresAnos) + 10], [0, 1]);
  const count = Math.round(1 + many * 35);
  const counter = lin(frame, [r(M.tresAnos), r(M.tresAnos) + 8], [0, 1]);
  const hiN = lin(frame, [r(M.nome), r(M.nome) + 6], [0, 1]);
  const sh = shake(frame, r(M.tresAnos) + 2, 10, 10);
  const zoom = ease(frame, [0, dur], [1.0, 1.08]) + ease(frame, [r(M.nome) - 4, r(M.nome) + 14], [0, 0.22]);
  const shown = Math.min(count, 14);
  return (
    <AbsoluteFill style={{background: '#16131F'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,200,120,0.22), rgba(0,0,0,0) 60%)'}} />
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y + hiN * -120}px) scale(${zoom})`}}>
        <svg width={1080} height={1920}>
          {Array.from({length: shown}).map((_, i) => {
            const idx = shown - 1 - i; // a de cima é a mais recente
            const k = i / 14;
            return (
              <g key={i} transform={`translate(${160 + Math.sin(i * 1.7) * 60} ${640 + Math.cos(i * 1.3) * 50 - k * 60}) rotate(${Math.sin(i * 2.3) * 9})`}>
                <Slip date={MONTHS[Math.min(35, count - 1 - idx)] ?? MONTHS[0]} hiValue={i === shown - 1 ? hiV : 0} hiName={i === shown - 1 ? hiN : 0} />
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 200, opacity: counter}}>
        <div style={{transform: `scale(${0.8 + 0.2 * counter})`, fontFamily: sans, fontWeight: 800, fontSize: 120, color: C.yellow, textShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>{count}×</div>
        <div style={{fontFamily: sans, fontWeight: 700, fontSize: 44, color: C.cream, letterSpacing: 4}}>DEPÓSITOS EM 3 ANOS</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 6. O endereço e o bilhete ---------- */
export const E6Bilhete: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const bil = r(M.bilhete);
  if (frame < bil) {
    const flip = ease(frame, [0, 14], [0, 1], Easing.inOut(Easing.cubic));
    const write = lin(frame, [12, 50], [0, 1]);
    return (
      <AbsoluteFill style={{background: '#16131F'}}>
        <AbsoluteFill style={{transform: `scale(${1.05 + frame * 0.002})`}}>
          <svg width={1080} height={1920}>
            <g transform={`translate(540 960) scale(${Math.abs(1 - 2 * flip) || 0.02} 1) rotate(-4)`}>
              <rect x={-380} y={-230} width={760} height={460} rx={12} fill={flip > 0.5 ? '#EFE7D2' : '#F4EEDC'} />
              {flip > 0.5 ? (
                <g>
                  <text x={-320} y={-60} fontFamily={serifItalic} fontStyle="italic" fontWeight={500} fontSize={58} fill="#1B3A8C" opacity={write}>R. das Acácias, 214</text>
                  <text x={-320} y={30} fontFamily={serifItalic} fontStyle="italic" fontWeight={500} fontSize={58} fill="#1B3A8C" opacity={lin(frame, [30, 60], [0, 1])}>Jd. Esperança</text>
                  <path d="M -330 70 Q -100 90 200 60" stroke="#1B3A8C" strokeWidth={4} fill="none" opacity={lin(frame, [50, 70], [0, 1])} />
                </g>
              ) : (
                <rect x={-380} y={-230} width={760} height={80} rx={12} fill="#2F5D50" />
              )}
            </g>
          </svg>
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,200,120,0.18), rgba(0,0,0,0) 60%)'}} />
      </AbsoluteFill>
    );
  }
  // Close de mais de 2 s no bilhete com a letra do pai
  const b = frame - bil;
  const reveal = lin(frame, [r(M.mePerdoa) - 2, r(M.mePerdoa) + 30], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#100E18'}}>
      <AbsoluteFill style={{transform: `scale(${1 + b * 0.0022}) rotate(${-2 + b * 0.01}deg)`}}>
        <svg width={1080} height={1920}>
          <defs>
            <clipPath id="writeClip">
              <rect x={170} y={700} width={740 * reveal} height={400} />
            </clipPath>
          </defs>
          <g transform="rotate(-3 540 960)">
            <rect x={150} y={640} width={780} height={560} rx={8} fill="#F3ECD8" />
            {Array.from({length: 7}).map((_, i) => (
              <line key={i} x1={170} y1={720 + i * 70} x2={910} y2={720 + i * 70} stroke="#BFD0E0" strokeWidth={2} />
            ))}
            <line x1={240} y1={640} x2={240} y2={1200} stroke="#E8A0A0" strokeWidth={2} />
            <g clipPath="url(#writeClip)">
              <text x={265} y={955} fontFamily={serifItalic} fontStyle="italic" fontWeight={500} fontSize={100} fill="#1B2A6B">Me perdoa, Zé.</text>
            </g>
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 45% 50%, rgba(255,190,110,0.25), rgba(0,0,0,0) 55%)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ---------- 7. No quarto, sem entender ---------- */
export const E7Quarto: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const cam = {zoom: ease(frame, [0, dur], [1.3, 1.02], Easing.out(Easing.quad)), x: 0, y: ease(frame, [0, dur], [-80, 0])};
  const dim = lin(frame, [r(63.4), dur - 2], [0, 0.75]);
  return (
    <AbsoluteFill style={{background: '#100E1A'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#1F1C30" />
          <rect x={660} y={380} width={300} height={420} fill="#0B1433" stroke="#2E2A44" strokeWidth={16} />
          <circle cx={860} cy={470} r={30} fill="#E9E4D0" opacity={0.8} />
          <rect y={1520} width={1080} height={400} fill="#16131F" />
        </svg>
      </Layer>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 45% 35% at 30% 55%, rgba(255,190,110,0.25), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <rect x={80} y={1290} width={920} height={170} rx={40} fill="#4B3A5E" />
          <rect x={80} y={1450} width={920} height={110} fill="#3A2C4A" />
          <g transform="translate(540 700) scale(0.8)">
            <Person who="narradora" id="e7n" pose="sit" expr={mixExpr(EXPR.worried, EXPR.sad, lin(frame, [r(63.4), r(64.2)], [0, 1]))} look={{x: -0.2, y: 0.8}} arms={{left: {elbow: [-200, 560], hand: [-90, 700]}, right: {elbow: [200, 560], hand: [90, 700]}}} headTilt={6} blinkSeed={5} />
          </g>
          {/* comprovantes espalhados na cama */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${150 + i * 200} ${1330 + (i % 2) * 30}) rotate(${(i - 1.5) * 12}) scale(0.22)`}>
              <rect width={760} height={460} rx={12} fill="#F4EEDC" />
              <rect width={760} height={80} rx={12} fill="#2F5D50" />
            </g>
          ))}
          <g transform="translate(820 1360) rotate(14) scale(0.25)">
            <rect width={780} height={560} rx={8} fill="#F3ECD8" />
          </g>
        </svg>
      </Layer>
      <AbsoluteFill style={{background: '#05050F', opacity: dim}} />
    </AbsoluteFill>
  );
};

/* ---------- 8. Dilema ---------- */
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;

export const E8Dilema: React.FC<P> = ({start}) => (
  <Dilema
    label="EP. 02 · O ENVELOPE"
    a="Vou atrás dessa Sônia."
    b="Pergunto pra minha mãe quem é ela."
    aT={f(at('A', start) - start)}
    bT={f(at('B', start) - start)}
    cT={f(at('Comenta', start) - start)}
  />
);
