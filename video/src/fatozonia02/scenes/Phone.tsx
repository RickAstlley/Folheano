import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CamRig, FingerAt, Layer, Lights, Phone, Ripple, project, useGridTex, useScreenTex} from '../three/Items';
import {BigText, Backdrop, Card, Hearts, M, SC, Stamp, Tag, ez, pop, useT} from '../Flat';

// Cenas 15 a 19: a grade vai para o celular, tampa a tela, vira ITO transparente e ganha um vidro por cima.

type V3 = [number, number, number];
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

const camAt = (t: number) => {
  const flat = {pos: [1.0, 10.6, 7.4] as V3, look: [0, -1.3, 0.3] as V3};
  const low = {pos: [1.0, 11.0, 7.6] as V3, look: [0, 0.4, -0.5] as V3}; // phone mais baixo no quadro (cartão do ITO em cima)
  const side = {pos: [6.6, 6.6, 8.8] as V3, look: [0, 0.2, 0] as V3}; // vista explodida
  const front = {pos: [0, 0.4, 11.5] as V3, look: [0, -0.9, 0] as V3};
  let p = flat.pos, l = flat.look;
  const k1 = ez(t, [SC.ito.from - 0.2, SC.ito.from + 0.8], [0, 1]);
  p = mix(p, low.pos, k1); l = mix(l, low.look, k1);
  const k2 = ez(t, [SC.vidro.from - 0.4, SC.vidro.from + 0.8], [0, 1]);
  p = mix(p, side.pos, k2); l = mix(l, side.look, k2);
  const k3 = ez(t, [SC.final.from + 0.4, SC.final.from + 1.6], [0, 1]);
  p = mix(p, front.pos, k3); l = mix(l, front.look, k3);
  return {pos: [p[0] + Math.sin(t * 0.3) * 0.3, p[1], p[2]] as V3, look: l, fov: 40};
};

/** Altura (y) de cada camada sobre o celular deitado. */
const layersAt = (t: number) => {
  const grid = ez(t, [M.bota - 0.1, M.bota + 0.9], [1.9, 0.27], Easing.out(Easing.bounce));
  const spread = ez(t, [SC.vidro.from, SC.vidro.from + 0.9], [0, 1]) * (1 - ez(t, [SC.final.from, SC.final.from + 0.8], [0, 1]));
  const glassIn = ez(t, [M.vidro - 0.7, M.vidro + 0.2], [0, 1], Easing.out(Easing.cubic));
  return {
    grid: grid + spread * 0.9,
    glass: 0.3 + spread * 1.9 + (1 - glassIn) * 3,
    glassOp: glassIn,
  };
};

