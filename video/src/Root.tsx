import {Composition} from 'remotion';
import {EP01} from './ep01/EP01';
import timeline from './ep01/timeline.json';
import {Sheet} from './Sheet';
import {Holerite01} from './holerite01/Holerite01';
import holeriteTl from './holerite01/timeline.json';
import {EP02B} from './ep02b/EP02B';
import ep02bTl from './ep02b/timeline.json';
import {Conversa01} from './conversa01/Conversa01';
import conversa01Tl from './conversa01/timeline.json';
import {Conversa02} from './conversa02/Conversa02';
import conversa02Tl from './conversa02/timeline.json';
import {Demissao01} from './demissao01/Demissao01';
import demissao01Tl from './demissao01/timeline.json';
import {Conversa03} from './conversa03/Conversa03';
import conversa03Tl from './conversa03/timeline.json';
import {Holerite02A} from './holerite02a/Holerite02A';
import holerite02aTl from './holerite02a/timeline.json';
import {Faltam01} from './faltam01/Faltam01';
import faltam01Tl from './faltam01/timeline.json';
import {Demitida01} from './demitida01/Demitida01';
import demitida01Tl from './demitida01/timeline.json';
import {Demitida02B} from './demitida02b/Demitida02B';
import demitida02bTl from './demitida02b/timeline.json';
import {Demitida03B} from './demitida03b/Demitida03B';
import demitida03bTl from './demitida03b/timeline.json';
import {Holerite03A} from './holerite03a/Holerite03A';
import holerite03aTl from './holerite03a/timeline.json';
import {Holerite04B} from './holerite04b/Holerite04B';
import {Holerite05A} from './holerite05a/Holerite05A';
import holerite05aTl from './holerite05a/timeline.json';
import {Holerite05B} from './holerite05b/Holerite05B';
import holerite05bTl from './holerite05b/timeline.json';
import {Holerite06B} from './holerite06b/Holerite06B';
import holerite06bTl from './holerite06b/timeline.json';
import holerite04bTl from './holerite04b/timeline.json';
import {Regressor02} from './regressor02/Regressor02';
import regressor02Tl from './regressor02/timeline.json';

export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="Sheet" component={Sheet} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition
    id="EP01"
    component={EP01}
    durationInFrames={timeline.durationInFrames}
    fps={timeline.fps}
    width={1080}
    height={1920}
  />
  <Composition id="HOLERITE-EP01" component={Holerite01} durationInFrames={holeriteTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="EP02-B" component={EP02B} durationInFrames={ep02bTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="CONVERSA-01" component={Conversa01} durationInFrames={conversa01Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="CONVERSA-02" component={Conversa02} durationInFrames={conversa02Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="CONVERSA-03" component={Conversa03} durationInFrames={conversa03Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="HOLERITE-EP02-A" component={Holerite02A} durationInFrames={holerite02aTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="DEMISSAO-EP01" component={Demissao01} durationInFrames={demissao01Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="DEMITIDA-EP01" component={Demitida01} durationInFrames={demitida01Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="DEMITIDA-EP02-B" component={Demitida02B} durationInFrames={demitida02bTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="DEMITIDA-EP03-B" component={Demitida03B} durationInFrames={demitida03bTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="FALTAM-EP01" component={Faltam01} durationInFrames={faltam01Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="HOLERITE-EP03-A" component={Holerite03A} durationInFrames={holerite03aTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="HOLERITE-EP04-B" component={Holerite04B} durationInFrames={holerite04bTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="HOLERITE-EP05-A" component={Holerite05A} durationInFrames={holerite05aTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="HOLERITE-EP05-B" component={Holerite05B} durationInFrames={holerite05bTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="HOLERITE-EP06-B" component={Holerite06B} durationInFrames={holerite06bTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="REGRESSOR-CAP02" component={Regressor02} durationInFrames={regressor02Tl.durationInFrames} fps={30} width={1080} height={1920} />
  </>
);
