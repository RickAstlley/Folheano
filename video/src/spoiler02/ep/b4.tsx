import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {BRoll, BigLine, COND, Cam, DarkBg, Footer, GRAY, HEAD, INK, Icon, Item, Kicker, PAPER, Photo, RED, RedBox, Squares, Stamp, Vignette, blurIn, cl, ease3, ez, useT} from '../kit';
import {Proibido} from '../Previa';
import type {Entry, Fx} from './Episode';
import {At, BLUE, Box, Card, Count, GREEN, Label, Pop, YEL, gone, useW} from './parts';

// Bloco 4 — A PROIBIÇÃO (S22–S36).

/** Texto datilografado. */
const Typed: React.FC<{text: string; at: number; cps?: number; style?: React.CSSProperties}> = ({text, at, cps = 22, style}) => {
  const t = useT();
  const n = Math.max(0, Math.min(text.length, Math.floor((t - at) * cps)));
  const caret = t >= at && Math.floor(t * 3) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, n)}
      <span style={{opacity: caret && n < text.length + 8 ? 1 : 0}}>▌</span>
    </span>
  );
};

const S22: React.FC = () => {
  const t = useT();
  const w = useW();
  const d = w('S22', '25 de setembro');
  const gov = w('S22', 'O Governo');
  const mp = w('S22', 'Medida Provisória mil');
  const forca = w('S22', 'tem força');
  const espera = w('S22', 'Não espera');
  return (
    <AbsoluteFill>
      <BRoll file="v05-congresso.mp4" len={11.1} dim={0.3} sat={0.55} seed={22} />
      <Vignette k={0.8} />
      <Cam>
        <div style={{position: 'absolute', left: 110, top: 150}}>
          <div style={{fontFamily: '"Courier New", monospace', fontWeight: 700, fontSize: 84, color: PAPER, letterSpacing: 2, lineHeight: 1.25, textShadow: '0 8px 24px rgba(0,0,0,0.7)'}}>
            <Typed text="25 DE SETEMBRO DE 2026" at={d} cps={14} />
          </div>
          <Box at={gov} x={0} y={140} w={1500}>
            <Kicker at={gov}>O GOVERNO FEDERAL PUBLICA</Kicker>
            <BigLine size={120} at={mp - 0.3}>
              MEDIDA PROVISÓRIA
            </BigLine>
            <BigLine size={170} at={mp + 0.3} color={RED}>
              Nº 1.394
            </BigLine>
          </Box>
        </div>
        <div style={{position: 'absolute', left: 110, top: 670, display: 'flex', gap: 26}}>
          <RedBox size={56} at={forca}>
            FORÇA DE LEI NA HORA
          </RedBox>
          <RedBox size={56} at={espera} bg={PAPER} fg={INK}>
            SEM ESPERAR VOTAÇÃO
          </RedBox>
        </div>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026 · Diário Oficial da União · 25/09/2026" at={gov} />
    </AbsoluteFill>
  );
};

const S23: React.FC = () => {
  const w = useW();
  const tr = w('S23', 'Traduzindo');
  const items: [string, number][] = [
    ['OPERAR', w('S23', 'operar bet')],
    ['OFERECER', w('S23', 'oferecer')],
    ['INTERMEDIAR', w('S23', 'intermediar')],
    ['PROPAGANDA', w('S23', 'fazer propaganda') + 0.35],
  ];
  const nem = w('S23', 'Nem operar');
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a1416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={tr} x={110} y={140}>
          <Kicker at={tr}>TRADUZINDO A MP</Kicker>
          <BigLine size={110} at={tr + 0.2}>
            NINGUÉM PODE:
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 110, top: 380, width: 1700, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26}}>
          {items.map(([txt, a], i) => (
            <Proibido key={txt} txt={txt} at={a} i={i} />
          ))}
        </div>
        <Box at={nem} x={0} y={700} w={1920} center>
          <span style={{fontFamily: HEAD, fontSize: 66, color: PAPER, lineHeight: 1.2}}>
            NEM OPERAR, <span style={{color: RED}}>NEM ANUNCIAR.</span>
          </span>
        </Box>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026 · apostas de quota fixa" at={tr} />
    </AbsoluteFill>
  );
};

