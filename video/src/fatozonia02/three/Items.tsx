import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';

// Itens 3D do FatoZonia #02. O cenário é 2D/2,5D; só estes objetos são 3D.

export const COL = {
  copper: '#D9844A',
  emissora: '#FF8A3D',
  receptora: '#2EC4B6',
  plus: '#FF4F5E',
  minus: '#3D8BFF',
  field: '#FFE45C',
  skin: '#F2B48C',
  nail: '#FFD9CC',
  yellow: '#FFD23F',
};

/** Câmera controlada pelo tempo: posição, alvo e abertura. */
export const CamRig: React.FC<{pos: [number, number, number]; look: [number, number, number]; fov?: number}> = ({pos, look, fov = 38}) => {
  const {camera} = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...pos);
  cam.fov = fov;
  cam.near = 0.1;
  cam.far = 100;
  cam.updateProjectionMatrix();
  cam.lookAt(...look);
  return null;
};

/** Projeta um ponto 3D na tela 1080x1920 com a mesma câmera do CamRig (para pôr etiquetas 2D em cima dos itens). */
export const project = (pos: [number, number, number], look: [number, number, number], fov: number, p: [number, number, number]) => {
  const cam = new THREE.PerspectiveCamera(fov, 1080 / 1920, 0.1, 100);
  cam.position.set(...pos);
  cam.lookAt(...look);
  cam.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(cam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (-v.y * 0.5 + 0.5) * 1920};
};

export const Lights: React.FC<{warm?: number}> = ({warm = 1}) => (
  <>
    <ambientLight intensity={0.55} />
    <hemisphereLight args={['#DDE6FF', '#2A1F44', 0.7]} />
    <directionalLight position={[4, 9, 6]} intensity={1.6 * warm} />
    <directionalLight position={[-5, 4, -3]} intensity={0.45} color="#9FC3FF" />
  </>
);

/** Placa com cantos arredondados e chanfro (espessura no eixo y). Geometrias iguais são reaproveitadas. */
const GEO = new Map<string, THREE.ExtrudeGeometry>();
const slabGeo = (w: number, d: number, h: number, r: number) => {
  const key = `${w}|${d}|${h}|${r}`;
  if (!GEO.has(key)) GEO.set(key, makeSlab(w, d, h, r));
  return GEO.get(key)!;
};
const makeSlab = (w: number, d: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const bevel = Math.min(h * 0.35, r * 0.6);
  const g = new THREE.ExtrudeGeometry(s, {depth: h - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 6});
  g.rotateX(-Math.PI / 2);
  g.translate(0, bevel, 0);
  return g;
};

export const Slab: React.FC<{w: number; d: number; h: number; r?: number; color: string; emissive?: string; glow?: number; metal?: number; rough?: number; opacity?: number} & JSX.IntrinsicElements['group']> = ({
  w, d, h, r = 0.12, color, emissive = '#000', glow = 0, metal = 0.35, rough = 0.38, opacity = 1, ...g
}) => {
  const geo = useMemo(() => slabGeo(w, d, h, r), [w, d, h, r]);
  return (
    <group {...g}>
      <mesh geometry={geo}>
        <meshStandardMaterial color={color} metalness={metal} roughness={rough} emissive={emissive} emissiveIntensity={glow} transparent={opacity < 1} opacity={opacity} />
      </mesh>
    </group>
  );
};

/** Placa de cobre que pode ganhar a cor da camada (emissora/receptora). */
export const Plate: React.FC<{tint?: string; mix?: number; glow?: number} & JSX.IntrinsicElements['group']> = ({tint = COL.copper, mix = 0, glow = 0, ...g}) => {
  const c = new THREE.Color(COL.copper).lerp(new THREE.Color(tint), mix);
  return <Slab w={2.6} d={1.7} h={0.16} r={0.14} color={`#${c.getHexString()}`} emissive={tint} glow={glow} {...g} />;
};

