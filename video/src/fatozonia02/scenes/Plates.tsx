import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CamRig, COL, Charge, FieldArc, Finger, FingerAt, Lights, Phone, Plate, Ripple, project, useScreenTex} from '../three/Items';
import {BigText, Backdrop, Confetti, M, Meter, Question, SC, Stamp, Tag, ez, pop, useT} from '../Flat';

type V3 = [number, number, number];
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

/* ---------- 0. Gancho: celular 3D e dedo tocando ---------- */

const HookPhone: React.FC<{t: number}> = ({t}) => {
  const tex = useScreenTex();
  const enter = ez(t, [0, 0.9], [0, 1], Easing.out(Easing.back(1.4)));
  const taps = [1.6, 3.4, 5.2, 7.0];
  const tapU = (at: number) => (t - at) / 0.8;
  // dedo vai e volta entre os toques
  const ph = taps.reduce((acc, at, i) => (t >= at - 0.5 ? i : acc), -1);
  const spots: V3[] = [[0.35, 0.6, 0], [-0.5, -0.6, 0], [0.4, -1.4, 0], [-0.3, 1.2, 0]];
  const sp = spots[Math.max(0, ph)];
  const near = ph < 0 ? 0 : Math.max(0, 1 - Math.abs(t - taps[ph]) / 0.45);
  const fin = ez(t, [0.6, 1.3], [0, 1]);
  return (
    <>
      <CamRig pos={[0, 0.2, 12.5]} look={[0, -0.9, 0]} fov={36} />
      <Lights />
      <group position={[0, -1.3 - (1 - enter) * 5, 0]} rotation={[Math.PI / 2 - 0.12, Math.sin(t * 0.7) * 0.28, (1 - enter) * 0.8]} scale={0.95 + 0.05 * enter}>
        <Phone screen={tex} />
        {taps.map((at, i) => (
          <Ripple key={i} u={tapU(at)} position={[spots[i][0], 0.25, -spots[i][1]]} color="#FFFFFF" />
        ))}
      </group>
      <FingerAt tip={[sp[0] * 0.9 + 0.05, sp[1] - 1.3 - (1 - fin) * 6, 0.32 + (1 - near) * 0.9]} dir={[0.45, -0.55, 0.75]} spin={4.51} s={0.6} press={near} />
    </>
  );
};

export const SGancho: React.FC = () => {
  const s = SC.gancho;
  const t = useT(s.from);
  return (
    <AbsoluteFill>
      <Backdrop t={t} pal="purple" horizon={900} />
      <ThreeCanvas width={1080} height={1920} gl={{antialias: true}}>
        <HookPhone t={t - s.from} />
      </ThreeCanvas>
      <BigText t={t} at={0.15} out={M.inventar - 0.3} lines={['COMO A TELA', 'SENTE O SEU', 'DEDO?']} hi={[2]} />
      <BigText t={t} at={M.inventar - 0.2} lines={['VOCÊ VAI', 'INVENTAR', 'UMA!']} hi={[1]} />
    </AbsoluteFill>
  );
};

/* ---------- 1 a 8. As duas placas ---------- */

const A_Z = 1.15, B_Z = -1.15;
const CH: [number, number][] = [-0.9, -0.3, 0.3, 0.9].flatMap((x) => [[x, -0.3], [x, 0.3]] as [number, number][]);
const ARCS = [-0.8, 0, 0.8].flatMap((x) => [0, 1, 2].map((k) => ({x, k})));

