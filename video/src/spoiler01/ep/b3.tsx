import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {
  Arrow,
  BRoll,
  BigLine,
  COND,
  CiteCard,
  DarkBg,
  Footer,
  GRAY,
  HEAD,
  INK,
  Icon,
  Item,
  Kicker,
  MiniTarja,
  PAPER,
  RED,
  RedBox,
  Stamp,
  Vignette,
  cl,
  ez,
  out,
  src,
  useAt,
  usePop,
  useShot,
  useT,
} from './kit';

// Bloco 3 — o teste no Reino Unido (S16–S24).

/** S16 — Reino Unido, 2022: 6→5 aqui, 5→4 lá; "o maior teste do mundo". */
export const S16: React.FC = () => {
  const at = useAt();
  const t = useT();
  const {dur} = useShot();
  const epoca = at('S16', 'Na época');
  const part1 = out(t, epoca - 0.3, 0.45);
  return (
    <AbsoluteFill>
      <BRoll file="v02-londres-rua.mp4" dim={0.32} sat={0.7} z={[1.05, 1.2]} />
      <Vignette />
      <Img
        src={src('mapa-uk-alpha.png')}
        style={{
          position: 'absolute',
          right: 160,
          top: 110,
          height: 700,
          opacity: 0.95 * part1,
          transform: `scale(${interpolate(t, [0, dur], [1.0, 1.12])})`,
          transformOrigin: '60% 70%',
          filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7))',
        }}
      />
      <div style={{position: 'absolute', left: 150, top: 170, opacity: part1}}>
        <BigLine size={150} at={0.1}>
          REINO UNIDO,
        </BigLine>
        <BigLine size={150} at={0.3} color={RED}>
          2022
        </BigLine>
        <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}>
          <RedBox size={56} at={at('S16', 'Enquanto aqui')} bg={PAPER} fg={INK}>
            BRASIL: 6 <Arrow /> 5 DIAS
          </RedBox>
          <RedBox size={56} at={at('S16', 'sair de cinco')}>
            REINO UNIDO: 5 <Arrow /> 4 DIAS
          </RedBox>
        </div>
      </div>
      <CiteCard
        source="FORTUNE"
        date="22/02/2024"
        headline="O maior teste de semana de quatro dias do mundo"
        at={epoca}
        style={{left: 260, top: 170}}
        w={1060}
      />
      <div style={{position: 'absolute', left: 1050, top: 560, transform: 'rotate(-3deg)'}}>
        <RedBox size={56} at={epoca + 0.9}>
          O MAIOR DO MUNDO NA ÉPOCA
        </RedBox>
      </div>
      <Footer text="The Guardian / Fortune, fev/2024" />
    </AbsoluteFill>
  );
};

const OrgCard: React.FC<{at: number; name: string; tag: string; hot?: boolean; w?: number; hi?: number}> = ({at, name, tag, hot, w = 520, hi}) => {
  const t = useT();
  const k = ez(t, at, 0.45);
  const ring = hi !== undefined ? ez(t, hi, 0.5) : 0;
  return (
    <div
      style={{
        position: 'relative',
        width: w,
        padding: '26px 30px',
        background: 'linear-gradient(180deg, #1C1C20, #141417)',
        borderLeft: `10px solid ${hot ? RED : PAPER}`,
        borderRadius: 10,
        boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        opacity: k,
        transform: `translateY(${(1 - k) * 30}px)`,
      }}
    >
      <div style={{fontFamily: HEAD, fontSize: 52, color: PAPER, lineHeight: 1.05}}>{name}</div>
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 28, letterSpacing: 2, color: hot ? RED : GRAY, marginTop: 8}}>{tag}</div>
      {ring > 0 && (
        <svg width={w + 60} height={200} style={{position: 'absolute', left: -30, top: -26}}>
          <rect x={6} y={6} width={w + 48} height={176} rx={20} fill="none" stroke={RED} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} />
        </svg>
      )}
    </div>
  );
};

/** Quadro dos organizadores (S17 e S35). */
export const Orgs: React.FC<{a: number; b: number; c: number; hi?: number; dim?: number}> = ({a, b, c, hi, dim = 1}) => (
  <div style={{display: 'flex', gap: 34, opacity: dim}}>
    <OrgCard at={a} name="4 DAY WEEK GLOBAL" tag="SEM FINS LUCRATIVOS • DEFENDE A IDEIA" hot hi={hi} w={720} />
    <OrgCard at={b} name="AUTONOMY" tag="THINK TANK BRITÂNICO" w={400} />
    <OrgCard at={c} name="4 DAY WEEK CAMPAIGN" tag="CAMPANHA NO REINO UNIDO" w={520} />
  </div>
);

