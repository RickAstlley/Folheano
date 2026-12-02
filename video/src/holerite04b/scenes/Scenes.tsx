import React from 'react';
import {AbsoluteFill, Easing, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {EXPR, mixExpr} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {useMouth} from '../../components/LipSync';
import {SAFE} from '../../components/SafeZone';
import {C, sans, serif, serifItalic} from '../../theme';
import {ease, f, lin, shake} from '../../lib/anim';
import {D, M, T} from '../marks';
import {M as M3} from '../../holerite03a/marks';
import {OfficeScene} from '../../holerite01/three/Office3D';
import {CloseUp, HookText, K5Moura, K7Demissao} from '../../holerite03a/scenes/Scenes';

type P = {dur: number; start: number};

/** O EP03-A na tela: pedido de demissão já em cima da mesa. */
const Pedido: React.FC = () => (
  <Sequence from={-(f(M3.nome - M3.n4) + 20)} layout="none">
    <K7Demissao dur={f(M3.g2 - M3.n4)} start={M3.n4} />
  </Sequence>
);

/* ---------- 1. Gancho: o pedido de demissão e o carimbo NÃO ASSINEI ---------- */
export const L1Hook: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const at = f(3.55);
  const stamp = spring({frame: frame - at, fps, config: {damping: 8, stiffness: 260}});
  const sh = shake(frame, at, 12, 14);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px)`, filter: `brightness(${lin(frame, [f(D.hookTextEnd) - 8, f(D.hookTextEnd)], [0.4, 0.75])})`}}>
        <Pedido />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 760}}>
        <div style={{opacity: stamp, transform: `rotate(-10deg) scale(${2.4 - 1.4 * stamp})`, border: `10px solid ${C.pink}`, color: C.pink, fontFamily: sans, fontWeight: 800, fontSize: 96, padding: '10px 36px', borderRadius: 18, background: 'rgba(18,18,43,0.85)', letterSpacing: 4}}>NÃO ASSINEI</div>
      </AbsoluteFill>
      <HookText end={D.hookTextEnd} words={[{t: 'ELA MANDOU', br: true}, {t: 'EU ASSINAR MINHA', br: true}, {t: 'DEMISSÃO.', hi: true}]} />
    </AbsoluteFill>
  );
};

/* ---------- 2. Anteriormente (cenas do EP03-A) ---------- */
export const L2Recap: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const half = Math.round(dur * 0.45);
  const flash = lin(frame, [half - 3, half, half + 4], [0, 0.7, 0]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'sepia(0.4) saturate(0.65) brightness(0.92) contrast(1.05)'}}>
        <Sequence durationInFrames={half} layout="none">
          <Sequence from={-f(M3.tela - M3.n3)} layout="none">
            <K5Moura dur={f(M3.g1 - M3.n3)} start={M3.n3} />
          </Sequence>
        </Sequence>
        <Sequence from={half} layout="none">
          <Pedido />
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,15,0.85) 0%, rgba(5,5,15,0) 22%)'}} />
      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top - 60}}>
        <div style={{fontFamily: sans, fontWeight: 800, fontSize: 46, letterSpacing: 10, color: C.navy, background: C.cream, padding: '12px 30px', borderRadius: 12}}>ANTERIORMENTE</div>
        <div style={{marginTop: 14, fontFamily: sans, fontWeight: 600, fontSize: 32, letterSpacing: 6, color: C.cream, opacity: 0.85}}>O HOLERITE · EP. 03</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Metade do pedido de demissão, com borda rasgada. */
const Half: React.FC<{side: -1 | 1; t: number}> = ({side, t}) => {
  const jag = 'polygon(0 0, 52% 0, 47% 8%, 54% 17%, 46% 27%, 53% 38%, 45% 49%, 54% 60%, 47% 71%, 53% 82%, 46% 92%, 51% 100%, 0 100%)';
  const jagR = 'polygon(52% 0, 100% 0, 100% 100%, 51% 100%, 46% 92%, 53% 82%, 47% 71%, 54% 60%, 45% 49%, 53% 38%, 46% 27%, 54% 17%, 47% 8%)';
  return (
    <div style={{position: 'absolute', left: 170, top: 330, width: 740, height: 980, clipPath: side < 0 ? jag : jagR, transform: `translate(${side * t * 260}px, ${t * t * 900}px) rotate(${side * t * 28}deg)`, transformOrigin: '50% 0%'}}>
      <div style={{width: '100%', height: '100%', background: '#F7F3EA', borderRadius: 10, padding: 56, boxSizing: 'border-box', fontFamily: sans}}>
        <div style={{fontFamily: serif, fontWeight: 700, fontSize: 52, color: '#111', textAlign: 'center'}}>PEDIDO DE DEMISSÃO</div>
        <div style={{fontSize: 30, color: '#333', marginTop: 50}}>Eu,</div>
        <div style={{width: 460, height: 46, marginTop: 12, background: '#1A1A1A', borderRadius: 6}} />
        <div style={{fontSize: 30, color: '#333', marginTop: 26, lineHeight: 1.6}}>venho, por livre e espontânea vontade, pedir meu desligamento da empresa a partir desta data.</div>
        <div style={{marginTop: 120, borderTop: '3px solid #333', width: 380, paddingTop: 10, fontSize: 24, color: '#555'}}>Assinatura</div>
      </div>
    </div>
  );
};

/* ---------- 3. Abertura B: de volta à sala da Moura ---------- */
export const L3AberturaB: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  const badge = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 150}});
  const badgeOut = lin(frame, [70, 82], [1, 0]);
  const Badge = (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 30, opacity: badgeOut}}>
      <div style={{transform: `scale(${badge})`, display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(16,22,48,0.85)', border: `4px solid ${C.pink}`, borderRadius: 28, padding: '20px 32px'}}>
        <span style={{fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.cream, letterSpacing: 2}}>VOCÊS ESCOLHERAM</span>
        <span style={{width: 90, height: 90, borderRadius: 45, background: C.pink, color: C.navy, fontFamily: serif, fontWeight: 700, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>B</span>
      </div>
    </AbsoluteFill>
  );
  if (frame >= r(M.rasguei)) {
    const t = ease(frame, [r(M.rasguei) + 10, r(M.rasguei) + 40], [0, 1], Easing.in(Easing.quad));
    const sh = shake(frame, r(M.rasguei) + 10, 10, 10);
    return (
      <AbsoluteFill style={{background: '#3A241C'}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(255,230,200,0.25), rgba(0,0,0,0.65) 80%)'}} />
        <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${1.02 + (frame - r(M.rasguei)) * 0.002})`}}>
          <Half side={-1} t={t} />
          <Half side={1} t={t} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  if (frame >= r(M.sala)) {
    return (
      <Sequence from={r(M.sala)} layout="none">
        <K5Moura dur={f(M3.g1 - M3.n3)} start={M3.n3} />
      </Sequence>
    );
  }
  // o papel sem assinatura
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'brightness(0.55) saturate(0.8)', transform: `scale(${1 + frame * 0.0015})`}}>
        <Pedido />
      </AbsoluteFill>
      {Badge}
    </AbsoluteFill>
  );
};

