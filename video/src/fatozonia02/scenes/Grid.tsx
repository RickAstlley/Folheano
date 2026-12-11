import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CamRig, COL, FingerAt, Lights, Ripple, Slab, project} from '../three/Items';
import {BigText, Backdrop, Counter, INK, M, Meter, Question, SC, Stamp, Tag, YELLOW, ez, lin, pop, useT} from '../Flat';
import {rand} from '../../lib/anim';
import {sans} from '../../theme';

// Cenas 9 a 14: o par de placas vira uma grade, ganha fios em colunas e linhas e passa a ser lido em rodízio.

type V3 = [number, number, number];
const NC = 8, NR = 12, S = 0.4;
const X = (i: number) => (i - (NC - 1) / 2) * S;
const Z = (j: number) => (j - (NR - 1) / 2) * S;
const isEmi = (i: number, j: number) => (i + j) % 2 === 0;
const COL5 = 4, LIN7 = 6; // coluna 5 e linha 7 (contando de 1)
const PADS = Array.from({length: NC * NR}, (_, k) => ({i: k % NC, j: Math.floor(k / NC)}));

const CAM = {pos: [0.35, 9.8, 5.6] as V3, look: [0.12, -0.6, 0.05] as V3, fov: 43};
const camAt = (t: number) => {
  const intro = ez(t, [SC.grade.from, M.copia + 1.2], [0, 1]);
  const close = ez(t, [SC.pontos.from - 0.3, SC.pontos.from + 0.8], [0, 1]) * (1 - ez(t, [SC.rodizio.from, SC.rodizio.from + 1], [0, 1]));
  const sway = Math.sin(t * 0.3) * 0.35;
  return {
    pos: [CAM.pos[0] + sway, CAM.pos[1] - (1 - intro) * 2.2 - close * 1.2, CAM.pos[2] - (1 - intro) * 1.6 - close * 0.5] as V3,
    look: [CAM.look[0], CAM.look[1], CAM.look[2] + close * 0.6] as V3,
    fov: CAM.fov,
  };
};

/** Coluna acesa no rodízio (−1 = nenhuma). */
const scanCol = (t: number) => {
  if (t >= M.col5 - 0.1) return COL5;
  const c = [M.c1, M.c2, M.c3, M.c4];
  if (t < M.c1 - 0.05) return -1;
  for (let k = 3; k >= 0; k--) if (t >= c[k] - 0.05 && t < (k === 3 ? M.assim : c[k + 1]) - 0.05) return k;
  // "e assim vai": varre rápido o resto e recomeça
  return 4 + (Math.floor((t - M.assim) * 7) % (NC - 4));
};

/** Onde está a ponta do dedo. */
const fingerTip = (t: number): V3 | null => {
  if (t < M.qual - 0.6 || (t > SC.bateria.from + 0.5 && t < M.qualLinha - 0.7)) return null;
  const a: V3 = [X(2) + 0.1, 0.2, Z(8)];
  const b: V3 = [X(COL5) + 0.2, 0.2, Z(LIN7)];
  const k = ez(t, [M.qualLinha - 0.5, M.qualLinha], [0, 1]);
  const up = ez(t, [M.qual - 0.6, M.qual], [4, 0], Easing.out(Easing.cubic)) + lin(t, [SC.bateria.from, SC.bateria.from + 0.5, M.qualLinha - 0.5, M.qualLinha], [0, 2.5, 2.5, 0]);
  return [a[0] + (b[0] - a[0]) * k, a[1] + up, a[2] + (b[2] - a[2]) * k];
};

