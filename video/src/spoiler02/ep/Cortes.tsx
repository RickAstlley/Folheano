import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {COND, FPS, HEAD, INK, LogoMark, PAPER, RED, SANS, cl, ez} from '../kit';
import {Spoiler02Ep} from './Episode';
import {EP, ETL} from './parts';

// Spoiler do Brasil — EP02 (bets): os 3 cortes 9:16 do roteiro v2 (seção "CORTES 9:16"), tirados do episódio
// pela frase-âncora de início e fim. O episódio roda "sem fixos" (sem vinheta, legenda e selo) numa janela 16:9
// e, em volta, cada corte desenha os seus: logo, gancho no topo, legenda grande e chamada.
// Os números das cenas no roteiro (S52–S56…) não batem 1:1 com a narração gravada, por isso cada trecho é
// marcado pela frase, não pelo número.

const W = 1080;
const K = W / 1920;
const STAGE_H = 1080 * K;
const STAGE_TOP = 520;
const SC = EP.SC;

type Clip = {a: number; b: number; extra?: 'outorga'};
type Corte = {id: string; title: React.ReactNode; clips: Clip[]; fonte: string};

/** Trecho que começa na palavra `phrase` da cena `from` (ou no início dela) e termina no fim da cena `to`. */
const clip = (from: string, to: string, phrase: string | null = null, pad = 0.7, opt: Partial<Clip> = {}): Clip => {
  const a = (phrase ? EP.mk(from, phrase, 0) : SC[from].start) - 0.15;
  let b = SC[to].end + pad;
  // não deixa a vinheta seguinte (ou o começo da próxima cena) entrar
  for (const s of ETL.stings) if (s.from >= SC[to].end - 0.01 && s.from < b) b = s.from - 0.05;
  return {a, b, ...opt};
};

export const CORTES: Corte[] = [
  {
    id: '1',
    title: (
      <>
        REINO UNIDO: LIMITE DE
        <br />
        <span style={{color: RED}}>£5 POR GIRO</span>. 1 ANO DEPOIS:
      </>
    ),
    clips: [clip('S51', 'S55', 'Praticamente'), clip('S76', 'S78', null, 1.2)],
    fonte: 'FONTES: GAMBLING COMMISSION, 2025/26 · MP 1.394/2026',
  },
  {
    id: '2',
    title: (
      <>
        79 EMPRESAS · 30 DIAS ·<br />
        <span style={{color: RED}}>ZERO</span>
      </>
    ),
    clips: [clip('S22', 'S24', null, 0.7, {extra: 'outorga'}), clip('S34', 'S36', 'Uma medida', 1.2)],
    fonte: 'FONTE: MP 1.394/2026, DE 25/09/2026',
  },
  {
    id: '3',
    title: (
      <>
        REINO UNIDO LIMITOU A APOSTA.
        <br />
        <span style={{color: RED}}>1 ANO DEPOIS:</span>
      </>
    ),
    clips: [clip('S57', 'S60'), clip('S76', 'S76', null, 1.2)],
    fonte: 'FONTE: GAMBLING COMMISSION, ANO FISCAL 2025/26',
  },
];

const plan = (c: Corte) => {
  let t = 0;
  const segs = c.clips.map((k) => {
    const s = {...k, at: t, len: k.b - k.a};
    t += s.len;
    return s;
  });
  return {segs, total: t};
};
export const corte02Frames = (id: string) => Math.round(plan(CORTES.find((c) => c.id === id)!).total * FPS);

// Legenda vertical: blocos curtos (até 3 palavras / 18 letras), letra grande, entrelinha 1.5 (acento não encosta).
type Wd = {text: string; start: number; end: number};
const vchunks: Wd[][] = (() => {
  const res: Wd[][] = [];
  let cur: Wd[] = [];
  let chars = 0;
  ETL.words.forEach((w, i) => {
    const prev = ETL.words[i - 1];
    const gap = prev ? w.start - prev.end : 0;
    if (cur.length && (cur.length >= 3 || chars + w.text.length > 18 || /[.?!:,;]$/.test(prev.text) || gap > 0.4)) {
      res.push(cur);
      cur = [];
      chars = 0;
    }
    cur.push(w);
    chars += w.text.length + 1;
  });
  if (cur.length) res.push(cur);
  return res;
})();