const PhoneWorld: React.FC<{t: number}> = ({t}) => {
  const screen = useScreenTex();
  const gridTex = useGridTex();
  const cam = camAt(t);
  const enter = pop(t, SC.celular.from, 0.7);
  const ito = ez(t, [SC.vidro.from - 0.6, SC.vidro.from + 0.6], [0, 1]);
  const lay = layersAt(t);
  const covered = ez(t, [M.bota + 0.5, M.bota + 1.0], [0, 1]) * (1 - ito);
  const upright = ez(t, [SC.final.from + 0.4, SC.final.from + 1.6], [0, 1], Easing.inOut(Easing.cubic));
  const tap = (t - M.curtir + 0.1) / 0.8;
  const near = Math.max(0, 1 - Math.abs(t - M.curtir) / 0.4);
  const fin = ez(t, [M.curtir - 1.2, M.curtir - 0.4], [0, 1]) * (1 - ez(t, [M.seguir + 0.6, M.seguir + 1.4], [0, 1]));
  return (
    <>
      <CamRig {...cam} />
      <Lights />
      <group position={[0, -0.4 - upright * 1.0, 0]} rotation={[upright * (Math.PI / 2 - 0.1), Math.sin(t * 0.5) * 0.08 * upright, 0]} scale={enter}>
        <Phone screen={screen} screenDim={1 - covered * 0.75} />
        {/* grade de cobre → ITO */}
        <Layer map={gridTex} opacity={(1 - ito) * Math.min(1, enter)} position={[0, lay.grid, 0]} edge={ito < 0.5 ? '#7A4A22' : undefined} />
        <Layer map={gridTex} color="#BFF4FF" opacity={ito * 0.28} position={[0, lay.grid, 0]} edge="#BFF4FF" />
        {/* vidro de proteção */}
        {lay.glassOp > 0 && (
          <group position={[0, lay.glass, 0]}>
            <Layer color="#D8F2FF" opacity={0.22 * lay.glassOp} w={2.24} d={4.64} edge="#FFFFFF" />
            <Layer color="#FFFFFF" opacity={0.22 * lay.glassOp} w={0.3} d={3.9} position={[0.35, 0.005, 0]} rotation={[0, 0.22, 0]} />
          </group>
        )}
        <Ripple u={tap} position={[0.2, 0.34, 0.6]} color="#FF4F8B" />
      </group>
      {fin > 0 && <FingerAt tip={[0.25, -1.9 - (1 - fin) * 4, 0.55 + (1 - near) * 0.7]} dir={[0.45, -0.55, 0.75]} spin={4.51} s={0.6} press={near} />}
    </>
  );
};

export const SCelular: React.FC = () => {
  const s0 = SC.celular;
  const t = useT(s0.from);
  const cam = camAt(t);
  const P = (p: V3) => project(cam.pos, cam.look, cam.fov, p);
  const lay = layersAt(t);
  const yPh = -0.4;
  const pG = P([1.05, yPh + lay.glass, -1.6]);
  const pI = P([1.05, yPh + lay.grid, 0]);
  const pT = P([1.1, yPh + 0.12, 1.6]);
  return (
    <AbsoluteFill>
      <Backdrop t={t} pal="sunset" horizon={820} />
      <ThreeCanvas width={1080} height={1920} gl={{antialias: true}}>
        <PhoneWorld t={t} />
      </ThreeCanvas>
      <Stamp t={t} at={s0.from + 0.3} out={M.bota} text="GÊNIO!" color="#B07CFF" y={300} rot={-6} />
      <Stamp t={t} at={M.nada - 0.1} out={SC.ito.from} text="NÃO DÁ PRA VER NADA!" color="#FF4F5E" y={300} size={66} rot={4} />
      <Card
        t={t}
        at={M.existe - 0.1}
        out={SC.vidro.from + 0.1}
        title="ITO"
        sub="óxido de índio e estanho"
        checks={[
          ['TRANSPARENTE', M.oxido + 0.9],
          ['CONDUZ ELETRICIDADE', M.conduz],
          ['DEIXA A LUZ PASSAR', M.luz],
        ]}
        y={230}
      />
      <Tag t={t} at={M.vidro} out={SC.final.from + 0.3} text="VIDRO" x={pG.x} y={pG.y} color="#D8F2FF" dark lx={760} ly={480} />
      <Tag t={t} at={SC.vidro.from + 0.6} out={SC.final.from + 0.3} text="ITO" x={pI.x} y={pI.y} color="#2EC4B6" dark lx={800} ly={760} />
      <Tag t={t} at={SC.vidro.from + 0.9} out={SC.final.from + 0.3} text="TELA" x={pT.x} y={pT.y} color="#FF8A3D" lx={780} ly={1120} />
      <BigText t={t} at={M.capacitiva - 0.6} out={M.seguir - 0.2} lines={['TELA TOUCH', 'CAPACITIVA', 'PROJETADA']} hi={[1]} y={240} size={84} />
      <Hearts t={t} at={M.curtir} x={560} y={900} />
      <BigText t={t} at={M.seguir - 0.1} lines={['SEGUE O', 'FatoZonia']} hi={[1]} y={250} size={104} />
    </AbsoluteFill>
  );
};


