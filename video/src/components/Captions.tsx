import {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, sans, serifItalic} from '../theme';
import {SAFE} from './SafeZone';

type Word = {text: string; start: number; end: number; speaker: string};

/**
 * Legenda palavra por palavra: mostra a frase curta atual e destaca em amarelo a palavra falada.
 * `hidden` recebe intervalos em segundos em que a legenda some (gancho, tela do dilema).
 */
export const Captions: React.FC<{words: Word[]; hidden: [number, number][]; y?: number}> = ({words, hidden, y = 1150}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Páginas curtas: quebra no fim de frase, na troca de quem fala, em pausas e a cada 4 palavras.
  const pages = useMemo(() => {
    type Pg = {startMs: number; durationMs: number; speaker: string; tokens: {text: string; fromMs: number; toMs: number}[]};
    const out: Pg[] = [];
    let cur: Pg | null = null;
    words.forEach((w, i) => {
      const prev = words[i - 1];
      const brk = !cur || cur.speaker !== w.speaker || cur.tokens.length >= 4 || (prev && /[.?!:]["”]?$/.test(prev.text)) || (prev && w.start - prev.end > 0.45);
      if (brk) {
        cur = {startMs: w.start * 1000, durationMs: 0, speaker: w.speaker, tokens: []};
        out.push(cur);
      }
      cur!.tokens.push({text: (cur!.tokens.length ? ' ' : '') + w.text, fromMs: w.start * 1000, toMs: w.end * 1000});
      cur!.durationMs = w.end * 1000 - cur!.startMs;
    });
    return out;
  }, [words]);

  if (hidden.some(([a, b]) => t >= a && t < b)) return null;
  const page = pages.find((p, i) => t * 1000 >= p.startMs && t * 1000 < (pages[i + 1]?.startMs ?? p.startMs + p.durationMs + 400));
  if (!page) return null;
  if (t * 1000 > page.startMs + page.durationMs + 700) return null;

  const isPai = page.speaker !== 'narradora'; // fala de personagem: itálico, entre aspas
  const appear = Math.min(1, (t * 1000 - page.startMs) / 120);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: y,
          left: SAFE.left,
          width: SAFE.right - SAFE.left, // fora da coluna de ícones de TikTok e Reels
          textAlign: 'center',
          fontFamily: isPai ? serifItalic : sans,
          fontWeight: isPai ? 500 : 800,
          fontStyle: isPai ? 'italic' : 'normal',
          fontSize: isPai ? 84 : 76,
          lineHeight: 1.12,
          color: C.cream,
          textTransform: isPai ? 'none' : 'uppercase',
          letterSpacing: isPai ? 0 : -1,
          transform: `scale(${0.92 + 0.08 * appear})`,
          opacity: appear,
          textShadow: '0 6px 0 rgba(0,0,0,0.55), 0 0 28px rgba(0,0,0,0.8)',
          WebkitTextStroke: isPai ? '0px' : '3px rgba(10,10,26,0.9)',
          paintOrder: 'stroke fill',
        }}
      >
        {isPai ? '“' : ''}
        {page.tokens.map((tk, i) => {
          const active = t * 1000 >= tk.fromMs && t * 1000 < tk.toMs + 60;
          return (
            <span key={i} style={{color: active ? C.yellow : C.cream, display: 'inline-block', whiteSpace: 'pre', transform: active ? 'translateY(-4px)' : undefined}}>
              {tk.text}
              {isPai && i === page.tokens.length - 1 ? '”' : ''}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