const S24: React.FC = () => {
  const t = useT();
  const w = useW();
  const lembra = w('S24', 'Lembra das');
  const out1 = w('S24', 'E da outorga');
  const dia = w('S24', 'Em 25 de outubro');
  const ext = w('S24', 'extintas');
  const dev = w('S24', 'sem devolução');
  const isso = w('S24', 'É isso');
  const sn = w('S24', 'Setenta e nove empresas');
  const zero = w('S24', 'zero');
  const n = Math.round(interpolate(t, [sn + 0.4, zero + 0.1], [79, 0], {...cl, easing: (x) => x * x}));
  const hit = t > zero ? Math.sin((t - zero) * 70) * 9 * Math.exp(-(t - zero) * 6) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${hit}px, ${hit * 0.3}px)`}}>
      <DarkBg tint="#14241a" />
      <Vignette k={0.75} />
      <Cam>
        <Box at={lembra} x={110} y={140} leave={isso - 0.2}>
          <Kicker at={lembra}>LEMBRA?</Kicker>
          <BigLine size={110} at={lembra + 0.3}>
            <span style={{color: GREEN}}>79</span> OPERADORAS
          </BigLine>
          <BigLine size={110} at={out1}>
            <span style={{color: YEL}}>R$ 30 MI</span> DE OUTORGA
          </BigLine>
        </Box>
        <Box at={dia} x={1060} y={160} leave={isso - 0.2}>
          <Card at={dia} x={0} y={0} w={720} light>
            <Label color="#66666d">25/10/2026</Label>
            <div style={{fontFamily: HEAD, fontSize: 72, lineHeight: 1.16, color: INK}}>AUTORIZAÇÕES EXTINTAS</div>
          </Card>
          <div style={{position: 'absolute', left: 120, top: 300}}>
            <Stamp at={dev} size={52} rot={-8}>
              SEM DEVOLUÇÃO
            </Stamp>
          </div>
        </Box>
        <Box at={isso} x={110} y={150}>
          <div style={{fontFamily: HEAD, fontSize: 330, lineHeight: 1.12, color: n === 0 ? PAPER : RED}}>{n}</div>
          <Label color={PAPER} size={44}>
            EMPRESAS · EM 30 DIAS
          </Label>
        </Box>
        <Box at={isso + 0.1} x={760} y={190}>
          <Squares total={79} lit={n} cols={14} size={52} gap={12} />
        </Box>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026 · autorizações extintas em 25/10/2026" at={lembra} />
    </AbsoluteFill>
  );
};

const S25: React.FC = () => {
  const w = useW();
  const pensa = w('S25', 'Pensa do lado');
  const items: [string, number][] = [
    ['PAGOU PRA ENTRAR', w('S25', 'pagou pra entrar')],
    ['MONTOU O SITE .BET.BR', w('S25', 'montou')],
    ['PAGOU IMPOSTO', w('S25', 'pagou imposto')],
  ];
  const trinta = w('S25', 'trinta dias');
  const acabou = w('S25', 'acabou');
  return (
    <AbsoluteFill>
      <BRoll file="v07-escritorio.mp4" len={12.4} dim={0.28} sat={0.5} seed={25} />
      <Vignette k={0.8} />
      <Cam>
        <Box at={pensa} x={110} y={170}>
          <Kicker at={pensa}>DO LADO DA EMPRESA</Kicker>
          {items.map(([txt, a]) => (
            <Item key={txt} at={a} size={70} markBg={GREEN}>
              {txt}
            </Item>
          ))}
        </Box>
        <Box at={trinta} x={1120} y={300}>
          <BigLine size={70} at={trinta} font={COND} style={{fontWeight: 700, letterSpacing: 2}}>
            30 DIAS DEPOIS:
          </BigLine>
          <div style={{marginTop: 10}}>
            <RedBox size={150} at={acabou}>
              ACABOU.
            </RedBox>
          </div>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

// Outubro/2026 começa numa quinta.
type Phase = {from: number; to: number; color: string; label: string; at: number};
const Calendar10: React.FC<{phases: Phase[]; at: number}> = ({phases, at}) => {
  const t = useT();
  const k = ez(t, at, 0.8);
  const cell = 84;
  return (
    <div style={{width: cell * 7 + 60, background: '#16161a', borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.6)', border: '3px solid rgba(255,255,255,0.1)', opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 60}px)`}}>
      <div style={{background: RED, color: '#fff', fontFamily: HEAD, fontSize: 52, textAlign: 'center', padding: '14px 0 8px', lineHeight: 1.16}}>OUTUBRO 2026</div>
      <div style={{padding: 30, display: 'grid', gridTemplateColumns: `repeat(7, ${cell}px)`, gap: 0}}>
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
          <div key={i} style={{fontFamily: COND, fontWeight: 600, fontSize: 26, color: GRAY, textAlign: 'center', paddingBottom: 8}}>
            {d}
          </div>
        ))}
        {Array.from({length: 4}, (_, i) => (
          <div key={`b${i}`} />
        ))}
        {Array.from({length: 31}, (_, i) => {
          const day = i + 1;
          const ph = phases.find((p) => day >= p.from && day <= p.to && t >= p.at + (day - p.from) * 0.04);
          return (
            <div key={day} style={{height: cell - 12, margin: 6, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 38, color: ph ? '#fff' : PAPER, background: ph ? ph.color : 'rgba(255,255,255,0.05)', boxShadow: ph ? `0 0 18px ${ph.color}88` : 'none', lineHeight: 1}}>
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Legend: React.FC<{p: Phase; sub: string}> = ({p, sub}) => {
  const t = useT();
  const k = ez(t, p.at, 0.6);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 26, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 8), transform: `translateX(${(1 - k) * -50}px)`}}>
      <div style={{width: 30, height: 70, borderRadius: 6, background: p.color}} />
      <div>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, letterSpacing: 3, color: GRAY, lineHeight: 1.3}}>{sub}</div>
        <div style={{fontFamily: HEAD, fontSize: 56, color: PAPER, lineHeight: 1.16}}>{p.label}</div>
      </div>
    </div>
  );
};

