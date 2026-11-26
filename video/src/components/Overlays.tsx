import {AbsoluteFill, useCurrentFrame} from 'remotion';

/** Grão de filme animado (baixa resolução, ampliado). */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 50;
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width="100%" height="100%" viewBox="0 0 270 480" preserveAspectRatio="none">
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="270" height="480" filter={`url(#g${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 45%, rgba(5,5,18,${strength}) 100%)`,
    }}
  />
);

/** Leve correção de cor fria/escura comum à série. */
export const Grade: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(18,18,43,0.25), rgba(18,18,43,0) 30%, rgba(18,18,43,0) 70%, rgba(18,18,43,0.35))'}} />
);

export const Black: React.FC<{opacity: number}> = ({opacity}) => (
  <AbsoluteFill style={{background: '#05050F', opacity, pointerEvents: 'none'}} />
);
