import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Orgs} from './b3';
import {
  BRoll,
  BigLine,
  COND,
  DarkBg,
  FlagCard,
  Footer,
  GRAY,
  HEAD,
  INK,
  Icon,
  Item,
  Kicker,
  PAPER,
  RED,
  RedBox,
  Stamp,
  Strike,
  Vignette,
  YEL,
  cl,
  ez,
  out,
  useAt,
  usePop,
  useT,
} from './kit';

// Bloco 5 — a ressalva (S33–S38). A faixa "TESTE VOLUNTÁRIO • SEM GRUPO DE CONTROLE" fica na composição.

/** S33 — cartão cheio amarelo e preto. */
export const S33: React.FC = () => {
  const at = useAt();
  const t = useT();
  const v = usePop(at('S33', 'teste voluntário'), 10);
  const g = usePop(at('S33', 'E sem'), 10);
  return (
    <AbsoluteFill style={{background: INK}}>
      <AbsoluteFill style={{background: `repeating-linear-gradient(-45deg, ${YEL} 0 60px, ${INK} 60px 120px)`, backgroundPosition: `${t * 40}px 0`, opacity: 0.9}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.35) 80%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}>
        <Kicker at={0.05} color={YEL}>
          A DIFERENÇA É ESTA
        </Kicker>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <div style={{background: YEL, color: INK, fontFamily: HEAD, fontSize: 150, padding: '8px 50px 0', transform: `scale(${v}) rotate(-2deg)`, opacity: Math.min(1, v * 2), boxShadow: '0 20px 50px rgba(0,0,0,0.7)'}}>
          TESTE VOLUNTÁRIO
        </div>
        <div style={{background: INK, color: YEL, border: `8px solid ${YEL}`, fontFamily: HEAD, fontSize: 120, padding: '6px 44px 0', transform: `scale(${g}) rotate(1.5deg)`, opacity: Math.min(1, g * 2), boxShadow: '0 20px 50px rgba(0,0,0,0.7)'}}>
          SEM GRUPO DE CONTROLE
        </div>
      </div>
      <Footer text="Autonomy / 4 Day Week Global (desenho do estudo)" />
    </AbsoluteFill>
  );
};

/** S34 — 61 empresas que levantaram a mão. */
export const S34: React.FC = () => {
  const at = useAt();
  const t = useT();
  const esc = at('S34', 'Elas escolheram');
  const simp = at('S34', 'já simpatiza');
  const def = at('S34', 'Isso não é defeito');
  const gridOut = interpolate(t, [def - 0.3, def + 0.3], [1, 0.25], cl);
  return (
    <AbsoluteFill>
      <BRoll file="v04-reuniao-laptops.mp4" from={5} dim={0.2} sat={0.4} />
      <Vignette />
      <div style={{position: 'absolute', left: 140, top: 210, width: 820}}>
        <Kicker at={0.1}>NINGUÉM OBRIGOU</Kicker>
        <BigLine size={104} at={esc - 0.1}>
          AS EMPRESAS <span style={{color: YEL}}>ESCOLHERAM</span> ENTRAR
        </BigLine>
        <Item at={simp} size={56} mark="!" markBg={YEL}>
          EM GERAL, JÁ SIMPATIZAVAM COM A IDEIA
        </Item>
        <div style={{marginTop: 40}}>
          <RedBox size={50} at={def} bg={PAPER} fg={INK}>
            NÃO É DEFEITO: MUDA O QUE O TESTE PROVA
          </RedBox>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1050, top: 220, display: 'grid', gridTemplateColumns: 'repeat(9, 74px)', gap: 8, opacity: gridOut}}>
        {Array.from({length: 61}, (_, i) => {
          const k = ez(t, 0.3 + i * 0.02, 0.3);
          const hand = ez(t, esc + (i % 9) * 0.05 + Math.floor(i / 9) * 0.04, 0.3);
          return (
            <div key={i} style={{position: 'relative', height: 84, opacity: k}}>
              <div style={{position: 'absolute', left: 30, top: 20 - hand * 22, transform: `rotate(${(1 - hand) * 40}deg)`, opacity: hand}}>
                <Icon name="mao" size={40} color={YEL} />
              </div>
              <div style={{position: 'absolute', left: 4, top: 26}}>
                <Icon name="predio" size={58} color={PAPER} />
              </div>
            </div>
          );
        })}
      </div>
      <Footer text="Autonomy; análise do canal" />
    </AbsoluteFill>
  );
};