/** S26–S28 — o calendário da saída (um plano só). */
const S26: React.FC = () => {
  const t = useT();
  const w = useW();
  const quem = w('S26', 'Mas e quem');
  const cal = w('S26', 'calendário');
  const rap = w('S26', 'foi rápido');
  const ate5 = w('S26', 'Até cinco');
  const seis = w('S27', 'seis de outubro');
  const nove = w('S27', 'de nove a');
  const caixa = w('S28', 'a Caixa');
  const sub = w('S28', 'via subsidiária');
  const phases: Phase[] = [
    {from: 1, to: 5, color: GREEN, label: 'SAQUE VOLUNTÁRIO', at: ate5},
    {from: 6, to: 6, color: RED, label: 'SITES FORA DO AR', at: seis},
    {from: 9, to: 14, color: '#C9A227', label: 'BANCOS DEVOLVEM O SALDO', at: nove},
    {from: 15, to: 31, color: BLUE, label: 'CAIXA, COMO VIA SUBSIDIÁRIA', at: caixa},
  ];
  const subs = ['ATÉ 05/10', '06/10', '09 A 14/10', 'A PARTIR DE 15/10'];
  return (
    <AbsoluteFill>
      <DarkBg tint="#1e1e2a" />
      <Vignette k={0.7} />
      <Cam push={0.02}>
        <Box at={quem} x={110} y={120} leave={ate5 - 0.3}>
          <Kicker at={quem}>E O DINHEIRO PARADO NA CONTA DA BET?</Kicker>
          <BigLine size={100} at={cal - 0.2}>
            A MP MONTOU
          </BigLine>
          <BigLine size={100} at={cal}>
            UM <span style={{color: RED}}>CALENDÁRIO</span>
          </BigLine>
          <BigLine size={60} at={rap} font={COND} style={{fontWeight: 700, letterSpacing: 2, color: GRAY}}>
            — E ELE FOI RÁPIDO.
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 110, top: 120, width: 900}}>
          {phases.map((p, i) => (
            <Legend key={p.label} p={p} sub={subs[i]} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 1130, top: 100}}>
          <Calendar10 phases={phases} at={cal} />
        </div>
        <div style={{position: 'absolute', left: 162, top: 715, width: 960, opacity: ez(t, sub + 0.3, 0.6)}}>
          <Label color={PAPER} size={26} style={{whiteSpace: 'nowrap'}}>
            CAMINHO ALTERNATIVO PRA QUEM AINDA NÃO TINHA RECEBIDO
          </Label>
        </div>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026 · prazos 05/10, 06/10, 09–14/10 e 15/10/2026" at={cal} />
    </AbsoluteFill>
  );
};

