import {Spoiler03Previa, previaFrames as spoiler03PreviaFrames} from './spoiler03/Previa';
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
  <Composition id="HOLERITE-EP02-A" component={Holerite02A} durationInFrames={holerite02aTl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="FATOZONIA-01" component={FatoZonia01} durationInFrames={fatozonia01Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="FATOZONIA-02" component={FatoZonia02} durationInFrames={fatozonia02Tl.durationInFrames} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-PREVIA" component={Spoiler01} durationInFrames={spoiler01Tl.durationInFrames} fps={30} width={1920} height={1080} />
  <Composition id="SPOILER-01" component={Spoiler01Ep} durationInFrames={spoiler01EpTl.durationInFrames} fps={30} width={1920} height={1080} />
  <Composition id="SPOILER-01-CORTE1" component={Spoiler01Corte} defaultProps={{id: '1'}} durationInFrames={corteFrames('1')} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-CORTE2" component={Spoiler01Corte} defaultProps={{id: '2'}} durationInFrames={corteFrames('2')} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-CORTE3" component={Spoiler01Corte} defaultProps={{id: '3'}} durationInFrames={corteFrames('3')} fps={30} width={1080} height={1920} />
  <Composition id="SPOILER-01-CAPA" component={Spoiler01Capa} durationInFrames={1} fps={30} width={1920} height={1080} />
  <Composition id="SPOILER-03-PREVIA" component={Spoiler03Previa} durationInFrames={spoiler03PreviaFrames} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02-PREVIA" component={Spoiler02Previa} durationInFrames={spoiler02PreviaFrames} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02" component={Spoiler02Ep} durationInFrames={spoiler02EpFrames} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02-CAPA" component={Spoiler02Capa} durationInFrames={1} fps={60} width={1920} height={1080} />
  <Composition id="SPOILER-02-CORTE1" component={Spoiler02Corte} defaultProps={{id: '1'}} durationInFrames={corte02Frames('1')} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CORTE2" component={Spoiler02Corte} defaultProps={{id: '2'}} durationInFrames={corte02Frames('2')} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CORTE3" component={Spoiler02Corte} defaultProps={{id: '3'}} durationInFrames={corte02Frames('3')} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CAPA-CORTE1" component={Spoiler02CapaCorte} defaultProps={{id: '1'}} durationInFrames={1} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CAPA-CORTE2" component={Spoiler02CapaCorte} defaultProps={{id: '2'}} durationInFrames={1} fps={60} width={1080} height={1920} />
  <Composition id="SPOILER-02-CAPA-CORTE3" component={Spoiler02CapaCorte} defaultProps={{id: '3'}} durationInFrames={1} fps={60} width={1080} height={1920} />
  </>
);
