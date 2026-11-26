import {useThree} from '@react-three/fiber';
import {Easing, useCurrentFrame} from 'remotion';
import {ease} from '../../lib/anim';

const Desk: React.FC<{x: number; z: number; hi?: boolean}> = ({x, z, hi}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 0.74, 0]}>
      <boxGeometry args={[1.3, 0.04, 0.7]} />
      <meshStandardMaterial color={hi ? '#F2EDE4' : '#D8D3CA'} roughness={0.6} />
    </mesh>
    {[-0.6, 0.6].map((dx) => (
      <mesh key={dx} position={[dx, 0.37, 0]}>
        <boxGeometry args={[0.04, 0.74, 0.6]} />
        <meshStandardMaterial color="#8A8D99" />
      </mesh>
    ))}
    <mesh position={[0, 1.02, -0.2]}>
      <boxGeometry args={[0.6, 0.36, 0.03]} />
      <meshStandardMaterial color="#14161F" emissive="#3B5BDB" emissiveIntensity={hi ? 0.5 : 0.15} />
    </mesh>
    <mesh position={[0, 0.82, -0.2]}>
      <boxGeometry args={[0.05, 0.16, 0.05]} />
      <meshStandardMaterial color="#14161F" />
    </mesh>
    <mesh position={[0, 0.45, 0.55]}>
      <boxGeometry args={[0.45, 0.06, 0.45]} />
      <meshStandardMaterial color="#262838" />
    </mesh>
    <mesh position={[0, 0.75, 0.76]}>
      <boxGeometry args={[0.45, 0.55, 0.05]} />
      <meshStandardMaterial color="#262838" />
    </mesh>
  </group>
);

const Rig: React.FC<{dimAt: number}> = ({dimAt}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();
  const t = ease(frame, [0, dimAt], [0, 1], Easing.inOut(Easing.cubic));
  camera.position.set(0, 1.7 + t * 2.2, 3.6 + t * 3.8);
  camera.lookAt(0, 0.9 - t * 0.2, -0.2);
  return null;
};

/** Escritório vazio: as duas mesas lado a lado, câmera se afastando e a luz apagando. */
export const OfficeScene: React.FC<{dur: number; dimAt: number}> = ({dur, dimAt}) => {
  const frame = useCurrentFrame();
  const dim = ease(frame, [dimAt, dur], [1, 0], Easing.in(Easing.quad));
  return (
    <>
      <Rig dimAt={dimAt} />
      <color attach="background" args={['#0D0E18']} />
      <fog attach="fog" args={['#0D0E18', 5, 14]} />
      <ambientLight intensity={0.3 * dim} />
      <spotLight position={[-0.7, 3, 0]} angle={0.4} penumbra={0.6} intensity={18 * dim} color="#FFE9C8" />
      <spotLight position={[0.7, 3, 0]} angle={0.4} penumbra={0.6} intensity={18 * dim} color="#FFE9C8" />
      <directionalLight position={[-3, 3, 3]} intensity={0.3 * dim} color="#8FB4FF" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#3B3A4A" roughness={0.95} />
      </mesh>
      <mesh position={[0, 2, -2]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#2A2E44" />
      </mesh>
      <Desk x={-0.7} z={0} hi />
      <Desk x={0.7} z={0} hi />
      {[-2.4, 2.4].map((x) => [-0.2, 1.6].map((z) => <Desk key={`${x}${z}`} x={x} z={z} />))}
    </>
  );
};
