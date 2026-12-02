import {staticFile, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';

/** Abertura da boca (0 a ~0.6) seguindo o volume de um áudio que começa em `fromFrame` (frame relativo da cena). */
export const useMouth = (src: string, frame: number, fromFrame: number, toFrame = Infinity) => {
  const {fps} = useVideoConfig();
  const audio = useAudioData(staticFile(src));
  const local = frame - fromFrame;
  if (!audio || local < 0 || frame > toFrame) return 0;
  const v = visualizeAudio({fps, frame: local, audioData: audio, numberOfSamples: 32});
  return Math.min(0.6, (v.slice(0, 12).reduce((a, b) => a + b, 0) / 12) * 9);
};
