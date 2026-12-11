import React from 'react';
import {useCurrentFrame} from 'remotion';

/* ---------- Expressões ---------- */

export type Expr = {
  browRaise: number; // -1 (baixa) .. 1 (sobe)
  browAngle: number; // + ponta interna sobe (triste/preocupado), - desce (bravo/sério)
  eyeOpen: number; // 0 fechado .. 1.4 arregalado
  smile: number; // -1 boca pra baixo .. 1 sorriso
  mouthOpen: number; // 0 .. 1
  mouthWidth: number; // 0.6 .. 1.2
};

export const EXPR: Record<string, Expr> = {
  neutral: {browRaise: 0, browAngle: 0, eyeOpen: 1, smile: 0.05, mouthOpen: 0, mouthWidth: 1},
  curious: {browRaise: 0.45, browAngle: 0.1, eyeOpen: 1.08, smile: 0.12, mouthOpen: 0, mouthWidth: 0.95},
  helpful: {browRaise: 0.2, browAngle: 0, eyeOpen: 1, smile: 0.35, mouthOpen: 0.05, mouthWidth: 1},
  confused: {browRaise: 0.15, browAngle: 0.45, eyeOpen: 0.95, smile: -0.1, mouthOpen: 0, mouthWidth: 0.85},
  shock: {browRaise: 1, browAngle: 0.35, eyeOpen: 1.4, smile: -0.25, mouthOpen: 0.65, mouthWidth: 0.7},
  worried: {browRaise: 0.5, browAngle: 0.8, eyeOpen: 1.02, smile: -0.4, mouthOpen: 0.04, mouthWidth: 0.85},
  sad: {browRaise: 0.25, browAngle: 0.9, eyeOpen: 0.72, smile: -0.55, mouthOpen: 0, mouthWidth: 0.85},
  serious: {browRaise: -0.4, browAngle: -0.6, eyeOpen: 0.82, smile: -0.2, mouthOpen: 0, mouthWidth: 0.95},
  tired: {browRaise: 0, browAngle: 0.45, eyeOpen: 0.55, smile: -0.3, mouthOpen: 0.05, mouthWidth: 0.9},
  tense: {browRaise: -0.25, browAngle: -0.35, eyeOpen: 1.12, smile: -0.35, mouthOpen: 0, mouthWidth: 0.78},
  whisper: {browRaise: -0.1, browAngle: 0.35, eyeOpen: 0.85, smile: -0.15, mouthOpen: 0.1, mouthWidth: 0.8},
};

export const mixExpr = (a: Expr, b: Expr, t: number): Expr => {
  const k = Math.max(0, Math.min(1, t));
  const o = {} as Expr;
  (Object.keys(a) as (keyof Expr)[]).forEach((key) => (o[key] = a[key] + (b[key] - a[key]) * k));
  return o;
};

/* ---------- Estilo de cada personagem ---------- */

export type Who = 'narradora' | 'arlindo' | 'cida' | 'leo' | 'nar2' | 'paula' | 'gerente' | 'bia' | 'rafa' | 'noiva' | 'caio' | 'carol' | 'marcelo';

const STYLE: Record<Who, {skin: string; shade: string; hair: string; hairHi: string; brow: string; lip: string; iris: string; cloth: string; clothShade: string}> = {
  narradora: {skin: '#A86A47', shade: '#8A5236', hair: '#2A1A14', hairHi: '#4A2E22', brow: '#24150F', lip: '#7A3B33', iris: '#4A2A18', cloth: '#2F6F6A', clothShade: '#22524E'},
  arlindo: {skin: '#7E4F33', shade: '#633B25', hair: '#9C9A96', hairHi: '#C4C2BD', brow: '#5C5650', lip: '#5E3027', iris: '#2E1C12', cloth: '#22232F', clothShade: '#16161F'},
  cida: {skin: '#B07750', shade: '#8F5C3A', hair: '#2E211B', hairHi: '#7D7069', brow: '#2A1D16', lip: '#844339', iris: '#3E2516', cloth: '#A9566E', clothShade: '#874257'},
  leo: {skin: '#8E5A3A', shade: '#72452B', hair: '#17110E', hairHi: '#2D211B', brow: '#17110E', lip: '#673329', iris: '#2B1A10', cloth: '#B88A2F', clothShade: '#946D22'},
  nar2: {skin: '#6E4129', shade: '#55311E', hair: '#1A110D', hairHi: '#3A2A20', brow: '#140C08', lip: '#6B3027', iris: '#2B1A10', cloth: '#8E7CC3', clothShade: '#6F5FA3'},
  paula: {skin: '#D9A47E', shade: '#BF8862', hair: '#141414', hairHi: '#3A3A3A', brow: '#1C1C1C', lip: '#B4584E', iris: '#3B2A1E', cloth: '#7FB3D5', clothShade: '#5E93B8'},
  gerente: {skin: '#C68C66', shade: '#A8714E', hair: '#4A3427', hairHi: '#7A5A44', brow: '#3B281D', lip: '#8E3B3B', iris: '#3A2618', cloth: '#6E2337', clothShade: '#521A29'},
  bia: {skin: '#C98E6A', shade: '#AD7350', hair: '#5A2E1E', hairHi: '#8A4A30', brow: '#4A2618', lip: '#A0463E', iris: '#4A2C18', cloth: '#E07A5F', clothShade: '#B8604A'},
  noiva: {skin: '#B9805C', shade: '#9A6444', hair: '#3A2216', hairHi: '#6A4430', brow: '#2E1A10', lip: '#9A4A42', iris: '#3E2516', cloth: '#E9E2D6', clothShade: '#CFC6B6'},
  caio: {skin: '#C48A62', shade: '#A46F4A', hair: '#2A1C14', hairHi: '#4A3426', brow: '#23170F', lip: '#7E4236', iris: '#2E1C12', cloth: '#3D5A80', clothShade: '#2E4562'},
  carol: {skin: '#B9805C', shade: '#9A6444', hair: '#8C4A2A', hairHi: '#B8683E', brow: '#4A2A18', lip: '#B0484A', iris: '#3E2516', cloth: '#C46B8A', clothShade: '#A0536F'},
  rafa: {skin: '#9A6648', shade: '#7C4F35', hair: '#151110', hairHi: '#2C2420', brow: '#151110', lip: '#6E3A2E', iris: '#2B1A10', cloth: '#B23A48', clothShade: '#8E2D39'},
  marcelo: {skin: '#E0B08C', shade: '#C4916C', hair: '#6A5A4C', hairHi: '#9A8A7A', brow: '#5A4A3C', lip: '#9A5A4E', iris: '#3A5A7A', cloth: '#A9C8E8', clothShade: '#86A8CC'},
};

