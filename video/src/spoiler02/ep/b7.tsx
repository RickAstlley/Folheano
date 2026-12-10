import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {BRoll, BigLine, COND, Cam, DarkBg, Footer, GRAY, HEAD, INK, Icon, Kicker, LogoMark, PAPER, RED, RedBox, Stamp, Vignette, blurIn, cl, ease3, ez, src, useT} from '../kit';
import {C, Globe} from '../Globe';
import type {Entry, Fx} from './Episode';
import {At, BLUE, Box, Card, GREEN, Label, Pop, YEL, gone, useW} from './parts';

// Blocos 7–9 (S66–S81): Brasil x Reino Unido lado a lado, o veredito, a pergunta e a tela final.

const SPA = 'Fonte: SPA / Ministério da Fazenda · dados de 2025';
const MP = 'Fonte: MP 1.394/2026 · 25/09/2026';
const PRAZO = 'Fonte: MP 1.394/2026 · prazo 04/03/2027';
const GC = 'Fonte: Gambling Commission · ano fiscal 2025/26';

// ───────────── tela dividida (S66–S72) ─────────────

const PX = [80, 990];
const PW = 850;
const PT = 150;
const PH = 690;

/** Os dois painéis (Brasil à esquerda, Reino Unido à direita) com bandeira e nome. */
const Halves: React.FC<{at?: number; dimL?: number; dimR?: number; children?: React.ReactNode}> = ({at = -1, dimL = 0, dimR = 0, children}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  const side = (i: number, dim: number) => {
    const color = i === 0 ? GREEN : BLUE;
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: PX[i],
          top: PT,
          width: PW,
          height: PH,
          borderRadius: 16,
          background: `linear-gradient(180deg, ${i === 0 ? 'rgba(34,181,115,0.13)' : 'rgba(47,125,225,0.15)'}, rgba(20,20,23,0.75))`,
          border: '3px solid rgba(255,255,255,0.1)',
          borderTop: `10px solid ${color}`,
          opacity: Math.min(1, k * 1.3) * (1 - dim * 0.6),
          filter: blurIn(k, 10),
          transform: `translateX(${(1 - k) * (i === 0 ? -80 : 80)}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 36px 0'}}>
          <Img src={src(i === 0 ? 'bandeira-br.png' : 'bandeira-uk.png')} style={{width: 96, height: 64, objectFit: 'cover', borderRadius: 6, border: '3px solid rgba(255,255,255,0.9)'}} />
          <div style={{fontFamily: HEAD, fontSize: 58, color: PAPER, lineHeight: 1.2}}>{i === 0 ? 'BRASIL' : 'REINO UNIDO'}</div>
        </div>
      </div>
    );
  };
  return (
    <>
      {side(0, dimL)}
      {side(1, dimR)}
      {children}
    </>
  );
};

/** Linha de item dentro de um painel (entra com desfoque). */
const Row: React.FC<{at: number; side: 0 | 1; y: number; children: React.ReactNode; color?: string; size?: number}> = ({at, side, y, children, color = PAPER, size = 54}) => {
  const t = useT();
  const k = ez(t, at, 0.55);
  return (
    <div
      style={{
        position: 'absolute',
        left: PX[side] + 40,
        top: y,
        width: PW - 80,
        fontFamily: HEAD,
        fontSize: size,
        color,
        lineHeight: 1.2,
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 10),
        transform: `translateY(${(1 - k) * 30}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Dot: React.FC<{c: string}> = ({c}) => <span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 11, background: c, marginRight: 22, verticalAlign: 'middle', marginTop: -10}} />;

const SplitBg: React.FC = () => (
  <>
    <DarkBg tint="#1e2024" />
    <Vignette k={0.7} />
  </>
);

const S66: React.FC = () => {
  const w = useW();
  const ag = w('S66', 'Agora, coloca');
  const base = w('S66', 'uma base');
  const merc = w('S66', 'um mercado');
  const cres = w('S66', 'crescendo');
  const preo = w('S66', 'uma preocupação');
  const its: [number, string, React.ReactNode][] = [
    [merc, 'MERCADO ONLINE GRANDE', <Icon key="a" name="predio" size={70} />],
    [cres, 'CRESCENDO RÁPIDO', <Icon key="b" name="repete" size={70} />],
    [preo, 'PREOCUPAÇÃO COM AS PESSOAS', <Icon key="c" name="alerta" size={70} color={YEL} />],
  ];
  return (
    <AbsoluteFill>
      <SplitBg />
      <Cam>
        <Halves at={ag}>
          {[0, 1].map((s) =>
            its.map(([a, l, ic], i) => (
              <Row key={`${s}${i}`} at={a + s * 0.15} side={s as 0 | 1} y={PT + 160 + i * 150} size={46}>
                <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
                  {ic}
                  <span>{l}</span>
                </div>
              </Row>
            )),
          )}
        </Halves>
        <Box at={base} x={0} y={PT + 600} w={1920} center>
          <RedBox size={56} at={base}>
            A MESMA BASE
          </RedBox>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

const S67: React.FC = () => {
  const w = useW();
  const dif = w('S67', 'A diferença');
  const ap = w('S67', 'apertou');
  const lim = w('S67', 'limite');
  const gir = w('S67', 'giro mais');
  const chk = w('S67', 'checagem');
  const imp = w('S67', 'imposto');
  const abr = w('S67', 'E manteve');
  const its: [number, string][] = [
    [lim, '£5 / £2 POR GIRO'],
    [gir, 'GIRO MÍNIMO 2,5 s'],
    [chk, 'CHECAGEM FINANCEIRA'],
    [imp, 'IMPOSTO 21% → 40%'],
  ];
  return (
    <AbsoluteFill>
      <SplitBg />
      <Cam>
        <Halves at={-1} dimL={1}>
          <Row at={dif} side={0} y={PT + 200} color={GRAY} size={50}>
            O QUE CADA UM FEZ DEPOIS?
          </Row>
          <Row at={ap} side={1} y={PT + 120} color={BLUE} size={44}>
            APERTOU POR DENTRO
          </Row>
          {its.map(([a, l], i) => (
            <Row key={l} at={a} side={1} y={PT + 200 + i * 90} size={50}>
              <Dot c={BLUE} />
              {l}
            </Row>
          ))}
        </Halves>
        <div style={{position: 'absolute', left: PX[1] + 260, top: PT + 560}}>
          <Stamp at={abr} size={84} color={GREEN} rot={-6}>
            ABERTO
          </Stamp>
        </div>
      </Cam>
      <Footer text="Fonte: limites 09/04 e 21/05/2025 · levy 06/04/2025 · Remote Gaming Duty abr/2026" at={lim} />
    </AbsoluteFill>
  );
};

const S68: React.FC = () => {
  const w = useW();
  const tb = w('S68', 'também apertou');
  const out = w('S68', 'Outorga');
  const end = w('S68', 'endereço');
  const mais = w('S68', 'mais de');
  const aut = w('S68', 'autoexclusão');
  const its: [number, React.ReactNode][] = [
    [out, 'OUTORGA DE R$ 30 MI'],
    [end, <>ENDEREÇO <span key="b" style={{color: GREEN}}>.BET.BR</span></>],
    [mais, '+25 MIL SITES BLOQUEADOS'],
    [aut, 'AUTOEXCLUSÃO'],
  ];
  const ru = ['£5 / £2 POR GIRO', 'GIRO MÍNIMO 2,5 s', 'CHECAGEM FINANCEIRA', 'IMPOSTO 21% → 40%'];
  return (
    <AbsoluteFill>
      <SplitBg />
      <Cam>
        <Halves at={-1} dimR={0.6}>
          <Row at={tb} side={0} y={PT + 120} color={GREEN} size={44}>
            TAMBÉM APERTOU PRIMEIRO
          </Row>
          {its.map(([a, l], i) => (
            <Row key={i} at={a} side={0} y={PT + 200 + i * 90} size={50}>
              <Dot c={GREEN} />
              {l}
            </Row>
          ))}
          {ru.map((l, i) => (
            <Row key={l} at={-1} side={1} y={PT + 200 + i * 90} size={50} color="rgba(255,250,240,0.6)">
              <Dot c={BLUE} />
              {l}
            </Row>
          ))}
        </Halves>
      </Cam>
      <Footer text={SPA} at={out} />
    </AbsoluteFill>
  );
};

/** Interruptor (ligado → desligado em `off`). */
const Switch: React.FC<{off: number; label: string}> = ({off, label}) => {
  const t = useT();
  const k = interpolate(t, [off, off + 0.35], [0, 1], {...cl, easing: ease3});
  const on = 1 - k;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
      <div style={{width: 200, height: 100, borderRadius: 50, background: on > 0.5 ? GREEN : '#3a3a40', position: 'relative', border: '4px solid rgba(255,255,255,0.7)'}}>
        <div style={{position: 'absolute', top: 8, left: 8 + on * 100, width: 76, height: 76, borderRadius: 38, background: PAPER, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}} />
      </div>
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 36, letterSpacing: 2, color: on > 0.5 ? PAPER : GRAY}}>{label}</div>
    </div>
  );
};

