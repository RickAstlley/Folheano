import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Arrow, BRoll, BigLine, COND, Cam, DarkBg, Footer, GRAY, HEAD, INK, Icon, Item, Kicker, PAPER, Photo, RED, RedBox, SANS, Stamp, Strike, Vignette, blurIn, cl, ease3, ez, useT} from '../kit';
import type {Entry, Fx} from './Episode';
import {At, BigNum, Box, Browser, Card, Count, GREEN, Label, Note, People, TimeStrip, Trend, YEL, gone, useW} from './parts';

// Bloco 3 — BRASIL AGORA (S10–S21). Linha do tempo do Brasil fica no topo durante o bloco.

const S10: React.FC = () => {
  const t = useT();
  const w = useW();
  const volta = w('S10', 'volta comigo');
  const dia = w('S10', 'Em vinte e nove');
  const lei = w('S10', 'aprovou a Lei');
  const reg = w('S10', 'regulamentou');
  const doc = ez(t, dia - 0.2, 0.8);
  return (
    <AbsoluteFill>
      <Photo file="congresso.jpg" dim={0.3} seed={10} z={[1.05, 1.18]} />
      <Vignette k={0.8} />
      <TimeStrip on={0} at={0.2} />
      <Cam>
        <Box at={0.2} x={110} y={250} leave={dia - 0.3}>
          <Kicker at={0.2}>PRA ENTENDER O TAMANHO DISSO</Kicker>
          <BigLine size={150} at={volta - 0.3}>
            VOLTA NO <span style={{color: RED}}>TEMPO</span>
          </BigLine>
        </Box>
        <div
          style={{
            position: 'absolute',
            left: 420,
            top: 220,
            width: 1080,
            background: PAPER,
            color: INK,
            borderRadius: 10,
            padding: '44px 60px',
            boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
            opacity: Math.min(1, doc * 1.3),
            filter: blurIn(doc, 12),
            transform: `translateY(${(1 - doc) * 70}px) rotate(${-1.5 + (1 - doc) * -3}deg)`,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: `3px solid ${INK}`, paddingBottom: 12, fontFamily: COND, fontWeight: 700, fontSize: 32, letterSpacing: 4}}>
            <span>PRESIDÊNCIA DA REPÚBLICA</span>
            <span style={{color: RED}}>29/12/2023</span>
          </div>
          <div style={{fontFamily: HEAD, fontSize: 130, lineHeight: 1.16, marginTop: 18, opacity: ez(t, lei, 0.5)}}>LEI Nº 14.790</div>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 46, lineHeight: 1.25, marginTop: 8, opacity: ez(t, reg - 0.2, 0.6)}}>Regulamenta as apostas de quota fixa.</div>
          <div style={{fontFamily: COND, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: '#88888e', marginTop: 18}}>RESUMO DO CANAL — NÃO É PRINT</div>
        </div>
      </Cam>
      <Footer text="Fonte: Lei nº 14.790, de 29/12/2023" at={dia} />
    </AbsoluteFill>
  );
};

/** Bilhete de aposta (exemplo ilustrativo). */
const Ticket: React.FC<{at: number; prize: number}> = ({at, prize}) => {
  const t = useT();
  const k = ez(t, at, 0.8);
  const row = (a: string, b: React.ReactNode, on = 1) => (
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: COND, fontSize: 44, marginTop: 14, opacity: on}}>
      <span style={{color: '#6b6b72', fontWeight: 500}}>{a}</span>
      <span style={{fontWeight: 700}}>{b}</span>
    </div>
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: 1060,
        top: 230,
        width: 640,
        background: PAPER,
        color: INK,
        borderRadius: 16,
        padding: '36px 44px 40px',
        boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 12),
        transform: `translateY(${(1 - k) * 80}px) rotate(${2.5 - (1 - k) * 5}deg)`,
      }}
    >
      <div style={{fontFamily: HEAD, fontSize: 54, lineHeight: 1.16, borderBottom: '3px dashed #c9c4bb', paddingBottom: 14}}>BILHETE</div>
      {row('Aposta', 'R$ 10,00')}
      {row('Cotação', '2,50')}
      <div style={{height: 3, background: '#d6d2ca', margin: '22px 0 8px'}} />
      {row('Se acertar', <span style={{color: '#1e9e7a'}}>R$ 25,00</span>, ez(t, prize, 0.5))}
      <div style={{fontFamily: COND, fontWeight: 500, fontSize: 20, letterSpacing: 3, color: '#99999f', marginTop: 22}}>EXEMPLO ILUSTRATIVO</div>
    </div>
  );
};