/* ---------- Cabeça ---------- */

type HeadProps = {who: Who; expr: Expr; look?: {x: number; y: number}; blink?: number; id: string; light?: number};

export const Head: React.FC<HeadProps> = ({who, expr, look = {x: 0, y: 0}, blink = 0, id, light = 0.5}) => {
  const s = STYLE[who];
  const female = who === 'narradora' || who === 'cida' || who === 'nar2' || who === 'paula' || who === 'gerente' || who === 'bia' || who === 'noiva' || who === 'carol';
  const longHair = who === 'narradora' || who === 'bia' || who === 'noiva';
  const open = Math.max(0.04, expr.eyeOpen * (1 - blink));

  const eye = (cx: number, side: -1 | 1) => {
    const ry = 15 * open;
    const cid = `${id}-eye${side}`;
    return (
      <g key={side}>
        <clipPath id={cid}>
          <ellipse cx={cx} cy={-4} rx={25} ry={ry} />
        </clipPath>
        <ellipse cx={cx} cy={-4} rx={25} ry={ry} fill="#F4EDE4" />
        <g clipPath={`url(#${cid})`}>
          <circle cx={cx + look.x * 9} cy={-4 + look.y * 6} r={12.5} fill={s.iris} />
          <circle cx={cx + look.x * 9} cy={-4 + look.y * 6} r={6.2} fill="#0B0705" />
          <circle cx={cx + look.x * 9 + 4} cy={-8 + look.y * 6} r={3.2} fill="#FFFFFF" opacity={0.9} />
          {/* sombra da pálpebra */}
          <ellipse cx={cx} cy={-4 - ry} rx={27} ry={7} fill={s.shade} opacity={0.35} />
        </g>
        <path d={`M ${cx - 27} ${-4} Q ${cx} ${-4 - ry * 2.1} ${cx + 27} ${-4}`} fill="none" stroke="#1A0F0A" strokeWidth={female ? 5.5 : 4} strokeLinecap="round" />
        {female && <path d={`M ${cx + side * 24} ${-6} l ${side * 9} ${-5}`} stroke="#1A0F0A" strokeWidth={4} strokeLinecap="round" />}
        <path d={`M ${cx - 20} ${-4 + ry + 3} Q ${cx} ${-4 + ry + 8} ${cx + 20} ${-4 + ry + 3}`} fill="none" stroke={s.shade} strokeWidth={2.5} opacity={0.7} />
      </g>
    );
  };

  const brow = (cx: number, side: -1 | 1) => {
    const base = -40 - expr.browRaise * 13;
    const inner = base - expr.browAngle * 11;
    const outer = base + expr.browAngle * 4;
    const xi = cx - side * 26; // ponta interna fica perto do nariz
    const xo = cx + side * 28;
    const thick = who === 'arlindo' ? 10 : female ? 6.5 : 8.5;
    return <path key={`b${side}`} d={`M ${xi} ${inner} Q ${cx} ${Math.min(inner, outer) - 7} ${xo} ${outer}`} fill="none" stroke={s.brow} strokeWidth={thick} strokeLinecap="round" />;
  };

  // Boca
  const mw = 32 * expr.mouthWidth;
  const my = 84;
  const cornerY = my - expr.smile * 11;
  const o = expr.mouthOpen;
  const mouth =
    o < 0.06 ? (
      <path d={`M ${-mw} ${cornerY} Q 0 ${my + expr.smile * 12} ${mw} ${cornerY}`} fill="none" stroke={s.lip} strokeWidth={6} strokeLinecap="round" />
    ) : (
      <g>
        <path d={`M ${-mw} ${cornerY} Q 0 ${my - 6 + expr.smile * 4} ${mw} ${cornerY} Q 0 ${my + 8 + o * 40 + expr.smile * 6} ${-mw} ${cornerY} Z`} fill="#3A1512" stroke={s.lip} strokeWidth={5} strokeLinejoin="round" />
        {o > 0.25 && <rect x={-mw * 0.6} y={my - 4} width={mw * 1.2} height={6 + o * 4} rx={3} fill="#EFE6DA" opacity={0.9} />}
      </g>
    );

  return (
    <g>
      {/* cabelo de trás */}
      {longHair && (
        <path d="M -128 -60 C -150 -170 150 -175 130 -60 C 150 40 160 140 120 215 C 80 240 40 200 20 180 L -20 180 C -40 200 -80 240 -120 215 C -160 140 -150 40 -128 -60 Z" fill={s.hair} />
      )}
      {who === 'cida' && <circle cx={10} cy={-150} r={52} fill={s.hair} />}
      {who === 'nar2' && (
        <g>
          <circle cx={0} cy={-170} r={92} fill={s.hair} />
          {Array.from({length: 14}).map((_, i) => {
            const a = (i / 14) * Math.PI * 2;
            return <circle key={i} cx={Math.cos(a) * 86} cy={-170 + Math.sin(a) * 86} r={20} fill={i % 3 ? s.hair : s.hairHi} />;
          })}
          <rect x={-46} y={-102} width={92} height={18} rx={9} fill="#E0B44C" />
        </g>
      )}
      {who === 'paula' && <path d="M 60 -120 C 150 -150 190 -60 150 60 C 140 100 120 150 96 180 C 120 90 120 0 70 -80 Z" fill={s.hair} />}
      {who === 'carol' && (
        <g>
          <path d="M -134 -60 C -160 -190 160 -190 134 -60 C 150 20 150 110 120 150 L -120 150 C -150 110 -150 20 -134 -60 Z" fill={s.hair} />
          {Array.from({length: 18}).map((_, i) => {
            const a = Math.PI * (0.9 + (i / 17) * 1.2);
            return <circle key={i} cx={Math.cos(a) * 128} cy={-40 + Math.sin(a) * 120} r={30} fill={i % 3 ? s.hair : s.hairHi} />;
          })}
          {[-1, 1].map((sd) => [0, 1, 2].map((k) => <circle key={`${sd}${k}`} cx={sd * (128 - k * 4)} cy={30 + k * 48} r={30 - k * 3} fill={k % 2 ? s.hairHi : s.hair} />))}
        </g>
      )}
      {who === 'gerente' && <path d="M -124 -60 C -146 -170 146 -170 124 -60 C 136 10 132 70 112 100 L -112 100 C -132 70 -136 10 -124 -60 Z" fill={s.hair} />}
      {/* pescoço */}
      <rect x={-36} y={95} width={72} height={110} rx={20} fill={s.shade} />
      {/* orelhas */}
      <ellipse cx={-106} cy={8} rx={17} ry={28} fill={s.shade} />
      <ellipse cx={106} cy={8} rx={17} ry={28} fill={s.shade} />
      {who === 'gerente' && (
        <>
          <circle cx={-108} cy={42} r={9} fill="#F4F0E8" />
          <circle cx={108} cy={42} r={9} fill="#F4F0E8" />
        </>
      )}
      {who === 'carol' && (
        <>
          {[-110, 110].map((x) => (
            <g key={x}>
              <path d={`M ${x} 40 L ${x} 62`} stroke="#D9B45A" strokeWidth={4} />
              <ellipse cx={x} cy={76} rx={11} ry={14} fill="#F6F1E6" stroke="#CFC4AE" strokeWidth={2} />
              <circle cx={x - 3} cy={71} r={3.5} fill="#FFFFFF" />
            </g>
          ))}
        </>
      )}
      {who === 'nar2' && (
        <>
          <circle cx={-110} cy={50} r={20} fill="none" stroke="#E0B44C" strokeWidth={5} />
          <circle cx={110} cy={50} r={20} fill="none" stroke="#E0B44C" strokeWidth={5} />
        </>
      )}
      {(who === 'cida' || who === 'narradora') && (
        <>
          <circle cx={-108} cy={44} r={who === 'cida' ? 13 : 5} fill="none" stroke="#D9B45A" strokeWidth={who === 'cida' ? 4 : 5} />
          <circle cx={108} cy={44} r={who === 'cida' ? 13 : 5} fill="none" stroke="#D9B45A" strokeWidth={who === 'cida' ? 4 : 5} />
        </>
      )}
      {/* rosto */}
      <defs>
        <radialGradient id={`${id}-face`} cx={0.35 + light * 0.3} cy="0.35" r="0.85">
          <stop offset="0.55" stopColor={s.skin} />
          <stop offset="1" stopColor={s.shade} />
        </radialGradient>
      </defs>
      <path d="M -104 -40 C -106 -150 106 -150 104 -40 C 104 58 62 136 0 140 C -62 136 -104 58 -104 -40 Z" fill={`url(#${id}-face)`} />
      {/* bochechas */}
      <ellipse cx={-60} cy={44} rx={22} ry={12} fill="#C0504A" opacity={0.16} />
      <ellipse cx={60} cy={44} rx={22} ry={12} fill="#C0504A" opacity={0.16} />
      {who === 'carol' &&
        [[-62, 30], [-48, 40], [-72, 44], [-56, 54], [62, 30], [48, 40], [72, 44], [56, 54], [-6, 34], [8, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.2} fill="#8A4E2E" opacity={0.55} />)}
      {who === 'caio' && (
        <path d="M -100 10 C -96 100 -50 142 0 144 C 50 142 96 100 100 10 C 90 60 60 92 26 96 Q 0 82 -26 96 C -60 92 -90 60 -100 10 Z" fill={s.hair} opacity={0.42} />
      )}
      {/* rugas do Arlindo */}
      {who === 'arlindo' && (
        <g stroke={s.shade} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.85}>
          <path d="M -46 -78 Q 0 -86 46 -78" />
          <path d="M -36 -64 Q 0 -70 36 -64" />
          <path d="M -34 40 Q -46 64 -40 92" />
          <path d="M 34 40 Q 46 64 40 92" />
          <path d="M -80 0 l -10 -4 M -80 8 l -10 2" />
          <path d="M 80 0 l 10 -4 M 80 8 l 10 2" />
        </g>
      )}
      {eye(-44, -1)}
      {eye(44, 1)}
      {brow(-44, -1)}
      {brow(44, 1)}
      {/* nariz */}
      <path d="M -4 6 Q -14 42 -2 50 Q 10 54 16 46" fill="none" stroke={s.shade} strokeWidth={5} strokeLinecap="round" />
      {mouth}
      {who === 'caio' && <path d="M -40 70 Q -20 60 0 66 Q 20 60 40 70 Q 24 74 0 71 Q -24 74 -40 70 Z" fill={s.hair} opacity={0.6} />}
      {who === 'arlindo' && <path d="M -44 70 Q -22 56 0 64 Q 22 56 44 70 Q 30 78 0 72 Q -30 78 -44 70 Z" fill="#6F6A64" />}
      {/* cabelo da frente */}
      {longHair && (
        <path d="M -112 -40 C -120 -150 40 -175 112 -90 C 120 -70 116 -40 110 -20 C 96 -80 40 -110 -10 -96 C -40 -86 -70 -70 -96 -20 C -104 -10 -110 -20 -112 -40 Z" fill={s.hair} />
      )}
      {longHair && <path d="M -20 -120 C 20 -130 60 -118 90 -92" fill="none" stroke={s.hairHi} strokeWidth={6} strokeLinecap="round" opacity={0.7} />}
      {who === 'noiva' && <rect x={66} y={-112} width={44} height={14} rx={7} transform="rotate(32 88 -105)" fill="#E0C98A" />}
      {who === 'rafa' && (
        <>
          <path d="M -102 10 C -98 112 -50 150 0 152 C 50 150 98 112 102 10 C 92 66 62 98 0 104 C -62 98 -92 66 -102 10 Z" fill={s.hair} opacity={0.9} />
          <path d="M -40 68 Q 0 56 40 68 Q 26 76 0 72 Q -26 76 -40 68 Z" fill={s.hair} />
          <path d="M -108 -34 C -116 -150 116 -150 108 -34 C 100 -84 80 -104 50 -110 C 20 -116 -20 -116 -50 -110 C -80 -104 -100 -84 -108 -34 Z" fill={s.hair} />
        </>
      )}
      {who === 'arlindo' && (
        <>
          <path d="M -108 -30 C -116 -140 116 -140 108 -30 C 100 -70 90 -96 60 -104 C 20 -112 -20 -112 -60 -104 C -90 -96 -100 -70 -108 -30 Z" fill={s.hair} />
          <path d="M -70 -112 Q 0 -126 70 -112" stroke={s.hairHi} strokeWidth={5} fill="none" opacity={0.6} />
        </>
      )}
      {who === 'cida' && (
        <>
          <path d="M -110 -20 C -118 -150 118 -150 110 -20 C 100 -80 60 -110 0 -108 C -60 -110 -100 -80 -110 -20 Z" fill={s.hair} />
          <path d="M 20 -130 Q 60 -122 90 -80" stroke={s.hairHi} strokeWidth={9} fill="none" strokeLinecap="round" />
        </>
      )}
      {who === 'nar2' && (
        <path d="M -108 -30 C -116 -150 116 -150 108 -30 C 100 -80 60 -104 0 -104 C -60 -104 -100 -80 -108 -30 Z" fill={s.hair} />
      )}
      {who === 'paula' && (
        <>
          <path d="M -118 14 C -134 -190 134 -190 118 14 C 112 -40 94 -74 50 -84 C 20 -90 -20 -90 -50 -84 C -94 -74 -112 -40 -118 14 Z" fill={s.hair} />
          <path d="M -30 -140 Q 40 -146 90 -112" stroke={s.hairHi} strokeWidth={6} fill="none" opacity={0.7} />
          <g fill="none" stroke="#2A2A30" strokeWidth={5}>
            <rect x={-80} y={-28} width={72} height={50} rx={16} />
            <rect x={8} y={-28} width={72} height={50} rx={16} />
            <path d="M -8 -8 Q 0 -14 8 -8 M -80 -10 L -104 -16 M 80 -10 L 104 -16" />
          </g>
        </>
      )}
      {who === 'caio' && (
        <>
          <path d="M -114 -6 C -136 -180 136 -186 114 -6 C 106 -66 84 -92 34 -90 C 4 -108 -56 -100 -88 -70 C -100 -54 -110 -32 -114 -6 Z" fill={s.hair} />
          <path d="M -40 -150 Q 20 -158 80 -122" stroke={s.hairHi} strokeWidth={7} fill="none" opacity={0.7} />
        </>
      )}
      {who === 'carol' && (
        <g>
          <path d="M -114 0 C -126 -150 126 -150 114 0 C 100 -60 70 -96 -10 -100 C -50 -80 -86 -50 -114 0 Z" fill={s.hair} />
          {[-80, -40, 0, 40, 80].map((x, i) => <circle key={x} cx={x} cy={-104 + Math.abs(x) * 0.35} r={26} fill={i % 2 ? s.hairHi : s.hair} />)}
        </g>
      )}
      {who === 'noiva' && <path d="M -100 -60 C -80 -120 60 -130 104 -70 C 70 -86 40 -60 10 -78 C -20 -60 -60 -80 -100 -60 Z" fill={s.hair} />}
      {who === 'gerente' && (
        <>
          <path d="M -114 0 C -126 -150 126 -150 114 0 C 100 -60 70 -96 -10 -100 C -50 -80 -86 -50 -114 0 Z" fill={s.hair} />
          <path d="M -40 -118 Q 30 -126 90 -84" stroke={s.hairHi} strokeWidth={7} fill="none" opacity={0.6} />
        </>
      )}
      {who === 'leo' &&
        Array.from({length: 26}).map((_, i) => {
          const a = Math.PI * (0.95 + (i / 25) * 1.1);
          const r = 100 + (i % 3) * 8;
          return <circle key={i} cx={Math.cos(a) * r * 1.02} cy={-50 + Math.sin(a) * r * 0.82} r={26} fill={i % 4 === 0 ? s.hairHi : s.hair} />;
        })}
    </g>
  );
};

