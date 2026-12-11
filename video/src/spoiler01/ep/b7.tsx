import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Half} from './b1';
import {
  BigLine,
  COND,
  DarkBg,
  FlagCard,
  Footer,
  GRAY,
  HEAD,
  INK,
  Icon,
  Kicker,
  LogoMark,
  PAPER,
  Panel,
  Photo,
  RED,
  SANS,
  Vignette,
  YEL,
  ez,
  useAt,
  usePop,
  useT,
} from './kit';

// Bloco 7 — resumo e pergunta final (S48–S51).

const Tile: React.FC<{at: number; big: string; small: string; color?: string; bg?: string; active: boolean}> = ({at, big, small, color = PAPER, bg = 'linear-gradient(180deg, #1C1C20, #141417)', active}) => {
  const t = useT();
  const k = ez(t, at - 0.1, 0.4);
  return (
    <div
      style={{
        width: 500,
        height: 300,
        padding: '28px 32px',
        background: bg,
        borderTop: `10px solid ${RED}`,
        borderRadius: 12,
        boxShadow: active ? '0 0 0 5px rgba(227,22,29,0.9), 0 30px 60px rgba(0,0,0,0.6)' : '0 30px 60px rgba(0,0,0,0.6)',
        opacity: k * (active ? 1 : 0.55),
        transform: `translateY(${(1 - k) * 50}px) scale(${active ? 1.03 : 1})`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div style={{fontFamily: HEAD, fontSize: big.length > 9 ? 70 : 110, color, lineHeight: 1}}>{big}</div>
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 32, letterSpacing: 2, color: bg.startsWith('#') ? INK : PAPER, marginTop: 14, lineHeight: 1.15}}>{small}</div>
    </div>
  );
};

/** S48 — resumo do spoiler em 6 cartões. */
export const S48: React.FC = () => {
  const at = useAt();
  const t = useT();
  const tiles = [
    {at: at('S48', 'No Reino'), big: '56 DE 61', small: 'EMPRESAS CONTINUARAM NO FIM DO TESTE'},
    {at: at('S48', 'Um ano'), big: '89%', small: 'DAS EMPRESAS AINDA EM 4 DIAS, 1 ANO DEPOIS', color: RED},
    {at: at('S48', 'e cinquenta'), big: '51%', small: 'DAS EMPRESAS TORNARAM PERMANENTE'},
    {at: at('S48', 'Mas foi'), big: 'VOLUNTÁRIO', small: 'SEM GRUPO DE CONTROLE', color: INK, bg: YEL},
    {at: at('S48', 'No Brasil'), big: 'LEI • 16/12', small: 'BRASIL: 42h POR SEMANA, 2 DIAS DE REPOUSO'},
    {at: at('S48', 'As quarenta'), big: '40h', small: 'SÓ EM DEZEMBRO DE 2027', color: RED},
  ];
  const cur = tiles.reduce((a, x, i) => (t >= x.at - 0.1 ? i : a), -1);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.5} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}>
        <Kicker at={0.05} color={RED}>
          RESUMINDO O SPOILER
        </Kicker>
      </div>
      <div style={{position: 'absolute', left: 150, right: 150, top: 180, display: 'grid', gridTemplateColumns: 'repeat(3, 500px)', gap: 30, justifyContent: 'center'}}>
        {tiles.map((x, i) => (
          <Tile key={i} at={x.at} big={x.big} small={x.small} color={x.color} bg={x.bg} active={i === cur} />
        ))}
      </div>
      <Footer text="Autonomy 2023/2024; EC 141/2026" />
    </AbsoluteFill>
  );
};

/** S49 — pergunta para quem está na 6x1. */
export const S49: React.FC = () => {
  const at = useAt();
  const p = usePop(at('S49', 'Se você'), 12);
  return (
    <AbsoluteFill>
      <Photo file="trabalhadores-br-9x16.jpg" dim={0.35} pos="50% 60%" />
      <Vignette />
      <div style={{position: 'absolute', left: 170, top: 150, display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{background: RED, borderRadius: 20, padding: 16, transform: `scale(${usePop(0.1)})`}}>
          <Icon name="chat" size={90} color="#fff" />
        </div>
        <BigLine size={90} at={0.2}>
          QUERO OUVIR QUEM VIVE ISSO
        </BigLine>
      </div>
      <Panel at={at('S49', 'Se você') - 0.1} light style={{left: 170, top: 380, width: 1300, padding: '34px 44px', transform: `scale(${0.9 + 0.1 * p})`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: GRAY}}>NA 6x1?</div>
        <div style={{fontFamily: HEAD, fontSize: 84, color: INK, lineHeight: 1.05, marginTop: 6}}>
          SUA EMPRESA JÁ AVISOU COMO VAI FICAR <span style={{color: RED}}>SUA ESCALA?</span>
        </div>
      </Panel>
      <Footer text="Spoiler do Brasil" />
    </AbsoluteFill>
  );
};

/** S50 — o Brasil vai pelo mesmo caminho? Comenta. */
export const S50: React.FC = () => {
  const at = useAt();
  const t = useT();
  const c = usePop(at('S50', 'Comenta'), 9);
  return (
    <AbsoluteFill style={{background: INK}}>
      <Half side="l" img="bandeira-br.png" k={ez(t, 0, 0.5)} dim={0.45} />
      <Half side="r" img="bandeira-uk.png" k={ez(t, 0.1, 0.5)} dim={0.4} />
      <div style={{position: 'absolute', left: 957, top: 0, width: 6, height: 1080, background: PAPER}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center'}}>
        <BigLine size={120} at={0.1}>
          O BRASIL VAI PELO
        </BigLine>
        <BigLine size={120} at={0.25}>
          MESMO CAMINHO?
        </BigLine>
        <div style={{marginTop: 40, transform: `scale(${c}) rotate(-3deg)`, opacity: Math.min(1, c * 2)}}>
          <span style={{background: RED, color: '#fff', fontFamily: HEAD, fontSize: 110, padding: '6px 40px 0', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>COMENTA.</span>
        </div>
      </div>
      <Footer text="EC 141/2026; Autonomy" />
    </AbsoluteFill>
  );
};

/** S51 — tela final: próximo spoiler (bets) + espaço dos elementos de tela final do YouTube. */
export const S51: React.FC = () => {
  const t = useT();
  const k = ez(t, 0.1, 0.6);
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a0b0d" />
      <Vignette k={0.6} />
      <div style={{position: 'absolute', left: 130, top: 150, opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
        <LogoMark scale={1.1} style={{transformOrigin: 'left top'}} />
        <div style={{marginTop: 70}}>
          <Kicker at={0.3} color={RED}>
            PRÓXIMO SPOILER
          </Kicker>
          <BigLine size={110} at={0.45}>
            AS BETS E O
          </BigLine>
          <BigLine size={110} at={0.6}>
            REINO UNIDO
          </BigLine>
        </div>
        <div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 30, opacity: ez(t, 0.8, 0.4)}}>
          <FlagCard file="bandeira-uk.png" w={150} />
          <div style={{background: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: 10, transform: `rotate(${Math.sin(t * 2) * 6}deg)`}}>
            <Icon name="dado" size={100} color={PAPER} />
          </div>
        </div>
      </div>
      {/* lado direito fica livre para os elementos da tela final do YouTube (vídeo sugerido + inscrever-se) */}
    </AbsoluteFill>
  );
};