/** Câmera das placas ao longo do tempo. */
const camAt = (t: number): {pos: V3; look: V3; fov: number} => {
  const closeA = {pos: [1.2, 4.4, 8.8] as V3, look: [0, -0.7, 1.1] as V3};
  const wide = {pos: [3.0, 4.6, 7.8] as V3, look: [0, -0.5, -0.3] as V3};
  const side = {pos: [4.2, 4.2, 6.8] as V3, look: [0, -0.1, -0.2] as V3};
  let k = ez(t, [SC.inducao.from - 0.2, SC.inducao.from + 0.8], [0, 1]);
  let p = mix(closeA.pos, wide.pos, k), l = mix(closeA.look, wide.look, k);
  const sk = ez(t, [SC.dedo.from - 0.3, SC.dedo.from + 1.0], [0, 1]) * (1 - ez(t, [SC.onde.from - 0.3, SC.onde.from + 0.7], [0, 1]));
  p = mix(p, side.pos, sk);
  l = mix(l, side.look, sk);
  // respiração lenta (2,5D)
  p = [p[0] + Math.sin(t * 0.35) * 0.25, p[1], p[2]];
  return {pos: p, look: l, fov: 40};
};

/** Onde está a ponta do dedo. */
const fingerAt = (t: number): V3 => {
  const hover: V3 = [0, 1.35, 0];
  const top: V3 = [0.4, 7, 1];
  let p = mix(top, hover, ez(t, [SC.dedo.from + 0.1, SC.dedo.from + 1.0], [0, 1], Easing.out(Easing.cubic)));
  p = mix(p, [0.4, 4.5, 1.2], ez(t, [SC.parabens.from, SC.parabens.from + 0.8], [0, 1]));
  p = mix(p, [-0.9, 1.1, 1.0], ez(t, [M.aqui1 - 0.5, M.aqui1], [0, 1]));
  p = mix(p, [0.9, 1.1, -1.1], ez(t, [M.aqui2 - 0.5, M.aqui2], [0, 1]));
  return p;
};

const PlatesWorld: React.FC<{t: number}> = ({t}) => {
  const cam = camAt(t);
  const aIn = pop(t, SC.placa.from + 0.1, 0.6);
  const bIn = ez(t, [SC.inducao.from + 0.2, SC.inducao.from + 1.0], [0, 1], Easing.out(Easing.back(1.3)));
  const emi = ez(t, [M.emissora - 0.1, M.emissora + 0.4], [0, 1]);
  const rec = ez(t, [M.receptora - 0.1, M.receptora + 0.4], [0, 1]);
  const arcP = (k: number, x: number) => ez(t, [M.arco - 0.9 + k * 0.18 + (x + 0.8) * 0.12, M.arco + 0.1 + k * 0.18 + (x + 0.8) * 0.12], [0, 1]);
  const pull = ez(t, [M.rouba - 0.3, M.rouba + 0.6], [0, 1]) * (1 - ez(t, [SC.parabens.from, SC.parabens.from + 0.8], [0, 1]));
  const fp = fingerAt(t);
  const fingerOn = t > SC.dedo.from;
  const lost = ez(t, [M.foge - 0.1, M.foge + 0.9], [0, 1]) * (1 - ez(t, [SC.parabens.from + 0.4, SC.parabens.from + 1.2], [0, 1]));
  return (
    <>
      <CamRig {...cam} />
      <Lights />
      {/* placa A */}
      <group position={[0, 0, A_Z]} scale={aIn}>
        <Plate tint={COL.emissora} mix={emi * 0.75} glow={emi * 0.25} />
        {CH.map(([x, z], i) => {
          const at = M.positiva - 0.35 + i * 0.07;
          const y = ez(t, [at, at + 0.45], [3, 0.36], Easing.bounce);
          return t < at ? null : <Charge key={i} sign={1} position={[x, y, z]} />;
        })}
      </group>
      {/* placa B */}
      {bIn > 0.01 && (
        <group position={[0, 0, B_Z]} scale={bIn}>
          <Plate tint={COL.receptora} mix={rec * 0.75} glow={rec * 0.25} />
          {CH.map(([x, z], i) => {
            const at = M.negativa - 0.3 + i * 0.06;
            const gone = i % 3 === 0 ? lost : 0; // a carga que "foge" para o dedo
            const s = pop(t, at, 0.4) * (1 - gone);
            if (s <= 0.01) return null;
            const up = gone * 2.5;
            return <Charge key={i} sign={-1} s={s} position={[x + (fp[0] - x) * gone * 0.6, 0.36 + up, z + (fp[2] - B_Z - z) * gone * 0.6]} />;
          })}
        </group>
      )}
      {/* campo elétrico em arcos (efeito de borda) */}
      {ARCS.map(({x, k}, i) => {
        const p = arcP(k, x);
        if (p <= 0) return null;
        const pulled = k === 2 || (k === 1 && x === 0);
        return (
          <FieldArc
            key={i}
            from={[x, 0.18, A_Z - 0.8 + k * 0.3]}
            to={[x, 0.18, B_Z + 0.8 - k * 0.3]}
            height={0.9 + k * 0.6}
            prog={p}
            t={t + i * 0.13}
            pull={pulled ? pull * (k === 2 ? 0.9 : 0.6) : 0}
            toward={fp}
            dim={pulled ? 1 : 1 - pull * 0.15}
          />
        );
      })}
      {fingerOn && (
        <group position={[fp[0], fp[1], fp[2]]} rotation={[0.45, 0, -0.3]}>
          <Finger />
        </group>
      )}
    </>
  );
};