/* ---------- Corpo ---------- */

type Pt = [number, number];
type Arm = {elbow: Pt; hand: Pt; sleeve?: string};
export type Pose = 'bust' | 'stand' | 'sit';

const LOWER: Record<Who, {pants: string; pantsShade: string; shoe: 'sneaker' | 'boot' | 'flipflop'; shoeColor: string}> = {
  narradora: {pants: '#2E3E5C', pantsShade: '#232F47', shoe: 'sneaker', shoeColor: '#ECE7DE'},
  arlindo: {pants: '#3A4250', pantsShade: '#2B313C', shoe: 'boot', shoeColor: '#1A1410'},
  cida: {pants: '#3D3346', pantsShade: '#2E2635', shoe: 'flipflop', shoeColor: '#2F8F7A'},
  leo: {pants: '#34486B', pantsShade: '#273752', shoe: 'sneaker', shoeColor: '#C9463D'},
  nar2: {pants: '#22202B', pantsShade: '#16141D', shoe: 'sneaker', shoeColor: '#1C1C22'},
  paula: {pants: '#C9B79C', pantsShade: '#AE9C80', shoe: 'sneaker', shoeColor: '#F2EEE6'},
  gerente: {pants: '#2F2F38', pantsShade: '#22222A', shoe: 'boot', shoeColor: '#141418'},
  bia: {pants: '#4A4E69', pantsShade: '#3A3D54', shoe: 'flipflop', shoeColor: '#E07A5F'},
  noiva: {pants: '#3A3F55', pantsShade: '#2C3042', shoe: 'sneaker', shoeColor: '#ECE7DE'},
  caio: {pants: '#2B2D42', pantsShade: '#1F2032', shoe: 'sneaker', shoeColor: '#F2EEE6'},
  carol: {pants: '#3A2A33', pantsShade: '#2A1E25', shoe: 'boot', shoeColor: '#5A1E2E'},
  rafa: {pants: '#2B2D42', pantsShade: '#1F2032', shoe: 'sneaker', shoeColor: '#F2EEE6'},
  marcelo: {pants: '#C9B48A', pantsShade: '#A8936C', shoe: 'boot', shoeColor: '#5A3A22'},
};

