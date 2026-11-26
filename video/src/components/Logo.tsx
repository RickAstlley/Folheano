import {Img, staticFile} from 'remotion';

/** Logo oficial do Folheando (public/logo.svg). `grow` anima a entrada (0 a 1). */
export const LogoMark: React.FC<{size?: number; grow?: number}> = ({size = 160, grow = 1}) => (
  <Img
    src={staticFile('logo.svg')}
    style={{
      width: size,
      height: size,
      transform: `scale(${0.6 + 0.4 * grow}) rotate(${(1 - grow) * -90}deg)`,
      opacity: grow,
      filter: `drop-shadow(0 10px 30px rgba(0,0,0,0.45))`,
    }}
  />
);