/** S35 — quem organizou defende a ideia. */
export const S35: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.5} />
      <div style={{position: 'absolute', left: 120, top: 200}}>
        <Kicker at={0.1} color={YEL}>
          SEGUNDO PONTO
        </Kicker>
        <BigLine size={96} at={0.2}>
          OS ORGANIZADORES <span style={{color: RED}}>DEFENDEM</span> A IDEIA
        </BigLine>
        <div style={{marginTop: 40}}>
          <Orgs a={0.4} b={0.55} c={0.7} hi={at('S35', 'defende')} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 24}}>
        <RedBox size={56} at={at('S35', 'Isso não quer')} bg={PAPER} fg={INK}>
          NÚMEROS CERTOS
        </RedBox>
        <RedBox size={56} at={at('S35', 'Quer dizer')}>
          LEITURA COM CUIDADO
        </RedBox>
      </div>
      <Footer text="Autonomy / 4 Day Week Global" />
    </AbsoluteFill>
  );
};

const Group: React.FC<{label: string; color: string; at: number; empty?: number}> = ({label, color, at, empty}) => {
  const t = useT();
  const k = ez(t, at, 0.45);
  const e = empty !== undefined ? ez(t, empty, 0.5) : 0;
  return (
    <div style={{width: 640, opacity: k, transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: HEAD, fontSize: 64, color, textAlign: 'center', marginBottom: 16}}>{label}</div>
      <div style={{position: 'relative', height: 330, borderRadius: 16, border: `5px ${e > 0.5 ? 'dashed' : 'solid'} ${color}`, background: 'rgba(255,255,255,0.04)', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', alignItems: 'center', justifyItems: 'center', padding: 20}}>
        {Array.from({length: 10}, (_, i) => (
          <div key={i} style={{opacity: 1 - e, transform: `translateY(${e * 40}px)`}}>
            <Icon name="predio" size={96} color={color} />
          </div>
        ))}
        {e > 0 && (
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: e}}>
            <div style={{fontFamily: HEAD, fontSize: 110, color: RED, transform: 'rotate(-8deg)'}}>
              <Strike at={empty! + 0.4}>NÃO TEVE</Strike>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/** S36 — grupo de controle: o que é e por que faz falta. */
export const S36: React.FC = () => {
  const at = useAt();
  const t = useT();
  const est = at('S36', 'Num estudo');
  const mudam = at('S36', 'umas mudam');
  const outras = at('S36', 'outras não');
  const brit = at('S36', 'No teste britânico');
  const ent = at('S36', 'Então não dá');
  const top = out(t, ent - 0.3, 0.45);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.5} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: top}}>
        <Kicker at={0.1} color={YEL}>
          TERCEIRO PONTO
        </Kicker>
        <BigLine size={90} at={0.25}>
          GRUPO DE CONTROLE
        </BigLine>
        <Kicker at={est + 0.5} color={PAPER}>
          COMPARAÇÃO NO MESMO PERÍODO
        </Kicker>
      </div>
      <div style={{position: 'absolute', left: 260, right: 260, top: 400, display: 'flex', justifyContent: 'space-between', opacity: top}}>
        <Group label="MUDOU" color={RED} at={mudam - 0.1} />
        <Group label="NÃO MUDOU" color={PAPER} at={outras - 0.1} empty={brit} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 210, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, opacity: ez(t, ent, 0.45)}}>
        <BigLine size={80} at={ent}>
          O QUE CAUSOU O RESULTADO?
        </BigLine>
        <div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
          <RedBox size={64} at={at('S36', 'efeito da semana')}>
            A SEMANA DE 4 DIAS?
          </RedBox>
          <div style={{fontFamily: HEAD, fontSize: 64, color: GRAY, opacity: ez(t, at('S36', 'do efeito de'), 0.3)}}>OU</div>
          <RedBox size={64} at={at('S36', 'qualquer outra')} bg={PAPER} fg={INK}>
            OUTRA COISA DO PERÍODO?
          </RedBox>
        </div>
        <Kicker at={at('S36', 'com certeza') - 0.3} color={YEL}>
          SEM COMPARAÇÃO, NÃO DÁ PARA SEPARAR COM CERTEZA
        </Kicker>
      </div>
      <Footer text="Análise do canal" />
    </AbsoluteFill>
  );
};

