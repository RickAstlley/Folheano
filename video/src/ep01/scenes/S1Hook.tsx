import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layer} from '../../components/Parallax';
import {C, sans} from '../../theme';
import {ease, f, lin, rand} from '../../lib/anim';
import {D} from '../marks';

const Ticket: React.FC = () => {
  const nums = ['07', '13', '21', '34', '45', '58'];
  return (
    <g>
      <polygon points="0,0 420,-14 432,250 6,262" fill="#EFE7D4" />
      <polygon points="0,0 210,-7 214,130 4,131" fill="#F7F1E3" opacity={0.6} />
      <polygon points="214,130 432,250 6,262" fill="#D9CFB8" opacity={0.45} />
      <rect x={24} y={20} width={380} height={46} fill="#2E7D4F" opacity={0.85} />
      <text x={214} y={53} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={30} fill="#F7F1E3" letterSpacing={6}>LOTERIA</text>
      {Array.from({length: 30}).map((_, i) => {
        const n = String(i * 2 + 1).padStart(2, '0');
        const x = 44 + (i % 10) * 37;
        const y = 104 + Math.floor(i / 10) * 44;
        return <text key={i} x={x} y={y} fontFamily={sans} fontSize={20} fill="#6F6858">{n}</text>;
      })}
      {nums.map((n, i) => (
        <g key={n}>
          <text x={60 + i * 58} y={232} fontFamily={sans} fontWeight={700} fontSize={26} fill="#3A3428">{n}</text>
          <ellipse cx={75 + i * 58} cy={223} rx={24} ry={19} fill="none" stroke="#B3261E" strokeWidth={3.5} transform={`rotate(${(i % 2) * 8 - 4} ${75 + i * 58} 223)`} />
        </g>
      ))}
      <path d="M 120 -6 L 140 255" stroke="#C9BEA4" strokeWidth={2} opacity={0.6} />
      <path d="M 300 -10 L 288 252" stroke="#C9BEA4" strokeWidth={2} opacity={0.6} />
    </g>
  );
};

export const S1Hook: React.FC<{dur: number; start: number}> = ({dur}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cam = {
    zoom: ease(frame, [0, dur], [1, 1.28], Easing.out(Easing.quad)),
    x: ease(frame, [0, dur], [0, 20]),
    y: ease(frame, [0, dur], [-30, 110]),
    rot: ease(frame, [0, dur], [-1.2, 0.6]),
  };
  const words: {t: string; hi?: boolean; br?: boolean}[] = [
    {t: 'MEU'}, {t: 'PAI'}, {t: 'ESCONDEU', br: true}, {t: '4 MILHÕES', hi: true, br: true}, {t: 'DA'}, {t: 'FAMÍLIA'}, {t: 'INTEIRA.'},
  ];
  const textOut = lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [1, 0]);
  return (
    <AbsoluteFill style={{background: '#0B0B1C'}}>
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <defs>
            <linearGradient id="wall1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1B1A33" />
              <stop offset="1" stopColor="#0E0D1E" />
            </linearGradient>
          </defs>
          <rect width={1080} height={1920} fill="url(#wall1)" />
          {Array.from({length: 7}).map((_, i) => (
            <rect key={i} x={-200 + i * 70} y={180 + i * 95} width={1500} height={34} fill="#FFB347" opacity={0.05} transform="rotate(-14 540 600)" />
          ))}
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.35}>
        <svg width={1080} height={1920}>
          <defs>
            <linearGradient id="wood1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3B2519" />
              <stop offset="1" stopColor="#1E120C" />
            </linearGradient>
            <radialGradient id="pool1" cx="0.5" cy="0.35" r="0.6">
              <stop offset="0" stopColor="#FFC27A" stopOpacity={0.55} />
              <stop offset="1" stopColor="#FFC27A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <polygon points="-300,980 1380,980 1700,1920 -620,1920" fill="url(#wood1)" />
          {Array.from({length: 14}).map((_, i) => (
            <path key={i} d={`M ${-300 + i * 130} 980 L ${-620 + i * 175} 1920`} stroke="#120A06" strokeWidth={3} opacity={0.5} />
          ))}
          <ellipse cx={540} cy={1330} rx={620} ry={360} fill="url(#pool1)" />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.62}>
        <svg width={1080} height={1920}>
          {/* caneca e chaves */}
          <ellipse cx={170} cy={1235} rx={95} ry={26} fill="#000" opacity={0.35} />
          <rect x={95} y={1080} width={150} height={150} rx={18} fill="#6B2F3A" />
          <ellipse cx={170} cy={1082} rx={75} ry={20} fill="#2A120F" />
          <path d="M 245 1110 q 55 10 0 80" fill="none" stroke="#6B2F3A" strokeWidth={18} />
          <g transform="translate(860 1520) rotate(25)">
            <circle r={34} fill="none" stroke="#B9B2A5" strokeWidth={8} />
            <rect x={20} y={-10} width={110} height={22} rx={6} fill="#C9A44A" />
          </g>
          <ellipse cx={555} cy={1468} rx={260} ry={34} fill="#000" opacity={0.4} />
          <g transform="translate(330 1180) rotate(-6)">
            <Ticket />
          </g>
        </svg>
      </Layer>
      <Layer cam={cam} depth={1}>
        <svg width={1080} height={1920}>
          {Array.from({length: 40}).map((_, i) => {
            const x = (rand(i) * 1080 + frame * (0.4 + rand(i + 5))) % 1080;
            const y = (rand(i + 11) * 1700 + frame * 0.6 * (rand(i + 3) - 0.3) + 1920) % 1920;
            return <circle key={i} cx={x} cy={y} r={1.5 + rand(i + 7) * 3} fill="#FFDCA8" opacity={0.15 + rand(i + 2) * 0.35} />;
          })}
        </svg>
      </Layer>
      {/* cone de luz da luminária */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 45% at 50% 8%, rgba(255,190,110,0.22), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />

      {/* Texto do gancho (0 a ~3 s) */}
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 330, opacity: textOut}}>
        <div style={{width: 960, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 118, lineHeight: 1.04, color: C.cream, letterSpacing: -2}}>
          {words.map((w, i) => {
            // Começa já visível no frame 0 (é o quadro que aparece no feed), com um leve assentamento.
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
                    transform: `translateY(${(1 - s) * 40}px) scale(${0.85 + 0.15 * s})`,
                    opacity: s,
                    textShadow: w.hi ? 'none' : '0 8px 30px rgba(0,0,0,0.85)',
                    fontSize: w.hi ? 150 : 118,
                    borderRadius: 10,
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
