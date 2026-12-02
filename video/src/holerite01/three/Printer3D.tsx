import {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {Easing, useCurrentFrame} from 'remotion';
import {ease} from '../../lib/anim';

function payslipTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 700;
  const g = c.getContext('2d')!;
  g.fillStyle = '#F7F3EA';
  g.fillRect(0, 0, 512, 700);
  g.fillStyle = '#1E3A5F';
  g.fillRect(0, 0, 512, 70);
  g.fillStyle = '#F7F3EA';
  g.font = '700 22px Poppins';
  g.fillText('DEMONSTRATIVO DE PAGAMENTO', 24, 44);
  g.fillStyle = '#1A1A1A';
  g.font = '700 26px Poppins';
  g.fillText('PAULA R. SANTOS', 24, 120);
  g.fillStyle = '#9A9486';
  for (let i = 0; i < 6; i++) g.fillRect(24, 170 + i * 60, 300 - i * 20, 14);
  g.fillStyle = '#FFC93C';
  g.fillRect(20, 560, 472, 90);
  g.fillStyle = '#111';
  g.font = '800 40px Poppins';
  g.fillText('R$ 7.800,00', 40, 622);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const Rig: React.FC<{dur: number}> = ({dur}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();
  const t = ease(frame, [0, dur], [0, 1], Easing.inOut(Easing.cubic));
  camera.position.set(3.2 - t * 2.9, 2.6 - t * 0.6, 6.5 - t * 3.6);
  camera.lookAt(0, 0.55 - t * 0.15, 0.4 * t);
  return null;
};

export const PrinterScene: React.FC<{dur: number; paperStart: number}> = ({dur, paperStart}) => {
  const frame = useCurrentFrame();
  const tex = useMemo(payslipTexture, []);
  const out = ease(frame, [paperStart, paperStart + 50], [0, 1], Easing.out(Easing.quad));
  const vib = frame > paperStart - 25 && frame < paperStart + 50 ? Math.sin(frame * 3) * 0.006 : 0;
  return (
    <>
      <Rig dur={dur} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#FFF1DC" />
      <pointLight position={[-3, 2, 2]} intensity={6} color="#8FB4FF" />
      {/* móvel */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[3.2, 0.7, 2]} />
        <meshStandardMaterial color="#4A4D5E" roughness={0.8} />
      </mesh>
      <group position={[0, vib, 0]}>
        {/* corpo da impressora */}
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[2.2, 0.9, 1.6]} />
          <meshStandardMaterial color="#E6E8EC" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.94, -0.1]}>
          <boxGeometry args={[2.1, 0.12, 1.3]} />
          <meshStandardMaterial color="#C9CDD4" roughness={0.5} />
        </mesh>
        {/* painel */}
        <mesh position={[0.75, 0.72, 0.81]}>
          <boxGeometry args={[0.5, 0.25, 0.02]} />
          <meshStandardMaterial color="#1A1C24" emissive="#2EC4B6" emissiveIntensity={0.35} />
        </mesh>
        {/* fenda e bandeja de saída */}
        <mesh position={[0, 0.55, 0.81]}>
          <boxGeometry args={[1.5, 0.06, 0.02]} />
          <meshStandardMaterial color="#202228" />
        </mesh>
        <mesh position={[0, 0.3, 1.05]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[1.6, 0.04, 0.5]} />
          <meshStandardMaterial color="#B9BDC5" />
        </mesh>
        {/* folha saindo */}
        <mesh position={[0, 0.5 - out * 0.12, 0.82 + out * 0.55]} rotation={[-Math.PI / 2 + 0.12 + out * 0.05, 0, 0]}>
          <planeGeometry args={[1.1, 1.5 * Math.max(0.02, out)]} />
          <meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.9} />
        </mesh>
      </group>
    </>
  );
};