/** Tipo de corpo: largura (x) do tronco/pernas e tamanho da cabeça. */
const BODY: Partial<Record<Who, {w: number; head: number}>> = {
  caio: {w: 1.14, head: 1.0},
  carol: {w: 0.86, head: 1.04},
  noiva: {w: 0.96, head: 1.0},
  marcelo: {w: 1.28, head: 0.96},
};

const Shoe: React.FC<{who: Who; x: number; y: number; side: -1 | 1}> = ({who, x, y, side}) => {
  const l = LOWER[who];
  if (l.shoe === 'flipflop')
    return (
      <g>
        <ellipse cx={x + side * 14} cy={y + 30} rx={74} ry={20} fill={l.shoeColor} />
        <ellipse cx={x + side * 10} cy={y + 14} rx={52} ry={26} fill={STYLE[who].skin} />
        <path d={`M ${x - 20} ${y + 24} L ${x + side * 4} ${y - 4} L ${x + 28} ${y + 24}`} fill="none" stroke={l.shoeColor} strokeWidth={8} />
      </g>
    );
  const h = l.shoe === 'boot' ? 82 : 64;
  return (
    <g>
      <rect x={x - 66 + side * 12} y={y - h + 40} width={132} height={h} rx={30} fill={l.shoeColor} />
      <rect x={x - 70 + side * 12} y={y + 22} width={140} height={20} rx={10} fill={l.shoe === 'boot' ? '#0C0906' : '#BDB6AA'} />
    </g>
  );
};