const S29: React.FC = () => {
  const t = useT();
  const w = useW();
  const ap = w('S29', 'E as apostas');
  const aber = w('S29', 'em aberto');
  const aq = w('S29', 'Aquelas feitas');
  const sem = w('S29', 'Sem efeito');
  const deix = w('S29', 'deixaram de valer');
  const k = ez(t, ap, 0.8);
  const dimK = ez(t, sem, 0.4);
  return (
    <AbsoluteFill>
      <BRoll file="v02-cassino.mp4" len={8.37} dim={0.22} sat={0.4} blur={4} seed={29} />
      <Vignette k={0.85} />
      <Cam>
        <Box at={ap} x={110} y={230}>
          <Kicker at={ap}>E AS APOSTAS</Kicker>
          <BigLine size={130} at={aber - 0.2}>
            EM ABERTO?
          </BigLine>
          <BigLine size={48} at={aq} font={COND} style={{fontWeight: 600, letterSpacing: 1, color: GRAY}}>
            FEITAS NUM JOGO QUE
          </BigLine>
          <BigLine size={48} at={aq + 0.2} font={COND} style={{fontWeight: 600, letterSpacing: 1, color: GRAY}}>
            AINDA NÃO TINHA ACONTECIDO
          </BigLine>
          <BigLine size={60} at={deix} font={COND} style={{fontWeight: 700, letterSpacing: 2, marginTop: 24}}>
            DEIXARAM DE VALER.
          </BigLine>
        </Box>
        <div
          style={{
            position: 'absolute',
            left: 1200,
            top: 150,
            width: 600,
            background: PAPER,
            color: INK,
            borderRadius: 16,
            padding: '34px 40px',
            boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
            opacity: Math.min(1, k * 1.3) * (1 - 0.35 * dimK),
            filter: blurIn(k, 12),
            transform: `translateY(${(1 - k) * 80}px) rotate(${3 - (1 - k) * 6}deg)`,
          }}
        >
          <div style={{fontFamily: HEAD, fontSize: 48, lineHeight: 1.16, borderBottom: '3px dashed #c9c4bb', paddingBottom: 12}}>BILHETE</div>
          {[
            ['Jogo', 'A × B'],
            ['Data', '12/10/2026'],
            ['Status', 'EM ABERTO'],
          ].map(([a, b]) => (
            <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontFamily: COND, fontSize: 38, marginTop: 14}}>
              <span style={{color: '#6b6b72', fontWeight: 500}}>{a}</span>
              <span style={{fontWeight: 700, color: b === 'EM ABERTO' ? '#C9A227' : INK}}>{b}</span>
            </div>
          ))}
          <div style={{fontFamily: COND, fontWeight: 500, fontSize: 20, letterSpacing: 3, color: '#99999f', marginTop: 20}}>EXEMPLO ILUSTRATIVO</div>
        </div>
        <div style={{position: 'absolute', left: 1250, top: 520}}>
          <Stamp at={sem} size={86} rot={-12}>
            SEM EFEITO
          </Stamp>
        </div>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026" at={ap} />
    </AbsoluteFill>
  );
};

const S30: React.FC = () => {
  const t = useT();
  const w = useW();
  const reg = w('S30', 'A regra também');
  const multa = w('S30', 'multa diária');
  const duz = w('S30', 'duzentos mil');
  const det = w('S30', 'E um detalhe');
  const nao = w('S30', 'não pegou');
  const prob = w('S30', 'A proibição é');
  const o1 = gone(t, det - 0.25);
  // contador de dias de multa (ilustrativo): soma R$ 200 mil por "dia" que passa
  const days = Math.max(0, Math.floor((t - duz - 0.6) / 0.35));
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a1416" />
      <Vignette k={0.7} />
      <Cam>
        <div style={{opacity: o1}}>
          <Box at={reg} x={110} y={170}>
            <Kicker at={reg}>A REGRA TAMBÉM PREVÊ</Kicker>
            <BigLine size={110} at={multa - 0.2}>
              MULTA DIÁRIA
            </BigLine>
            <BigLine size={220} at={duz} color={RED}>
              R$ 200 MIL
            </BigLine>
            <Label color={PAPER} size={40}>
              POR DIA
            </Label>
          </Box>
          <Box at={duz + 0.5} x={1200} y={250}>
            <Card at={duz + 0.5} x={0} y={0} w={560}>
              <Label>DIAS DE MULTA (EXEMPLO)</Label>
              <div style={{fontFamily: HEAD, fontSize: 120, color: PAPER, lineHeight: 1.16}}>{Math.min(days, 9) + 1}</div>
              <div style={{fontFamily: HEAD, fontSize: 70, color: RED, lineHeight: 1.16}}>R$ {((Math.min(days, 9) + 1) * 200).toLocaleString('pt-BR')} MIL</div>
            </Card>
          </Box>
        </div>
        <Box at={det} x={110} y={180}>
          <Kicker at={det}>UM DETALHE IMPORTANTE</Kicker>
          <div style={{display: 'flex', gap: 40, marginTop: 20}}>
            <Card at={nao} x={0} y={0} w={800} top={GREEN} style={{position: 'relative'}}>
              <Label>A MP NÃO PEGOU</Label>
              <Head2 color={GREEN}>LOTERIAS AUTORIZADAS</Head2>
              <Label style={{marginTop: 6}}>DEMAIS MODALIDADES LOTÉRICAS</Label>
            </Card>
            <Card at={prob} x={0} y={0} w={840} style={{position: 'relative'}}>
              <Label>A PROIBIÇÃO É DE</Label>
              <Head2 color={RED}>APOSTA DE QUOTA FIXA</Head2>
              <Label style={{marginTop: 6}}>AS BETS</Label>
            </Card>
          </div>
        </Box>
      </Cam>
      <Footer text="Fonte: MP 1.394/2026 · multa: resumo oficial do Ministério da Fazenda, 02/10/2026" at={reg} />
    </AbsoluteFill>
  );
};
const Head2: React.FC<{children: React.ReactNode; color: string}> = ({children, color}) => <div style={{fontFamily: HEAD, fontSize: 76, color, lineHeight: 1.16, marginTop: 6}}>{children}</div>;