const VCaption: React.FC<{tEp: number; a: number; b: number}> = ({tEp, a, b}) => {
  const c = vchunks.find((ch) => ch[0].start - 0.05 <= tEp && tEp <= ch[ch.length - 1].end + 0.35 && ch[0].start >= a - 0.05 && ch[0].start < b);
  if (!c) return null;
  const k = interpolate(tEp, [c[0].start - 0.05, c[0].start + 0.08], [0, 1], cl);
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: STAGE_TOP + STAGE_H + 70,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '0 16px',
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: 80,
        lineHeight: 1.5,
        opacity: k,
        transform: `translateY(${(1 - k) * 14}px)`,
      }}
    >
      {c.map((w, i) => {
        const on = tEp >= w.start - 0.03 && tEp < (c[i + 1]?.start ?? w.end + 0.35);
        const txt = w.text.toUpperCase();
        return (
          <span
            key={i}
            style={{
              color: '#fff',
              padding: '0 14px',
              borderRadius: 10,
              background: on ? RED : 'transparent',
              WebkitTextStroke: on ? '0px' : '12px #000',
              paintOrder: 'stroke fill',
              textShadow: '0 6px 16px rgba(0,0,0,0.6)',
            }}
          >
            {txt.replace(/\.\.\.$/, '…')}
          </span>
        );
      })}
    </div>
  );
};

// Corte 2: "79 operadoras · outorga R$ 30 mi cada" por cima do "Lembra das 79 operadoras?" (até "Em 25 de outubro").
const OUT_A = EP.mk('S24', 'Lembra', 0) - 0.1;
const OUT_B = EP.mk('S24', 'Em', 0) + 0.2;
const Outorga: React.FC<{tEp: number}> = ({tEp}) => {
  const k = ez(tEp, OUT_A, 0.4) * (1 - interpolate(tEp, [OUT_B, OUT_B + 0.3], [0, 1], cl));
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: STAGE_TOP - 40, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
      <span style={{background: RED, color: '#fff', fontFamily: HEAD, fontSize: 60, lineHeight: 1.16, padding: '8px 28px 4px', boxShadow: '0 12px 30px rgba(0,0,0,0.6)'}}>
        79 OPERADORAS · OUTORGA R$ 30 MI CADA
      </span>
    </div>
  );
};

const Segment: React.FC<{s: Clip & {at: number; len: number}; last: boolean}> = ({s, last}) => {
  const f = useCurrentFrame();
  const tEp = s.a + f / FPS;
  // entra e sai do preto (esconde a troca de plano que vaza nas pontas); o último trecho sai mais devagar
  const vis = interpolate(f / FPS, [0, 0.25, s.len - (last ? 0.8 : 0.3), s.len - 0.02], [0, 1, 1, 0], cl);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: STAGE_TOP, width: W, height: STAGE_H, overflow: 'hidden', background: '#000', boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${K})`, transformOrigin: 'left top'}}>
          <div style={{position: 'absolute', inset: 0, opacity: vis}}>
            <Sequence from={-Math.round(s.a * FPS)} layout="none">
              <Spoiler02Ep bare />
            </Sequence>
          </div>
        </div>
      </div>
      {s.extra === 'outorga' && <Outorga tEp={tEp} />}
      <VCaption tEp={tEp} a={s.a} b={s.b} />
    </AbsoluteFill>
  );
};

export const Spoiler02Corte: React.FC<{id: string}> = ({id}) => {
  const c = CORTES.find((x) => x.id === id)!;
  const {segs, total} = plan(c);
  const t = useCurrentFrame() / FPS;
  const head = ez(t, 0, 0.5);
  const endFade = interpolate(t, [total - 0.5, total - 0.02], [0, 1], cl);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, #2a0b0d 0%, ${INK} 60%)`}}>
      {segs.map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * FPS)} durationInFrames={Math.round(s.len * FPS)} name={`trecho ${i + 1}`}>
          <Segment s={s} last={i === segs.length - 1} />
        </Sequence>
      ))}
      {/* topo: logo + gancho do corte (fica do 1º quadro ao fim) */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}>
        <LogoMark scale={0.9} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 50,
          right: 50,
          top: 250,
          textAlign: 'center',
          fontFamily: HEAD,
          fontSize: 76,
          lineHeight: 1.16,
          color: PAPER,
          textShadow: '0 6px 18px rgba(0,0,0,0.6)',
          opacity: head,
          transform: `scale(${0.94 + head * 0.06})`,
        }}
      >
        {c.title}
      </div>
      {/* fonte legível (o rodapé da janela 16:9 fica pequeno demais), a ~75% da altura */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 1430, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, fontFamily: COND, fontWeight: 500, fontSize: 30, letterSpacing: 1.5, color: 'rgba(255,255,255,0.6)', opacity: head}}>
        <div style={{width: 6, height: 30, background: RED}} />
        {c.fonte}
      </div>
      {/* chamada fixa embaixo, longe dos botões da direita */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 4, color: 'rgba(255,255,255,0.75)'}}>
        VÍDEO COMPLETO NO CANAL
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 100, textAlign: 'center', fontFamily: COND, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: 'rgba(255,255,255,0.45)'}}>
        CONTEÚDO INFORMATIVO · NÃO INCENTIVA APOSTAS
      </div>
      <AbsoluteFill style={{background: '#000', opacity: endFade}} />
    </AbsoluteFill>
  );
};