/** Botão de volume girando para baixo (o tamanho diminui, não some). */
const Knob: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 1.6], [0, 1], {...cl, easing: ease3});
  const ang = -120 + 220 * (1 - k * 0.6);
  return (
    <svg width={260} height={260}>
      {Array.from({length: 11}, (_, i) => {
        const a = ((-210 + i * 24) * Math.PI) / 180;
        const lit = i / 10 <= 1 - k * 0.6;
        return <line key={i} x1={130 + Math.cos(a) * 112} y1={130 + Math.sin(a) * 112} x2={130 + Math.cos(a) * 126} y2={130 + Math.sin(a) * 126} stroke={lit ? BLUE : 'rgba(255,255,255,0.2)'} strokeWidth={8} strokeLinecap="round" />;
      })}
      <circle cx={130} cy={130} r={90} fill="#2a2d33" stroke="rgba(255,255,255,0.6)" strokeWidth={4} />
      <line x1={130} y1={130} x2={130 + Math.cos((ang * Math.PI) / 180) * 70} y2={130 + Math.sin((ang * Math.PI) / 180) * 70} stroke={PAPER} strokeWidth={10} strokeLinecap="round" />
    </svg>
  );
};

const S69: React.FC = () => {
  const t = useT();
  const w = useW();
  const set = w('S69', 'setembro');
  const mud = w('S69', 'mudou');
  const pro = w('S69', 'proibir tudo');
  const nun = w('S69', 'nunca');
  return (
    <AbsoluteFill>
      <SplitBg />
      <Cam>
        <Halves at={-1}>
          <Row at={0} side={0} y={PT + 150} size={44} color={GRAY}>
            ESTRATÉGIA
          </Row>
          <div style={{position: 'absolute', left: PX[0] + 40, top: PT + 230, opacity: ez(t, 0, 0.5)}}>
            <Switch off={mud} label="MERCADO REGULADO" />
          </div>
          <Row at={set} side={0} y={PT + 380} size={60} color={RED}>
            25/09/2026
          </Row>
          <div style={{position: 'absolute', left: PX[0] + 60, top: PT + 490}}>
            <Stamp at={pro} size={74} rot={-7}>
              PROIBIR TUDO
            </Stamp>
          </div>
          <div style={{position: 'absolute', left: PX[1] + 300, top: PT + 140, opacity: ez(t, 0, 0.5)}}>
            <Knob at={0.6} />
          </div>
          <Row at={0.8} side={1} y={PT + 420} size={46} color={BLUE}>
            LIMITE: MEXE NO TAMANHO
          </Row>
          <Row at={nun} side={1} y={PT + 510} size={56}>
            NUNCA PROIBIU
          </Row>
        </Halves>
      </Cam>
      <Footer text={MP} at={set} />
    </AbsoluteFill>
  );
};

