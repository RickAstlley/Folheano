import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {Spoiler01Ep} from './Episode';
import {COND, FPS, HEAD, INK, LogoMark, PAPER, RED, SANS, SC, YEL, cl, ez, tl} from './kit';

// Spoiler do Brasil — EP01: os 3 cortes 9:16 sugeridos no roteiro (seção "CORTES 9:16"), tirados do episódio
// por trecho (frase-âncora = início/fim das cenas S). O episódio roda inteiro "sem fixos" dentro de uma janela
// 16:9 e, em volta, cada corte desenha os seus: logo, título, legenda grande, faixa de ressalva e chamada.

const W = 1080;
const H = 1920;
const CW = 1920; // largura do quadro 16:9 que aparece (inteiro: com corte nas bordas, datas e números encostados sumiam)
const K = W / CW;
const STAGE_H = 1080 * K;
const STAGE_TOP = 500;

type Clip = {a: number; b: number; faixa?: boolean; extra?: 'jornada'};
type Corte = {id: string; title: React.ReactNode; clips: Clip[]; endCard?: string};

// Trecho não pode encostar numa vinheta de bloco: corta antes dela começar / depois dela sair.
const clip = (from: string, to: string, opt: Partial<Clip> = {}, pad = 0.5): Clip => {
  let a = Math.max(0, SC[from].start - 0.08);
  let b = SC[to].end + pad;
  for (const s of tl.stings) {
    if (s.from >= SC[to].end - 0.01 && s.from < b) b = s.from - 0.05;
    if (s.to <= SC[from].start + 0.01 && s.to > a) a = s.to;
  }
  return {a, b, ...opt};
};

export const CORTES: Corte[] = [
  {
    id: '1',
    title: (
      <>
        FIM DA <span style={{color: RED}}>6x1</span>:<br />EU SEI COMO TERMINA
      </>
    ),
    clips: [
      {a: 0, b: SC.S03.pauseEnd - 0.2},
      clip('S28', 'S29', {}, 0.7),
      clip('S33', 'S33', {}, 0.9),
      clip('S38', 'S38', {faixa: true}, 0.6),
      clip('S04a', 'S04a', {faixa: true, extra: 'jornada'}, 0.6),
      {a: SC.S50.start - 0.08, b: SC.S51.end + 1.6},
    ],
  },
  {
    id: '2',
    title: (
      <>
        O MAIOR TESTE DE
        <br />
        <span style={{color: RED}}>SEMANA DE 4 DIAS</span>
      </>
    ),
    clips: [clip('S16', 'S16', {}, 0.4), clip('S18', 'S18', {}, 0.4), clip('S20', 'S22', {}, 0.5), clip('S24', 'S24', {}, 0.6)],
    endCard: 'O RESULTADO: VÍDEO COMPLETO NO CANAL',
  },
  {
    id: '3',
    title: (
      <>
        O CALENDÁRIO DA
        <br />
        <span style={{color: RED}}>NOVA JORNADA</span>
      </>
    ),
    clips: [clip('S07', 'S10', {}, 0.6), {a: SC.S50.start - 0.08, b: SC.S50.end + 1.2}],
  },
];

const END_CARD = 2.5;
const plan = (c: Corte) => {
  let t = 0;
  const segs = c.clips.map((k) => {
    const s = {...k, at: t, len: k.b - k.a};
    t += s.len;
    return s;
  });
  return {segs, total: t + (c.endCard ? END_CARD : 0)};
};
export const corteFrames = (id: string) => Math.ceil(plan(CORTES.find((c) => c.id === id)!).total * FPS);