const S11: React.FC = () => {
  const w = useW();
  const cota = w('S11', 'Cota fixa');
  const hora = w('S11', 'na hora de apostar');
  const recebe = w('S11', 'quanto recebe');
  const premio = w('S11', 'O prêmio');
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a2416" />
      <Vignette k={0.7} />
      <TimeStrip on={0} />
      <Cam>
        <Box at={cota} x={110} y={230} w={880}>
          <Kicker at={cota}>O QUE É</Kicker>
          <BigLine size={140} at={cota}>
            QUOTA FIXA
          </BigLine>
          <BigLine size={54} at={hora} font={COND} style={{fontWeight: 600, letterSpacing: 1, marginTop: 10}}>
            NA HORA DE APOSTAR, VOCÊ JÁ SABE
          </BigLine>
          <BigLine size={54} at={recebe} font={COND} style={{fontWeight: 600, letterSpacing: 1}}>
            QUANTO RECEBE SE ACERTAR.
          </BigLine>
        </Box>
        <Ticket at={cota + 0.3} prize={recebe} />
        <div style={{position: 'absolute', left: 1230, top: 640}}>
          <Stamp at={premio + 0.2} size={50} rot={-8} color={GREEN}>
            COMBINADO ANTES
          </Stamp>
        </div>
      </Cam>
      <Footer text="Fonte: Lei nº 14.790/2023" at={cota} />
    </AbsoluteFill>
  );
};

const S12: React.FC = () => {
  const t = useT();
  const w = useW();
  const montou = w('S12', 'montou um mercado');
  const abriu = w('S12', 'que abriu');
  const antes = w('S12', 'Antes disso');
  const regra = w('S12', 'não tinha regra');
  return (
    <AbsoluteFill>
      <Photo file="celular-rua.jpg" dim={0.28} seed={12} />
      <Vignette k={0.8} />
      <TimeStrip on={t > abriu ? 1 : 0} />
      <Cam>
        <Box at={montou - 0.2} x={110} y={240}>
          <Kicker at={montou - 0.2}>COM A LEI</Kicker>
          <BigLine size={130} at={montou}>
            MERCADO <span style={{color: GREEN}}>REGULADO</span>
          </BigLine>
          <div style={{marginTop: 18}}>
            <RedBox size={74} at={abriu + 0.2}>
              ABRIU EM 01/01/2025
            </RedBox>
          </div>
        </Box>
        <Box at={antes} x={110} y={620}>
          <div style={{fontFamily: HEAD, fontSize: 72, color: GRAY, lineHeight: 1.16}}>
            ANTES: <Strike at={regra + 0.4}>SEM REGRA BRASILEIRA</Strike>
          </div>
        </Box>
      </Cam>
      <Footer text="Fonte: Lei nº 14.790/2023 · Ministério da Fazenda (SPA)" at={montou} />
    </AbsoluteFill>
  );
};