/* ---------- 4. "Você acabou de demitir a sua amiga." ---------- */
export const L4Moura: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const m = useMouth('holerite04b/g1.mp3', frame, 0);
  return <CloseUp who="gerente" id="l4g" expr={{...EXPR.serious, smile: 0.15, eyeOpen: 0.75}} look={{x: 0, y: 0}} mouth={m} zoom={1.02 + frame * 0.002} light="#7A2E3E" />;
};

/* ---------- 5. A mesa vazia da Paula ---------- */
export const L5Mesa: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  if (frame < r(M.mesa)) {
    const sh = shake(frame % 9, 0, 9, 4);
    return (
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px)`}}>
        <CloseUp who="nar2" id="l5n" expr={mixExpr(EXPR.tense, EXPR.worried, 0.5)} look={{x: -0.3, y: 0.1}} zoom={1.04 + frame * 0.002} />
      </AbsoluteFill>
    );
  }
  const z = ease(frame, [r(M.mesa), r(M.bilhete) + 30], [1, 1.45]);
  const cracha = spring({frame: frame - r(M.cracha), fps, config: {damping: 12, stiffness: 160}});
  const bil = spring({frame: frame - r(M.bilhete), fps, config: {damping: 12, stiffness: 160}});
  return (
    <AbsoluteFill style={{background: '#1C1F2E'}}>
      <AbsoluteFill style={{transform: `scale(${z}) translateY(-300px)`, transformOrigin: '45% 45%'}}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#232638" />
          <rect x={60} y={300} width={960} height={600} fill="#3A4560" opacity={0.5} />
          {/* cadeira vazia */}
          <rect x={380} y={760} width={320} height={380} rx={40} fill="#2C2F3F" />
          <rect x={410} y={1090} width={260} height={60} rx={20} fill="#34384A" />
          {/* monitor desligado */}
          <rect x={150} y={900} width={330} height={220} rx={12} fill="#0B0C12" stroke="#22232C" strokeWidth={14} />
          <rect x={300} y={1120} width={30} height={60} fill="#22232C" />
          {/* caixa de papelão com as coisas dela */}
          <rect x={690} y={1000} width={260} height={180} fill="#B8875A" />
          <path d="M 690 1000 L 820 960 L 950 1000" fill="#9C6F45" />
          <text x={820} y={1100} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={28} fill="#6E4A2C">PAULA</text>
          {/* mesa */}
          <rect x={40} y={1180} width={1000} height={36} rx={10} fill="#E9E4DA" />
          <rect x={40} y={1216} width={1000} height={520} fill="#C9C2B4" />
        </svg>
        {/* crachá */}
        <div style={{position: 'absolute', left: 360, top: 1110, width: 150, height: 200, background: '#F7F3EA', borderRadius: 14, transform: 'rotate(-8deg) scale(0.42)', transformOrigin: 'top left', boxShadow: cracha ? `0 0 0 ${10 * cracha}px rgba(255,201,60,0.8)` : 'none'}}>
          <div style={{height: 50, background: '#1E3A5F', borderRadius: '14px 14px 0 0'}} />
          <div style={{width: 70, height: 70, borderRadius: 35, background: '#D9A47E', margin: '10px auto'}} />
          <div style={{fontFamily: sans, fontWeight: 800, fontSize: 18, textAlign: 'center'}}>PAULA R.</div>
        </div>
        {/* bilhete dobrado */}
        <div style={{position: 'absolute', left: 560, top: 1140, width: 120, height: 70, background: '#FFF6C9', transform: 'rotate(6deg)', boxShadow: bil ? `0 0 0 ${8 * bil}px rgba(255,79,139,0.75)` : 'none'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 6. O bilhete da Paula (na voz dela) ---------- */
const NOTE = ['Amiga, não se culpa.', 'Eu pedi demissão antes dela me mandar embora.', 'Agora ela não tem mais nada contra você.', 'Vai até o fim.'];
export const L6Bilhete: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const m = useMouth('holerite04b/p1.mp3', frame, 0);
  const starts = ['Amiga', 'Eu', 'Agora', 'Vai'].map((w) => T.words.find((x) => x.start >= start && x.text.startsWith(w))!.start);
  return (
    <CloseUp who="paula" id="l6p" expr={{...EXPR.sad, eyeOpen: 0.6, smile: -0.5}} look={{x: 0.1, y: 0.3}} mouth={m} tears={0.9} zoom={1.06 + frame * 0.0015} light="#4E6280">
      <AbsoluteFill style={{background: 'rgba(10,12,30,0.35)'}} />
      <div style={{position: 'absolute', left: 150, top: 1370, width: 780, padding: '30px 40px', background: '#FFF6C9', transform: 'rotate(-2deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', boxSizing: 'border-box'}}>
        {NOTE.map((l, i) => (
          <div key={l} style={{fontFamily: serifItalic, fontStyle: 'italic', fontSize: 40, color: '#1B2A6B', lineHeight: 1.3, opacity: lin(frame, [f(starts[i] - start), f(starts[i] - start) + 8], [0, 1])}}>{l}</div>
        ))}
        <div style={{fontFamily: serifItalic, fontStyle: 'italic', fontSize: 40, color: '#1B2A6B', textAlign: 'right', marginTop: 8, opacity: lin(frame, [f(starts[3] - start) + 20, f(starts[3] - start) + 30], [0, 1])}}>— Paula</div>
      </div>
    </CloseUp>
  );
};

/** Celular recebendo/atendendo a ligação de um número desconhecido. */
export const Phone: React.FC<{talking?: number; secs?: number; buzz?: number; name?: string}> = ({talking, secs = 0, buzz = 0, name}) => (
  <div style={{position: 'absolute', left: 540 - 300, top: 380, width: 600, height: 1150, borderRadius: 70, background: '#111118', border: '14px solid #22232F', transform: `translateX(${buzz}px) rotate(${buzz * 0.2}deg)`, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #2A2F45, #0F1220)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: sans, color: C.cream}}>
      <div style={{width: 170, height: 170, borderRadius: 85, background: '#3A3F55', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100, fontWeight: 700, color: '#8A90A8'}}>{name ? name[0] : '?'}</div>
      <div style={{fontSize: 48, fontWeight: 700, marginTop: 30}}>{name ?? 'Número desconhecido'}</div>
      <div style={{fontSize: 34, opacity: 0.7, marginTop: 10}}>{talking === undefined ? 'chamando…' : `00:${String(Math.floor(secs)).padStart(2, '0')}`}</div>
    </div>
    {talking !== undefined && (
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, height: 200, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12}}>
        {Array.from({length: 9}).map((_, i) => (
          <div key={i} style={{width: 20, height: 20 + talking * 160 * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.7 + secs * 9))), borderRadius: 10, background: C.teal}} />
        ))}
      </div>
    )}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 120, display: 'flex', justifyContent: 'space-around'}}>
      {talking === undefined && <div style={{width: 130, height: 130, borderRadius: 65, background: '#E5484D'}} />}
      <div style={{width: 130, height: 130, borderRadius: 65, background: talking === undefined ? '#30A46C' : '#E5484D'}} />
    </div>
  </div>
);

/* ---------- 7. A Paula pediu demissão por mim / o celular vibra ---------- */
export const L7Celular: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  if (frame >= r(M.celular)) {
    const c = frame - r(M.celular);
    const buzz = Math.sin(c * 3) * 10 * (c % 30 < 18 ? 1 : 0);
    return (
      <AbsoluteFill style={{background: '#0C0E18'}}>
        <AbsoluteFill style={{transform: `scale(${1 + c * 0.0015})`}}>
          <Phone buzz={buzz} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  return <CloseUp who="nar2" id="l7n" expr={mixExpr(EXPR.sad, {...EXPR.sad, eyeOpen: 0.5}, lin(frame, [0, 30], [0, 1]))} look={{x: 0, y: 0.5}} tears={lin(frame, [10, 35], [0, 1])} zoom={1.05 + frame * 0.002} />;
};

/* ---------- 8. O diretor na linha ---------- */
export const L8Diretor: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const m = useMouth('holerite04b/d1.mp3', frame, 0);
  return (
    <AbsoluteFill style={{background: '#0C0E18'}}>
      <AbsoluteFill style={{transform: `scale(${1.05 + frame * 0.0012})`}}>
        <Phone talking={Math.min(1, m * 4)} secs={frame / 30} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 9. O chefe da Moura ---------- */
export const L9Chefe: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = (s: number) => f(s - start);
  if (frame >= r(M.calar) - 30) {
    const c = frame - (r(M.calar) - 30);
    return <CloseUp who="nar2" id="l9n" expr={mixExpr(EXPR.worried, EXPR.tense, lin(c, [0, 20], [0, 1]))} look={{x: -0.4 + Math.sin(c / 14) * 0.3, y: 0.1}} zoom={1.04 + c * 0.002} />;
  }
  const a = spring({frame, fps, config: {damping: 13, stiffness: 150}});
  const b = spring({frame: frame - 26, fps, config: {damping: 13, stiffness: 150}});
  const box = (title: string, name: string, p: number, color: string) => (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * 40}px)`, width: 560, padding: '26px 30px', borderRadius: 24, background: 'rgba(255,246,234,0.08)', border: `4px solid ${color}`, textAlign: 'center', fontFamily: sans, color: C.cream}}>
      <div style={{fontSize: 30, letterSpacing: 4, opacity: 0.8}}>{title}</div>
      <div style={{fontSize: 52, fontWeight: 800}}>{name}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#12122B', alignItems: 'center', paddingTop: 330}}>
      {box('DIRETOR', 'Ricardo', a, C.yellow)}
      <div style={{width: 6, height: 90 * b, background: C.cream, opacity: 0.6}} />
      {box('GERENTE', 'R. Moura', b, C.pink)}
    </AbsoluteFill>
  );
};

/* ---------- 10. Escritório vazio (3D) ---------- */
export const L10Decidir: React.FC<P> = ({dur, start}) => {
  const frame = useCurrentFrame();
  const dimAt = f(M.decidirEnd - start) - 4;
  return (
    <AbsoluteFill style={{background: '#0D0E18'}}>
      <ThreeCanvas width={1080} height={1920} camera={{fov: 42, position: [0, 1.7, 3.6]}} gl={{antialias: true}}>
        <OfficeScene dur={dur} dimAt={dimAt} />
      </ThreeCanvas>
      <AbsoluteFill style={{background: '#05050F', opacity: lin(frame, [dimAt, dur - 1], [0, 1])}} />
    </AbsoluteFill>
  );
};

/* ---------- 11. Dilema ---------- */
const at = (txt: string, after: number) => T.words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt)!.start;
export const L11Dilema: React.FC<P> = ({start}) => (
  <Dilema label="O HOLERITE · EP. 04" a="Vou no estacionamento." b="Não vou e levo tudo pra justiça." aT={f(at('A', start) - start)} bT={f(at('B', start) - start)} cT={f(at('Comenta', start) - start)} />
);
