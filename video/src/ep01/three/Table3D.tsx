import {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {Easing, useCurrentFrame} from 'remotion';
import {ease} from '../../lib/anim';

function checker() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const n = 12;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      g.fillStyle = (i + j) % 2 ? '#E9E1D3' : '#A8423E';
      g.fillRect((i * 512) / n, (j * 512) / n, 512 / n + 1, 512 / n + 1);
    }
  g.globalAlpha = 0.25;
  for (let i = 0; i < n; i++) {
    g.fillStyle = '#E9E1D3';
    g.fillRect((i * 512) / n + 512 / n / 3, 0, 512 / n / 3, 512);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 3);
  return t;
}

const Chair: React.FC<{pos: [number, number, number]; rot: number; hi?: boolean}> = ({pos, rot, hi}) => (
  <group position={pos} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.46, 0]}>
      <boxGeometry args={[0.46, 0.05, 0.46]} />
      <meshStandardMaterial color={hi ? '#7A4B2E' : '#5A3824'} roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.82, -0.21]}>
      <boxGeometry args={[0.46, 0.66, 0.05]} />
      <meshStandardMaterial color={hi ? '#7A4B2E' : '#5A3824'} roughness={0.7} />
    </mesh>
    {[
      [-0.2, -0.2],
      [0.2, -0.2],
      [-0.2, 0.2],
      [0.2, 0.2],
    ].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.22, z]}>
        <boxGeometry args={[0.05, 0.46, 0.05]} />
        <meshStandardMaterial color="#3E2618" />
      </mesh>
    ))}
  </group>
);

const Place: React.FC<{pos: [number, number, number]}> = ({pos}) => (
  <group position={pos}>
    <mesh position={[0, 0.005, 0]}>
      <cylinderGeometry args={[0.17, 0.15, 0.02, 32]} />
      <meshStandardMaterial color="#F4F1EA" roughness={0.3} />
    </mesh>
    <mesh position={[0.24, 0.07, -0.12]}>
      <cylinderGeometry args={[0.04, 0.035, 0.14, 16]} />
      <meshStandardMaterial color="#BFD6E0" transparent opacity={0.55} roughness={0.1} />
    </mesh>
  </group>
);

const Rig: React.FC<{dur: number; dimAt: number}> = ({dur, dimAt}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();
  const t = ease(frame, [0, dimAt], [0, 1], Easing.inOut(Easing.cubic));
  camera.position.set(0.25 - t * 0.25, 1.05 + t * 2.6, 2.3 + t * 3.9);
  camera.lookAt(0, 0.75 - t * 0.1, -0.9 + t * 0.6);
  return null;
};

export const TableScene: React.FC<{dur: number; dimAt: number}> = ({dur, dimAt}) => {
  const frame = useCurrentFrame();
  const cloth = useMemo(checker, []);
  const dim = ease(frame, [dimAt, dur], [1, 0], Easing.in(Easing.quad));
  const tableY = 0.78;
  const seats: [number, number][] = [
    [-0.75, -0.55],
    [-0.75, 0.55],
    [0.75, -0.55],
    [0.75, 0.55],
  ];
  return (
    <>
      <Rig dur={dur} dimAt={dimAt} />
      <color attach="background" args={['#0B0A12']} />
      <fog attach="fog" args={['#0B0A12', 5, 12]} />
      <ambientLight intensity={0.25 * dim} />
      <pointLight position={[0, 2.1, -0.2]} intensity={9 * dim} color="#FFC98A" distance={7} decay={1.6} />
      <spotLight position={[0, 2.6, -1.5]} angle={0.35} penumbra={0.6} intensity={22 * dim} color="#FFD7A0" target-position={[0, 0.5, -1.55]} />
      <directionalLight position={[-4, 3, 2]} intensity={0.35 * dim} color="#7A8CFF" />
      {/* chão e parede */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color="#2A1D16" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2, -3]}>
        <planeGeometry args={[14, 5]} />
        <meshStandardMaterial color="#3A3350" roughness={1} />
      </mesh>
      {/* mesa */}
      <mesh position={[0, tableY - 0.03, 0]}>
        <boxGeometry args={[1.4, 0.06, 2.6]} />
        <meshStandardMaterial map={cloth} roughness={0.85} />
      </mesh>
      {[
        [-0.62, -1.2],
        [0.62, -1.2],
        [-0.62, 1.2],
        [0.62, 1.2],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, tableY / 2 - 0.03, z]}>
          <boxGeometry args={[0.07, tableY - 0.06, 0.07]} />
          <meshStandardMaterial color="#3E2618" />
        </mesh>
      ))}
      {/* cadeiras: 4 nas laterais, 2 nas pontas; a da ponta do fundo em destaque */}
      {seats.map(([x, z], i) => (
        <Chair key={i} pos={[x, 0, z]} rot={x < 0 ? Math.PI / 2 : -Math.PI / 2} />
      ))}
      <Chair pos={[0, 0, -1.55]} rot={0} hi />
      <Chair pos={[0, 0, 1.55]} rot={Math.PI} />
      {/* pratos e copos */}
      {seats.map(([x, z], i) => (
        <Place key={i} pos={[x * 0.62, tableY, z]} />
      ))}
      <Place pos={[0, tableY, -1.05]} />
      <Place pos={[0, tableY, 1.05]} />
      {/* panela e cesta de pão */}
      <mesh position={[0, tableY + 0.09, -0.15]}>
        <cylinderGeometry args={[0.18, 0.16, 0.18, 32]} />
        <meshStandardMaterial color="#7A2E24" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0.05, tableY + 0.05, 0.35]}>
        <cylinderGeometry args={[0.16, 0.12, 0.1, 24]} />
        <meshStandardMaterial color="#B98A4E" roughness={0.9} />
      </mesh>
      {/* luminária pendente */}
      <mesh position={[0, 2.25, -0.2]}>
        <coneGeometry args={[0.32, 0.26, 32, 1, true]} />
        <meshStandardMaterial color="#E8C48A" side={THREE.DoubleSide} emissive="#FFB867" emissiveIntensity={0.6 * dim} />
      </mesh>
      <mesh position={[0, 3.1, -0.2]}>
        <cylinderGeometry args={[0.006, 0.006, 1.6, 6]} />
        <meshBasicMaterial color="#111" />
      </mesh>
    </>
  );
};
