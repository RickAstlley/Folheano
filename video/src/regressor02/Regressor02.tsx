import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Img, Loop, Sequence, interpolate, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {sans} from '../theme';
import T from './timeline.json';

/* O Regressor · Cap. 2 ("A trigésima terceira vez").
   Recap no formato do vídeo do cap. 1: painel do capítulo em tela cheia com câmera lenta,
   legenda palavra por palavra no meio da tela, barra amarela de progresso no topo,
   títulos grandes nos momentos-chave e fim com "SEGUE A PÁGINA" + gancho do próximo. */

const W = 1080;
const H = 1920;
const STRIP_W = 800; // largura das páginas
const PAGE_H = 3500; // altura de cada página
const PAGES = 30;
const STRIP_H = PAGE_H * PAGES;
const YELLOW = '#FFC93C';
const RED = '#E8262E';

type Shot = (typeof T.shots)[number] & {
  y?: number; w?: number; y2?: number; w2?: number; title?: string; titleColor?: string;
  sfx?: string; flash?: boolean; shake?: boolean; kind?: string;
};
const SHOTS = T.shots as Shot[];

const smooth = Easing.bezier(0.45, 0, 0.55, 1);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Recorte 9:16 da tira de páginas. cy = centro vertical, w = largura do recorte (px da página). */
const StripView: React.FC<{cy: number; w: number; cx?: number}> = ({cy, w, cx = STRIP_W / 2}) => {
  const h = (w * H) / W;
  const y0 = clamp(cy - h / 2, 0, STRIP_H - h);
  const x0 = clamp(cx - w / 2, 0, STRIP_W - w);
  const s = W / w;
  const first = Math.floor(y0 / PAGE_H);
  const last = Math.min(PAGES - 1, Math.floor((y0 + h) / PAGE_H));
  const pages = [];
  for (let p = first; p <= last; p++) pages.push(p);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: STRIP_W, height: STRIP_H, transformOrigin: '0 0', transform: `scale(${s}) translate(${-x0}px, ${-y0}px)`}}>
        {pages.map((p) => (
          <Img
            key={p}
            src={staticFile(`regressor02/pages/p${String(p + 1).padStart(2, '0')}.jpg`)}
            style={{position: 'absolute', left: 0, top: p * PAGE_H, width: STRIP_W, height: PAGE_H + 1}}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Um plano: câmera anda de (y, w) para (y2, w2), entra com um "punch" curto. */
const ShotView: React.FC<{shot: Shot; t: number}> = ({shot, t}) => {
  const dur = shot.end - shot.start;
  const p = smooth(clamp(t / dur, 0, 1));
  const cy = interpolate(p, [0, 1], [shot.y!, shot.y2 ?? shot.y!]);
  const w = interpolate(p, [0, 1], [shot.w!, shot.w2 ?? shot.w!]);
  const pin = clamp(t / 0.22, 0, 1);
  const punch = 1 + 0.07 * (1 - Easing.out(Easing.cubic)(pin));
  const blur = (1 - pin) * 10;
  const sh = shot.shake && t < 0.6 ? Math.sin(t * 90) * 14 * (1 - t / 0.6) : 0;
  return (
    <AbsoluteFill style={{transform: `scale(${punch}) translate(${sh}px, ${sh * 0.4}px)`, filter: blur > 0.2 ? `blur(${blur}px)` : undefined}}>
      <StripView cy={cy} w={w} />
    </AbsoluteFill>
  );
};

/** Moldura de painel inclinada, como na colagem do fim do cap. 1. */
const Frame: React.FC<{cy: number; w: number; x: number; y: number; size: number; rot: number; t: number; delay: number}> = ({cy, w, x, y, size, rot, t, delay}) => {
  const k = Easing.out(Easing.back(1.6))(clamp((t - delay) / 0.35, 0, 1));
  const fw = size;
  const fh = size * 0.95;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: fw, height: fh, border: '8px solid #F4F1EA', boxShadow: '0 24px 60px rgba(0,0,0,0.75)',
        transform: `rotate(${rot}deg) scale(${k})`, opacity: k > 0 ? 1 : 0, overflow: 'hidden', background: '#000',
      }}
    >
      <div style={{position: 'absolute', left: 0, top: -((fw * 16) / 9 - fh) / 2, width: fw, height: (fw * 16) / 9}}>
        <div style={{width: W, height: H, transform: `scale(${fw / W})`, transformOrigin: '0 0'}}>
          <StripView cy={cy} w={w} />
        </div>
      </div>
    </div>
  );
};

const EndCard: React.FC<{t: number}> = ({t}) => {
  const titleIn = Easing.out(Easing.back(2))(clamp((t - 0.1) / 0.4, 0, 1));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'blur(26px) brightness(0.45)', transform: 'scale(1.15)'}}>
        <StripView cy={82700 + t * 40} w={800} />
      </AbsoluteFill>
      <Frame cy={6150} w={800} x={70} y={350} size={600} rot={-4} t={t} delay={0.05} />
      <Frame cy={43850} w={800} x={420} y={770} size={580} rot={3.5} t={t} delay={0.3} />
      <Frame cy={82650} w={700} x={110} y={1220} size={620} rot={-2.5} t={t} delay={0.55} />
      <div
        style={{
          position: 'absolute', top: 70, left: 0, width: W, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 150, lineHeight: 0.98,
          color: YELLOW, letterSpacing: -4, transform: `scale(${titleIn})`, WebkitTextStroke: '10px #120c02', paintOrder: 'stroke fill',
          textShadow: '0 10px 0 rgba(0,0,0,0.5), 0 0 40px rgba(0,0,0,0.6)',
        }}
      >
        SEGUE A<br />PÁGINA
      </div>
    </AbsoluteFill>
  );
};

