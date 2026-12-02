import {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {useCurrentFrame} from 'remotion';
import {Easing} from 'remotion';
import {ease, lin, shake} from '../../lib/anim';

const brl = (v: number) => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Desenha a tela do app do banco num canvas 2D (vira textura do celular). */
function drawScreen(ctx: CanvasRenderingContext2D, value: number, landed: number, pulse: number) {
  const W = 720;
  const H = 1500;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0F1A3A');
  g.addColorStop(1, '#1B2C5E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '600 30px Poppins';
  ctx.fillText('9:47', 50, 70);
  ctx.fillText('▮▮▮ ◔', 560, 70);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 40px Poppins';
  ctx.fillText('Olá, Arlindo', 60, 190);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.roundRect(40, 250, 640, 360, 36);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = '500 32px Poppins';
  ctx.fillText('Saldo disponível', 80, 320);
  const txt = brl(value);
  ctx.font = `700 ${txt.length > 15 ? 66 : 72}px Poppins`;
  const col = landed > 0 ? `rgba(255,201,60,${0.85 + 0.15 * pulse})` : '#FFFFFF';
  ctx.shadowColor = landed > 0 ? 'rgba(255,201,60,0.9)' : 'transparent';
  ctx.shadowBlur = 30 * landed * (0.6 + 0.4 * pulse);
  ctx.fillStyle = col;
  ctx.fillText(txt, 80, 430);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '400 26px Poppins';
  ctx.fillText('Conta corrente', 80, 490);
  ctx.fillText('◉ ocultar', 520, 320);
  // atalhos
  const labels = ['Pix', 'Pagar', 'Transferir', 'Extrato'];
  labels.forEach((l, i) => {
    const x = 70 + i * 160;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.arc(x + 45, 720, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '500 24px Poppins';
    ctx.textAlign = 'center';
    ctx.fillText(l, x + 45, 820);
    ctx.textAlign = 'left';
  });
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = '600 30px Poppins';
  ctx.fillText('Últimas movimentações', 60, 930);
  for (let i = 0; i < 4; i++) {
    const y = 990 + i * 110;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.roundRect(40, y, 640, 90, 20);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(80, y + 28, 260 - i * 30, 14);
    ctx.fillRect(80, y + 54, 160, 10);
    ctx.fillStyle = i === 0 ? 'rgba(255,120,140,0.7)' : 'rgba(255,255,255,0.3)';
    ctx.fillRect(540, y + 34, 100, 16);
  }
}

const CameraRig: React.FC<{counterStart: number; counterEnd: number; dur: number}> = ({counterStart, counterEnd, dur}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();
  const z1 = ease(frame, [0, counterStart], [11, 5.2], Easing.inOut(Easing.cubic));
  const z2 = ease(frame, [counterStart, counterEnd], [0, 1.25], Easing.in(Easing.cubic));
  const z3 = ease(frame, [counterEnd + 4, dur], [0, 0.35], Easing.out(Easing.quad));
  const sh = shake(frame, counterEnd, 14, 0.09);
  camera.position.set(ease(frame, [0, counterStart], [1.6, 0.15]) + sh.x, ease(frame, [0, counterStart], [-1.4, 0.35]) + sh.y, z1 - z2 - z3);
  camera.lookAt(0, 0.35, 0);
  return null;
};

export const PhoneScene: React.FC<{counterStart: number; counterEnd: number; dur: number}> = ({counterStart, counterEnd, dur}) => {
  const frame = useCurrentFrame();
  const canvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 720;
    c.height = 1500;
    return c;
  }, []);
  const tex = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [canvas]);
  const bodyGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRect(1.62, 3.3, 0.24), {depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 6, curveSegments: 16});
    g.translate(0, 0, -0.08);
    return g;
  }, []);
  const screenGeo = useMemo(() => new THREE.ShapeGeometry(roundedRect(1.5, 3.12, 0.18), 16), []);
  useMemo(() => {
    // UV da ShapeGeometry: normaliza para 0..1
    const pos = screenGeo.attributes.position;
    const uv = screenGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 1.5 + 0.5, pos.getY(i) / 3.12 + 0.5);
    uv.needsUpdate = true;
  }, [screenGeo]);

  const p = ease(frame, [counterStart, counterEnd], [0, 1], Easing.out(Easing.cubic));
  const value = Math.round((4200000 * p) / 100) * 100;
  const landed = lin(frame, [counterEnd - 1, counterEnd + 2], [0, 1]);
  const pulse = 0.5 + 0.5 * Math.sin((frame - counterEnd) / 4);
  const ctx = canvas.getContext('2d')!;
  drawScreen(ctx, p >= 0.999 ? 4200000 : value, landed, pulse);
  tex.needsUpdate = true;

  const rotY = ease(frame, [0, counterStart], [-0.65, 0], Easing.inOut(Easing.cubic));
  const rotX = ease(frame, [0, counterStart], [0.35, 0.02], Easing.inOut(Easing.cubic));
  const rotZ = ease(frame, [0, counterStart], [0.18, 0], Easing.inOut(Easing.cubic));

  return (
    <>
      <CameraRig counterStart={counterStart} counterEnd={counterEnd} dur={dur} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} color="#FFD9A8" />
      <pointLight position={[-4, -2, 2]} intensity={14} color="#4A7BFF" />
      <pointLight position={[0, 0.4, 1.6]} intensity={2.5 * landed} color="#FFC93C" />
      <group rotation={[rotX, rotY, rotZ]} position={[0, 0.35, 0]}>
        <mesh geometry={bodyGeo}>
          <meshStandardMaterial color="#17171F" metalness={0.75} roughness={0.32} />
        </mesh>
        <mesh geometry={screenGeo} position={[0, 0, 0.125]}>
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.43, 0.13]}>
          <capsuleGeometry args={[0.04, 0.22, 4, 12]} />
          <meshBasicMaterial color="#05050A" />
        </mesh>
      </group>
    </>
  );
};