const GridWorld: React.FC<{t: number}> = ({t}) => {
  const cam = camAt(t);
  const shrink = ez(t, [SC.grade.from + 0.2, M.copia - 0.1], [3.2, 1], Easing.inOut(Easing.cubic));
  const busy = ez(t, [SC.bateria.from + 0.2, SC.bateria.from + 0.8], [0, 1]) * (1 - ez(t, [SC.fios.from - 0.2, SC.fios.from + 0.4], [0, 1]));
  const sc = scanCol(t);
  const rowLit = ez(t, [M.qualLinha - 0.2, M.qualLinha + 0.3], [0, 1]) * (1 - ez(t, [SC.rodizio.from, SC.rodizio.from + 0.6], [0, 1]));
  const rowDrop = ez(t, [M.lin7 - 0.1, M.lin7 + 0.3], [0, 1]);
  const hit = pop(t, M.pa, 0.5);
  const found = ez(t, [M.achou - 0.2, M.achou + 0.2], [0, 1]) * (1 - ez(t, [SC.bateria.from, SC.bateria.from + 0.4], [0, 1]));
  const hop = [M.q1, M.q2, M.q3].reduce((acc, at, k) => (t >= at - 0.1 ? k : acc), -1);
  const hopCells = [1, 4, 6];
  const ft = fingerTip(t);
  return (
    <>
      <CamRig {...cam} />
      <Lights />
      <group position={[0, 0, 0]}>
        {PADS.map(({i, j}, k) => {
          const first = i === 3 && j === 5; // emissora (3+5 par) e receptora (4,5) formam o par inicial
          const firstB = i === 4 && j === 5;
          const d = Math.hypot(i - 3.5, j - 5.5);
          const appear = first || firstB ? 1 : pop(t, M.copia - 0.1 + d * 0.11, 0.4);
          if (appear <= 0.01) return null;
          const emi = isEmi(i, j);
          let glow = 0.08;
          let color = emi ? COL.emissora : COL.receptora;
          glow += busy * (0.35 + 0.35 * Math.sin(t * 18 + rand(k) * 9));
          if (emi && i === sc) glow += 0.9;
          if (!emi && j === LIN7) glow += rowLit * 0.9 * (0.75 + 0.25 * Math.sin(t * 9));
          if (!emi && j === LIN7 && t > M.lin7 - 0.1) {
            color = '#9AA3B5';
            glow = 0.05 + (1 - rowDrop) * 0.5;
          }
          if (hop >= 0 && t < SC.rodizio.from && j === LIN7 && i === hopCells[hop]) {
            color = YELLOW;
            glow = 0.9;
          }
          if (found > 0 && i === 2 && j === 8 && !emi) glow += found * 1.2;
          if (hit > 0 && i === COL5 && j === LIN7) {
            color = YELLOW;
            glow = 1.2;
          }
          const sz = first || firstB ? shrink : 1;
          const off = first || firstB ? (i - 3.5) * S * (shrink - 1) : 0;
          return (
            <group key={k} position={[X(i) + off, 0, Z(j)]} scale={[sz * appear, appear, sz * appear]}>
              <Slab w={S * 0.84} d={S * 0.84} h={0.09} r={0.05} color={color} emissive={color} glow={glow} metal={0.25} rough={0.4} />
            </group>
          );
        })}
        {/* fios das colunas (emissoras) */}
        {Array.from({length: NC}).map((_, i) => {
          const g = ez(t, [M.colunas - 0.2 + i * 0.1, M.colunas + 0.15 + i * 0.1], [0, 1]);
          if (g <= 0) return null;
          const lit = i === sc;
          return (
            <mesh key={`c${i}`} position={[X(i), 0.13, Z(0) - S / 2 + (NR * S * g) / 2]}>
              <boxGeometry args={[0.03, 0.03, NR * S * g]} />
              <meshStandardMaterial color={lit ? '#FFE0B0' : '#B8692F'} emissive={COL.emissora} emissiveIntensity={lit ? 1.2 : 0.1} />
            </mesh>
          );
        })}
        {/* fios das linhas (receptoras) */}
        {Array.from({length: NR}).map((_, j) => {
          const g = ez(t, [M.linhas - 0.2 + j * 0.07, M.linhas + 0.15 + j * 0.07], [0, 1]);
          if (g <= 0) return null;
          const lit = j === LIN7 && rowLit > 0.3 && t < M.lin7;
          return (
            <mesh key={`r${j}`} position={[X(0) - S / 2 + (NC * S * g) / 2, 0.16, Z(j)]}>
              <boxGeometry args={[NC * S * g, 0.03, 0.03]} />
              <meshStandardMaterial color={lit ? '#C9FFF8' : '#1F8F86'} emissive={COL.receptora} emissiveIntensity={lit ? 1.2 : 0.1} />
            </mesh>
          );
        })}
        {/* faixa de luz sobre a coluna ligada */}
        {sc >= 0 && (
          <mesh position={[X(sc), 0.3, 0]}>
            <boxGeometry args={[S * 0.95, 0.02, NR * S]} />
            <meshBasicMaterial color="#FFB070" transparent opacity={0.35} depthWrite={false} />
          </mesh>
        )}
        <Ripple u={(t - M.achou) / 0.9} position={[X(2), 0.2, Z(8)]} color={YELLOW} />
        <Ripple u={(t - M.pa) / 0.9} position={[X(COL5), 0.2, Z(LIN7)]} color={YELLOW} />
        <Ripple u={(t - M.pa - 0.3) / 0.9} position={[X(COL5), 0.2, Z(LIN7)]} color="#FFFFFF" />
      </group>
      {ft && <FingerAt tip={ft} dir={[0.6, 0.55, 0.9]} spin={4.07} s={0.5} press={0} />}
    </>
  );
};