/** Título grande ("33ª VEZ", "TENTATIVA 34"…). */
const Title: React.FC<{text: string; color?: string; t: number}> = ({text, color = 'white', t}) => {
  const k = Easing.out(Easing.back(2.2))(clamp(t / 0.3, 0, 1));
  const fill = color === 'red' ? RED : color === 'yellow' ? YELLOW : '#FFFFFF';
  return (
    <div
      style={{
        position: 'absolute', top: 190, left: 0, width: W, textAlign: 'center', fontFamily: sans, fontWeight: 800,
        fontSize: text.length > 9 ? 132 : 170, letterSpacing: -4, color: fill, transform: `scale(${1.6 - 0.6 * k})`, opacity: k,
        WebkitTextStroke: '12px #0b0b0b', paintOrder: 'stroke fill', textShadow: '0 12px 0 rgba(0,0,0,0.45), 0 0 50px rgba(0,0,0,0.7)',
      }}
    >
      {text}
    </div>
  );
};

type Word = {text: string; start: number; end: number};

/** Legenda palavra por palavra no meio da tela: até 3 palavras, a falada em amarelo. */
const Captions: React.FC<{words: Word[]; t: number}> = ({words, t}) => {
  const pages = useMemo(() => {
    const out: Word[][] = [];
    let cur: Word[] = [];
    words.forEach((w, i) => {
      const prev = words[i - 1];
      if (cur.length && (cur.length >= 3 || /[.?!:…]$/.test(prev.text) || w.start - prev.end > 0.4)) {
        out.push(cur);
        cur = [];
      }
      cur.push(w);
    });
    if (cur.length) out.push(cur);
    return out;
  }, [words]);
  const idx = pages.findIndex((pg, i) => t >= pg[0].start - 0.05 && t < (pages[i + 1]?.[0].start ?? pg[pg.length - 1].end + 0.5) - 0.05);
  if (idx < 0) return null;
  const pg = pages[idx];
  if (t > pg[pg.length - 1].end + 0.5) return null;
  const k = Easing.out(Easing.back(2))(clamp((t - pg[0].start + 0.05) / 0.12, 0, 1));
  return (
    <div
      style={{
        position: 'absolute', top: 1040, left: 70, width: W - 140, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 66,
        lineHeight: 1.1, textTransform: 'uppercase', letterSpacing: -1, transform: `scale(${0.85 + 0.15 * k})`,
        WebkitTextStroke: '11px #000', paintOrder: 'stroke fill', textShadow: '0 6px 14px rgba(0,0,0,0.85)',
      }}
    >
      {pg.map((w, i) => {
        const on = t >= w.start - 0.03 && t < (pg[i + 1]?.start ?? w.end + 0.5);
        return (
          <span key={i} style={{color: on ? YELLOW : '#FFFFFF', whiteSpace: 'pre'}}>
            {(i ? ' ' : '') + w.text}
          </span>
        );
      })}
    </div>
  );
};

export const Regressor02: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  const si = Math.max(0, SHOTS.findIndex((s) => t >= s.start && t < s.end));
  const shot = SHOTS[si] ?? SHOTS[SHOTS.length - 1];
  const lt = t - shot.start;
  const flash = shot.flash ? clamp(1 - lt / 0.18, 0, 1) : 0;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {shot.kind === 'end' ? <EndCard t={lt} /> : <ShotView shot={shot} t={lt} />}

      {/* vinheta leve para a legenda respirar */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.85}} />}

      {shot.title && <Title text={shot.title} color={shot.titleColor} t={lt} />}
      <Captions words={T.words} t={t} />

      {/* barra de progresso */}
      <div style={{position: 'absolute', top: 0, left: 0, height: 9, width: (W * frame) / (durationInFrames - 1), background: YELLOW, boxShadow: '0 0 12px rgba(255,201,60,0.7)'}} />

      {T.audio.map((a) => (
        <Sequence key={a.id} from={Math.round(a.from * fps)} durationInFrames={Math.ceil(a.duration * fps) + 2}>
          <Audio src={staticFile(a.src)} />
        </Sequence>
      ))}
      <Loop durationInFrames={Math.round(65.04 * fps)}>
        <Audio src={staticFile('sfx/trilha.mp3')} volume={0.16} />
      </Loop>
      {SHOTS.filter((s) => s.sfx).map((s, i) => (
        <Sequence key={i} from={Math.round(s.start * fps)} durationInFrames={Math.round(2 * fps)}>
          <Audio src={staticFile(`sfx/${s.sfx}.mp3`)} volume={s.sfx === 'glitch' ? 0.5 : 0.55} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
