import {AbsoluteFill} from 'remotion';
import {EXPR, Person} from './components/Characters';
import {C} from './theme';

export const Sheet: React.FC = () => (
  <AbsoluteFill style={{background: C.navy}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <g transform="translate(140 220) scale(0.42)"><Person who="narradora" id="a" expr={EXPR.worried} pose="stand" arms={{left: {elbow: [-200, 470], hand: [-150, 600]}, right: {elbow: [190, 500], hand: [120, 640]}}} /></g>
      <g transform="translate(400 210) scale(0.44)"><Person who="arlindo" id="b" expr={EXPR.serious} pose="stand" jacketOpen envelope arms={{left: {elbow: [-200, 500], hand: [-130, 640]}, right: {elbow: [210, 500], hand: [140, 650]}}} /></g>
      <g transform="translate(660 220) scale(0.42)"><Person who="cida" id="c" expr={EXPR.tired} pose="stand" apron arms={{left: {elbow: [-250, 470], hand: [-230, 300]}, right: {elbow: [210, 520], hand: [120, 640]}}} /></g>
      <g transform="translate(920 230) scale(0.42)"><Person who="leo" id="d" expr={EXPR.sad} pose="stand" arms={{left: {elbow: [-200, 500], hand: [-140, 650]}, right: {elbow: [200, 500], hand: [140, 650]}}} /></g>
      <g transform="translate(300 1120) scale(0.45)"><Person who="arlindo" id="e" expr={EXPR.neutral} pose="sit" arms={{left: {elbow: [-200, 520], hand: [-30, 560]}, right: {elbow: [200, 530], hand: [40, 600]}}} /></g>
      <g transform="translate(760 1120) scale(0.45)"><Person who="leo" id="f" expr={EXPR.sad} pose="sit" arms={{left: {elbow: [-200, 600], hand: [-90, 720]}, right: {elbow: [200, 600], hand: [90, 720]}}} /></g>
    </svg>
  </AbsoluteFill>
);