/** S17 — quem organizou e quem mediu. */
export const S17: React.FC = () => {
  const at = useAt();
  const guarda = at('S17', 'Guarda essa');
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.5} />
      <div style={{position: 'absolute', left: 120, top: 190}}>
        <Kicker at={0.1} color={RED}>
          QUEM ORGANIZOU
        </Kicker>
        <div style={{marginTop: 20}}>
          <Orgs a={0.25} b={at('S17', 'think tank')} c={at('S17', 'e a campanha')} hi={guarda} />
        </div>
        <Kicker at={at('S17', 'Pesquisadores')} style={{marginTop: 60}}>
          QUEM MEDIU
        </Kicker>
        <div style={{display: 'flex', gap: 34, marginTop: 20}}>
          <OrgCard at={at('S17', 'Universidade')} name="UNIV. DE CAMBRIDGE" tag="REINO UNIDO" w={560} />
          <OrgCard at={at('S17', 'Boston')} name="BOSTON COLLEGE" tag="ESTADOS UNIDOS" w={480} />
        </div>
      </div>
      {/* Carimbo junto de quem organizou (é sobre isso que a fala pede para guardar). */}
      <div style={{position: 'absolute', left: 560, top: 166}}>
        <Stamp at={guarda} size={46} rot={-4}>
          GUARDA ESSA INFORMAÇÃO
        </Stamp>
      </div>
      <Footer text="Autonomy, relatório fev/2023" />
    </AbsoluteFill>
  );
};

/** S18 — como foi: jun–dez 2022, 61 empresas, ~2.900 trabalhadores, mesmo salário. */
export const S18: React.FC = () => {
  const at = useAt();
  const t = useT();
  const {dur} = useShot();
  const card = ez(t, 0.05, 0.5);
  const pan = interpolate(t, [0.3, dur - 0.5], [-200, -1100], {...cl, easing: (x) => x * x * (3 - 2 * x)});
  return (
    <AbsoluteFill>
      <BRoll file="v04-reuniao-laptops.mp4" dim={0.28} sat={0.55} />
      <Vignette />
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 130,
          width: 470,
          height: 700,
          overflow: 'hidden',
          borderRadius: 14,
          border: '4px solid #fff',
          background: '#fff',
          boxShadow: '0 30px 70px rgba(0,0,0,0.7)',
          opacity: card,
          transform: `translateY(${(1 - card) * 50}px) rotate(-2deg)`,
        }}
      >
        <Img src={src('ficha-forbes.jpg')} style={{width: 470, transform: `translateY(${pan}px)`}} />
      </div>
      <div style={{position: 'absolute', left: 740, top: 150}}>
        <Kicker at={0.1}>FUNCIONOU ASSIM</Kicker>
        <Item at={at('S18', 'de junho')} size={76}>
          JUN–DEZ 2022
        </Item>
        <Item at={at('S18', 'sessenta e uma')} size={76}>
          61 EMPRESAS
        </Item>
        <Item at={at('S18', 'cerca de dois')} size={76}>
          ~2.900 TRABALHADORES
        </Item>
        <Item at={at('S18', 'com o mesmo')} size={76}>
          MESMO SALÁRIO
        </Item>
        <div style={{marginTop: 34}}>
          <RedBox size={52} at={at('S18', 'Seis meses')} bg={PAPER} fg={INK}>
            6 MESES DE ROTINA REAL
          </RedBox>
        </div>
      </div>
      <Footer text="Autonomy / 4 Day Week Global; Forbes" />
    </AbsoluteFill>
  );
};

