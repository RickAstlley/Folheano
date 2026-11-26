import {rand} from '../lib/anim';

/** Fundo de escritório aberto, de manhã: janelões, prédios, luminárias e plantas. */
export const OfficeBack: React.FC<{tint?: string}> = ({tint = '#2A2E44'}) => (
  <svg width={1080} height={1920}>
    <defs>
      <linearGradient id="ofSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8FB4D9" />
        <stop offset="1" stopColor="#DCE7EE" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill={tint} />
    <rect x={60} y={300} width={960} height={720} fill="url(#ofSky)" />
    {Array.from({length: 8}).map((_, i) => (
      <rect key={i} x={60 + i * 125} y={560 - rand(i) * 220} width={110} height={500} fill="#5C6E86" opacity={0.75} />
    ))}
    {Array.from({length: 5}).map((_, i) => (
      <rect key={`f${i}`} x={60 + i * 240} y={300} width={16} height={720} fill="#1E2134" />
    ))}
    <rect x={60} y={300} width={960} height={16} fill="#1E2134" />
    <rect x={60} y={1010} width={960} height={20} fill="#1E2134" />
    {[200, 540, 880].map((x) => (
      <rect key={x} x={x - 140} y={150} width={280} height={30} rx={12} fill="#F2F6FA" opacity={0.85} />
    ))}
    <rect y={1300} width={1080} height={620} fill="#3B3A4A" />
    <path d="M 0 1300 L 1080 1300" stroke="#55536A" strokeWidth={8} />
    {/* planta */}
    <rect x={930} y={1130} width={90} height={110} rx={10} fill="#C9744A" />
    {Array.from({length: 7}).map((_, i) => (
      <ellipse key={i} cx={975 + Math.cos(i) * 40} cy={1080 - i * 18} rx={22} ry={60} fill={i % 2 ? '#3E7A4F' : '#4E9460'} transform={`rotate(${(i - 3) * 18} ${975 + Math.cos(i) * 40} ${1080 - i * 18})`} />
    ))}
  </svg>
);

/** Folha de holerite em SVG (para cenas 2D). */
export const Payslip: React.FC<{name: string; value: string; highlight?: number; color?: string}> = ({name, value, highlight = 0, color = '#FFC93C'}) => (
  <g>
    <rect x={0} y={0} width={820} height={1060} rx={10} fill="#F7F3EA" />
    <rect x={0} y={0} width={820} height={110} rx={10} fill="#1E3A5F" />
    <text x={40} y={70} fontFamily="Poppins" fontWeight={700} fontSize={34} fill="#F7F3EA" letterSpacing={2}>DEMONSTRATIVO DE PAGAMENTO</text>
    <text x={40} y={170} fontFamily="Poppins" fontSize={26} fill="#5A5A5A">NOME</text>
    {name ? <text x={40} y={210} fontFamily="Poppins" fontWeight={700} fontSize={36} fill="#1A1A1A">{name}</text> : <rect x={40} y={180} width={360} height={38} rx={6} fill="#1A1A1A" />}
    <text x={40} y={270} fontFamily="Poppins" fontSize={26} fill="#5A5A5A">CARGO</text>
    <text x={40} y={310} fontFamily="Poppins" fontWeight={600} fontSize={32} fill="#1A1A1A">ANALISTA DE ATENDIMENTO JR.</text>
    <text x={560} y={170} fontFamily="Poppins" fontSize={26} fill="#5A5A5A">COMPETÊNCIA</text>
    <text x={560} y={210} fontFamily="Poppins" fontWeight={600} fontSize={32} fill="#1A1A1A">10/2026</text>
    {['Salário base', 'Adicional', 'Vale-refeição', 'INSS', 'IRRF'].map((l, i) => (
      <g key={l}>
        <line x1={40} y1={380 + i * 80} x2={780} y2={380 + i * 80} stroke="#D8D2C4" strokeWidth={2} />
        <text x={40} y={428 + i * 80} fontFamily="Poppins" fontSize={30} fill="#3A3A3A">{l}</text>
        <rect x={560} y={404 + i * 80} width={200 - i * 18} height={22} rx={6} fill="#CFC8B8" />
      </g>
    ))}
    <rect x={30} y={800} width={760} height={150} rx={14} fill={color} opacity={0.15 + 0.85 * highlight} />
    <text x={60} y={860} fontFamily="Poppins" fontWeight={600} fontSize={30} fill="#3A3A3A">LÍQUIDO A RECEBER</text>
    <text x={60} y={925} fontFamily="Poppins" fontWeight={800} fontSize={64} fill="#111">{value}</text>
  </g>
);