/** Quadril, pernas e sapatos. Em pé: pés em y≈1440. Sentado (de frente): joelhos em perspectiva, pés em y≈1220. */
export const Legs: React.FC<{who: Who; pose: Pose; walk?: number}> = ({who, pose, walk}) => {
  if (pose === 'bust') return null;
  const l = LOWER[who];
  const hips = <path d="M -168 650 L 168 650 L 160 790 L -160 790 Z" fill={l.pants} />;
  // walk = fase do passo (radianos); cada perna gira no quadril, em oposição
  const swing = (sd: number) => (walk === undefined ? 0 : Math.sin(walk + (sd > 0 ? Math.PI : 0)) * 16);
  if (pose === 'stand')
    return (
      <g>
        {hips}
        {([-1, 1] as const).map((sd) => (
          <g key={sd} transform={`rotate(${swing(sd)} ${sd * 84} 720)`}>
            <path d={`M ${sd * 84} 720 L ${sd * 92} 1080 L ${sd * 90} 1410`} fill="none" stroke={l.pants} strokeWidth={124} strokeLinecap="butt" strokeLinejoin="round" />
            <path d={`M ${sd * 40} 760 L ${sd * 46} 1390`} stroke={l.pantsShade} strokeWidth={6} opacity={0.6} />
            <Shoe who={who} x={sd * 92} y={1410} side={sd} />
          </g>
        ))}
        {who === 'carol' ? (
          <path d="M -176 640 L 176 640 L 250 1010 Q 0 1050 -250 1010 Z" fill={STYLE.carol.cloth} stroke={STYLE.carol.clothShade} strokeWidth={10} />
        ) : (
          <path d="M 0 660 L 0 800" stroke={l.pantsShade} strokeWidth={8} />
        )}
      </g>
    );
  return (
    <g>
      {hips}
      {([-1, 1] as const).map((sd) => (
        <g key={sd}>
          <path d={`M ${sd * 118} 860 L ${sd * 127} 1215`} fill="none" stroke={l.pants} strokeWidth={112} strokeLinecap="butt" />
          <Shoe who={who} x={sd * 128} y={1215} side={sd} />
          <path d={`M ${sd * 82} 720 L ${sd * 116} 850`} fill="none" stroke={l.pants} strokeWidth={146} strokeLinecap="round" />
          <ellipse cx={sd * 118} cy={858} rx={78} ry={64} fill={l.pants} />
          <ellipse cx={sd * 112} cy={846} rx={46} ry={30} fill="#FFFFFF" opacity={0.07} />
        </g>
      ))}
    </g>
  );
};