const S13: React.FC = () => {
  const t = useT();
  const w = useW();
  const aut = w('S13', 'essa autorização');
  const barata = w('S13', 'não era barata');
  const cada = w('S13', 'Cada empresa');
  const trinta = w('S13', 'trinta milhões');
  const direito = w('S13', 'só pra ter');
  const som = w('S13', 'Somando todas');
  const dois = w('S13', 'dois');
  const o1 = gone(t, som - 0.3);
  return (
    <AbsoluteFill>
      <DarkBg tint="#16241a" />
      <Vignette k={0.7} />
      <TimeStrip on={1} />
      <Cam>
        <Box at={aut} x={110} y={200} leave={cada - 0.25}>
          <Kicker at={aut}>A AUTORIZAÇÃO</Kicker>
          <BigLine size={150} at={barata - 0.2}>
            NÃO ERA <span style={{color: RED}}>BARATA</span>
          </BigLine>
        </Box>
        <div style={{opacity: o1}}>
          <Box at={cada} x={110} y={190}>
            <Kicker at={cada}>CADA EMPRESA PAGAVA</Kicker>
            <BigNum at={trinta - 0.1} size={230} label="DE OUTORGA · SÓ PRA TER O DIREITO DE OPERAR">
              R$ <Count to={30} at={trinta} d={0.8} /> MI
            </BigNum>
          </Box>
          <Box at={direito} x={1330} y={210}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <Icon name="predio" size={150} />
              <Arrow w="90px" />
              <div style={{fontFamily: HEAD, fontSize: 90, color: YEL, lineHeight: 1.16}}>R$</div>
            </div>
          </Box>
        </div>
        <Box at={som} x={0} y={170} w={1920} center>
          <Kicker at={som}>SOMANDO TODAS</Kicker>
          <div style={{fontFamily: HEAD, fontSize: 300, color: RED, lineHeight: 1.16, textShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
            R$ <Count to={2.5} at={dois} d={1} dec={1} /> BI
          </div>
          <BigLine size={60} at={dois + 0.5} font={COND} style={{fontWeight: 700, letterSpacing: 3}}>
            EM OUTORGAS
          </BigLine>
        </Box>
      </Cam>
      <Footer text="Fonte: SPA / Ministério da Fazenda · outorgas do mercado regulado" at={cada} />
    </AbsoluteFill>
  );
};

/** Grade de 79 prédios acendendo. */
const Grid79: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const n = Math.round(interpolate(t, [at, at + 1.4], [0, 79], {...cl, easing: ease3}));
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(16, 46px)', gap: 10}}>
      {Array.from({length: 80}, (_, i) =>
        i < 79 ? (
          <div key={i} style={{opacity: i < n ? 1 : 0.18, transform: `scale(${i < n ? 1 : 0.85})`}}>
            <Icon name="predio" size={46} color={i < n ? RED : PAPER} />
          </div>
        ) : null,
      )}
    </div>
  );
};

const S14: React.FC = () => {
  const t = useT();
  const w = useW();
  const num = w('S14', 'o número de empresas');
  const set = w('S14', 'setenta');
  const end = w('S14', 'endereço delas');
  const bet = w('S14', '.bet.br');
  const o1 = gone(t, end - 0.25);
  return (
    <AbsoluteFill>
      <DarkBg tint="#1c1c26" />
      <Vignette k={0.7} />
      <TimeStrip on={1} />
      <Cam>
        <div style={{opacity: o1}}>
          <Box at={num} x={110} y={200}>
            <Kicker at={num}>EMPRESAS AUTORIZADAS</Kicker>
            <div style={{fontFamily: HEAD, fontSize: 300, color: RED, lineHeight: 1.16}}>
              <Count to={79} at={set} d={1.2} />
            </div>
          </Box>
          <Box at={set - 0.2} x={760} y={230}>
            <Grid79 at={set} />
          </Box>
        </div>
        <Box at={end} x={110} y={180}>
          <Kicker at={end}>ENDEREÇO PRÓPRIO</Kicker>
        </Box>
        <Box at={end + 0.1} x={310} y={290}>
          <Browser w={1300} url={
            <>
              <span style={{color: GRAY}}>https://</span>empresa<span style={{color: RED, opacity: ez(t, bet, 0.3)}}>.bet.br</span>
            </>
          }>
            <div style={{height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 170, color: PAPER, lineHeight: 1.16}}>
              <span style={{opacity: ez(t, bet, 0.5)}}>
                .BET<span style={{color: GREEN}}>.BR</span>
              </span>
            </div>
          </Browser>
          <Note style={{marginTop: 18}}>ENDEREÇO GENÉRICO, SÓ PRA EXEMPLO</Note>
        </Box>
      </Cam>
      <Footer text="Fonte: SPA / Ministério da Fazenda · 79 operadoras" at={num} />
    </AbsoluteFill>
  );
};