/** Régua de tempo. */
const Ruler: React.FC<{at: number; frac: number; color: string; label: string; value: string}> = ({at, frac, color, label, value}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 1.2], [0, 1], {...cl, easing: ease3});
  const show = ez(t, at - 0.2, 0.5);
  return (
    <div style={{opacity: show, marginTop: 40}}>
      <Label color={PAPER} size={36}>
        {label}
      </Label>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 12}}>
        <div style={{width: 1300, height: 70, position: 'relative', background: 'rgba(255,255,255,0.06)', borderRadius: 8}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${frac * k * 100}%`, background: color, borderRadius: 8, boxShadow: `0 0 26px ${color}77`}} />
          {Array.from({length: 13}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: `${(i / 12) * 100}%`, top: 70, width: 2, height: 14, background: 'rgba(255,255,255,0.3)'}} />
          ))}
        </div>
        <div style={{fontFamily: HEAD, fontSize: 80, color, lineHeight: 1.16, opacity: k}}>{value}</div>
      </div>
    </div>
  );
};

const S31: React.FC = () => {
  const w = useW();
  const rep = w('S31', 'Repara na velocidade');
  const pub = w('S31', 'da publicação');
  const num = w('S31', 'num mercado');
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <Cam>
        <Box at={rep} x={110} y={140}>
          <Kicker at={rep}>REPARA NA VELOCIDADE</Kicker>
          <Ruler at={num} frac={1} color={GREEN} label="PRA ABRIR O MERCADO (LEI → ABERTURA)" value="≈1 ANO" />
          <Ruler at={pub} frac={1 / 12} color={RED} label="PRA FECHAR (MP → FIM DAS AUTORIZAÇÕES)" value="30 DIAS" />
        </Box>
      </Cam>
      <Footer text="Lei 14.790: 29/12/2023 · mercado: 01/01/2025 · MP: 25/09 → 25/10/2026" at={rep} />
    </AbsoluteFill>
  );
};

const S32: React.FC = () => {
  const t = useT();
  const w = useW();
  const rea = w('S32', 'A reação veio');
  const um = w('S32', 'De um lado');
  const soc = w('S32', 'problema social');
  const out1 = w('S32', 'do outro');
  const leg = w('S32', 'empresa legal');
  const avi = w('S32', 'trinta dias de aviso');
  const split = ez(t, um - 0.2, 0.8);
  return (
    <AbsoluteFill>
      <DarkBg tint="#1f1f24" />
      <AbsoluteFill style={{clipPath: `inset(0 ${100 - 50 * split}% 0 0)`, background: 'linear-gradient(90deg, rgba(227,22,29,0.18), rgba(0,0,0,0))'}} />
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${100 - 50 * split}%)`, background: 'linear-gradient(270deg, rgba(167,167,173,0.16), rgba(0,0,0,0))'}} />
      <div style={{position: 'absolute', left: 958, top: 140, width: 4, height: 640 * split, background: 'rgba(255,255,255,0.4)'}} />
      <Vignette k={0.7} />
      <Cam>
        <Box at={rea} x={0} y={60} w={1920} center>
          <Kicker at={rea}>A REAÇÃO VEIO DOS DOIS LADOS</Kicker>
        </Box>
        <Box at={um} x={130} y={220} w={720} center>
          <Icon name="alerta" size={130} color={RED} />
          <BigLine size={54} at={um + 0.2} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            DE UM LADO
          </BigLine>
          <BigLine size={90} at={soc - 0.2}>
            BETS = PROBLEMA
          </BigLine>
          <BigLine size={90} at={soc} color={RED}>
            SOCIAL
          </BigLine>
        </Box>
        <Box at={out1} x={1070} y={220} w={720} center>
          <Icon name="predio" size={130} />
          <BigLine size={54} at={out1 + 0.2} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            DO OUTRO
          </BigLine>
          <BigLine size={90} at={leg - 0.1}>
            EMPRESA LEGAL
          </BigLine>
          <BigLine size={64} at={avi - 0.2} font={COND} style={{fontWeight: 700, letterSpacing: 1, color: GRAY}}>
            PAGOU PRA EXISTIR, SUMIU COM 30 DIAS DE AVISO
          </BigLine>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