export type PersonProps = {
  who: Who;
  expr: Expr;
  look?: {x: number; y: number};
  mouth?: number; // abertura extra vinda do áudio
  arms?: {left?: Arm; right?: Arm};
  holdPhone?: 'left' | 'right';
  phoneGlow?: number;
  jacketOpen?: boolean;
  envelope?: boolean;
  apron?: boolean;
  headTilt?: number;
  blinkSeed?: number;
  id: string;
  light?: number;
  pose?: Pose;
  /** fase do passo (radianos) para andar; o corpo sobe e desce junto */
  walk?: number;
  /** semente do balanço parado (respiração e peso), para cada um não mexer igual */
  idleSeed?: number;
};

const shoulderL: Pt = [-150, 250];
const shoulderR: Pt = [150, 250];

const ArmShape: React.FC<{from: Pt; arm: Arm; color: string; skin: string}> = ({from, arm, color, skin}) => (
  <g>
    <path d={`M ${from[0]} ${from[1]} L ${arm.elbow[0]} ${arm.elbow[1]} L ${arm.hand[0]} ${arm.hand[1]}`} fill="none" stroke={arm.sleeve ?? color} strokeWidth={74} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={arm.hand[0]} cy={arm.hand[1]} r={34} fill={skin} />
  </g>
);

export const useBlink = (seed = 0) => {
  const frame = useCurrentFrame();
  const p = (frame + seed * 37) % 104;
  return p >= 102 ? 1 : p >= 100 ? 0.6 : 0;
};