const S15: React.FC = () => {
  const t = useT();
  const w = useW();
  const imp = w('S15', 'o número mais importante');
  const ggr = w('S15', 'o GGR');
  const tr = w('S15', 'trinta e seis');
  return (
    <AbsoluteFill>
      <BRoll file="v02-cassino.mp4" len={8.37} dim={0.25} sat={0.5} blur={3} seed={15} />
      <Vignette k={0.85} />
      <TimeStrip on={1} />
      <Cam>
        <Box at={imp - 0.2} x={0} y={190} w={1920} center leave={ggr - 0.3}>
          <BigLine size={120} at={imp - 0.2}>
            O NÚMERO MAIS
          </BigLine>
          <BigLine size={120} at={imp + 0.2} color={RED}>
            IMPORTANTE
          </BigLine>
        </Box>
        <Box at={ggr} x={0} y={180} w={1920} center>
          <Kicker at={ggr}>GGR DAS BETS NO BRASIL · 2025</Kicker>
          <div style={{fontFamily: HEAD, fontSize: 280, color: RED, lineHeight: 1.16, textShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
            R$ <Count to={36.96} at={tr} d={1.6} dec={2} /> BI
          </div>
          <div style={{margin: '10px auto 0', width: interpolate(ez(t, tr + 0.8, 0.8), [0, 1], [0, 1200]), height: 6, background: RED}} />
          <BigLine size={50} at={tr + 1} font={COND} style={{fontWeight: 600, letterSpacing: 3, marginTop: 16}}>
            RECEITA BRUTA DE JOGO (GGR)
          </BigLine>
        </Box>
      </Cam>
      <Footer text="Fonte: SPA/MF · dados de 2025" at={ggr} />
    </AbsoluteFill>
  );
};

const Term: React.FC<{at: number; children: React.ReactNode; color?: string; w?: number}> = ({at, children, color = PAPER, w = 440}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  return (
    <div style={{width: w, padding: '30px 20px 22px', borderRadius: 16, background: 'linear-gradient(180deg,#1C1C20,#141417)', border: `3px solid ${color}`, textAlign: 'center', fontFamily: HEAD, fontSize: 64, color, lineHeight: 1.16, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 50}px)`}}>
      {children}
    </div>
  );
};
const Op: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const t = useT();
  return <div style={{fontFamily: HEAD, fontSize: 110, color: GRAY, opacity: ez(t, at, 0.4), lineHeight: 1.16}}>{children}</div>;
};

const S16: React.FC = () => {
  const t = useT();
  const w = useW();
  const nao = w('S16', 'GGR não é');
  const fica = w('S16', 'É o que fica');
  const tudo = w('S16', 'Tudo o que');
  const menos = w('S16', 'menos os prêmios');
  const ler = w('S16', 'Se ler');
  const erra = w('S16', 'você erra');
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <TimeStrip on={1} />
      <Cam>
        <Box at={nao} x={0} y={170} w={1920} center>
          <BigLine size={96} at={nao}>
            GGR <span style={{color: RED}}>≠</span> TOTAL APOSTADO
          </BigLine>
          <BigLine size={44} at={fica} font={COND} style={{fontWeight: 600, letterSpacing: 3, color: GRAY}}>
            É O QUE FICA COM AS EMPRESAS
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34}}>
          <Term at={tudo}>APOSTADO</Term>
          <Op at={menos}>−</Op>
          <Term at={menos + 0.1}>PRÊMIOS</Term>
          <Op at={menos + 0.6}>=</Op>
          <Term at={menos + 0.8} color={RED}>
            GGR
          </Term>
        </div>
        <Box at={ler} x={0} y={690} w={1920} center>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 20, background: 'rgba(227,22,29,0.16)', border: `3px solid ${RED}`, borderRadius: 12, padding: '12px 30px 8px'}}>
            <Icon name="alerta" size={56} color={RED} />
            <span style={{fontFamily: HEAD, fontSize: 54, color: PAPER, lineHeight: 1.2, opacity: ez(t, erra - 0.2, 0.5) * 0.6 + 0.4}}>LER COMO TOTAL APOSTADO = ERRAR O TAMANHO</span>
          </div>
        </Box>
      </Cam>
      <Footer text="GGR: apostas menos prêmios pagos (Gross Gaming Revenue)" at={tudo} />
    </AbsoluteFill>
  );
};

const S17: React.FC = () => {
  const t = useT();
  const w = useW();
  const quanta = w('S17', 'E quanta gente');
  const vc = w('S17', 'Vinte e cinco');
  const onze = w('S17', 'mais ou menos onze');
  const um = w('S17', 'É mais de um');
  return (
    <AbsoluteFill>
      <Photo file="celular-rua.jpg" dim={0.24} seed={17} pos="30% 50%" blur={2} />
      <Vignette k={0.8} />
      <TimeStrip on={1} />
      <Cam>
        <Box at={quanta} x={110} y={180}>
          <Kicker at={quanta}>QUANTA GENTE APOSTOU · 2025</Kicker>
          <BigNum at={vc - 0.1} size={220} label="DE PESSOAS">
            <Count to={25.25} at={vc} d={1.3} dec={2} /> MI
          </BigNum>
        </Box>
        <Box at={onze} x={1200} y={210}>
          <div style={{fontFamily: HEAD, fontSize: 200, color: PAPER, lineHeight: 1.16}}>
            ≈<Count to={11.8} at={onze + 0.2} d={1} dec={1} />%
          </div>
          <Label color={PAPER} size={36}>
            DA POPULAÇÃO
          </Label>
        </Box>
        <Box at={um - 0.2} x={0} y={600} w={1920} center>
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <People total={10} lit={1} at={um - 0.2} size={92} />
          </div>
          <Label color={PAPER} size={40} style={{marginTop: 12}}>
            MAIS DE <span style={{color: RED}}>1 EM CADA 10</span> BRASILEIROS
          </Label>
        </Box>
      </Cam>
      <Footer text="Fonte: SPA/MF · dados de 2025" at={quanta} />
    </AbsoluteFill>
  );
};

const S18: React.FC = () => {
  const w = useW();
  const gov = w('S18', 'Pro governo');
  const arr = w('S18', 'arrecadação');
  const nove = w('S18', 'nove');
  const cresc = w('S18', 'E esse número');
  const sub = w('S18', 'imposto ia subir');
  return (
    <AbsoluteFill>
      <Photo file="congresso.jpg" dim={0.26} seed={18} pos="50% 40%" />
      <Vignette k={0.8} />
      <TimeStrip on={1} />
      <Cam>
        <Box at={gov} x={110} y={190}>
          <Kicker at={gov}>PRO GOVERNO</Kicker>
          <BigLine size={120} at={arr - 0.2}>
            VIROU <span style={{color: YEL}}>ARRECADAÇÃO</span>
          </BigLine>
          <BigNum at={nove - 0.1} size={210} label="EM TRIBUTOS FEDERAIS · 2025">
            R$ <Count to={9.95} at={nove} d={1.2} dec={2} /> BI
          </BigNum>
        </Box>
        <Box at={cresc} x={1340} y={240}>
          <Trend up at={cresc} size={260} color={YEL} />
          <Label color={PAPER} size={36} style={{marginTop: 18, opacity: 1}}>
            {''}
          </Label>
        </Box>
        <Box at={sub} x={1250} y={560}>
          <RedBox size={60} at={sub}>
            IMPOSTO IA SUBIR
          </RedBox>
        </Box>
      </Cam>
      <Footer text="Fonte: SPA / Ministério da Fazenda · tributos federais 2025" at={nove} />
    </AbsoluteFill>
  );
};

/** Mosaico de telas "BLOQUEADO". */
const Mosaic: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const cols = 9;
  const rows = 5;
  return (
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 190px)`, gap: 12}}>
      {Array.from({length: cols * rows}, (_, i) => {
        const d = at + ((i * 37) % (cols * rows)) * 0.035;
        const k = ez(t, d, 0.35);
        return (
          <div key={i} style={{height: 110, borderRadius: 8, background: k > 0.5 ? 'rgba(227,22,29,0.85)' : 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: COND, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: '#fff', transform: `scale(${0.9 + 0.1 * k})`}}>
            {k > 0.5 ? 'BLOQUEADO' : ''}
          </div>
        );
      })}
    </div>
  );
};