/** Cartão de pergunta. */
const Ask: React.FC<{at: number; side: 0 | 1; children: React.ReactNode; color: string}> = ({at, side, children, color}) => (
  <Pop at={at} rot={side === 0 ? -2 : 2} style={{position: 'absolute', left: PX[side] + 60, top: PT + 230, width: PW - 120}}>
    <div style={{background: PAPER, color: INK, borderRadius: 18, padding: '40px 40px 30px', boxShadow: '0 30px 70px rgba(0,0,0,0.6)', borderLeft: `16px solid ${color}`}}>
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: '#555'}}>A PERGUNTA</div>
      <div style={{fontFamily: HEAD, fontSize: 92, lineHeight: 1.16, marginTop: 8}}>{children}</div>
    </div>
  </Pop>
);

const S70: React.FC = () => {
  const w = useW();
  const mud = w('S70', 'isso muda');
  const qua = w('S70', 'quanto');
  const pod = w('S70', 'pode apostar', 1);
  return (
    <AbsoluteFill>
      <SplitBg />
      <Cam>
        <Halves at={-1}>
          <Row at={mud} side={0} y={PT + 130} size={40} color={GRAY}>
            ATÉ A PERGUNTA MUDA
          </Row>
          <Ask at={qua} side={1} color={BLUE}>
            QUANTO POR GIRO?
          </Ask>
          <Ask at={pod} side={0} color={RED}>
            PODE OU NÃO PODE?
          </Ask>
        </Halves>
      </Cam>
    </AbsoluteFill>
  );
};

/** Mini-gráfico trimestral (barras). */
const Mini: React.FC<{at: number; label: string; vals: number[]}> = ({at, label, vals}) => {
  const t = useT();
  return (
    <div style={{width: 230}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 12, height: 150, borderBottom: '3px solid rgba(255,255,255,0.4)'}}>
        {vals.map((v, i) => {
          const k = interpolate(t, [at + i * 0.12, at + i * 0.12 + 0.5], [0, 1], {...cl, easing: ease3});
          return <div key={i} style={{width: 42, height: 150 * v * k, background: BLUE, borderRadius: '6px 6px 0 0'}} />;
        })}
      </div>
      <div style={{fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: PAPER, marginTop: 10, opacity: ez(t, at, 0.4)}}>{label}</div>
    </div>
  );
};

const S71: React.FC = () => {
  const t = useT();
  const w = useW();
  const mede = w('S71', 'Outra diferença');
  const pub = w('S71', 'publica');
  const ses = w('S71', 'sessões');
  const gir = w('S71', 'giros');
  const dur = w('S71', 'duração');
  const br = w('S71', 'Do Brasil');
  const eq = w('S71', 'equivalente');
  return (
    <AbsoluteFill>
      <SplitBg />
      <Cam>
        <Halves at={-1} dimL={1 - ez(t, br - 0.2, 0.5)}>
          <Row at={mede} side={0} y={PT + 130} size={40} color={GRAY}>
            O QUE CADA PAÍS MEDE
          </Row>
          <Row at={pub} side={1} y={PT + 130} size={44} color={BLUE}>
            DADOS POR TRIMESTRE
          </Row>
          <div style={{position: 'absolute', left: PX[1] + 40, top: PT + 230, display: 'flex', gap: 34}}>
            <Mini at={ses} label="SESSÕES" vals={[0.9, 0.85, 0.8, 0.78]} />
            <Mini at={gir} label="GIROS" vals={[0.7, 0.78, 0.84, 0.92]} />
            <Mini at={dur} label="DURAÇÃO" vals={[0.88, 0.8, 0.74, 0.7]} />
          </div>
          <Row at={br} side={0} y={PT + 230} size={50}>
            JOGO PROBLEMÁTICO:
          </Row>
          <div style={{position: 'absolute', left: PX[0] + 40, top: PT + 320, opacity: ez(t, eq - 0.2, 0.5)}}>
            <div style={{border: '4px dashed rgba(255,255,255,0.5)', borderRadius: 14, padding: '30px 40px', width: PW - 160}}>
              <div style={{fontFamily: HEAD, fontSize: 64, color: RED, lineHeight: 1.2}}>SEM NÚMERO EQUIVALENTE</div>
              <div style={{fontFamily: COND, fontWeight: 600, fontSize: 32, letterSpacing: 2, color: GRAY, marginTop: 6}}>PRA COMPARAR COM O REINO UNIDO</div>
            </div>
          </div>
        </Halves>
      </Cam>
      <Footer text="Fonte: Gambling Commission · 2025/26" at={pub} />
    </AbsoluteFill>
  );
};

