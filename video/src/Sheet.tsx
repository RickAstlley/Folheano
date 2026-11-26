import {AbsoluteFill} from 'remotion';
import {EXPR, Person} from './components/Characters';
import {C} from './theme';

export const Sheet: React.FC = () => (
  <AbsoluteFill style={{background: C.navy}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <g transform="translate(190 260) scale(0.5)"><Person who="nar2" id="a" expr={EXPR.worried} pose="stand" arms={{left: {elbow: [-200, 470], hand: [-150, 600]}, right: {elbow: [190, 500], hand: [120, 640]}}} /></g>
      <g transform="translate(540 260) scale(0.5)"><Person who="paula" id="b" expr={EXPR.helpful} pose="stand" arms={{left: {elbow: [-200, 500], hand: [-130, 640]}, right: {elbow: [210, 500], hand: [140, 650]}}} /></g>
      <g transform="translate(890 260) scale(0.5)"><Person who="gerente" id="c" expr={EXPR.serious} pose="stand" arms={{left: {elbow: [-200, 500], hand: [-130, 640]}, right: {elbow: [210, 500], hand: [140, 650]}}} /></g>
      <g transform="translate(190 1300) scale(0.9)"><Person who="nar2" id="d" expr={EXPR.shock} /></g>
      <g transform="translate(540 1300) scale(0.9)"><Person who="paula" id="e" expr={{...EXPR.helpful, smile: 0.7}} /></g>
      <g transform="translate(890 1300) scale(0.9)"><Person who="gerente" id="f" expr={EXPR.serious} /></g>
    </svg>
  </AbsoluteFill>
);