const S19: React.FC = () => {
  const t = useT();
  const w = useW();
  const par = w('S19', 'mercado paralelo');
  const mais = w('S19', 'Mais de vinte');
  const aqui = w('S19', 'E é aqui');
  const bloq = w('S19', 'Bloquear site');
  const tirar = w('S19', 'tirar a pessoa');
  const dimK = ez(t, aqui, 0.7);
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a1416" />
      <AbsoluteFill style={{left: 70, top: 160, opacity: (1 - 0.8 * dimK) * ez(t, mais - 0.3, 0.5), filter: `blur(${dimK * 5}px)`}}>
        <Mosaic at={mais} />
      </AbsoluteFill>
      <Vignette k={0.75} />
      <TimeStrip on={1} />
      <Cam>
        <Box at={0.1} x={110} y={300} leave={mais - 0.3}>
          <Kicker at={0.1}>AO MESMO TEMPO</Kicker>
          <BigLine size={130} at={par - 0.3}>
            BRIGA COM O
          </BigLine>
          <BigLine size={130} at={par} color={RED}>
            MERCADO PARALELO
          </BigLine>
        </Box>
        <Box at={mais + 0.4} x={0} y={330} w={1920} center leave={aqui - 0.1}>
          <span style={{background: INK, padding: '10px 40px 4px', fontFamily: HEAD, fontSize: 150, color: PAPER, lineHeight: 1.2, boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
            +25 MIL SITES
          </span>
          <div style={{marginTop: 20}}>
            <span style={{background: RED, padding: '8px 26px 4px', fontFamily: COND, fontWeight: 700, fontSize: 44, color: '#fff', letterSpacing: 3, lineHeight: 1.25}}>ILEGAIS BLOQUEADOS EM 2025</span>
          </div>
        </Box>
        <Box at={bloq} x={0} y={250} w={1920} center>
          <BigLine size={120} at={bloq}>
            BLOQUEAR SITE
          </BigLine>
          <BigLine size={160} at={bloq + 0.4} color={RED}>
            ≠
          </BigLine>
          <BigLine size={120} at={tirar}>
            TIRAR A PESSOA DO JOGO
          </BigLine>
        </Box>
      </Cam>
      <Footer text="Fonte: SPA / Ministério da Fazenda · dados de 2025" at={mais} />
    </AbsoluteFill>
  );
};

/** Interruptor de autoexclusão. */
const Toggle: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 0.35], [0, 1], {...cl, easing: ease3});
  return (
    <div style={{width: 260, height: 140, borderRadius: 70, background: k > 0.5 ? GREEN : '#3a3a40', position: 'relative', boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.4)'}}>
      <div style={{position: 'absolute', top: 12, left: 12 + k * 120, width: 116, height: 116, borderRadius: 58, background: '#fff', boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}} />
    </div>
  );
};