const Week: React.FC<{off: number[][]; t0: number}> = ({off, t0}) => {
  const t = useT();
  const d = ['S', 'T', 'Q', 'Q', 'S'];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
      {off.map((row, r) => (
        <div key={r} style={{display: 'flex', gap: 8}}>
          {d.map((x, i) => {
            const isOff = row.includes(i) && t > t0 + 0.3 + r * 0.15;
            return (
              <div key={i} style={{width: 58, height: 46, borderRadius: 6, background: isOff ? RED : 'rgba(255,255,255,0.16)', fontFamily: COND, fontWeight: 600, fontSize: 24, color: PAPER, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {r === 0 ? x : ''}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** S19 — não havia modelo único: sexta livre, folgas escalonadas, metas por setor. */
export const S19: React.FC = () => {
  const at = useAt();
  const t = useT();
  const a = at('S19', 'adotou');
  const b = at('S19', 'escalonou');
  const c = at('S19', 'cada setor');
  const cards = [
    {at: a, title: 'SEXTA LIVRE', body: <Week off={[[4], [4], [4]]} t0={a} />},
    {at: b, title: 'FOLGAS ESCALONADAS', body: <Week off={[[0], [2], [4]]} t0={b} />},
    {
      at: c,
      title: 'METAS POR SETOR',
      body: (
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 154}}>
          {[0.6, 0.85, 0.7].map((h, i) => (
            <div key={i} style={{position: 'relative', width: 70, height: 150 * h * ez(t, c + 0.3 + i * 0.15, 0.5), background: i === 1 ? RED : 'rgba(255,255,255,0.5)', borderRadius: 6}}>
              <div style={{position: 'absolute', left: -8, right: -8, top: -14, height: 4, background: PAPER}} />
            </div>
          ))}
        </div>
      ),
    },
  ];
  return (
    <AbsoluteFill>
      <DarkBg />
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center'}}>
        <Kicker at={0.15} color={RED} style={{marginBottom: 28}}>
          O DETALHE QUE POUCA GENTE CONTA
        </Kicker>
        <BigLine size={120} at={at('S19', 'não existia') - 0.1}>
          NÃO HAVIA <span style={{color: RED}}>MODELO ÚNICO</span>
        </BigLine>
        <Kicker at={at('S19', 'Cada empresa')}>CADA EMPRESA MONTOU O SEU</Kicker>
      </div>
      <div style={{position: 'absolute', left: 150, right: 150, top: 410, display: 'flex', gap: 40, justifyContent: 'center'}}>
        {cards.map((x, i) => {
          const k = ez(t, x.at - 0.1, 0.45);
          return (
            <div
              key={i}
              style={{
                width: 500,
                height: 380,
                padding: '30px 34px',
                background: 'linear-gradient(180deg, #1C1C20, #141417)',
                borderTop: `10px solid ${RED}`,
                borderRadius: 12,
                boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
                opacity: k,
                transform: `translateY(${(1 - k) * 60}px) rotate(${(1 - k) * 4}deg)`,
              }}
            >
              <div style={{fontFamily: HEAD, fontSize: 50, color: PAPER, marginBottom: 30}}>{x.title}</div>
              {x.body}
            </div>
          );
        })}
      </div>
      <Footer text="Fortune, 22/02/2024" />
    </AbsoluteFill>
  );
};

/** S20–S22 — o modelo 100-80-100; a produtividade é META. */
export const S20: React.FC = () => {
  const at = useAt();
  const t = useT();
  const l1 = at('S21', 'Cem por cento do');
  const l2 = at('S21', 'Oitenta');
  const l3 = at('S21', 'E a meta');
  const rep = at('S22', 'Repara');
  const naoE = at('S22', 'não é um');
  const comp = at('S22', 'É o compromisso');
  const up = ez(t, l1 - 0.5, 0.6);
  const cols = [
    {at: l1, n: '100%', lab: 'DO SALÁRIO'},
    {at: l2, n: '80%', lab: 'DO TEMPO'},
    {at: l3, n: '100%', lab: 'DA PRODUTIVIDADE', meta: true},
  ];
  const ring = ez(t, rep, 0.6);
  const blink = t > rep + 0.6 && t < comp ? 0.55 + 0.45 * Math.abs(Math.sin((t - rep) * 4)) : 1;
  const lift = ez(t, comp - 0.3, 0.6);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.5} />
      <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(up, [0, 1], [300, 120]), textAlign: 'center'}}>
        <Kicker at={0.1}>A REGRA DO JOGO</Kicker>
        <BigLine size={interpolate(up, [0, 1], [170, 96])} at={at('S20', 'regra do jogo') - 0.1}>
          O MODELO <span style={{color: RED}}>100-80-100</span>
        </BigLine>
      </div>
      <div style={{position: 'absolute', left: 170, right: 170, top: interpolate(lift, [0, 1], [360, 300]), display: 'flex', justifyContent: 'space-between'}}>
        {cols.map((c, i) => {
          const k = ez(t, c.at - 0.05, 0.4);
          return (
            <div key={i} style={{width: 480, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 40}px)`}}>
              <div style={{fontFamily: HEAD, fontSize: 210, color: i === 1 ? RED : PAPER, lineHeight: 1}}>{c.n}</div>
              <div style={{fontFamily: HEAD, fontSize: 52, color: PAPER, position: 'relative', display: 'inline-block'}}>
                {c.meta && <span style={{color: RED, opacity: blink}}>META </span>}
                {c.lab}
                {c.meta && ring > 0 && (
                  <svg width={130} height={90} style={{position: 'absolute', left: -18, top: -14, opacity: blink}}>
                    <ellipse cx={65} cy={45} rx={58} ry={36} fill="none" stroke={RED} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-5 65 45)" />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center'}}>
        <RedBox size={64} at={naoE}>
          META ≠ RESULTADO GARANTIDO
        </RedBox>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 740, display: 'flex', justifyContent: 'center', gap: 20}}>
        {[
          ['4 DIAS DE TRABALHO', at('S22', 'trabalhar')],
          ['SALÁRIO DE 5', at('S22', 'receber')],
          ['ENTREGA DE 5?', at('S22', 'e tentar')],
        ].map(([s, a], i) => {
          const k = ez(t, a as number, 0.35);
          return (
            <div key={i} style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 2, color: i === 2 ? RED : PAPER, opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
              {s as string}
              {i < 2 ? ' •' : ''}
            </div>
          );
        })}
      </div>
      <Footer text="4 Day Week Global" />
    </AbsoluteFill>
  );
};

/** S23 — trabalho de verdade x tempo gasto. */
export const S23: React.FC = () => {
  const at = useAt();
  const t = useT();
  const items: [string, 'reuniao' | 'repete' | 'engrenagem', number][] = [
    ['REUNIÃO QUE PODIA SER MENSAGEM', 'reuniao', at('S23', 'naquela')],
    ['TAREFA REPETIDA', 'repete', at('S23', 'na tarefa')],
    ['PROCESSO QUE NINGUÉM REVISA', 'engrenagem', at('S23', 'no processo')],
  ];
  const fim = at('S23', 'Num teste');
  const clock = usePop(fim, 11);
  return (
    <AbsoluteFill>
      <BRoll file="v09-reuniao.mp4" from={8} dim={0.26} sat={0.5} />
      <Vignette />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center', gap: 40, alignItems: 'baseline'}}>
        <BigLine size={88} at={at('S23', 'trabalho de')}>
          TRABALHO DE VERDADE
        </BigLine>
        <BigLine size={88} at={at('S23', 'trabalho de') + 0.2} color={GRAY}>
          x
        </BigLine>
        <BigLine size={88} at={at('S23', 'tempo gasto')} color={RED}>
          TEMPO GASTO
        </BigLine>
      </div>
      <div style={{position: 'absolute', left: 260, top: 300}}>
        {items.map(([txt, ic, a], i) => {
          const k = ez(t, a - 0.1, 0.4);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 26, opacity: k, transform: `translateX(${(1 - k) * -60}px)`}}>
              <div style={{width: 110, height: 110, borderRadius: 16, background: 'rgba(227,22,29,0.18)', border: `4px solid ${RED}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={ic} size={78} color={PAPER} />
              </div>
              <div style={{fontFamily: HEAD, fontSize: 66, color: PAPER}}>{txt}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', right: 180, top: 320, textAlign: 'center', transform: `scale(${clock})`, opacity: Math.min(1, clock * 2)}}>
        <div style={{width: 260, height: 260, borderRadius: '50%', background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
          <Icon name="relogio" size={190} color="#fff" />
        </div>
        <div style={{fontFamily: HEAD, fontSize: 56, color: PAPER, marginTop: 20, lineHeight: 1.05}}>
          CADA HORA
          <br />
          PASSA A CONTAR
        </div>
      </div>
      <Footer text="Análise do canal" />
    </AbsoluteFill>
  );
};

/** S24 — balança 5 dias x 4 dias: a empresa aguenta? */
export const S24: React.FC = () => {
  const at = useAt();
  const t = useT();
  const aguenta = at('S24', 'a empresa aguenta');
  const decide = at('S24', 'voltar');
  const tilt = Math.sin(t * 1.6) * 9 * ez(t, 0.4, 0.8);
  const q = usePop(aguenta, 11);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.6} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', transform: `scale(${q})`, opacity: Math.min(1, q * 2)}}>
        <div style={{display: 'inline-block', background: PAPER, color: INK, fontFamily: HEAD, fontSize: 110, padding: '6px 40px 0', transform: 'rotate(-2deg)'}}>
          A EMPRESA <span style={{color: RED}}>AGUENTA?</span>
        </div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: ez(t, 0.2, 0.5)}}>
        <g transform={`translate(960 420) rotate(${tilt})`}>
          <rect x={-520} y={-8} width={1040} height={16} rx={8} fill={PAPER} />
          {[-480, 480].map((x, i) => (
            <g key={i} transform={`translate(${x} 0) rotate(${-tilt})`}>
              <path d="M0 0 L-110 170 M0 0 L110 170" stroke={GRAY} strokeWidth={4} />
              <path d="M-150 170 H150 Q120 230 0 230 Q-120 230 -150 170 Z" fill={i === 0 ? '#2a2a30' : RED} stroke={PAPER} strokeWidth={4} />
              <text x={0} y={150} textAnchor="middle" fontFamily="Anton" fontSize={84} fill={PAPER}>
                {i === 0 ? '5 DIAS' : '4 DIAS'}
              </text>
            </g>
          ))}
        </g>
        <path d="M960 420 L900 760 H1020 Z" fill="#2a2a30" stroke={PAPER} strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center'}}>
        <RedBox size={56} at={decide}>
          VOLTAR PARA 5 OU FICAR COM 4?
        </RedBox>
      </div>
      <MiniTarja at={decide + 0.6} />
      <Footer text="Autonomy, fev/2023" />
    </AbsoluteFill>
  );
};
