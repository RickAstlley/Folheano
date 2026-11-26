import {C, serif} from '../theme';

/** Logo F com os ramos A (verde-água) e B (rosa) e o ponto amarelo. */
export const LogoMark: React.FC<{size?: number; grow?: number}> = ({size = 160, grow = 1}) => (
  <svg width={size} height={size} viewBox="0 0 220 240">
    <rect x="10" y="10" width="38" height="222" rx="19" fill={C.cream} />
    <rect x="28" y="24" width={130 * grow} height="38" rx="19" fill={C.teal} />
    <circle cx={28 + 130 * grow + 10} cy="43" r="32" fill={C.teal} opacity={grow} />
    <text x={28 + 130 * grow + 10} y="56" textAnchor="middle" fontFamily={serif} fontWeight={700} fontSize="40" fill={C.navy} opacity={grow}>A</text>
    <rect x="28" y="104" width={86 * grow} height="38" rx="19" fill={C.pink} />
    <circle cx={28 + 86 * grow + 14} cy="123" r="32" fill={C.pink} opacity={grow} />
    <text x={28 + 86 * grow + 14} y="136" textAnchor="middle" fontFamily={serif} fontWeight={700} fontSize="40" fill={C.navy} opacity={grow}>B</text>
    <circle cx="66" cy="216" r="12" fill={C.yellow} />
  </svg>
);