const S72: React.FC = () => {
  const t = useT();
  const w = useW();
  const pc = w('S72', 'ponto cego');
  const il = w('S72', 'o mercado ilegal');
  const aq = w('S72', 'Aqui');
  const la = w('S72', 'Lá');
  const k = ez(t, pc - 0.1, 0.7);
  return (
    <AbsoluteFill>
      <SplitBg />
      <Cam>
        <Halves at={-1}>
          <Row at={aq} side={0} y={PT + 380} size={60}>
            +25 MIL SITES
          </Row>
          <Row at={aq + 0.4} side={0} y={PT + 455} size={50} color={GRAY}>
            BLOQUEADOS
          </Row>
          <Row at={la} side={1} y={PT + 380} size={56}>
            ESTIMATIVAS
          </Row>
          <Row at={la + 0.4} side={1} y={PT + 455} size={50} color={GRAY}>
            DIVERGEM (QUEM PAGA?)
          </Row>
        </Halves>
        {/* faixa escura no meio */}
        <div style={{position: 'absolute', left: 0, right: 0, top: PT + 160, height: 190, background: `linear-gradient(90deg, transparent, rgba(0,0,0,${0.85 * k}) 15%, rgba(0,0,0,${0.85 * k}) 85%, transparent)`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: PT + 185, textAlign: 'center', opacity: k, filter: blurIn(k, 10)}}>
          <span style={{fontFamily: HEAD, fontSize: 110, color: YEL, lineHeight: 1.2}}>?</span>
          <span style={{fontFamily: HEAD, fontSize: 76, color: PAPER, marginLeft: 30, lineHeight: 1.2, opacity: ez(t, il, 0.5)}}>PONTO CEGO: MERCADO ILEGAL</span>
        </div>
      </Cam>
      <Footer text="Fonte: SPA / Ministério da Fazenda · 2025 (BR); mercado ilegal (RU): estimativas divergem" at={aq} />
    </AbsoluteFill>
  );
};

// ───────────── S73–S75 ─────────────