/** Bolinha de carga com o sinal sempre virado para a câmera. */
export const Charge: React.FC<{sign: 1 | -1; s?: number} & JSX.IntrinsicElements['group']> = ({sign, s = 1, ...g}) => {
  const {camera} = useThree();
  const color = sign > 0 ? COL.plus : COL.minus;
  return (
    <group {...g} scale={s}>
      <mesh>
        <sphereGeometry args={[0.17, 24, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      <group quaternion={camera.quaternion}>
        <mesh position={[0, 0, 0.17]}>
          <boxGeometry args={[0.2, 0.05, 0.02]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
        {sign > 0 && (
          <mesh position={[0, 0, 0.17]}>
            <boxGeometry args={[0.05, 0.2, 0.02]} />
            <meshBasicMaterial color="#fff" />
          </mesh>
        )}
      </group>
    </group>
  );
};

class PartCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private c: THREE.Curve<THREE.Vector3>, private a: number, private b: number) {
    super();
  }
  getPoint(t: number, out = new THREE.Vector3()) {
    return out.copy(this.c.getPoint(this.a + (this.b - this.a) * t));
  }
}

/**
 * Linha de campo em arco, de `from` a `to`, desenhada até `prog`.
 * `pull` (0..1) puxa o topo do arco para `toward` (o dedo roubando o campo).
 */
export const FieldArc: React.FC<{from: [number, number, number]; to: [number, number, number]; height: number; prog: number; t: number; pull?: number; toward?: [number, number, number]; color?: string; dim?: number}> = ({
  from, to, height, prog, t, pull = 0, toward, color = COL.field, dim = 1,
}) => {
  const curve = useMemo(() => {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
    const mid = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, height, 0));
    if (toward && pull > 0) {
      // o arco vira um "caminho" que sobe da placa A até o dedo
      const tw = new THREE.Vector3(...toward);
      return new THREE.QuadraticBezierCurve3(a, mid.clone().lerp(tw.clone().add(new THREE.Vector3(0, -0.4, 0)), pull), b.clone().lerp(tw, pull));
    }
    return new THREE.QuadraticBezierCurve3(a, mid, b);
  }, [from, to, height, pull, toward]);
  const p = Math.max(0.001, Math.min(1, prog));
  const geo = useMemo(() => new THREE.TubeGeometry(new PartCurve(curve, 0, p), 40, 0.028, 6, false), [curve, p]);
  const dots = [0, 0.33, 0.66].map((o) => (t * 0.55 + o) % 1).filter((u) => u < p);
  return (
    <group>
      <mesh geometry={geo}>
        <meshBasicMaterial color={color} transparent opacity={0.85 * dim} />
      </mesh>
      {dots.map((u, i) => (
        <mesh key={i} position={curve.getPoint(u)}>
          <sphereGeometry args={[0.065, 12, 8]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={dim} />
        </mesh>
      ))}
    </group>
  );
};

/** Dedo de desenho animado: ponta arredondada, unha e duas dobrinhas. Aponta para -y. */
export const Finger: React.FC<JSX.IntrinsicElements['group'] & {press?: number}> = ({press = 0, ...g}) => (
  <group {...g}>
    <group scale={[1 + press * 0.08, 1 - press * 0.06, 1 + press * 0.08]}>
      <mesh position={[0, 1.55, 0]}>
        <capsuleGeometry args={[0.36, 3, 10, 24]} />
        <meshStandardMaterial color={COL.skin} roughness={0.55} />
      </mesh>
      {/* unha, no dorso (lado +z) */}
      <mesh position={[0, 0.55, 0.27]} rotation={[0.25, 0, 0]} scale={[0.27, 0.42, 0.12]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={COL.nail} roughness={0.2} />
      </mesh>
      {[1.35, 1.48].map((y) => (
        <mesh key={y} position={[0, y, 0.2]} rotation={[Math.PI / 2 - 0.3, 0, 0]}>
          <torusGeometry args={[0.24, 0.012, 6, 20, Math.PI * 0.8]} />
          <meshStandardMaterial color="#C98A66" />
        </mesh>
      ))}
    </group>
  </group>
);

/** Dedo posicionado pela ponta (`tip`), apontando ao longo de `dir` (da ponta para a mão), girado em torno do próprio eixo por `spin`. */
export const FingerAt: React.FC<{tip: [number, number, number]; dir: [number, number, number]; spin?: number; s?: number; press?: number}> = ({tip, dir, spin = 0, s = 1, press = 0}) => {
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...dir).normalize()), [dir[0], dir[1], dir[2]]);
  return (
    <group position={tip} quaternion={q} scale={s}>
      <group rotation={[0, spin, 0]}>
        <group position={[0, 0.2, 0]}>
          <Finger press={press} position={[0, -0.2, 0]} />
        </group>
      </group>
    </group>
  );
};

/** Anel de "toque" que se expande no plano. */
export const Ripple: React.FC<{u: number; color?: string} & JSX.IntrinsicElements['group']> = ({u, color = '#FFFFFF', ...g}) =>
  u <= 0 || u >= 1 ? null : (
    <group {...g}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={0.2 + u * 1.3}>
        <ringGeometry args={[0.8, 1, 40]} />
        <meshBasicMaterial color={color} transparent opacity={(1 - u) * 0.9} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );

/* ---------- Texturas desenhadas em canvas ---------- */

const canvasTex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

export const useScreenTex = () =>
  useMemo(
    () =>
      canvasTex(540, 1170, (c) => {
        const g = c.createLinearGradient(0, 0, 540, 1170);
        g.addColorStop(0, '#5B3FD9');
        g.addColorStop(0.55, '#E2508F');
        g.addColorStop(1, '#FFB547');
        c.fillStyle = g;
        c.fillRect(0, 0, 540, 1170);
        for (let i = 0; i < 7; i++) {
          c.beginPath();
          c.arc(80 + i * 70, 900 - i * 60, 160 - i * 12, 0, Math.PI * 2);
          c.fillStyle = `rgba(255,255,255,${0.04 + i * 0.01})`;
          c.fill();
        }
        c.fillStyle = '#fff';
        c.textAlign = 'center';
        c.font = '600 30px Poppins, sans-serif';
        c.fillText('terça-feira, 8 de dezembro', 270, 170);
        c.font = '800 150px Poppins, sans-serif';
        c.fillText('09:41', 270, 320);
        // ícones
        const cols = ['#FFD23F', '#2EC4B6', '#FF4F8B', '#3D8BFF', '#7CE26B', '#FF8A3D', '#B07CFF', '#FFFFFF'];
        cols.forEach((col, i) => {
          const x = 70 + (i % 4) * 133, y = 820 + Math.floor(i / 4) * 140;
          c.fillStyle = col;
          c.beginPath();
          c.roundRect(x - 10, y, 105, 105, 26);
          c.fill();
        });
      }),
    [],
  );

/** Grade de eletrodos (losangos emissores e receptores ligados por fios) para a camada que vai em cima da tela. */
export const useGridTex = () =>
  useMemo(
    () =>
      canvasTex(540, 1170, (c) => {
        c.clearRect(0, 0, 540, 1170);
        const n = 9, s = 540 / n, rows = Math.round(1170 / s);
        for (let j = 0; j < rows; j++)
          for (let i = 0; i < n; i++) {
            const x = (i + 0.5) * s, y = (j + 0.5) * s;
            c.fillStyle = (i + j) % 2 ? COL.receptora : COL.emissora;
            c.beginPath();
            c.moveTo(x, y - s * 0.48);
            c.lineTo(x + s * 0.48, y);
            c.lineTo(x, y + s * 0.48);
            c.lineTo(x - s * 0.48, y);
            c.closePath();
            c.fill();
          }
        c.strokeStyle = '#7A4A22';
        c.lineWidth = 4;
        for (let i = 0; i <= n; i++) {
          c.beginPath();
          c.moveTo(i * s, 0);
          c.lineTo(i * s, 1170);
          c.stroke();
        }
      }),
    [],
  );

/** Celular: corpo arredondado, moldura e tela com textura. */
export const Phone: React.FC<{screen: THREE.Texture; screenDim?: number} & JSX.IntrinsicElements['group']> = ({screen, screenDim = 1, ...g}) => (
  <group {...g}>
    <Slab w={2.3} d={4.7} h={0.22} r={0.36} color="#1A1C2E" metal={0.5} rough={0.3} />
    <Slab w={2.38} d={4.78} h={0.12} r={0.38} color="#8C90A8" metal={0.7} rough={0.25} position={[0, 0.05, 0]} />
    <mesh position={[0, 0.231, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[2.1, 4.5]} />
      <meshBasicMaterial map={screen} color={new THREE.Color(screenDim, screenDim, screenDim)} toneMapped={false} />
    </mesh>
    {/* ilha da câmera */}
    <mesh position={[0, 0.233, -2.02]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.62, 0.17]} />
      <meshBasicMaterial color="#05050A" />
    </mesh>
  </group>
);

/** Camada plana (grade de eletrodos, ITO ou vidro) que flutua sobre a tela. */
export const Layer: React.FC<{map?: THREE.Texture; color?: string; opacity: number; w?: number; d?: number; edge?: string} & JSX.IntrinsicElements['group']> = ({map, color = '#fff', opacity, w = 2.1, d = 4.5, edge, ...g}) => (
  <group {...g}>
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[w, d]} />
      <meshBasicMaterial map={map} color={color} transparent opacity={opacity} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
    </mesh>
    {edge && (
      <lineSegments rotation={[-Math.PI / 2, 0, 0]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(w, d)]} />
        <lineBasicMaterial color={edge} transparent opacity={Math.min(1, opacity * 3)} />
      </lineSegments>
    )}
  </group>
);