const S33: React.FC = () => {
  const t = useT();
  const w = useW();
  const dia = w('S33', 'Em nove');
  const fux = w('S33', 'o ministro');
  const susp = w('S33', 'suspendeu os processos');
  const susp2 = w('S33', 'Suspendeu os processos');
  const nao = w('S33', 'Não decidiu');
  return (
    <AbsoluteFill>
      <Photo file="congresso.jpg" dim={0.22} seed={33} pos="70% 50%" blur={2} />
      <Vignette k={0.85} />
      <Cam>
        <Box at={dia} x={110} y={150}>
          <RedBox size={56} at={dia + 0.2}>
            09/11/2026
          </RedBox>
          <BigLine size={104} at={fux} style={{marginTop: 16}}>
            STF · MINISTRO FUX
          </BigLine>
          <BigLine size={70} at={susp} font={COND} style={{fontWeight: 700, letterSpacing: 1}}>
            SUSPENDEU OS PROCESSOS CONTRA A MP
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 1330, top: 160}}>
          <Stamp at={susp2} size={96} rot={-10} color={YEL}>
            SUSPENSO
          </Stamp>
        </div>
        <Box at={nao} x={110} y={590}>
          <div style={{display: 'inline-block', background: PAPER, color: INK, fontFamily: HEAD, fontSize: 64, padding: '10px 26px 4px', lineHeight: 1.2}}>
            NÃO DECIDIU SE A MP <span style={{color: RED}}>VALE OU NÃO</span>
          </div>
        </Box>
      </Cam>
      <Footer text="Fonte: STF · decisão do min. Luiz Fux · 09/11/2026" at={dia} />
    </AbsoluteFill>
  );
};

/** Ampulheta. */
const Hourglass: React.FC<{at: number; size?: number}> = ({at, size = 360}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 8], [0, 1], cl);
  const top = 1 - k;
  return (
    <svg width={size * 0.7} height={size} viewBox="0 0 140 200">
      <path d="M20 10 H120 M20 190 H120" stroke={PAPER} strokeWidth={8} strokeLinecap="round" />
      <path d="M30 14 C30 70, 66 84, 66 100 C66 116, 30 130, 30 186 M110 14 C110 70, 74 84, 74 100 C74 116, 110 130, 110 186" stroke={PAPER} strokeWidth={5} fill="none" />
      <clipPath id="hgTop">
        <rect x={0} y={20 + 76 * (1 - top)} width={140} height={80} />
      </clipPath>
      <path d="M34 20 C34 70, 68 82, 70 96 C72 82, 106 70, 106 20 Z" fill={RED} clipPath="url(#hgTop)" />
      <path d={`M${70 - 38 * k} 184 Q70 ${184 - 60 * k} ${70 + 38 * k} 184 Z`} fill={RED} />
      <line x1={70} y1={98} x2={70} y2={184} stroke={RED} strokeWidth={3} strokeDasharray="4 6" strokeDashoffset={-t * 40} opacity={k < 1 ? 1 : 0} />
    </svg>
  );
};