/** Estrada que se divide em duas: LIMITAR (com pegadas) e PROIBIR (vazia). */
const S73: React.FC = () => {
  const t = useT();
  const w = useW();
  const ent = w('S73', 'Então');
  const cam = w('S73', 'Um caminho');
  const lim = w('S73', 'limitar');
  const ano = w('S73', 'um ano');
  const at = w('S73', 'Mas atenção');
  const nao = w('S73', 'não testou');
  const road = interpolate(t, [ent, ent + 1.4], [0, 1], {...cl, easing: ease3});
  const steps = 9;
  return (
    <AbsoluteFill>
      <DarkBg tint="#1b1f1c" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M960 860 L960 600" stroke="#3a3d42" strokeWidth={150} strokeDasharray={`${300 * road} 600`} />
        <path d="M960 610 C 960 480, 620 420, 470 230" stroke="#3a3d42" strokeWidth={120} fill="none" strokeDasharray={`${560 * road} 900`} />
        <path d="M960 610 C 960 480, 1300 420, 1450 230" stroke="#3a3d42" strokeWidth={120} fill="none" strokeDasharray={`${560 * road} 900`} />
        {Array.from({length: steps}, (_, i) => {
          const p = (i / (steps - 1)) * 0.82;
          const x = 960 - 490 * p * p * 0.95 - (i % 2 ? 18 : -18);
          const y = 830 - 590 * p;
          const k = ez(t, ano + i * 0.12, 0.25);
          return <ellipse key={i} cx={x} cy={y} rx={14} ry={22} fill={BLUE} opacity={k * 0.9} transform={`rotate(${-20 - p * 30} ${x} ${y})`} />;
        })}
      </svg>
      <Vignette k={0.7} />
      <Cam>
        <Box at={cam} x={240} y={110}>
          <div style={{background: BLUE, padding: '10px 30px 4px', borderRadius: 8}}>
            <span style={{fontFamily: HEAD, fontSize: 70, color: '#fff', lineHeight: 1.2}}>LIMITAR</span>
          </div>
          <Label color={PAPER} size={32} style={{marginTop: 10, opacity: ez(t, ano, 0.4)}}>
            1 ANO DE DADOS
          </Label>
        </Box>
        <Box at={lim + 0.4} x={1300} y={110}>
          <div style={{background: '#3a3a40', padding: '10px 30px 4px', borderRadius: 8}}>
            <span style={{fontFamily: HEAD, fontSize: 70, color: PAPER, lineHeight: 1.2}}>PROIBIR</span>
          </div>
          <Label color={GRAY} size={32} style={{marginTop: 10, opacity: ez(t, nao, 0.4)}}>
            NINGUÉM PASSOU POR AQUI
          </Label>
        </Box>
        <Box at={at} x={0} y={690} w={1920} center>
          <RedBox size={58} at={at + 0.6}>
            NÃO É O FINAL DO BRASIL
          </RedBox>
        </Box>
        <div style={{position: 'absolute', left: 1330, top: 300}}>
          <Stamp at={nao} size={56} rot={-8}>
            RU NÃO TESTOU
          </Stamp>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const S74: React.FC = () => {
  const t = useT();
  const w = useW();
  const ac = w('S74', 'Isso quer');
  const vid = w('S74', 'Esse vídeo');
  const pro = w('S74', 'A proteção');
  const ile = w('S74', 'o mercado ilegal');
  const bal = w('S74', 'A balança');
  const voc = w('S74', 'Você decide');
  const tilt = Math.sin(t * 1.3) * 4 * ez(t, ile, 1);
  const show = ez(t, pro - 0.4, 0.6);
  const pan = (side: -1 | 1, at: number, label: React.ReactNode, color: string) => {
    const dy = side * Math.sin((tilt * Math.PI) / 180) * 360;
    const k = ez(t, at, 0.5);
    return (
      <div style={{position: 'absolute', left: 960 + side * 360 - 230, top: 470 + dy, width: 460, textAlign: 'center'}}>
        <div style={{width: 2, height: 90, background: 'rgba(255,255,255,0.6)', margin: '0 auto'}} />
        <div style={{height: 26, borderRadius: '0 0 230px 230px', background: '#4a4d55', border: '3px solid rgba(255,255,255,0.6)'}} />
        <div style={{fontFamily: HEAD, fontSize: 50, color, lineHeight: 1.2, marginTop: 16, opacity: k, filter: blurIn(k, 10)}}>{label}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <Cam>
        <Box at={ac} x={0} y={70} w={1920} center>
          <BigLine size={90} at={ac}>
            O BRASIL <span style={{color: GREEN}}>ACERTOU</span> OU <span style={{color: RED}}>ERROU</span>?
          </BigLine>
          <Label color={GRAY} size={32} style={{marginTop: 6, opacity: ez(t, vid, 0.4)}}>
            ESTE VÍDEO NÃO RESPONDE POR VOCÊ
          </Label>
        </Box>
        <div style={{opacity: show}}>
          <div style={{position: 'absolute', left: 945, top: 420, width: 30, height: 380, background: '#5a5d65', borderRadius: 8}} />
          <div style={{position: 'absolute', left: 860, top: 790, width: 200, height: 30, background: '#5a5d65', borderRadius: 8}} />
          <div style={{position: 'absolute', left: 960 - 380, top: 455, width: 760, height: 16, background: PAPER, borderRadius: 8, transform: `rotate(${tilt}deg)`}} />
          <div style={{position: 'absolute', left: 940, top: 440, width: 40, height: 40, borderRadius: 20, background: YEL}} />
          {pan(-1, pro, 'PROTEÇÃO', GREEN)}
          {pan(1, ile, <>MERCADO ILEGAL<br />· ARRECADAÇÃO</>, RED)}
        </div>
        <Box at={voc} x={1380} y={270} leave={99}>
          <Stamp at={voc} size={66} color={YEL} rot={-6}>
            VOCÊ DECIDE
          </Stamp>
        </Box>
        <Box at={bal} x={110} y={270}>
          <Label color={PAPER} size={34}>
            A BALANÇA TÁ AÍ
          </Label>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

/** Livro: fechado (RU) ou aberto com a página em branco (BR). */
const Book: React.FC<{open: boolean; at: number; color: string; title?: React.ReactNode; page?: React.ReactNode}> = ({open, at, color, title, page}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  return (
    <div style={{opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 50}px)`}}>
      {open ? (
        <div style={{display: 'flex', boxShadow: '0 40px 80px rgba(0,0,0,0.7)'}}>
          <div style={{width: 300, height: 400, background: '#efe9de', borderRight: '3px solid #c9c2b4', borderTop: `12px solid ${color}`, padding: 30}}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} style={{height: 12, background: '#d3ccbe', marginTop: 24, width: `${90 - i * 8}%`}} />
            ))}
          </div>
          <div style={{width: 300, height: 400, background: '#faf6ee', borderTop: `12px solid ${color}`, padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            {page}
          </div>
        </div>
      ) : (
        <div style={{width: 320, height: 420, background: color, borderRadius: '8px 16px 16px 8px', boxShadow: '0 40px 80px rgba(0,0,0,0.7), inset 18px 0 0 rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 30, textAlign: 'center'}}>
          {title}
        </div>
      )}
    </div>
  );
};

const S75: React.FC = () => {
  const t = useT();
  const w = useW();
  const nem = w('S75', 'E o Brasil');
  const ru = w('S75', 'O Reino');
  const br = w('S75', 'O Brasil', 1);
  const mp = w('S75', 'uma medida');
  const pr = w('S75', 'um prazo');
  const qu = w('S75', 'quatro');
  const ver = w('S75', 'E é aí');
  return (
    <AbsoluteFill>
      <DarkBg tint="#202226" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={nem} x={0} y={70} w={1920} center>
          <BigLine size={76} at={nem}>
            O BRASIL AINDA NÃO CHEGOU NO FINAL
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 1180, top: 250}}>
          <Book
            open={false}
            at={ru}
            color={BLUE}
            title={
              <div style={{fontFamily: HEAD, fontSize: 56, color: '#fff', lineHeight: 1.2}}>
                REINO UNIDO
                <br />
                <span style={{fontSize: 44}}>1 ANO DE DADOS</span>
              </div>
            }
          />
        </div>
        <div style={{position: 'absolute', left: 200, top: 250}}>
          <Book
            open
            at={br}
            color={GREEN}
            page={
              <>
                <div style={{fontFamily: COND, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: '#777', opacity: ez(t, mp, 0.4)}}>MP 1.394/2026</div>
                <div style={{fontFamily: HEAD, fontSize: 50, color: INK, lineHeight: 1.2, marginTop: 20, opacity: ez(t, qu, 0.4)}}>04/03/2027</div>
                <div style={{fontFamily: COND, fontWeight: 600, fontSize: 26, letterSpacing: 2, color: '#999', marginTop: 10, opacity: ez(t, qu + 0.5, 0.4)}}>(EM BRANCO)</div>
              </>
            }
          />
          <Label color={PAPER} size={34} style={{marginTop: 26, opacity: ez(t, pr, 0.4)}}>
            BRASIL: UMA MP E UM PRAZO
          </Label>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: ez(t, ver, 0.5)}}>
          <Label color={RED} size={40}>
            AGORA, O VEREDITO
          </Label>
        </div>
      </Cam>
      <Footer text={PRAZO} at={qu} />
    </AbsoluteFill>
  );
};

// ───────────── VEREDITO (S76–S78) ─────────────

const S76: React.FC = () => {
  const t = useT();
  const w = useW();
  const lim = w('S76', 'limitou');
  const ses = w('S76', 'doze');
  const rec = w('S76', 'quinze');
  const mat = w('S76', 'Limitar');
  const line = (at: number, l: string, v: string, c: string) => {
    const k = ez(t, at, 0.5);
    return (
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', width: 1200, borderBottom: '3px solid rgba(255,255,255,0.15)', padding: '14px 0', opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10)}}>
        <span style={{fontFamily: COND, fontWeight: 700, fontSize: 50, letterSpacing: 3, color: PAPER}}>{l}</span>
        <span style={{fontFamily: HEAD, fontSize: 110, color: c, lineHeight: 1.16}}>{v}</span>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <DarkBg tint="#161618" />
      <Vignette k={0.8} />
      <Cam push={0.04}>
        <div style={{position: 'absolute', left: 360, top: 110}}>
          <Kicker at={0}>VEREDITO · REINO UNIDO</Kicker>
          <BigLine size={70} at={lim} color={GRAY}>
            LIMITOU A APOSTA. O MERCADO CONTINUOU.
          </BigLine>
          <div style={{marginTop: 20}}>
            {line(ses - 0.1, 'SESSÕES +1 HORA', '−12%', RED)}
            {line(rec - 0.1, 'RECEITA DOS SLOTS', '+15,5%', GREEN)}
          </div>
          <div style={{marginTop: 40}}>
            <RedBox size={84} at={mat}>
              LIMITAR NÃO MATOU O JOGO.
            </RedBox>
          </div>
        </div>
      </Cam>
      <Footer text={GC} at={ses} />
    </AbsoluteFill>
  );
};

const S77: React.FC = () => {
  const w = useW();
  const esc = w('S77', 'escolheu');
  const pro = w('S77', 'proibir');
  const its: [number, string][] = [
    [w('S77', 'Exploração'), 'EXPLORAÇÃO'],
    [w('S77', 'oferta'), 'OFERTA'],
    [w('S77', 'intermediação'), 'INTERMEDIAÇÃO'],
    [w('S77', 'propaganda'), 'PROPAGANDA'],
  ];
  const qf = w('S77', 'quota');
  return (
    <AbsoluteFill>
      <DarkBg tint="#1d1515" />
      <Vignette k={0.8} />
      <Cam>
        <Box at={esc} x={110} y={110}>
          <Kicker at={esc}>VEREDITO · BRASIL</Kicker>
          <BigLine size={110} at={pro}>
            PROIBIR <span style={{color: RED}}>TUDO</span>
          </BigLine>
          <BigLine size={44} at={esc + 0.2} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            O CAMINHO MAIS RADICAL QUE EXISTE
          </BigLine>
        </Box>
        {its.map(([a, l], i) => (
          <Card key={l} at={a} x={110 + i * 430} y={430} w={400} h={250} top={RED}>
            <div style={{fontFamily: HEAD, fontSize: l.length > 10 ? 46 : 58, color: PAPER, lineHeight: 1.2}}>{l}</div>
            <div style={{marginTop: 30}}>
              <Stamp at={a + 0.25} size={44} rot={-8}>
                PROIBIDO
              </Stamp>
            </div>
          </Card>
        ))}
        <Box at={qf} x={0} y={730} w={1920} center>
          <Label color={PAPER} size={36}>
            APOSTA DE QUOTA FIXA
          </Label>
        </Box>
      </Cam>
      <Footer text={MP} at={pro} />
    </AbsoluteFill>
  );
};

/** Ampulheta simples (areia descendo). */
const Hourglass: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 9], [0, 1], cl);
  return (
    <svg width={260} height={380} viewBox="0 0 260 380">
      <rect x={20} y={0} width={220} height={22} rx={8} fill={PAPER} />
      <rect x={20} y={358} width={220} height={22} rx={8} fill={PAPER} />
      <path d="M40 22 L220 22 L140 190 L220 358 L40 358 L120 190 Z" fill="rgba(255,255,255,0.08)" stroke={PAPER} strokeWidth={5} />
      <path d={`M${40 + 80 * k} ${22 + 168 * k} L${220 - 80 * k} ${22 + 168 * k} L130 190 Z`} fill={YEL} />
      <path d={`M${130 - 85 * k} 352 L${130 + 85 * k} 352 L130 ${352 - 120 * k} Z`} fill={YEL} />
      <line x1={130} y1={190} x2={130} y2={350} stroke={YEL} strokeWidth={4} opacity={k < 1 ? 0.8 : 0} />
    </svg>
  );
};

const S78: React.FC = () => {
  const t = useT();
  const w = useW();
  const def = w('S78', 'definitiva');
  const cong = w('S78', 'Congresso');
  const qu = w('S78', 'quatro');
  const la = w('S78', 'Lá');
  const aq = w('S78', 'Aqui');
  const o1 = gone(t, la - 0.3);
  return (
    <AbsoluteFill>
      <DarkBg tint="#1d1515" />
      <Vignette k={0.8} />
      <Cam>
        <div style={{opacity: o1}}>
          <Box at={0} x={110} y={150}>
            <BigLine size={100} at={0.1}>
              AINDA <span style={{color: RED}}>NÃO É</span>
            </BigLine>
            <BigLine size={100} at={def - 0.2}>
              DEFINITIVA.
            </BigLine>
            <BigLine size={56} at={cong} font={COND} style={{fontWeight: 600, letterSpacing: 2, marginTop: 20}}>
              QUEM DECIDE: CONGRESSO
            </BigLine>
            <div style={{marginTop: 24}}>
              <RedBox size={70} at={qu}>
                ATÉ 04/03/2027
              </RedBox>
            </div>
          </Box>
          <div style={{position: 'absolute', left: 1320, top: 200, opacity: ez(t, 0.2, 0.6)}}>
            <Hourglass at={0} />
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 200}}>
          <Box at={la} x={0} y={0} style={{position: 'relative'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontFamily: HEAD, fontSize: 190, color: BLUE, lineHeight: 1.16}}>LÁ</div>
              <Label color={PAPER} size={48}>
                A HISTÓRIA TEM FINAL ✓
              </Label>
            </div>
          </Box>
          <Box at={aq} x={0} y={0} style={{position: 'relative'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontFamily: HEAD, fontSize: 190, color: GREEN, lineHeight: 1.16}}>AQUI</div>
              <Label color={PAPER} size={48}>
                AINDA NÃO…
              </Label>
            </div>
          </Box>
        </div>
      </Cam>
      <Footer text={PRAZO} at={qu} />
    </AbsoluteFill>
  );
};

// ───────────── PERGUNTA FINAL (S79–S81) ─────────────

const Choice: React.FC<{at: number; letter: string; label: string; sub: string; color: string; x: number}> = ({at, letter, label, sub, color, x}) => {
  const t = useT();
  const pulse = 1 + 0.02 * Math.sin((t - at) * 5) * ez(t, at + 0.6, 0.5);
  return (
    <Pop at={at} style={{position: 'absolute', left: x, top: 470, transform: `scale(${pulse})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28, background: 'rgba(20,20,23,0.9)', border: `5px solid ${color}`, borderRadius: 22, padding: '26px 44px 26px 26px', width: 720}}>
        <div style={{width: 130, height: 130, borderRadius: 65, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 96, color: '#fff', lineHeight: 1.2, paddingTop: 6}}>{letter}</div>
        <div>
          <div style={{fontFamily: HEAD, fontSize: 84, color: PAPER, lineHeight: 1.2}}>{label}</div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 32, letterSpacing: 2, color: GRAY}}>{sub}</div>
        </div>
      </div>
    </Pop>
  );
};

const S79: React.FC = () => {
  const t = useT();
  const w = useW();
  const per = w('S79', 'Então eu');
  const cam = w('S79', 'O Brasil');
  const com = w('S79', 'Comenta');
  const lim = w('S79', 'Limitar');
  const pro = w('S79', 'proibir');
  const bub = 1 + 0.08 * Math.sin((t - com) * 6) * ez(t, com, 0.3);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <Cam>
        <Box at={per} x={0} y={110} w={1920} center>
          <Kicker at={per}>EU TE PERGUNTO</Kicker>
          <BigLine size={96} at={cam}>
            O BRASIL VAI PELO <span style={{color: YEL}}>MESMO CAMINHO</span>?
          </BigLine>
        </Box>
        <Choice at={lim} letter="A" label="LIMITAR" sub="COMO O REINO UNIDO" color={BLUE} x={180} />
        <Choice at={pro} letter="B" label="PROIBIR" sub="COMO FOI FEITO AQUI" color={RED} x={1020} />
        <Box at={com} x={0} y={700} w={1920} center>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 22, transform: `scale(${bub})`}}>
            <Icon name="chat" size={80} color={YEL} />
            <span style={{fontFamily: HEAD, fontSize: 70, color: PAPER, lineHeight: 1.2}}>COMENTA A OU B</span>
          </div>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