/** S37 — sinal, não prova: o retrato honesto tem as duas partes. */
export const S37: React.FC = () => {
  const at = useAt();
  const t = useT();
  const sinal = at('S37', 'O resultado');
  const fav = at('S37', 'Quem é a favor');
  const con = at('S37', 'Quem é contra');
  const ret = at('S37', 'O retrato');
  const icons: [string, 'mao' | 'chat' | 'lupa', number][] = [
    ['ESCOLHERAM ENTRAR', 'mao', at('S37', 'empresas que')],
    ['ORGANIZADORES A FAVOR', 'chat', at('S37', 'organizadores')],
    ['SEM COMPARAÇÃO', 'lupa', at('S37', 'nenhum grupo')],
  ];
  const up = ez(t, sinal - 0.3, 0.6);
  const balOn = ez(t, fav - 0.3, 0.5);
  const tilt = balOn > 0 ? interpolate(t, [fav, con, con + 0.8, ret, ret + 1], [0, -8, 8, 8, 0], cl) : 0;
  const both = usePop(ret, 11);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.5} />
      <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(up, [0, 1], [300, 170]), display: 'flex', justifyContent: 'center', gap: 60, transform: `scale(${interpolate(up, [0, 1], [1, 0.62])})`, transformOrigin: '50% 0'}}>
        {icons.map(([txt, ic, a], i) => {
          const k = ez(t, a - 0.1, 0.4);
          return (
            <div key={i} style={{width: 420, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
              <div style={{width: 170, height: 170, margin: '0 auto', borderRadius: '50%', background: 'rgba(255,201,60,0.12)', border: `5px solid ${YEL}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={ic} size={110} color={YEL} />
              </div>
              <div style={{fontFamily: HEAD, fontSize: 52, color: PAPER, marginTop: 18}}>{txt}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: out(t, fav - 0.4, 0.4)}}>
        <BigLine size={150} at={sinal}>
          <span style={{color: YEL}}>SINAL</span>, NÃO PROVA
        </BigLine>
        <Kicker at={at('S37', 'Ele mostra')} color={PAPER} style={{marginTop: 18}}>
          ENTRE QUEM QUIS TENTAR, A MAIORIA MANTEVE
        </Kicker>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: balOn}}>
        <g transform={`translate(960 430) rotate(${tilt})`}>
          <rect x={-470} y={-8} width={940} height={16} rx={8} fill={PAPER} />
          {[-430, 430].map((x, i) => (
            <g key={i} transform={`translate(${x} 0) rotate(${-tilt})`}>
              <path d="M0 0 L-120 150 M0 0 L120 150" stroke={GRAY} strokeWidth={4} />
              <path d="M-180 150 H180 Q140 215 0 215 Q-140 215 -180 150 Z" fill={i === 0 ? RED : '#2a2a30'} stroke={PAPER} strokeWidth={4} />
              <text x={0} y={128} textAnchor="middle" fontFamily="Anton" fontSize={56} fill={PAPER} opacity={i === 0 ? ez(t, fav, 0.3) : ez(t, con, 0.3)}>
                {i === 0 ? 'A FAVOR: 89%' : 'CONTRA: RESSALVA'}
              </text>
            </g>
          ))}
        </g>
        <path d="M960 430 L905 700 H1015 Z" fill="#2a2a30" stroke={PAPER} strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 735, textAlign: 'center', transform: `scale(${both})`, opacity: Math.min(1, both * 2)}}>
        <span style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 60, padding: '4px 28px 0'}}>O RETRATO HONESTO TEM AS DUAS PARTES</span>
      </div>
      <Footer text="Análise do canal" />
    </AbsoluteFill>
  );
};

/** S38 — no Brasil é lei, com exceção (art. 8º). */
export const S38: React.FC = () => {
  const at = useAt();
  const t = useT();
  const lei = at('S38', 'É lei');
  const exc = at('S38', 'Mas tem');
  return (
    <AbsoluteFill>
      <BRoll file="v05-paulista.mp4" from={6} dim={0.24} sat={0.7} />
      <Vignette />
      <div style={{position: 'absolute', left: 150, top: 190}}>
        <FlagCard file="bandeira-br.png" w={300} />
        <div style={{marginTop: 30}}>
          <BigLine size={84} at={at('S38', 'Aqui não')}>
            NÃO É TESTE.
          </BigLine>
        </div>
        <div style={{marginTop: 26, marginLeft: 20}}>
          <Stamp at={lei} size={120} rot={-8}>
            É LEI
          </Stamp>
        </div>
        <div style={{marginTop: 18, opacity: ez(t, at('S38', 'regra geral'), 0.4), fontFamily: COND, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: PAPER}}>COMO REGRA GERAL</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 190,
          width: 1010,
          padding: '34px 44px',
          background: 'linear-gradient(180deg, #1C1C20, #141417)',
          borderTop: `10px solid ${YEL}`,
          borderRadius: 12,
          boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
          opacity: ez(t, exc - 0.1, 0.45),
          transform: `translateY(${(1 - ez(t, exc - 0.1, 0.45)) * 40}px)`,
        }}
      >
        <div style={{fontFamily: HEAD, fontSize: 58, color: YEL}}>EXCEÇÃO (ART. 8º)</div>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, letterSpacing: 2, color: GRAY, marginTop: 4}}>FICAM FORA DA REGRA DE JORNADA:</div>
        <Item at={at('S38', 'quem tem')} size={48} mark="1" markBg={YEL}>
          DIPLOMA SUPERIOR + R$ 21.188,88/MÊS OU MAIS
        </Item>
        <Item at={at('S38', 'Servidor')} size={48} mark="2" markBg={YEL}>
          SERVIDORES PÚBLICOS
        </Item>
      </div>
      <div style={{position: 'absolute', left: 760, top: 640}}>
        <RedBox size={64} at={at('S38', 'O que vale')}>
          DESCANSO DE 2 DIAS: PARA TODOS
        </RedBox>
      </div>
      <Footer text="EC 141/2026, art. 8º" />
    </AbsoluteFill>
  );
};
