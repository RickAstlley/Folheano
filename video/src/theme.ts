import {continueRender, delayRender, staticFile} from 'remotion';

// Fontes locais (public/fonts): o Chromium do render não acessa o Google Fonts por trás do proxy.
const FONTS: [family: string, file: string, weight: string, style: string][] = [
  ['Poppins', 'Poppins-normal-400-latin', '400', 'normal'],
  ['Poppins', 'Poppins-normal-500-latin', '500', 'normal'],
  ['Poppins', 'Poppins-normal-600-latin', '600', 'normal'],
  ['Poppins', 'Poppins-normal-700-latin', '700', 'normal'],
  ['Poppins', 'Poppins-normal-800-latin', '800', 'normal'],
  ['Crimson Pro', 'CrimsonPro-normal-600-latin', '600', 'normal'],
  ['Crimson Pro', 'CrimsonPro-normal-700-latin', '700', 'normal'],
  ['Crimson Pro', 'CrimsonPro-italic-500-latin', '500', 'italic'],
];

if (typeof document !== 'undefined') {
  const handle = delayRender('Carregando fontes locais');
  Promise.all(
    FONTS.map(([family, file, weight, style]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)}) format('woff2')`, {weight, style});
      (document.fonts as unknown as {add: (f: FontFace) => void}).add(face);
      return face.load();
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
}

export const sans = 'Poppins, sans-serif';
export const serif = '"Crimson Pro", serif';
export const serifItalic = '"Crimson Pro", serif';

export const C = {
  navy: '#12122B',
  navy2: '#1C1C3D',
  ink: '#0A0A1A',
  cream: '#FFF6EA',
  teal: '#2EC4B6',
  pink: '#FF4F8B',
  yellow: '#FFC93C',
  lamp: '#FFB347',
};

export const W = 1080;
export const H = 1920;