// Legenda vertical: blocos curtos (até 3 palavras / 18 letras), letra grande.
type Wd = {text: string; start: number; end: number};
const vchunks: Wd[][] = (() => {
  const res: Wd[][] = [];
  let cur: Wd[] = [];
  let chars = 0;
  tl.words.forEach((w, i) => {
    const prev = tl.words[i - 1];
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
        top: STAGE_TOP + STAGE_H + 90,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '6px 16px',
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: 84,
        lineHeight: 1.2,
        opacity: k,
        transform: `translateY(${(1 - k) * 14}px)`,
      }}
    >
      {c.map((w, i) => {
        const on = tEp >= w.start - 0.03 && tEp < (c[i + 1]?.start ?? w.end + 0.35);
        const txt = /[a-z][A-Z]/.test(w.text) ? w.text.toUpperCase().replace('ESOCIAL', 'eSOCIAL') : w.text.toUpperCase();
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

const FaixaV: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: STAGE_TOP - 74, height: 64, overflow: 'hidden'}}>
    <AbsoluteFill style={{background: `repeating-linear-gradient(-45deg, ${YEL} 0 26px, ${INK} 26px 52px)`}} />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{background: YEL, color: INK, fontFamily: HEAD, fontSize: 40, padding: '2px 22px 0', letterSpacing: 1}}>TESTE VOLUNTÁRIO • SEM GRUPO DE CONTROLE</div>
    </AbsoluteFill>
  </div>
);

const Segment: React.FC<{s: Clip & {at: number; len: number}}> = ({s}) => {
  const f = useCurrentFrame();
  const tEp = s.a + f / FPS;
  const j = s.extra === 'jornada' ? ez(f / FPS, 0.6, 0.4) : 0;
  // entra e sai do preto (esconde o fim da cena anterior e o começo da seguinte que vazam pela troca de plano)
  const vis = interpolate(f / FPS, [0, 0.25, s.len - 0.3, s.len - 0.02], [0, 1, 1, 0], cl);
  return (
    <AbsoluteFill>
      {/* janela 16:9 com o episódio */}
      <div style={{position: 'absolute', left: 0, top: STAGE_TOP, width: W, height: STAGE_H, overflow: 'hidden', background: '#000', boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'absolute', left: -(1920 - CW) / 2 * K, top: 0, width: 1920, height: 1080, transform: `scale(${K})`, transformOrigin: 'left top'}}>
          <div style={{position: 'absolute', inset: 0, opacity: vis}}>
            <Sequence from={-Math.round(s.a * FPS)} layout="none">
              <Spoiler01Ep bare />
            </Sequence>
          </div>
        </div>
      </div>
      {s.faixa && <FaixaV />}
      {s.extra === 'jornada' && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', opacity: j, transform: `translateY(${(1 - j) * 20}px)`}}>
          <span style={{background: RED, color: '#fff', fontFamily: HEAD, fontSize: 64, padding: '6px 28px 2px'}}>42h AGORA • 40h SÓ EM DEZ/2027</span>
        </div>
      )}
      <VCaption tEp={tEp} a={s.a} b={s.b} />
    </AbsoluteFill>
  );
};

export const Spoiler01Corte: React.FC<{id: string}> = ({id}) => {
  const c = CORTES.find((x) => x.id === id)!;
  const {segs, total} = plan(c);
  const f = useCurrentFrame();
  const t = f / FPS;
  const endAt = total - (c.endCard ? END_CARD : 0);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, #2a0b0d 0%, ${INK} 60%)`}}>
      {segs.map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * FPS)} durationInFrames={Math.round(s.len * FPS)} name={`trecho ${i + 1}`}>
          <Segment s={s} />
        </Sequence>
      ))}
      {/* topo: logo + título do corte */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}>
        <LogoMark scale={0.9} />
      </div>
      <div style={{position: 'absolute', left: 40, right: 40, top: 240, textAlign: 'center', fontFamily: HEAD, fontSize: 84, lineHeight: 1.02, color: PAPER, textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>
        {c.title}
      </div>
      {/* chamada fixa embaixo */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 120, textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 4, color: 'rgba(255,255,255,0.75)'}}>
        VÍDEO COMPLETO NO CANAL
      </div>
      {c.endCard && t >= endAt && (
        <AbsoluteFill style={{background: INK, alignItems: 'center', justifyContent: 'center', opacity: ez(t, endAt, 0.3)}}>
          <LogoMark scale={1.2} />
          <div style={{marginTop: 70, padding: '0 90px', textAlign: 'center', fontFamily: HEAD, fontSize: 110, lineHeight: 1.05, color: PAPER}}>
            {c.endCard.split(':')[0]}:
            <br />
            <span style={{color: RED}}>{c.endCard.split(':')[1].trim()}</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
