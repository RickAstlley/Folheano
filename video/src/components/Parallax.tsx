import {AbsoluteFill} from 'remotion';

export type Cam = {zoom: number; x: number; y: number; rot?: number};

/**
 * Câmera 2,5D: cada camada tem uma profundidade (0 = fundo distante, 1 = plano da câmera).
 * Camadas mais próximas se movem e ampliam mais, criando paralaxe.
 */
export const Layer: React.FC<{cam: Cam; depth: number; children: React.ReactNode; blur?: number}> = ({cam, depth, children, blur = 0}) => {
  const s = 1 + (cam.zoom - 1) * (0.35 + depth * 0.9);
  const tx = -cam.x * (0.3 + depth);
  const ty = -cam.y * (0.3 + depth);
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${tx}px, ${ty}px) scale(${s}) rotate(${(cam.rot ?? 0) * (0.5 + depth * 0.5)}deg)`,
        transformOrigin: '50% 50%',
        filter: blur ? `blur(${blur}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