export const Person: React.FC<PersonProps> = (p) => {
  const s = STYLE[p.who];
  const pose = p.pose ?? 'bust';
  const B = pose === 'bust' ? 760 : p.who === 'arlindo' ? 750 : 715; // barra da roupa de cima
  const blink = useBlink(p.blinkSeed ?? 0);
  const expr = {...p.expr, mouthOpen: Math.max(p.expr.mouthOpen, p.mouth ?? 0)};
  const arms = p.arms ?? {};
  const frame = useCurrentFrame();
  const bw = BODY[p.who]?.w ?? 1;
  const seed = p.idleSeed ?? p.blinkSeed ?? 0;
  // respiração e troca de peso: o tronco sobe/desce e a cabeça balança um pouco
  const breathe = Math.sin(frame / 22 + seed) * 4;
  const sway = Math.sin(frame / 41 + seed * 2) * 2.2;
  const bob = p.walk === undefined ? 0 : -Math.abs(Math.sin(p.walk)) * 14;
  const lean = p.walk === undefined ? 0 : Math.sin(p.walk) * 1.5;
  return (
    <g transform={`translate(0 ${bob}) rotate(${lean} 0 1400)`}>
      <g transform={`scale(${bw} 1)`}>
      <Legs who={p.who} pose={pose} walk={p.walk} />
      <g transform={`translate(0 ${breathe * 0.5}) rotate(${sway * 0.3} 0 700)`}>
      {/* tronco */}
      <path d={`M -175 300 C -175 230 -120 205 -60 200 L 60 200 C 120 205 175 230 175 300 L ${pose === 'bust' ? 190 : 180} ${B} L ${pose === 'bust' ? -190 : -180} ${B} Z`} fill={s.cloth} />
      {pose !== 'bust' && <path d={`M -180 ${B - 16} L 180 ${B - 16}`} stroke={s.clothShade} strokeWidth={10} />}
      {p.who === 'arlindo' && (
        <>
          {/* camisa de uniforme por baixo da jaqueta escura */}
          <path d={p.jacketOpen ? `M -70 205 L 70 205 L 60 ${B} L -60 ${B} Z` : 'M -40 205 L 40 205 L 30 420 L -30 420 Z'} fill="#8FA3B8" />
          <path d="M -40 205 L 0 260 L 40 205" fill="#A9BACB" stroke="#6F8296" strokeWidth={3} />
          {p.jacketOpen && (
            <>
              <path d={`M -70 220 L -110 ${B} L -60 ${B} L -30 300 Z`} fill="#5A2230" />
              {p.envelope && (
                <g transform="rotate(-8 -78 420)">
                  <rect x={-112} y={392} width={62} height={44} rx={4} fill="#E9DFC8" />
                  <path d="M -112 392 L -81 414 L -50 392" fill="none" stroke="#B9AE97" strokeWidth={3} />
                </g>
              )}
              <path d={`M -70 220 L -60 ${B} L -30 ${B} L -36 280 Z`} fill={s.clothShade} />
              <path d={`M 70 220 L 60 ${B} L 30 ${B} L 36 280 Z`} fill={s.clothShade} />
            </>
          )}
          <path d="M -60 200 L -100 300 L -60 300 Z M 60 200 L 100 300 L 60 300 Z" fill={s.clothShade} />
        </>
      )}
      {p.who === 'narradora' && (
        <>
          <path d="M -90 205 C -60 260 60 260 90 205" fill="none" stroke={s.clothShade} strokeWidth={22} />
          <path d="M -24 250 L -30 360 M 24 250 L 30 360" stroke="#E8E1D6" strokeWidth={6} strokeLinecap="round" />
        </>
      )}
      {p.who === 'cida' && p.apron && <path d={pose === 'stand' ? 'M -110 330 L 110 330 L 140 1000 L -140 1000 Z' : 'M -110 330 L 110 330 L 130 760 L -130 760 Z'} fill="#D9CDB8" />}
      {p.who === 'leo' && <path d="M -60 202 Q 0 240 60 202" fill="none" stroke={s.clothShade} strokeWidth={14} />}
      {p.who === 'caio' && (
        <g>
          <path d={`M -70 205 L 70 205 L 64 ${B} L -64 ${B} Z`} fill="#EEEAE2" />
          <path d="M -60 204 Q 0 244 60 204" fill="none" stroke="#CFC9BE" strokeWidth={10} />
          <path d={`M -70 210 L -110 290 L -76 330 L -64 ${B} M 70 210 L 110 290 L 76 330 L 64 ${B}`} fill="none" stroke={s.clothShade} strokeWidth={16} strokeLinejoin="round" />
          <rect x={-150} y={430} width={70} height={56} rx={8} fill="none" stroke={s.clothShade} strokeWidth={6} />
          <rect x={80} y={430} width={70} height={56} rx={8} fill="none" stroke={s.clothShade} strokeWidth={6} />
        </g>
      )}
      {p.who === 'marcelo' && (
        <g>
          {/* gola, gravata frouxa e botões da camisa */}
          <path d="M -60 200 L 0 245 L 60 200 L 44 188 L 0 222 L -44 188 Z" fill="#DCE8F4" />
          <path d={`M -12 240 L 12 240 L 22 ${B - 120} L 0 ${B - 90} L -22 ${B - 120} Z`} fill="#7A1E2E" />
          {[330, 430, 530].map((y) => <circle key={y} cx={30} cy={y} r={6} fill="#EAF3FA" />)}
        </g>
      )}
      {p.who === 'carol' && <path d="M -70 205 Q 0 290 70 205" fill={s.skin} stroke={s.clothShade} strokeWidth={8} />}
      {p.who === 'noiva' && <path d="M -90 205 Q 0 270 90 205" fill={s.skin} stroke={s.clothShade} strokeWidth={8} />}
      {p.who === 'nar2' && <path d="M -60 202 L 0 290 L 60 202" fill={s.shade} stroke={s.clothShade} strokeWidth={8} />}
      {p.who === 'paula' && (
        <g>
          <path d="M -60 200 L 0 250 L 60 200 L 40 190 L 0 225 L -40 190 Z" fill="#EAF3FA" />
          {[300, 380, 460, 540, 620].filter((y) => y < B - 20).map((y) => <circle key={y} cx={0} cy={y} r={7} fill="#EAF3FA" />)}
        </g>
      )}
      {p.who === 'gerente' && (
        <g>
          <path d={`M -60 202 L 60 202 L 30 ${B} L -30 ${B} Z`} fill="#F1EEE8" />
          <path d={`M -60 202 L -110 300 L -50 420 L -20 ${B} L -70 ${B} Z M 60 202 L 110 300 L 50 420 L 20 ${B} L 70 ${B} Z`} fill={s.clothShade} />
          <circle cx={0} cy={250} r={8} fill="#E0C27A" />
        </g>
      )}
      {arms.left && <ArmShape from={shoulderL} arm={arms.left} color={s.cloth} skin={s.skin} />}
      {arms.right && <ArmShape from={shoulderR} arm={arms.right} color={s.cloth} skin={s.skin} />}
      {p.holdPhone && (() => {
        const h = (p.holdPhone === 'left' ? arms.left : arms.right)?.hand ?? [0, 400];
        return (
          <g transform={`translate(${h[0]} ${h[1] - 60}) rotate(${p.holdPhone === 'left' ? 12 : -12})`}>
            <rect x={-40} y={-75} width={80} height={150} rx={14} fill="#111" />
            <rect x={-34} y={-66} width={68} height={130} rx={9} fill="#3D7BFF" opacity={0.25 + 0.75 * (p.phoneGlow ?? 0)} />
            <circle cx={0} cy={60} r={34} fill={s.skin} />
          </g>
        );
      })()}
      </g>
      </g>
      <g transform={`translate(0 ${breathe * 0.7}) rotate(${(p.headTilt ?? 0) + sway} 0 120) scale(${BODY[p.who]?.head ?? 1})`}>
        <Head who={p.who} expr={expr} look={p.look} blink={blink} id={p.id} light={p.light} />
      </g>
    </g>
  );
};