/** Celular com cadeado sobre a carteira escolar. */
const PhoneLock: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  return (
    <svg width={420} height={420} viewBox="0 0 420 420" style={{opacity: k, filter: blurIn(k, 10)}}>
      <rect x={20} y={300} width={380} height={30} rx={8} fill="#8a6a45" />
      <rect x={50} y={330} width={20} height={80} fill="#6d5236" />
      <rect x={350} y={330} width={20} height={80} fill="#6d5236" />
      <rect x={140} y={40} width={150} height={260} rx={22} fill="#1a1a1e" stroke={PAPER} strokeWidth={6} />
      <rect x={155} y={70} width={120} height={200} rx={8} fill="#2b2f36" />
      <g transform={`translate(215 170) scale(${0.6 + 0.4 * ez(t, at + 0.4, 0.4)})`}>
        <path d="M-28 -6 L-28 -30 A28 28 0 0 1 28 -30 L28 -6" stroke={YEL} strokeWidth={10} fill="none" />
        <rect x={-42} y={-8} width={84} height={64} rx={10} fill={YEL} />
      </g>
    </svg>
  );
};

const S80: React.FC = () => {
  const t = useT();
  const w = useW();
  const prox = w('S80', 'próximo');
  const cel = w('S80', 'celulares');
  const br = w('S80', 'Mais um');
  const hol = w('S80', 'Holanda');
  return (
    <AbsoluteFill>
      <DarkBg tint="#141418" />
      <Globe
        cx={1480}
        keys={[
          {t: 0, c: C.BR.c, s: 500},
          {t: br + 0.3, c: C.BR.c, s: 520},
          {t: hol + 0.4, c: C.NL.c, s: 900},
          {t: hol + 4, c: [6, 52.4], s: 1000},
        ]}
        lit={[
          {id: C.BR.id, color: GREEN, at: br - 0.2, out: hol - 0.2},
          {id: C.NL.id, color: YEL, at: hol},
        ]}
        arcs={[{from: [-47, -15], to: C.NL.c, at: hol - 0.6, d: 1.2, color: YEL}]}
      />
      <Vignette k={0.75} />
      <Cam>
        <Box at={prox} x={110} y={150}>
          <Kicker at={prox}>PRÓXIMO EPISÓDIO</Kicker>
          <BigLine size={100} at={cel}>
            CELULARES
          </BigLine>
          <BigLine size={100} at={cel + 0.4}>
            BANIDOS NAS <span style={{color: YEL}}>ESCOLAS</span>
          </BigLine>
          <BigLine size={44} at={br} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            O BRASIL DISCUTE AGORA. A HOLANDA JÁ DISCUTIU.
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 200, top: 520}}>
          <PhoneLock at={cel + 0.3} />
        </div>
        <div style={{position: 'absolute', left: 1300, top: 700, opacity: ez(t, hol + 0.3, 0.5)}}>
          <span style={{fontFamily: HEAD, fontSize: 64, color: PAPER, lineHeight: 1.2}}>HOLANDA: ???</span>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const S81: React.FC = () => {
  const t = useT();
  const w = useW();
  const la = w('S81', 'Lá');
  const sei = w('S81', 'E eu');
  const ins = w('S81', 'Se inscreve');
  const lg = ez(t, 0, 0.7);
  return (
    <AbsoluteFill>
      <DarkBg tint="#121214" />
      <Vignette k={0.8} />
      <Cam push={0.02}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', opacity: lg, filter: blurIn(lg, 10)}}>
          <LogoMark scale={1.6} style={{transformOrigin: 'center top'}} />
        </div>
        <Box at={la} x={0} y={420} w={1920} center>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 10}}>
            <span style={{fontFamily: HEAD, fontSize: 90, color: PAPER, lineHeight: 1.2}}>HOLANDA:</span>
            <Img src={src('tarja-spoiler.png')} style={{width: 460, transform: `rotate(${-5 + Math.sin(t * 2) * 1}deg) scale(${0.85 + 0.15 * ez(t, la + 0.4, 0.25)})`, filter: 'drop-shadow(0 16px 24px rgba(0,0,0,0.7))', opacity: ez(t, la + 0.4, 0.2)}} />
          </div>
        </Box>
        <Box at={sei} x={0} y={600} w={1920} center>
          <BigLine size={80} at={sei}>
            E EU SEI COMO <span style={{color: RED}}>TERMINA</span>.
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center'}}>
          <Pop at={ins} style={{display: 'inline-block'}}>
            <span style={{background: RED, color: '#fff', fontFamily: HEAD, fontSize: 60, padding: '14px 50px 8px', borderRadius: 12, lineHeight: 1.2, display: 'inline-block'}}>SE INSCREVE</span>
          </Pop>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const B7: Entry[] = [
  ['S66', null, S66],
  ['S67', null, S67],
  ['S68', null, S68],
  ['S69', null, S69],
  ['S70', null, S70],
  ['S71', null, S71],
  ['S72', null, S72],
  ['S73', null, S73],
  ['S74', null, S74],
  ['S75', null, S75],
  ['S76', null, S76],
  ['S77', null, S77],
  ['S78', null, S78],
  ['S79', null, S79],
  ['S80', null, S80],
  ['S81', null, S81],
];