/** Números das colunas e linhas, projetados em 2D na borda da grade. */
const Numbers: React.FC<{t: number}> = ({t}) => {
  const o = lin(t, [SC.rodizio.from - 0.2, SC.rodizio.from + 0.3], [0, 1]);
  if (o <= 0) return null;
  const cam = camAt(t);
  const sc = scanCol(t);
  return (
    <>
      {Array.from({length: NC}).map((_, i) => {
        const p = project(cam.pos, cam.look, cam.fov, [X(i), 0, Z(0) - S * 1.1]);
        const on = i === sc;
        return (
          <div key={i} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%,-50%) scale(${on ? 1.35 : 1})`, fontFamily: sans, fontWeight: 800, fontSize: 40, color: on ? INK : '#FFF6EA', background: on ? '#FF8A3D' : 'rgba(11,11,20,0.5)', border: `4px solid ${INK}`, borderRadius: 14, width: 54, textAlign: 'center', opacity: o}}>
            {i + 1}
          </div>
        );
      })}
      {Array.from({length: NR}).map((_, j) => {
        const p = project(cam.pos, cam.look, cam.fov, [X(0) - S * 1.2, 0, Z(j)]);
        const on = j === LIN7 && t > M.lin7 - 0.1;
        return (
          <div key={j} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%,-50%) scale(${on ? 1.3 : 0.9})`, fontFamily: sans, fontWeight: 800, fontSize: 34, color: on ? INK : '#FFF6EA', background: on ? '#2EC4B6' : 'rgba(11,11,20,0.5)', border: `4px solid ${INK}`, borderRadius: 12, width: 50, textAlign: 'center', opacity: o}}>
            {j + 1}
          </div>
        );
      })}
    </>
  );
};

export const SGrade: React.FC = () => {
  const s0 = SC.grade;
  const t = useT(s0.from);
  const cam = camAt(t);
  const P = (p: V3) => project(cam.pos, cam.look, cam.fov, p);
  const hit = P([X(COL5), 0.2, Z(LIN7)]);
  const qs = [1, 4, 6].map((i) => P([X(i), 0.3, Z(LIN7)]));
  const sc = scanCol(t);
  const battery = ez(t, [SC.bateria.from + 0.6, M.lerdo + 0.4], [1, 0.08], Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill>
      <Backdrop t={t} pal="teal" horizon={640} />
      <ThreeCanvas width={1080} height={1920} gl={{antialias: true}}>
        <GridWorld t={t} />
      </ThreeCanvas>
      <Numbers t={t} />
      <BigText t={t} at={M.copia} out={M.qual} lines={['×100!']} hi={[0]} y={250} size={110} />
      <Stamp t={t} at={M.achou} out={SC.bateria.from} text="ACHOU!" color="#7CE26B" y={300} />
      <Meter t={t} at={SC.bateria.from + 0.2} out={SC.fios.from} label="BATERIA" value={battery} color="#7CE26B" y={270} icon="battery" />
      <Stamp t={t} at={M.lerdo} out={SC.fios.from} text="LEEERDO…" color="#B07CFF" y={470} rot={5} size={96} />
      <Counter t={t} at={M.colunas - 0.3} out={SC.pontos.from} label="FIOS:" from={NC * NR} to={NC + NR} t0={M.dezenas - 0.5} t1={M.dezenas + 0.5} />
      <Tag t={t} at={M.colunas} out={M.linhas + 1.2} text="COLUNAS = EMISSORAS" x={P([X(7), 0.2, Z(0)]).x} y={P([X(7), 0.2, Z(0)]).y} color="#FF8A3D" lx={540} ly={470} size={44} />
      <Tag t={t} at={M.linhas} out={SC.pontos.from} text="LINHAS = RECEPTORAS" x={P([X(0), 0.2, Z(10)]).x} y={P([X(0), 0.2, Z(10)]).y} color="#2EC4B6" dark lx={540} ly={1190} size={44} />
      <BigText t={t} at={M.pontos - 0.2} out={SC.rodizio.from} lines={['QUAL PONTO', 'DA LINHA?']} hi={[1]} y={240} size={84} />
      {[M.q1, M.q2, M.q3].map((at, k) => (
        <Question key={k} t={t} at={at} out={k < 2 ? [M.q2, M.q3][k] : SC.rodizio.from} x={qs[k].x} y={qs[k].y - 30} size={130} />
      ))}
      {sc >= 0 && t < M.pa && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: sans, fontWeight: 800, fontSize: 76, color: INK}}>
          <span style={{background: '#FF8A3D', border: `7px solid ${INK}`, borderRadius: 26, padding: '4px 34px', boxShadow: `0 10px 0 ${INK}`}}>LIGA A COLUNA {sc + 1}</span>
        </div>
      )}
      <Tag t={t} at={M.pa} out={SC.achou.to} text="COLUNA 5 · LINHA 7" x={hit.x} y={hit.y} color={YELLOW} dark lx={540} ly={330} size={60} />
    </AbsoluteFill>
  );
};