const S34: React.FC = () => {
  const t = useT();
  const w = useW();
  const at1 = w('S34', 'Mas atenção');
  const imp = w('S34', 'o ponto mais');
  const mp = w('S34', 'Uma medida');
  const hora = w('S34', 'vale na hora');
  const prov = w('S34', 'mas é provisória');
  const fin = w('S34', 'A palavra final');
  const cong = w('S34', 'do Congresso');
  const hi = ez(t, prov, 0.4);
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a2416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={at1} x={0} y={260} w={1920} center leave={mp - 0.25}>
          <Pop at={at1}>
            <Icon name="alerta" size={170} color={YEL} />
          </Pop>
          <BigLine size={100} at={imp}>
            O PONTO MAIS <span style={{color: YEL}}>IMPORTANTE</span>
          </BigLine>
        </Box>
        <div>
          <Box at={mp} x={110} y={160}>
            <BigLine size={130} at={mp}>
              MEDIDA
            </BigLine>
            <div style={{fontFamily: HEAD, fontSize: 130, lineHeight: 1.16, color: PAPER, position: 'relative', display: 'inline-block', opacity: ez(t, mp + 0.3, 0.5)}}>
              <span style={{position: 'absolute', left: -14, right: -14, top: 18, bottom: 6, background: RED, transform: `scaleX(${hi})`, transformOrigin: 'left', zIndex: 0}} />
              <span style={{position: 'relative'}}>PROVISÓRIA</span>
            </div>
            <BigLine size={56} at={hora} font={COND} style={{fontWeight: 700, letterSpacing: 2, marginTop: 10}}>
              VALE NA HORA — MAS É PROVISÓRIA.
            </BigLine>
          </Box>
          <Box at={mp + 0.4} x={1360} y={170}>
            <Hourglass at={mp + 0.4} />
          </Box>
          <Box at={fin} x={110} y={600}>
            <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
              <Label color={PAPER} size={44}>
                PALAVRA FINAL:
              </Label>
              <span style={{fontFamily: HEAD, fontSize: 70, color: GRAY, textDecoration: 'line-through', textDecorationColor: RED, lineHeight: 1.2}}>GOVERNO</span>
              <RedBox size={70} at={cong}>
                CONGRESSO
              </RedBox>
            </div>
          </Box>
        </div>
      </Cam>
      <Footer text="Constituição Federal, art. 62 · medidas provisórias" at={mp} />
    </AbsoluteFill>
  );
};

const S35: React.FC = () => {
  const t = useT();
  const w = useW();
  const cong = w('S35', 'E o Congresso tem');
  const quatro = w('S35', 'quatro de março');
  const opts: [string, number, string][] = [
    ['APROVAR', w('S35', 'Pode aprovar'), GREEN],
    ['MUDAR O TEXTO', w('S35', 'pode mudar'), YEL],
    ['DEIXAR CAIR', w('S35', 'pode deixar'), RED],
  ];
  const ab = w('S35', 'Enquanto isso');
  const aberto = w('S35', 'está aberto');
  const pg = ez(t, cong, 0.8);
  return (
    <AbsoluteFill>
      <Photo file="congresso.jpg" dim={0.25} seed={35} />
      <Vignette k={0.8} />
      <Cam>
        <div
          style={{
            position: 'absolute',
            left: 130,
            top: 150,
            width: 460,
            height: 520,
            background: PAPER,
            borderRadius: 18,
            overflow: 'hidden',
            boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
            opacity: Math.min(1, pg * 1.3),
            filter: blurIn(pg, 12),
            transform: `translateY(${(1 - pg) * 70}px) rotate(-3deg)`,
          }}
        >
          <div style={{height: 110, background: RED, color: '#fff', fontFamily: HEAD, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1.16}}>MAR 2027</div>
          <div style={{fontFamily: HEAD, fontSize: 280, color: INK, textAlign: 'center', lineHeight: 1.3, opacity: ez(t, quatro, 0.4)}}>04</div>
          <div style={{textAlign: 'center', fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: '#66666d'}}>PRAZO DO CONGRESSO</div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {opts.map(([, a, c], i) => {
            const k = ez(t, a - 0.1, 0.5);
            const y = 230 + i * 170;
            return <path key={i} d={`M600 410 C 700 410, 720 ${y}, ${600 + 300 * k} ${y}`} stroke={c} strokeWidth={8} fill="none" opacity={k} strokeLinecap="round" />;
          })}
        </svg>
        {opts.map(([txt, a, c], i) => (
          <Box key={txt} at={a} x={940} y={180 + i * 170} dx={-40} dy={0}>
            <span style={{display: 'inline-block', border: `5px solid ${c}`, borderRadius: 12, padding: '10px 30px 2px', fontFamily: HEAD, fontSize: 76, color: PAPER, lineHeight: 1.2, background: 'rgba(0,0,0,0.5)'}}>{txt}</span>
          </Box>
        ))}
        <Box at={ab} x={940} y={700}>
          <RedBox size={64} at={aberto - 0.1}>
            FINAL NO BRASIL: ABERTO
          </RedBox>
        </Box>
      </Cam>
      <Footer text="Prazo da MP 1.394/2026 no Congresso: 04/03/2027" at={cong} />
    </AbsoluteFill>
  );
};