const A = At;
export const SFX7: Fx[] = [
  ['swish', A('S66', 'Agora, coloca'), 0.3],
  ['carimbo', A('S66', 'uma base'), 0.35],
  ...(['limite', 'giro mais', 'checagem', 'imposto'] as const).map((p) => ['tick', A('S67', p), 0.25] as Fx),
  ['carimbo', A('S67', 'E manteve', 0.1), 0.42],
  ...(['Outorga', 'endereço', 'mais de', 'autoexclusão'] as const).map((p) => ['tick', A('S68', p), 0.25] as Fx),
  ['seco', A('S69', 'mudou', 0.1), 0.45],
  ['carimbo', A('S69', 'proibir tudo'), 0.5],
  ['swish', A('S70', 'quanto'), 0.28],
  ['swish', A('S70', 'pode apostar', 0, 1), 0.28],
  ['pulso', A('S71', 'sessões'), 0.2],
  ['pulso', A('S71', 'giros'), 0.2],
  ['pulso', A('S71', 'duração'), 0.2],
  ['seco', A('S71', 'equivalente'), 0.35],
  ['whoosh', A('S72', 'ponto cego', -0.1), 0.35],
  ['carimbo', A('S73', 'não testou'), 0.45],
  ['impacto', A('S73', 'Mas atenção', 0.6), 0.35],
  ['carimbo', A('S74', 'Você decide'), 0.45],
  ['pagina', A('S75', 'O Brasil', 0, 1), 0.35],
  ['tick', A('S75', 'quatro'), 0.3],
  ['impacto', A('S76', 'doze'), 0.42],
  ['impacto', A('S76', 'quinze'), 0.42],
  ['impacto', A('S76', 'Limitar'), 0.55],
  ...(['Exploração', 'oferta', 'intermediação', 'propaganda'] as const).map((p) => ['carimbo', A('S77', p, 0.25), 0.38] as Fx),
  ['impacto', A('S78', 'quatro'), 0.4],
  ['swish', A('S78', 'Lá'), 0.28],
  ['swish', A('S78', 'Aqui'), 0.28],
  ['impacto', A('S79', 'Limitar'), 0.4],
  ['impacto', A('S79', 'proibir'), 0.4],
  ['ding', A('S79', 'Comenta'), 0.3],
  ['whoosh', A('S80', 'Holanda', -0.5), 0.35],
  ['rasgo', A('S81', 'Lá', 0.35), 0.3],
  ['impacto', A('S81', 'Se inscreve'), 0.45],
];
