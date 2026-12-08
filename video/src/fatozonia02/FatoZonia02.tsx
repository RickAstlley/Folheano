import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Captions} from '../components/Captions';
import {SAFE} from '../components/SafeZone';
import {sans} from '../theme';
import {SC, Wipe, YELLOW, useT} from './Flat';
import {SGancho, SPlacas} from './scenes/Plates';
import {SGrade} from './scenes/Grid';
import {SCelular} from './scenes/Phone';
import tl from './timeline.json';

// FatoZonia #02 — "Como a tela touch sente o seu dedo?". Cenário 2D/2,5D, só os itens em 3D. Roteiro: roteiros/FatoZonia_02_Touch.md.

const fr = (s: number) => Math.round(s * 30);
const GROUPS: [string, string, string, React.FC][] = [
  ['Gancho', 'gancho', 'gancho', SGancho],
  ['Placas', 'placa', 'onde', SPlacas],
  ['Grade', 'grade', 'achou', SGrade],
  ['Celular', 'celular', 'final', SCelular],
];
const CUTS = GROUPS.slice(1).map(([, a]) => SC[a].from);

const Bug: React.FC = () => (
  <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top - 70, padding: '6px 20px', borderRadius: 40, background: 'rgba(11,11,20,0.6)', border: `3px solid ${YELLOW}`, fontFamily: sans, fontWeight: 800, fontSize: 32, color: '#FFF6EA'}}>
    Fato<span style={{color: YELLOW}}>Zonia</span>
  </div>
);

const Wipes: React.FC = () => {
  const t = useT(0);
  return <>{CUTS.map((c) => <Wipe key={c} t={t} at={c} />)}</>;
};

export const FatoZonia02: React.FC = () => (
  <AbsoluteFill style={{background: '#121433'}}>
    {GROUPS.map(([name, a, b, C]) => (
      <Sequence key={name} name={name} from={fr(SC[a].from)} durationInFrames={fr(SC[b].to) - fr(SC[a].from)}>
        <C />
      </Sequence>
    ))}
    <Captions words={tl.words} hidden={[[SC.final.to - 2.2, 999]]} y={1290} />
    <Bug />
    <Wipes />
    {!tl.estimated && <Audio src={staticFile('fatozonia02/narracao.mp3')} />}
  </AbsoluteFill>
);