const S20: React.FC = () => {
  const t = useT();
  const w = useW();
  const fer = w('S20', 'ferramenta de proteção');
  const dez = w('S20', 'Em dez');
  const auto = w('S20', 'autoexclusão');
  const quem = w('S20', 'Quem percebia');
  const pedir = w('S20', 'pedir pra ficar');
  const ph = ez(t, dez - 0.2, 0.8);
  return (
    <AbsoluteFill>
      <BRoll file="v06-maos-celular.mp4" len={15} from={6} dim={0.26} sat={0.5} blur={3} seed={20} />
      <Vignette k={0.8} />
      <TimeStrip on={t > dez ? 2 : 1} />
      <Cam>
        <Box at={fer - 0.2} x={110} y={230}>
          <Kicker at={fer - 0.2}>FERRAMENTA DE PROTEÇÃO</Kicker>
          <BigLine size={140} at={auto - 0.1} color={GREEN}>
            AUTOEXCLUSÃO
          </BigLine>
          <div style={{marginTop: 14}}>
            <RedBox size={60} at={dez + 0.3}>
              DESDE 10/12/2025
            </RedBox>
          </div>
          <BigLine size={50} at={quem} font={COND} style={{fontWeight: 600, letterSpacing: 1, marginTop: 30}}>
            PERDENDO O CONTROLE?
          </BigLine>
          <BigLine size={50} at={pedir} font={COND} style={{fontWeight: 600, letterSpacing: 1}}>
            DÁ PRA PEDIR PRA <span style={{color: GREEN}}>FICAR DE FORA</span>.
          </BigLine>
        </Box>
        <div
          style={{
            position: 'absolute',
            left: 1220,
            top: 120,
            width: 480,
            height: 700,
            borderRadius: 56,
            background: '#0c0c0e',
            border: '10px solid #2b2b31',
            boxShadow: '0 50px 120px rgba(0,0,0,0.8)',
            opacity: Math.min(1, ph * 1.3),
            filter: blurIn(ph, 12),
            transform: `translateY(${(1 - ph) * 100}px) rotate(${2 - (1 - ph) * 4}deg)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 120,
            gap: 40,
          }}
        >
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: GRAY}}>CONFIGURAÇÕES</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: PAPER}}>Autoexclusão</div>
          <Toggle at={pedir + 0.2} />
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 34, letterSpacing: 3, color: t > pedir + 0.4 ? GREEN : GRAY}}>{t > pedir + 0.4 ? 'ATIVADA' : 'DESATIVADA'}</div>
        </div>
      </Cam>
      <Footer text="Fonte: gov.br / Ministério da Fazenda · autoexclusão 10/12/2025" at={dez} />
    </AbsoluteFill>
  );
};

const S21: React.FC = () => {
  const t = useT();
  const w = useW();
  const res = w('S21', 'Resumindo');
  const items: [string, number][] = [
    ['LEI', w('S21', 'lei')],
    ['LICENÇA CARA', w('S21', 'licença')],
    ['ENDEREÇO PRÓPRIO', w('S21', 'endereço próprio')],
    ['IMPOSTO SUBINDO', w('S21', 'imposto subindo')],
    ['FERRAMENTA DE PROTEÇÃO', w('S21', 'ferramenta')],
  ];
  const era = w('S21', 'Era um mercado');
  const ate = w('S21', 'Até que');
  const virou = w('S21', 'tudo virou');
  const glitch = t > virou ? Math.sin((t - virou) * 70) * 12 * Math.exp(-(t - virou) * 5) : 0;
  return (
    <AbsoluteFill style={{transform: `translateX(${glitch}px)`}}>
      <DarkBg tint="#1a2a1e" />
      <Vignette k={0.7} />
      <TimeStrip on={t > ate ? 3 : 2} />
      <Cam>
        <Box at={res} x={110} y={190} leave={ate - 0.1}>
          <Kicker at={res}>RESUMINDO O BRASIL ATÉ AQUI</Kicker>
          {items.map(([txt, a]) => (
            <Item key={txt} at={a} size={62} markBg={GREEN}>
              {txt}
            </Item>
          ))}
        </Box>
        <Box at={era} x={1080} y={330} leave={ate - 0.1}>
          <BigLine size={110} at={era}>
            MONTADO
          </BigLine>
          <BigLine size={110} at={era + 0.3} color={GREEN}>
            PRA FICAR.
          </BigLine>
        </Box>
        <Box at={ate} x={0} y={280} w={1920} center>
          <BigLine size={120} at={ate}>
            ATÉ QUE…
          </BigLine>
          <div style={{marginTop: 20}}>
            <RedBox size={130} at={virou}>
              SET/2026: TUDO VIROU
            </RedBox>
          </div>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

export const B3: Entry[] = [
  ['S10', null, S10],
  ['S11', null, S11],
  ['S12', null, S12],
  ['S13', null, S13],
  ['S14', null, S14],
  ['S15', null, S15],
  ['S16', null, S16],
  ['S17', null, S17],
  ['S18', null, S18],
  ['S19', null, S19],
  ['S20', null, S20],
  ['S21', null, S21],
];

const A = At;
export const SFX3: Fx[] = [
  ['tecla', A('S10', 'Em vinte e nove'), 0.3],
  ['carimbo', A('S10', 'aprovou a Lei'), 0.4],
  ['tick', A('S11', 'quanto recebe'), 0.3],
  ['carimbo', A('S11', 'O prêmio', 0.2), 0.42],
  ['tick', A('S12', 'que abriu', 0.2), 0.3],
  ['risco', A('S12', 'não tinha regra', 0.4), 0.38],
  ['impacto', A('S13', 'trinta milhões'), 0.38],
  ['impacto', A('S13', 'dois'), 0.45],
  ...Array.from({length: 10}, (_, i) => ['pulso', A('S14', 'setenta') + i * 0.13, 0.16] as Fx),
  ['ding', A('S14', '.bet.br'), 0.3],
  ['impacto', A('S15', 'trinta e seis'), 0.48],
  ['tick', A('S16', 'Tudo o que'), 0.28],
  ['tick', A('S16', 'menos os prêmios', 0.1), 0.28],
  ['carimbo', A('S16', 'menos os prêmios', 0.8), 0.4],
  ['impacto', A('S17', 'Vinte e cinco'), 0.4],
  ['pulso', A('S17', 'É mais de um', 0.2), 0.3],
  ['impacto', A('S18', 'nove'), 0.4],
  ['swish', A('S18', 'E esse número'), 0.26],
  ...Array.from({length: 12}, (_, i) => ['pulso', A('S19', 'Mais de vinte') + i * 0.12, 0.13] as Fx),
  ['impacto', A('S19', 'Bloquear site', 0.4), 0.38],
  ['tick', A('S20', 'Em dez', 0.3), 0.28],
  ['tick', A('S20', 'pedir pra ficar', 0.2), 0.35],
  ...(['lei', 'licença', 'endereço próprio', 'imposto subindo', 'ferramenta'] as const).map((p) => ['tick', A('S21', p), 0.28] as Fx),
  ['seco', A('S21', 'tudo virou'), 0.6],
];

export {Card, HEAD};
