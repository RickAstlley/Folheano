import {AbsoluteFill} from 'remotion';
import {EXPR, Person} from './components/Characters';
import {C, sans} from './theme';

const rows: [string, 'narradora' | 'arlindo' | 'cida' | 'leo'][] = [['Narradora', 'narradora'], ['Arlindo', 'arlindo'], ['Cida', 'cida'], ['Léo', 'leo']];
const exprs = ['neutral', 'shock', 'worried', 'serious', 'sad'];

export const Sheet: React.FC = () => (
  <AbsoluteFill style={{background: C.navy}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {rows.map(([, who], r) =>
        exprs.map((e, c) => (
          <g key={`${r}${c}`} transform={`translate(${110 + c * 215} ${200 + r * 460}) scale(0.5)`}>
            <Person who={who} expr={EXPR[e]} id={`s${r}${c}`} jacketOpen={who === 'arlindo' && c === 0} envelope apron={who === 'cida'} />
          </g>
        )),
      )}
      {exprs.map((e, c) => (
        <text key={e} x={110 + c * 215} y={60} fill={C.cream} fontFamily={sans} fontSize={28} textAnchor="middle">{e}</text>
      ))}
    </svg>
  </AbsoluteFill>
);
