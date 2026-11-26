import {AbsoluteFill} from 'remotion';

/** Zona segura combinada de TikTok e Reels (1080 × 1920), medida nos prints do app. */
/** Margens simétricas: os números da coluna de ícones começam em x ≈ 900, então 180 px de cada lado mantêm o centro em 540. */
export const SAFE = {left: 180, right: 900, top: 230, bottom: 1440};

/** Camada de conferência: pinta de vermelho o que fica coberto pela interface dos apps. */
export const SafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: SAFE.top, background: 'rgba(255,0,0,0.28)'}} />
    <div style={{position: 'absolute', left: 0, bottom: 0, right: 0, height: 1920 - SAFE.bottom, background: 'rgba(255,0,0,0.28)'}} />
    <div style={{position: 'absolute', left: SAFE.right, top: 780, width: 1080 - SAFE.right, bottom: 1920 - SAFE.bottom, background: 'rgba(255,0,0,0.28)'}} />
    <div style={{position: 'absolute', left: 0, top: SAFE.top, width: SAFE.left, bottom: 1920 - SAFE.bottom, background: 'rgba(255,0,0,0.15)'}} />
  </AbsoluteFill>
);