export const SPlacas: React.FC = () => {
  const s0 = SC.placa, s1 = SC.onde;
  const t = useT(s0.from);
  const cam = camAt(t);
  const P = (p: V3) => project(cam.pos, cam.look, cam.fov, p);
  const a = P([0.9, 0.4, A_Z + 0.3]);
  const aL = P([-1.0, 0.2, A_Z + 0.6]);
  const b = P([-0.9, 0.4, B_Z - 0.3]);
  const bR = P([0.9, 0.2, B_Z - 0.5]);
  const top = P([0, 1.9, 0]);
  const q1 = P([-0.9, 1.4, 1.0]);
  const q2 = P([0.9, 1.4, -1.1]);
  return (
    <AbsoluteFill>
      <Backdrop t={t} pal="indigo" horizon={760} />
      <ThreeCanvas width={1080} height={1920} gl={{antialias: true}}>
        <PlatesWorld t={t} />
      </ThreeCanvas>
      <Tag t={t} at={M.positiva} out={SC.campo.from} text="CARGA +" x={a.x} y={a.y} color="#FF4F5E" lx={720} ly={1180} />
      <Tag t={t} at={M.negativa} out={SC.campo.from} text="CARGA −" x={b.x} y={b.y} color="#3D8BFF" lx={330} ly={470} />
      <Tag t={t} at={M.borda - 0.2} out={SC.nomes.from} text="EFEITO DE BORDA" x={top.x} y={top.y} color="#FFD23F" dark lx={540} ly={430} size={58} />
      <Tag t={t} at={M.emissora} out={SC.dedo.from + 0.6} text="EMISSORA" x={aL.x} y={aL.y} color="#FF8A3D" lx={330} ly={1190} />
      <Tag t={t} at={M.receptora} out={SC.dedo.from + 0.6} text="RECEPTORA" x={bR.x} y={bR.y} color="#2EC4B6" dark lx={720} ly={470} />
      <Meter t={t} at={SC.queda.from} out={SC.parabens.from + 0.2} label="CARGA NA PLACA B" value={ez(t, [M.menos - 0.2, M.menos + 0.7], [1, 0.55])} color="#2EC4B6" y={280} />
      <Stamp t={t} at={M.temdedo} out={SC.parabens.from} text="TEM DEDO!" />
      <Confetti t={t} at={SC.parabens.from + 0.15} />
      <Stamp t={t} at={SC.parabens.from + 0.1} out={SC.onde.from} text="DESCOBERTA!" color="#7CE26B" y={330} rot={6} />
      <BigText t={t} at={M.naosabe - 0.1} out={s1.to} lines={['TEM DEDO…', 'MAS ONDE?']} hi={[1]} y={250} size={88} />
      <Question t={t} at={M.aqui1} out={s1.to} x={q1.x} y={q1.y - 60} />
      <Question t={t} at={M.aqui2} out={s1.to} x={q2.x} y={q2.y - 60} />
    </AbsoluteFill>
  );
};