const S36: React.FC = () => {
  const w = useW();
  const sem = w('S36', 'Então, sem rodeio');
  const prob = w('S36', 'a proibição');
  const def = w('S36', 'definitiva');
  const cong = w('S36', 'O Congresso decide');
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a1416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={sem} x={0} y={170} w={1920} center>
          <Kicker at={sem}>SEM RODEIO</Kicker>
          <BigLine size={120} at={prob}>
            A PROIBIÇÃO
          </BigLine>
          <BigLine size={160} at={def - 0.3} color={RED}>
            NÃO É DEFINITIVA.
          </BigLine>
          <div style={{marginTop: 26}}>
            <RedBox size={64} at={cong} bg={PAPER} fg={INK}>
              O CONGRESSO DECIDE ATÉ MARÇO DE 2027
            </RedBox>
          </div>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

export const B4: Entry[] = [
  ['S22', null, S22],
  ['S23', null, S23],
  ['S24', null, S24],
  ['S25', null, S25],
  ['S26', null, S26],
  ['S29', null, S29],
  ['S30', null, S30],
  ['S31', null, S31],
  ['S32', null, S32],
  ['S33', null, S33],
  ['S34', null, S34],
  ['S35', null, S35],
  ['S36', null, S36],
];

const A = At;
export const SFX4: Fx[] = [
  ...Array.from({length: 14}, (_, i) => ['tecla', A('S22', '25 de setembro') + i * 0.11, 0.22] as Fx),
  ['impacto', A('S22', 'Medida Provisória mil', 0.3), 0.45],
  ['carimbo', A('S22', 'tem força'), 0.4],
  ['carimbo', A('S22', 'Não espera'), 0.4],
  ...(['operar bet', 'oferecer', 'intermediar'] as const).map((p) => ['carimbo', A('S23', p, 0.18), 0.45] as Fx),
  ['carimbo', A('S23', 'fazer propaganda', 0.53), 0.45],
  ['carimbo', A('S24', 'sem devolução'), 0.45],
  ...Array.from({length: 8}, (_, i) => ['pulso', A('S24', 'Setenta e nove empresas') + 0.4 + i * 0.1, 0.16] as Fx),
  ['seco', A('S24', 'zero', 0.1), 0.65],
  ...(['pagou pra entrar', 'montou', 'pagou imposto'] as const).map((p) => ['tick', A('S25', p), 0.3] as Fx),
  ['impacto', A('S25', 'acabou'), 0.5],
  ['pagina', A('S26', 'calendário'), 0.3],
  ['tick', A('S26', 'Até cinco'), 0.3],
  ['seco', A('S27', 'seis de outubro'), 0.5],
  ['tick', A('S27', 'de nove a'), 0.3],
  ['tick', A('S28', 'a Caixa'), 0.3],
  ['carimbo', A('S29', 'Sem efeito'), 0.55],
  ['impacto', A('S30', 'duzentos mil'), 0.4],
  ['tick', A('S30', 'não pegou'), 0.28],
  ['tick', A('S30', 'A proibição é'), 0.28],
  ['whoosh', A('S31', 'num mercado'), 0.25],
  ['swish', A('S31', 'da publicação'), 0.3],
  ['swish', A('S32', 'De um lado'), 0.25],
  ['swish', A('S32', 'do outro'), 0.25],
  ['carimbo', A('S33', 'Suspendeu os processos'), 0.5],
  ['impacto', A('S34', 'Mas atenção'), 0.4],
  ['risco', A('S34', 'A palavra final', 0.4), 0.35],
  ['carimbo', A('S34', 'do Congresso'), 0.42],
  ['pagina', A('S35', 'quatro de março'), 0.3],
  ...(['Pode aprovar', 'pode mudar', 'pode deixar'] as const).map((p) => ['swish', A('S35', p), 0.25] as Fx),
  ['impacto', A('S36', 'definitiva', -0.3), 0.45],
];

export {Count};
