import {Easing, interpolate} from 'remotion';

export const FPS = 30;
export const f = (sec: number) => Math.round(sec * FPS);

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Interpola com clamp e easing suave (padrão: inOut cúbico). */
export const ease = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing: (t: number) => number = Easing.inOut(Easing.cubic),
) => interpolate(frame, input, output, {...clamp, easing});

export const lin = (frame: number, input: number[], output: number[]) => interpolate(frame, input, output, clamp);

/** Fade de entrada e saída nas bordas de uma cena (em frames). */
export const edgeFade = (frame: number, dur: number, fin = 6, fout = 6) =>
  Math.min(lin(frame, [0, fin], [0, 1]), lin(frame, [dur - fout, dur], [1, 0]));

/** Ruído determinístico 0..1. */
export const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Tremor de câmera que decai a partir de `start` (em frames). */
export const shake = (frame: number, start: number, dur = 12, amp = 14) => {
  const t = frame - start;
  if (t < 0 || t > dur) return {x: 0, y: 0};
  const k = (1 - t / dur) * amp;
  return {x: (rand(frame) - 0.5) * 2 * k, y: (rand(frame + 99) - 0.5) * 2 * k};
};
