import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {BRoll, BigLine, COND, Cam, DarkBg, Footer, GRAY, HEAD, INK, Kicker, PAPER, RED, Stamp, Strike, Vignette, blurIn, cl, ease3, ez, useT} from '../kit';
import {Box, Count, Label, People, YEL, gone, useW} from './parts';

// Bloco 2 — O PREÇO (S07–S09). Telas seguem os modelos do Drive (preco-bc-volume, preco-cnc, penalidade-maxima), animadas.

/** S07 — R$ 18–21 bi por mês em Pix; 24 mi de pessoas. */
export const S07: React.FC = () => {
  const t = useT();
  const w = useW();
  const pix = w('S07', 'o Pix');
  const var1 = w('S07', 'variou');
  const mes = w('S07', 'por mês');
  const vq = w('S07', 'Vinte e quatro');
  const mand = w('S07', 'mandaram');
  const rule = ez(t, mes, 0.9);
  // faixa 18–21 numa régua 0–25
  const band = ez(t, var1 + 0.3, 0.9);
  return (
    <AbsoluteFill>
      <BRoll file="v06-maos-celular.mp4" len={15} from={2} dim={0.22} sat={0.5} blur={4} seed={71} />
      <Vignette k={0.85} />
      <Cam>
        <Box at={0.1} x={110} y={110} w={1700} center>
          <Kicker at={0.1}>2024 · PIX PRAS BETS · BRASIL INTEIRO</Kicker>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center'}}>
          <BigLine size={250} at={pix} color={RED} style={{letterSpacing: 4}}>
            R$ <Count from={0} to={18} at={pix} d={0.9} />–<Count from={0} to={21} at={var1 + 0.2} d={0.8} /> BI
          </BigLine>
          <BigLine size={58} at={mes - 0.15} font={COND} style={{fontWeight: 700, letterSpacing: 2}}>
            POR MÊS, EM PIX PRAS BETS
          </BigLine>
          <div style={{margin: '20px auto 0', width: interpolate(rule, [0, 1], [0, 1300]), height: 6, background: RED}} />
        </div>
        {/* régua com a faixa */}
        <div style={{position: 'absolute', left: 310, top: 640, width: 1300, opacity: ez(t, var1, 0.6) * gone(t, vq - 0.3)}}>
          <div style={{position: 'relative', height: 26, background: 'rgba(255,255,255,0.1)', borderRadius: 13}}>
            <div style={{position: 'absolute', left: `${(18 / 25) * 100}%`, width: `${(3 / 25) * 100 * band}%`, top: 0, bottom: 0, background: RED, borderRadius: 13, boxShadow: '0 0 20px rgba(227,22,29,0.7)'}} />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: COND, fontWeight: 600, fontSize: 26, color: GRAY, marginTop: 10, letterSpacing: 2}}>
            {[0, 5, 10, 15, 20, 25].map((v) => (
              <span key={v}>R$ {v} BI</span>
            ))}
          </div>
        </div>
        <Box at={vq} x={0} y={600} w={1920} center>
          <div style={{fontFamily: HEAD, fontSize: 96, color: PAPER, lineHeight: 1.16}}>
            <span style={{color: RED}}>24 MILHÕES</span> DE PESSOAS
          </div>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, marginTop: 8}}>
            <Label size={34} color={PAPER}>
              MANDARAM PELO MENOS 1 PIX PRA UMA BET
            </Label>
            <People total={6} lit={6} at={mand} size={56} step={0.07} />
          </div>
        </Box>
      </Cam>
      <Footer text="Fonte: Banco Central · Estudo Especial 119/2024" at={0.3} />
    </AbsoluteFill>
  );
};

/** S08 — CNC: 1,3 mi de inadimplentes. */
export const S08: React.FC = () => {
  const t = useT();
  const w = useW();
  const passou = w('S08', 'passou a dever');
  const cnc = w('S08', 'A CNC');
  const inad = w('S08', 'ficaram inadimplentes');
  const online = w('S08', 'apostas online');
  const card = ez(t, cnc, 0.8);
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a1416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={0.1} x={110} y={120} leave={cnc - 0.3}>
          <Kicker at={0.1}>E TEVE GENTE QUE…</Kicker>
          <BigLine size={150} at={passou}>
            PASSOU A <span style={{color: RED}}>DEVER</span>
          </BigLine>
        </Box>
        <div
          style={{
            position: 'absolute',
            left: 360,
            top: 150,
            width: 1200,
            height: 450,
            border: `6px solid ${RED}`,
            borderRadius: 22,
            boxShadow: '0 0 50px rgba(227,22,29,0.35), 0 40px 90px rgba(0,0,0,0.6)',
            background: 'rgba(10,10,12,0.75)',
            textAlign: 'center',
            opacity: Math.min(1, card * 1.3),
            filter: blurIn(card, 12),
            transform: `translateY(${(1 - card) * 60}px)`,
          }}
        >
          <div style={{fontFamily: HEAD, fontSize: 250, color: RED, lineHeight: 1.18, marginTop: 20}}>
            <Count to={1.3} at={cnc + 0.3} d={1} dec={1} /> MI
          </div>
          <BigLine size={88} at={inad - 0.1}>
            INADIMPLENTES
          </BigLine>
        </div>
        <Box at={online - 0.2} x={0} y={650} w={1920} center>
          <div style={{fontFamily: COND, fontWeight: 700, fontSize: 52, color: PAPER, letterSpacing: 2, lineHeight: 1.25}}>POR CAUSA DAS APOSTAS ONLINE · 2024</div>
        </Box>
        <div style={{position: 'absolute', left: 1440, top: 520}}>
          <Stamp at={inad + 0.3} size={54} rot={-10}>
            EM ATRASO
          </Stamp>
        </div>
      </Cam>
      <Footer text="Fonte: CNC · Pesquisa de Endividamento e Inadimplência, 2024" at={cnc} />
    </AbsoluteFill>
  );
};