/** Pessoa vista de costas e de corpo inteiro (ponto de ônibus). */
export const PersonBack: React.FC<{who: Who; bag?: boolean}> = ({who, bag}) => {
  const s = STYLE[who];
  return (
    <g>
      <Legs who={who} pose="stand" />
      <path d="M -175 300 C -175 230 -120 205 -60 200 L 60 200 C 120 205 175 230 175 300 L 180 750 L -180 750 Z" fill={s.cloth} />
      <path d="M 0 210 L 0 750" stroke={s.clothShade} strokeWidth={6} />
      <rect x={-36} y={95} width={72} height={110} rx={20} fill={s.shade} />
      <ellipse cx={-104} cy={10} rx={16} ry={27} fill={s.shade} />
      <ellipse cx={104} cy={10} rx={16} ry={27} fill={s.shade} />
      <path d="M -104 -40 C -106 -150 106 -150 104 -40 C 104 40 70 100 0 104 C -70 100 -104 40 -104 -40 Z" fill={s.hair} />
      <path d="M -80 -60 Q 0 -110 80 -60" stroke={s.hairHi} strokeWidth={6} fill="none" opacity={0.5} />
      <path d="M 150 250 L 175 520 L 180 640" fill="none" stroke={s.cloth} strokeWidth={74} strokeLinecap="round" />
      <circle cx={180} cy={650} r={34} fill={s.skin} />
      {bag && (
        <g>
          <path d="M 155 640 Q 180 600 205 640" fill="none" stroke="#3B3B3B" strokeWidth={8} />
          <rect x={135} y={640} width={92} height={90} rx={14} fill="#4C6A5C" />
          <rect x={135} y={640} width={92} height={22} rx={10} fill="#3C5649" />
        </g>
      )}
      <path d="M -150 250 L -170 520 L -175 640" fill="none" stroke={s.cloth} strokeWidth={74} strokeLinecap="round" />
      <circle cx={-175} cy={650} r={34} fill={s.skin} />
    </g>
  );
};

export const SKIN = Object.fromEntries(Object.entries(STYLE).map(([k, v]) => [k, v.skin])) as Record<Who, string>;
