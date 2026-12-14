import {Spoiler03Previa, previaFrames as spoiler03PreviaFrames} from './spoiler03/Previa';
import {Spoiler03Ep, spoiler03EpFrames} from './spoiler03/ep/Episode';
import {Composition} from 'remotion';
import {Spoiler05Previa, previaFrames as spoiler05PreviaFrames} from './spoiler05/Previa';
import {Spoiler06Previa, previaFrames as spoiler06PreviaFrames} from './spoiler06/Previa';
import {Spoiler05Corte, corte05Frames} from './spoiler05/Cortes';
import {Spoiler05CapaCorte2} from './spoiler05/CapaCorte';
import {Spoiler05Ep, spoiler05EpFrames} from './spoiler05/ep/Episode';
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
import {FatoZonia01} from './fatozonia01/FatoZonia01';
import fatozonia01Tl from './fatozonia01/timeline.json';
import {FatoZonia02} from './fatozonia02/FatoZonia02';
import fatozonia02Tl from './fatozonia02/timeline.json';
import {Spoiler01} from './spoiler01/Spoiler01';
import spoiler01Tl from './spoiler01/timeline.json';
import {Spoiler01Ep} from './spoiler01/ep/Episode';
import {Spoiler01Corte, corteFrames} from './spoiler01/ep/Cortes';
import {Spoiler01Capa} from './spoiler01/ep/Capa';
import {Spoiler02Previa, previaFrames as spoiler02PreviaFrames} from './spoiler02/Previa';
import {Spoiler02Ep, epFrames as spoiler02EpFrames} from './spoiler02/ep/Episode';
import {Spoiler02Corte, corte02Frames} from './spoiler02/ep/Cortes';
import {Spoiler02CapaCorte} from './spoiler02/ep/CapasCortes';
import {Spoiler02Capa} from './spoiler02/ep/Capa';
import spoiler01EpTl from './spoiler01/ep/timeline.json';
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
  <Composition id="FATOZONIA-01" component={FatoZonia01} durationInFrames={fatozonia01Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="FATOZONIA-02" component={FatoZonia02} durationInFrames={fatozonia02Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-PREVIA" component={Spoiler01} durationInFrames={spoiler01Tl.durationInFrames} fps={30} width={1920} height={1080} />
  <Composition id="SPOILER-01" component={Spoiler01Ep} durationInFrames={spoiler01EpTl.durationInFrames} fps={30} width={1920} height={1080} />
  <Composition id="SPOILER-01-CORTE1" component={Spoiler01Corte} defaultProps={{id: '1'}} durationInFrames={corteFrames('1')} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-CORTE2" component={Spoiler01Corte} defaultProps={{id: '2'}} durationInFrames={corteFrames('2')} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-CORTE3" component={Spoiler01Corte} defaultProps={{id: '3'}} durationInFrames={corteFrames('3')} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-CAPA" component={Spoiler01Capa} durationInFrames={1} fps={30} width={1920} height={1080} />
  <Composition id="SPOILER-05" component={Spoiler05Ep} durationInFrames={spoiler05EpFrames} fps={60} width={1920} height={1080} />
      <Composition id="SPOILER-05-CAPA-CORTE2" component={Spoiler05CapaCorte2} durationInFrames={1} fps={60} width={1080} height={1920} />
      <Composition id="SPOILER-05-CORTE1" component={Spoiler05Corte} defaultProps={{id: '1'}} durationInFrames={corte05Frames('1')} fps={60} width={1080} height={1920} />
      <Composition id="SPOILER-05-CORTE2" component={Spoiler05Corte} defaultProps={{id: '2'}} durationInFrames={corte05Frames('2')} fps={60} width={1080} height={1920} />
      <Composition id="SPOILER-05-CORTE3" component={Spoiler05Corte} defaultProps={{id: '3'}} durationInFrames={corte05Frames('3')} fps={60} width={1080} height={1920} />
      <Composition id="SPOILER-06-PREVIA" component={Spoiler06Previa} durationInFrames={spoiler06PreviaFrames} fps={60} width={1920} height={1080} />
      <Composition id="SPOILER-05-PREVIA" component={Spoiler05Previa} durationInFrames={spoiler05PreviaFrames} fps={60} width={1920} height={1080} />
      <Composition id="SPOILER-03-PREVIA" component={Spoiler03Previa} durationInFrames={spoiler03PreviaFrames} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-03" component={Spoiler03Ep} durationInFrames={spoiler03EpFrames} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02-PREVIA" component={Spoiler02Previa} durationInFrames={spoiler02PreviaFrames} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02" component={Spoiler02Ep} durationInFrames={spoiler02EpFrames} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02-CAPA" component={Spoiler02Capa} durationInFrames={1} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02-CORTE1" component={Spoiler02Corte} defaultProps={{id: '1'}} durationInFrames={corte02Frames('1')} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CORTE2" component={Spoiler02Corte} defaultProps={{id: '2'}} durationInFrames={corte02Frames('2')} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CORTE3" component={Spoiler02Corte} defaultProps={{id: '3'}} durationInFrames={corte02Frames('3')} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CAPA-CORTE1" component={Spoiler02CapaCorte} defaultProps={{id: '1'}} durationInFrames={1} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CAPA-CORTE2" component={Spoiler02CapaCorte} defaultProps={{id: '2'}} durationInFrames={1} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CAPA-CORTE3" component={Spoiler02CapaCorte} defaultProps={{id: '3'}} durationInFrames={1} fps={60} width={1080} height={1920} />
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