/** Cartão amarelo levantado. */
const YellowCard: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const k = interpolate(t, [at, at + 0.6], [0, 1], {...cl, easing: ease3});
  const sway = Math.sin(t * 1.6) * 3;
  return (
    <div style={{position: 'absolute', left: 1420, top: 140, width: 260, height: 360, borderRadius: 18, background: '#FFD400', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', transform: `translateY(${(1 - k) * 300}px) rotate(${8 + sway - (1 - k) * 20}deg)`, opacity: Math.min(1, k * 1.5)}} />
  );
};

/** S09 — Operação Penalidade Máxima (MP-GO, fev/2023). */
export const S09: React.FC = () => {
  const t = useT();
  const w = useW();
  const bolso = w('S09', 'só o bolso');
  const fev = w('S09', 'Em fevereiro');
  const esquema = w('S09', 'esquema que');
  const cartao = w('S09', 'tomar cartão');
  const penalti = w('S09', 'cometer pênalti');
  const naoAp = w('S09', 'Não apostavam');
  const apCartao = w('S09', 'apostavam no cartão');
  const lucro = w('S09', 'O lucro');
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, #0f3a22 0%, #07150d 60%, #050507 100%)'}} />
      {/* marcação do campo */}
      <AbsoluteFill style={{opacity: 0.18}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g fill="none" stroke="#fff" strokeWidth={6} transform={`translate(${Math.sin(t * 0.3) * 20} 0)`}>
            <rect x={1100} y={160} width={760} height={760} />
            <rect x={1500} y={340} width={360} height={400} />
            <circle cx={1380} cy={540} r={10} fill="#fff" />
          </g>
        </svg>
      </AbsoluteFill>
      <Vignette k={0.75} />
      <Cam>
        <Box at={0} x={110} y={300} leave={fev - 0.3}>
          <BigLine size={150} at={bolso - 0.2}>
            NÃO FOI SÓ
          </BigLine>
          <BigLine size={150} at={bolso + 0.2} color={RED}>
            O BOLSO.
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 110, top: 110, width: 1180}}>
          <Box at={fev} x={0} y={0}>
            <Kicker at={fev}>FEV/2023 · MINISTÉRIO PÚBLICO DE GOIÁS</Kicker>
            <BigLine size={120} at={fev + 0.2}>
              PENALIDADE
            </BigLine>
            <BigLine size={120} at={fev + 0.45} color={RED}>
              MÁXIMA
            </BigLine>
            <div style={{width: interpolate(ez(t, esquema, 0.8), [0, 1], [0, 900]), height: 6, background: RED, margin: '14px 0 22px'}} />
            <BigLine size={52} at={esquema} font={COND} style={{fontWeight: 600, letterSpacing: 1}}>
              JOGADOR PAGO PRA <span style={{color: YEL}}>TOMAR CARTÃO</span>
            </BigLine>
            <BigLine size={52} at={penalti - 0.1} font={COND} style={{fontWeight: 600, letterSpacing: 1}}>
              E <span style={{color: YEL}}>COMETER PÊNALTI</span> DE PROPÓSITO
            </BigLine>
            <BigLine size={52} at={naoAp} font={COND} style={{fontWeight: 600, letterSpacing: 1, marginTop: 18}}>
              A APOSTA NÃO ERA <Strike at={naoAp + 0.6}>NO PLACAR</Strike>
            </BigLine>
            <BigLine size={52} at={apCartao} font={COND} style={{fontWeight: 600, letterSpacing: 1}}>
              ERA NO CARTÃO, NO PÊNALTI
            </BigLine>
            <BigLine size={78} at={lucro} color={RED} style={{marginTop: 20}}>
              LUCRO ESTIMADO: R$ 2 MI
            </BigLine>
          </Box>
        </div>
        <YellowCard at={cartao} />
      </Cam>
      <Footer text="Fonte: MP-GO · Operação Penalidade Máxima · 14/02/2023" at={fev} />
    </AbsoluteFill>
  );
};

export {INK};
