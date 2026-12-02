import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layer} from '../../components/Parallax';
import {EXPR, Expr, Head, Person, Who, mixExpr, useBlink} from '../../components/Characters';
import {Dilema} from '../../components/Dilema';
import {SAFE} from '../../components/SafeZone';
import {C, sans, serif} from '../../theme';
import {ease, f, lin, rand, shake} from '../../lib/anim';
import {useMouth} from '../../components/LipSync';
import {M} from '../marks';

type P = {dur: number; start: number};

/** Boca seguindo o volume da fala gravada (public/faltam01/<id>.mp3). `start` = início da cena em segundos. */
const useVoiceMouth = (id: keyof typeof M, start: number) => {
  const frame = useCurrentFrame();
  return useMouth(`faltam01/${id}.mp3`, frame, f(M[id] - start), f(M[`${id}End` as keyof typeof M] - start));
};

/** Corte seco com "punch-in": a escala pula (sem transição) nos frames dados. */
const punch = (frame: number, cuts: number[], step = 0.12) => 1 + cuts.filter((c) => frame >= c).length * step;

/* ---------- Close de rosto ---------- */
const CloseUp: React.FC<{who: Who; expr: Expr; look?: {x: number; y: number}; mouth?: number; tears?: number; light?: string; under?: string; zoom?: number; ox?: number; oy?: number; id: string; veil?: boolean}> = ({
  who,
  expr,
  look = {x: 0, y: 0},
  mouth = 0,
  tears = 0,
  light = '#5A6E90',
  under,
  zoom = 1,
  ox = 0,
  oy = 0,
  id,
  veil,
}) => {
  const frame = useCurrentFrame();
  const blink = useBlink(who === 'carol' ? 5 : who === 'caio' ? 2 : 8);
  const drop = (frame % 40) / 40;
  const cloth = ({noiva: '#E9E2D6', caio: '#3D5A80', carol: '#C46B8A'} as Record<string, string>)[who] ?? '#555';
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 22%, ${light} 0%, #141522 75%)`}}>
      <AbsoluteFill style={{transform: `translate(${ox}px, ${oy}px) scale(${zoom})`}}>
        <svg width={1080} height={1920}>
          {veil && <path d="M 540 420 C 200 520 100 1200 60 1920 L 1020 1920 C 980 1200 880 520 540 420 Z" fill="#FFFFFF" opacity={0.18} />}
          <path d="M 120 1920 C 120 1440 330 1290 540 1290 C 750 1290 960 1440 960 1920 Z" fill={cloth} />
          <g transform="translate(540 820) scale(2.6)">
            <Head who={who} expr={{...expr, mouthOpen: Math.max(expr.mouthOpen, mouth)}} look={look} blink={blink} id={id} light={0.5} />
            {tears > 0 && (
              <g opacity={tears}>
                {[-44, 44].map((x) => (
                  <g key={x}>
                    <path d={`M ${x - 6} 14 Q ${x - 12} 50 ${x - 8} 86`} stroke="#BFE3FF" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />
                    <ellipse cx={x - 9} cy={18 + drop * 70} rx={5} ry={7} fill="#DFF2FF" />
                  </g>
                ))}
              </g>
            )}
          </g>
        </svg>
      </AbsoluteFill>
      {under && <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 95%, ${under}, rgba(0,0,0,0) 70%)`, mixBlendMode: 'screen'}} />}
    </AbsoluteFill>
  );
};

/* ---------- Celular (interface genérica de mensagens) ---------- */
type Msg = {text?: string; deleted?: boolean; photo?: boolean; at: number; time?: string};

/** A foto do número desconhecido: o Caio dormindo e, no canto, uma mecha ruiva com um brinco de pérola. */
const Photo: React.FC = () => (
  <svg width={560} height={560} viewBox="0 0 560 560" style={{display: 'block', borderRadius: 24}}>
    <rect width={560} height={560} fill="#2B2F3F" />
    <rect y={330} width={560} height={230} fill="#D9D4CA" />
    <ellipse cx={250} cy={330} rx={210} ry={70} fill="#F1EDE6" />
    <g transform="translate(250 300) rotate(-78) scale(0.95)">
      <Head who="caio" expr={{...EXPR.neutral, eyeOpen: 0.04, smile: 0.15}} id="foto-caio" light={0.3} />
    </g>
    <path d="M 0 440 Q 200 400 330 470 L 330 560 L 0 560 Z" fill="#8FA3BF" opacity={0.85} />
    {/* o detalhe: mecha ruiva e brinco de pérola cortados pela borda */}
    <path d="M 470 380 C 520 360 580 380 560 560 L 470 560 C 500 480 450 430 470 380 Z" fill="#8C4A2A" />
    <path d="M 506 430 L 506 466" stroke="#D9B45A" strokeWidth={5} />
    <ellipse cx={506} cy={488} rx={17} ry={22} fill="#F6F1E6" stroke="#CFC4AE" strokeWidth={3} />
    <circle cx={501} cy={480} r={5} fill="#FFFFFF" />
    <rect width={560} height={560} fill="#1A2440" opacity={0.18} />
  </svg>
);

const Bubble: React.FC<{m: Msg; frame: number}> = ({m, frame}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - m.at, fps, config: {damping: 11, stiffness: 220}});
  if (frame < m.at) return null;
  return (
    <div style={{alignSelf: 'flex-start', maxWidth: 600, background: '#262B36', color: m.deleted ? '#9AA3B2' : '#F4F1EA', borderRadius: '8px 34px 34px 34px', padding: m.photo ? 10 : '22px 28px', fontFamily: sans, fontSize: 40, fontWeight: 500, lineHeight: 1.2, fontStyle: m.deleted ? 'italic' : 'normal', transform: `scale(${0.6 + 0.4 * s})`, transformOrigin: '0% 0%', opacity: s, boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>
      {m.photo && <Photo />}
      {m.deleted ? '⊘ Esta mensagem foi apagada' : m.text && <div style={{padding: m.photo ? '14px 16px 6px' : 0}}>{m.text}</div>}
      <div style={{textAlign: 'right', fontSize: 24, color: '#8A93A3', marginTop: 4, paddingRight: m.photo ? 12 : 0}}>{m.time ?? '02:07'}</div>
    </div>
  );
};

const Phone: React.FC<{name: string; sub?: string; msgs?: Msg[]; typing?: [number, number]; battery?: number; off?: number; buzz?: number; children?: React.ReactNode; zoom?: number; clock?: string}> = ({
  name,
  sub,
  msgs = [],
  typing,
  battery,
  off,
  buzz = -99,
  children,
  zoom = 1,
  clock = '02:07',
}) => {
  const frame = useCurrentFrame();
  const bz = frame - buzz >= 0 && frame - buzz < 24 ? Math.sin(frame * 3) * 12 * (1 - (frame - buzz) / 24) : 0;
  const isTyping = typing && frame >= typing[0] && frame < typing[1];
  const offP = off === undefined ? 0 : lin(frame, [off, off + 3], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#07080E', transform: `scale(${zoom})`}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(70,110,200,0.25), rgba(0,0,0,0) 65%)'}} />
      <div style={{position: 'absolute', left: 150, top: 290, width: 780, height: 1560, borderRadius: 90, background: '#0E1118', border: '16px solid #1F222C', overflow: 'hidden', transform: `translateX(${bz}px) rotate(${bz * 0.15}deg)`, boxShadow: '0 40px 120px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'absolute', inset: 0, background: '#11151E'}} />
        <div style={{position: 'absolute', top: 26, left: 50, right: 50, display: 'flex', justifyContent: 'space-between', fontFamily: sans, fontWeight: 600, fontSize: 30, color: '#E8E4DC'}}>
          <span>{clock}</span>
          <span style={{color: battery !== undefined && battery <= 5 ? '#FF4E4E' : '#E8E4DC'}}>{battery ?? 34}% ▮</span>
        </div>
        <div style={{position: 'absolute', top: 90, left: 0, right: 0, height: 130, background: '#1A1F2A', display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px'}}>
          <span style={{fontFamily: sans, fontSize: 44, color: '#9AA3B2'}}>‹</span>
          <div style={{width: 80, height: 80, borderRadius: 40, background: '#3A4256', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontFamily: sans, color: C.cream}}>{name.includes('Beto') ? '🔧' : '?'}</div>
          <div>
            <div style={{fontFamily: sans, fontWeight: 700, fontSize: 38, color: '#F4F1EA'}}>{name}</div>
            <div style={{fontFamily: sans, fontSize: 26, color: isTyping ? '#5BD69A' : '#8A93A3'}}>{isTyping ? 'digitando…' : sub ?? 'online'}</div>
          </div>
        </div>
        <div style={{position: 'absolute', top: 270, left: 34, right: 34, display: 'flex', flexDirection: 'column', gap: 24}}>
          {msgs.map((m, i) => (
            <Bubble key={i} m={m} frame={frame} />
          ))}
          {isTyping && (
            <div style={{alignSelf: 'flex-start', background: '#262B36', borderRadius: 34, padding: '24px 30px', display: 'flex', gap: 12}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: '#9AA3B2', opacity: 0.35 + 0.65 * Math.max(0, Math.sin(frame / 4 - i))}} />
              ))}
            </div>
          )}
        </div>
        {children}
        {offP > 0 && <div style={{position: 'absolute', inset: 0, background: '#000', opacity: offP}} />}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Quarto escuro ---------- */
const Bedroom: React.FC<{cam: {zoom: number; x: number; y: number}; glow: number}> = ({cam, glow}) => (
  <>
    <Layer cam={cam} depth={0}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#0D1020" />
        <rect x={640} y={260} width={300} height={420} fill="#0A1030" stroke="#1E2440" strokeWidth={14} />
        <circle cx={820} cy={360} r={26} fill="#D8D6E8" opacity={0.6} />
        {/* o vestido na capa, pendurado na porta */}
        <rect x={110} y={200} width={20} height={1100} fill="#151A2C" />
        <path d="M 230 300 L 300 300 L 420 1250 L 110 1250 Z" fill="#E9E5DD" opacity={0.16} />
      </svg>
    </Layer>
    <Layer cam={cam} depth={0.5}>
      <svg width={1080} height={1920}>
        <rect x={60} y={1180} width={1000} height={740} rx={40} fill="#1C2236" />
        <ellipse cx={420} cy={1210} rx={260} ry={70} fill="#2A3048" />
        <g transform="translate(400 1170) rotate(-80) scale(1.05)">
          <Head who="caio" expr={{...EXPR.neutral, eyeOpen: 0.04}} id="bed-caio" light={0.2} />
        </g>
        <path d="M 60 1290 Q 500 1220 1060 1300 L 1060 1920 L 60 1920 Z" fill="#283554" />
        <rect x={800} y={1060} width={240} height={420} fill="#151826" />
        <rect x={870} y={1030} width={110} height={34} rx={8} fill={glow > 0.05 ? '#9FC0FF' : '#20242F'} opacity={0.4 + glow * 0.6} />
      </svg>
    </Layer>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 30% 22% at 85% 54%, rgba(130,170,255,${0.55 * glow}), rgba(0,0,0,0) 70%)`, mixBlendMode: 'screen'}} />
  </>
);

/* ---------- 1. Gancho ---------- */
export const F1Hook: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const glow = frame > 8 ? 0.6 + 0.4 * Math.sin(frame / 3) : 0;
  const cam = {zoom: ease(frame, [0, dur], [1.05, 1.25]), x: 60, y: 120};
  const s1 = spring({frame, fps, config: {damping: 12, stiffness: 200}});
  const s2 = spring({frame: frame - 10, fps, config: {damping: 9, stiffness: 240}});
  return (
    <AbsoluteFill>
      <Bedroom cam={cam} glow={glow} />
      <div style={{position: 'absolute', left: SAFE.left - 40, width: SAFE.right - SAFE.left + 80, top: SAFE.top + 70, textAlign: 'center', fontFamily: sans, color: C.cream, textShadow: '0 8px 30px rgba(0,0,0,0.9)'}}>
        <div style={{fontWeight: 800, fontSize: 92, letterSpacing: -2, transform: `scale(${0.8 + 0.2 * s1})`, opacity: s1}}>FALTAM</div>
        <div style={{display: 'inline-block', marginTop: 6, background: C.pink, color: C.cream, fontFamily: serif, fontWeight: 700, fontSize: 200, lineHeight: 1, padding: '6px 40px 18px', borderRadius: 18, transform: `scale(${2 - s2}) rotate(${(1 - s2) * -8}deg)`, opacity: Math.min(1, s2 * 1.5)}}>9 DIAS</div>
        <div style={{marginTop: 18, fontWeight: 700, fontSize: 60, opacity: s2}}>pro meu casamento.</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. O celular acende ---------- */
export const F2Acendeu: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const cut = f(M.acendeu + 0.9 - start);
  const glow = frame >= cut - 10 ? 0.6 + 0.4 * Math.sin(frame / 2.5) : 0;
  if (frame < cut) return <Bedroom cam={{zoom: 1.0 + frame * 0.002, x: 0, y: 0}} glow={glow} />;
  // corte seco: close no criado-mudo, celular vibrando
  const b = frame - cut;
  const bz = Math.sin(frame * 3.2) * 8;
  return (
    <AbsoluteFill style={{background: '#0B0D18'}}>
      <AbsoluteFill style={{transform: `scale(${1.05 + b * 0.004})`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1100, bottom: 0, background: '#191C2A'}} />
        <div style={{position: 'absolute', left: 300, top: 560, width: 480, height: 900, borderRadius: 60, background: '#0E1118', border: '12px solid #1F222C', transform: `perspective(1400px) rotateX(48deg) translateX(${bz}px)`, boxShadow: '0 0 160px rgba(120,160,255,0.45)'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 48, background: 'linear-gradient(180deg,#22345E,#101A36)'}} />
          <div style={{position: 'absolute', left: 30, right: 30, top: 240, height: 150, borderRadius: 30, background: 'rgba(244,241,234,0.9)'}} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. A notificação ---------- */
export const F3Beto: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const b = frame - f(M.beto - start);
  if (b < 0) return <AbsoluteFill style={{background: '#000'}} />;
  const s = spring({frame: b, fps, config: {damping: 9, stiffness: 260}});
  const sh = shake(b, 0, 14, 22);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#1B2C5E,#0A1230)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: sans, fontWeight: 300, fontSize: 200, color: 'rgba(244,241,234,0.85)'}}>02:07</div>
      <div style={{position: 'absolute', left: SAFE.left - 60, right: 1080 - SAFE.right - 60, top: 660, background: '#F7F3EA', borderRadius: 44, padding: '34px 40px', transform: `translate(${sh.x}px, ${sh.y + (1 - s) * -300}px) scale(${1 + b * 0.0012})`, fontFamily: sans, boxShadow: '0 30px 90px rgba(0,0,0,0.6)'}}>
        <div style={{fontWeight: 700, fontSize: 30, color: '#6A6458'}}>MENSAGENS · agora</div>
        <div style={{fontWeight: 800, fontSize: 52, color: '#111', marginTop: 8}}>Oficina do Beto 🔧</div>
        <div style={{fontWeight: 600, fontSize: 54, color: '#111', marginTop: 10, lineHeight: 1.15}}>Ela ainda não desconfia?</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. "O Caio nem tem carro" ---------- */
export const F4Carro: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const cut = f(M.carro + 1.5 - start);
  const lift = lin(frame, [cut, cut + 6], [0, 1]);
  return <CloseUp who="noiva" id="f4" expr={mixExpr(EXPR.serious, {...EXPR.serious, browRaise: 0.6, browAngle: -0.8}, lift)} look={{x: 0, y: 0.5}} light="#24345E" under="rgba(120,160,255,0.55)" zoom={punch(frame, [cut], 0.18)} />;
};

/* ---------- 5. Título ---------- */
export const F5Titulo: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const g = frame < 6 || (frame > 18 && frame < 22);
  return (
    <AbsoluteFill style={{background: '#05050F', alignItems: 'center', justifyContent: 'center'}}>
      {([[C.teal, -14], [C.pink, 14], [C.cream, 0]] as [string, number][]).map(([col, dx], i) => (
        <div key={i} style={{position: 'absolute', textAlign: 'center', transform: `translateX(${g ? dx * (1 + rand(frame + i)) : 0}px)`, mixBlendMode: i < 2 ? 'screen' : 'normal', opacity: i < 2 && !g ? 0 : 1}}>
          <div style={{fontFamily: serif, fontWeight: 700, fontSize: 150, color: col, lineHeight: 1}}>Faltam</div>
          <div style={{fontFamily: serif, fontWeight: 700, fontSize: 230, color: col, lineHeight: 0.9}}>9 dias</div>
        </div>
      ))}
      <div style={{position: 'absolute', top: 1260, fontFamily: sans, fontWeight: 600, fontSize: 34, letterSpacing: 10, color: C.yellow, opacity: lin(frame, [4, 8], [0, 1])}}>EPISÓDIO 01</div>
      <div style={{position: 'absolute', top: 1320, fontFamily: sans, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: 'rgba(255,246,234,0.6)', opacity: lin(frame, [4, 8], [0, 1])}}>história fictícia</div>
      {g && <AbsoluteFill style={{background: `linear-gradient(180deg, transparent ${30 + rand(frame) * 30}%, rgba(255,78,114,0.35) 0, rgba(255,78,114,0.35) ${62 + rand(frame) * 20}%, transparent 0)`}} />}
      {frame >= dur - 2 && <AbsoluteFill style={{background: '#000'}} />}
    </AbsoluteFill>
  );
};

/* ---------- 6. A senha ---------- */
export const F6Senha: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const dataAt = f(M.senha + 1.2 - start);
  const digits = '1312';
  const typed = Math.max(0, Math.min(4, Math.floor((frame - dataAt) / 7) + 1));
  const unlocked = frame >= dataAt + 34;
  if (frame < dataAt) return <CloseUp who="noiva" id="f6" expr={EXPR.tense} look={{x: 0, y: 0.6}} light="#24345E" under="rgba(120,160,255,0.55)" zoom={1.25} oy={120} />;
  return (
    <AbsoluteFill style={{background: unlocked ? '#11151E' : 'linear-gradient(180deg,#1B2C5E,#0A1230)'}}>
      <div style={{position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 44, color: C.cream}}>{unlocked ? 'Desbloqueado' : 'Digite a senha'}</div>
      <div style={{position: 'absolute', top: 430, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 40}}>
        {digits.split('').map((d, i) => (
          <div key={i} style={{width: 110, height: 140, borderRadius: 24, border: `4px solid ${i < typed ? C.yellow : 'rgba(255,246,234,0.4)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: serif, fontWeight: 700, fontSize: 96, color: C.yellow}}>
            {i < typed ? d : ''}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 630, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.pink, opacity: lin(frame, [dataAt + 28, dataAt + 34], [0, 1])}}>13/12 · o dia do casamento</div>
    </AbsoluteFill>
  );
};

/* ---------- 7 a 10. A conversa: apagada, digitando, mensagem nova, bateria ---------- */
export const F7Conversa: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const typingFrom = r(M.digitando + 0.4);
  const faceA = r(M.digitando + 1.25);
  const faceB = faceA + 22;
  const msg2 = r(M.msg2);
  const bat = r(M.bateria);
  const off = bat + 30;
  if (frame >= faceA && frame < faceB) {
    return <CloseUp who="noiva" id="f7" expr={{...EXPR.shock, mouthOpen: 0.2}} look={{x: 0, y: 0.6}} light="#24345E" under="rgba(120,160,255,0.6)" zoom={1.35} oy={160} />;
  }
  if (frame >= off + 4) {
    // tela preta: o reflexo dela no vidro
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <AbsoluteFill style={{opacity: lin(frame, [off + 10, off + 30], [0, 0.22]), filter: 'grayscale(1) blur(2px)'}}>
          <CloseUp who="noiva" id="f7r" expr={EXPR.tense} zoom={1.1} light="#333" />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const zoom = punch(frame, [r(M.digitando), msg2], 0.07) * (frame >= bat ? 1.15 : 1);
  return (
    <Phone
      name="Oficina do Beto"
      sub="visto por último hoje"
      msgs={[
        {deleted: true, at: 4},
        {text: 'Apaga tudo. No sábado ela não pode saber de nada.', at: msg2},
      ]}
      typing={[typingFrom, msg2]}
      battery={frame >= bat ? 1 : frame >= msg2 ? 2 : 4} // já começa quase sem bateria e cai até 1%
      off={off}
      buzz={msg2}
      zoom={zoom}
    >
      {frame >= bat && frame < off && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 640, background: '#2A1418', border: '4px solid #FF4E4E', borderRadius: 34, padding: '34px 30px', textAlign: 'center', fontFamily: sans, transform: `scale(${spring({frame: frame - bat, fps: 30, config: {damping: 10, stiffness: 220}})})`}}>
          <div style={{fontWeight: 800, fontSize: 96, color: '#FF4E4E'}}>1%</div>
          <div style={{fontWeight: 600, fontSize: 36, color: C.cream}}>Bateria fraca. Desligando…</div>
        </div>
      )}
    </Phone>
  );
};

/* ---------- 11 a 13. O Caio acorda ---------- */
/** Porta do quarto com a luz do corredor e o Caio entrando de corpo inteiro. */
const Doorway: React.FC<{t: number; mouth: number}> = ({t, mouth}) => {
  const x = ease(t, [0, 26], [980, 620]);
  const walking = t < 26;
  return (
    <AbsoluteFill style={{background: '#0B0D18'}}>
      <svg width={1080} height={1920}>
        <rect x={430} y={330} width={420} height={1020} fill="#E0A85A" opacity={0.85} />
        <path d="M 430 1350 L 850 1350 L 1080 1920 L 180 1920 Z" fill="#E0A85A" opacity={0.22} />
        <rect x={410} y={310} width={460} height={1040} fill="none" stroke="#1A1D2C" strokeWidth={36} />
        <rect y={1350} width={1080} height={570} fill="#141826" />
        <g transform={`translate(${x} 560) scale(0.52)`}>
          <Person
            who="caio"
            id="f11w"
            pose="stand"
            walk={walking ? t * 0.42 : undefined}
            expr={mixExpr({...EXPR.tired, eyeOpen: 0.45}, EXPR.confused, lin(t, [20, 30], [0, 1]))}
            look={{x: -0.5, y: 0}}
            mouth={mouth}
            headTilt={walking ? -4 : 6}
            blinkSeed={2}
            light={0.8}
            arms={{
              left: {elbow: [-200, 470 + Math.sin(t * 0.42) * 40], hand: [-190 + Math.sin(t * 0.42) * 60, 680]},
              right: walking ? {elbow: [200, 470 - Math.sin(t * 0.42) * 40], hand: [190 - Math.sin(t * 0.42) * 60, 680]} : {elbow: [230, 380], hand: [120, 160]},
            }}
          />
        </g>
      </svg>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,6,12,0.85) 0%, rgba(5,6,12,0) 40%)'}} />
    </AbsoluteFill>
  );
};

export const F11Caio: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const m1 = useVoiceMouth('caio1', start);
  const m2 = useVoiceMouth('caio2', start);
  if (frame < r(M.caio1)) return <AbsoluteFill style={{background: '#000'}} />;
  const wide = r(M.caio1 + 1.4);
  if (frame < wide) {
    const sh = shake(frame, r(M.caio1), 10, 16);
    return (
      <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px)`}}>
        <Doorway t={frame - r(M.caio1)} mouth={m1} />
      </AbsoluteFill>
    );
  }
  if (frame >= r(M.pergunta) && frame < r(M.caio2)) {
    return <CloseUp who="noiva" id="f11n" expr={EXPR.tense} look={{x: -0.4, y: 0}} light="#6A5634" zoom={1.08} />;
  }
  if (frame >= r(M.caio2)) {
    const laugh = r(M.caio2 + 0.6);
    return <CloseUp who="caio" id="f13" expr={mixExpr(EXPR.confused, {...EXPR.helpful, smile: 0.6}, lin(frame, [laugh, laugh + 8], [0, 1]))} look={{x: 0.3, y: 0}} mouth={m2} light="#9A7A46" zoom={1.02 + (frame - r(M.caio2)) * 0.001} />;
  }
  // corte seco do plano aberto pro close
  const sh = shake(frame, wide, 8, 12);
  return (
    <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px)`}}>
      <CloseUp who="caio" id="f11" expr={EXPR.serious} look={{x: 0.4, y: 0}} mouth={m1} light="#8A6A3A" zoom={1.15} />
    </AbsoluteFill>
  );
};

/* ---------- 14. "E eu acreditei" (abraço, luz quente) ---------- */
export const F14Abraco: React.FC<P> = ({dur}) => {
  const frame = useCurrentFrame();
  const cam = {zoom: ease(frame, [0, dur], [1.0, 1.12]), x: 0, y: 0};
  return (
    <AbsoluteFill style={{background: '#2A1A12'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, rgba(255,190,110,0.55), rgba(0,0,0,0) 70%)'}} />
      {Array.from({length: 9}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: rand(i) * 1000, top: 200 + rand(i + 9) * 900, width: 80 + rand(i + 3) * 120, height: 80 + rand(i + 3) * 120, borderRadius: '50%', background: 'rgba(255,200,120,0.18)', filter: 'blur(6px)', transform: `translateY(${Math.sin(frame / 30 + i) * 14}px)`}} />
      ))}
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <rect y={1460} width={1080} height={460} fill="#3A2418" />
          <g transform={`rotate(${Math.sin(frame / 18) * 1.6} 540 1460)`}>
            <g transform="translate(430 640) scale(0.56)">
              <Person who="caio" id="f14c" pose="stand" expr={{...EXPR.helpful, eyeOpen: 0.5}} look={{x: 0.6, y: 0.2}} headTilt={8} arms={{left: {elbow: [-210, 500], hand: [-170, 700]}, right: {elbow: [300, 420], hand: [520, 300 + Math.sin(frame / 9) * 14]}}} blinkSeed={2} light={0.7} />
            </g>
            <g transform="translate(660 700) scale(0.52)">
              <Person who="noiva" id="f14n" pose="stand" expr={{...EXPR.helpful, eyeOpen: 0.35, smile: 0.45}} look={{x: -0.6, y: 0.2}} headTilt={-12} arms={{left: {elbow: [-260, 420], hand: [-420, 300]}, right: {elbow: [220, 500], hand: [160, 700]}}} blinkSeed={6} light={0.3} />
            </g>
          </g>
        </svg>
      </Layer>
    </AbsoluteFill>
  );
};

/* ---------- 15. Contagem: 9 vira 6 ---------- */
export const F15Pulo: React.FC<P> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const flip = 12;
  const s = spring({frame: frame - flip, fps, config: {damping: 8, stiffness: 280}});
  return (
    <AbsoluteFill style={{background: '#05050F', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: sans, fontWeight: 800, fontSize: 64, letterSpacing: 6, color: C.cream}}>FALTAM</div>
      <div style={{fontFamily: serif, fontWeight: 700, fontSize: 460, lineHeight: 1, color: frame < flip ? C.cream : C.pink, transform: frame < flip ? `perspective(800px) rotateX(${lin(frame, [6, flip], [0, 80])}deg)` : `scale(${1.4 - 0.4 * s})`}}>{frame < flip ? '9' : '6'}</div>
      <div style={{fontFamily: sans, fontWeight: 800, fontSize: 64, letterSpacing: 6, color: C.cream}}>DIAS</div>
      <div style={{marginTop: 50, fontFamily: sans, fontWeight: 600, fontSize: 36, letterSpacing: 8, color: C.yellow, opacity: lin(frame, [flip, flip + 6], [0, 1])}}>3 DIAS DEPOIS</div>
    </AbsoluteFill>
  );
};

/* ---------- 16. Prova do vestido (o brinco aparece aqui) ---------- */
const Gown: React.FC = () => (
  <g>
    <path d="M -150 640 C -260 900 -360 1200 -420 1470 L 420 1470 C 360 1200 260 900 150 640 Z" fill="#F7F3EC" />
    {[-260, -120, 0, 140, 280].map((x) => (
      <path key={x} d={`M ${x * 0.3} 700 Q ${x * 0.8} 1100 ${x} 1460`} stroke="#E3DCCF" strokeWidth={8} fill="none" />
    ))}
    <path d="M -150 300 L 150 300 L 160 660 L -160 660 Z" fill="#F7F3EC" />
    <path d="M -160 640 Q 0 680 160 640" stroke="#E0C98A" strokeWidth={14} fill="none" />
  </g>
);
export const F16Prova: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const cryAt = f(M.prova + 2.2 - start);
  if (frame >= cryAt) {
    // close da Carol emocionada: o brinco de pérola fica bem à vista
    const c = frame - cryAt;
    return <CloseUp who="carol" id="f16c" expr={{...EXPR.helpful, smile: 0.5, eyeOpen: 0.7, browAngle: 0.6}} look={{x: -0.4, y: 0.1}} tears={lin(c, [6, 18], [0, 0.9])} light="#B08A5A" zoom={1.0 + c * 0.0015} />;
  }
  const cam = {zoom: ease(frame, [0, cryAt], [1.0, 1.1]), x: 0, y: 0};
  return (
    <AbsoluteFill style={{background: '#3A2A22'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, rgba(255,214,160,0.6), rgba(0,0,0,0) 70%)'}} />
      <Layer cam={cam} depth={0}>
        <svg width={1080} height={1920}>
          <rect x={250} y={180} width={580} height={1300} rx={290} fill="#5A4436" stroke="#C9A86A" strokeWidth={18} />
          <rect x={270} y={200} width={540} height={1260} rx={270} fill="#7A6656" opacity={0.6} />
          <rect y={1500} width={1080} height={420} fill="#6E5446" />
        </svg>
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <svg width={1080} height={1920}>
          <g transform={`translate(500 330) scale(0.82) rotate(${Math.sin(frame / 12) * 2.5} 0 1400)`}>
            <path d="M 0 -140 C -240 -60 -300 500 -330 1100 L 330 1100 C 300 500 240 -60 0 -140 Z" fill="#FFFFFF" opacity={0.22} />
            <Person who="noiva" id="f16n" pose="stand" expr={{...EXPR.helpful, smile: 0.5}} look={{x: 0.4, y: 0}} blinkSeed={4} arms={{left: {elbow: [-200, 520], hand: [-120, 640], sleeve: '#F7F3EC'}, right: {elbow: [200, 520], hand: [120, 640], sleeve: '#F7F3EC'}}} />
            <Gown />
          </g>
          {(() => {
            const walking = frame < 30;
            const clap = Math.abs(Math.sin(frame * 0.5)) * 40;
            return (
              <g transform={`translate(${ease(frame, [0, 30], [1250, 860])} 520) scale(0.7)`}>
                <Person
                  who="carol"
                  id="f16k"
                  pose="stand"
                  walk={walking ? frame * 0.45 : undefined}
                  expr={{...EXPR.helpful, smile: 0.55, eyeOpen: 0.75}}
                  look={{x: -0.8, y: 0}}
                  blinkSeed={9}
                  arms={
                    walking
                      ? {left: {elbow: [-200, 470 + Math.sin(frame * 0.45) * 40], hand: [-190 - Math.sin(frame * 0.45) * 60, 680]}, right: {elbow: [200, 470], hand: [190 + Math.sin(frame * 0.45) * 60, 680]}}
                      : {left: {elbow: [-220, 380], hand: [-30 - clap, 300]}, right: {elbow: [220, 380], hand: [30 + clap, 300]}}
                  }
                />
              </g>
            );
          })()}
        </svg>
      </Layer>
    </AbsoluteFill>
  );
};

/* ---------- 17 a 19. Número desconhecido, a foto e o brinco ---------- */
export const F17Foto: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  if (frame < r(M.vibrou)) return <AbsoluteFill style={{background: '#000'}} />;
  const canto = r(M.canto + 1.0);
  if (frame >= canto) {
    // zoom seco no canto da foto
    const z = frame - canto;
    const sh = shake(z, 0, 12, 18);
    return (
      <AbsoluteFill style={{background: '#0A0B12', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `translate(${sh.x}px, ${sh.y}px) scale(${3.4 + z * 0.006}) translate(-226px, -208px)`}}>
          <Photo />
        </div>
        <div style={{position: 'absolute', left: 540 - 170, top: 960 - 170, width: 340, height: 340, borderRadius: '50%', border: `8px solid ${C.yellow}`, opacity: lin(z, [4, 8], [0, 1]), transform: `scale(${lin(z, [4, 10], [1.4, 1])})`}} />
      </AbsoluteFill>
    );
  }
  const notif = r(M.vibrou + 0.5);
  const foto = r(M.foto);
  return (
    <Phone
      name="Número desconhecido"
      sub="+55 11 9••••-••21"
      msgs={[
        {photo: true, at: foto, time: '15:42'},
        {text: 'Pergunta pro Caio quem é o Beto.', at: foto + 22, time: '15:42'},
      ]}
      buzz={notif}
      battery={61}
      clock="15:42"
      zoom={punch(frame, [foto], 0.06)}
    >
      {frame >= notif && frame < foto && (
        <div style={{position: 'absolute', left: 30, right: 30, top: 300, background: '#F7F3EA', borderRadius: 34, padding: '28px 30px', fontFamily: sans, transform: `translateY(${(1 - spring({frame: frame - notif, fps: 30, config: {damping: 12, stiffness: 180}})) * -300}px)`}}>
          <div style={{fontWeight: 700, fontSize: 26, color: '#6A6458'}}>MENSAGENS · agora</div>
          <div style={{fontWeight: 800, fontSize: 40, color: '#111', marginTop: 6}}>Número desconhecido</div>
          <div style={{fontWeight: 600, fontSize: 36, color: '#111', marginTop: 6}}>📷 Foto</div>
        </div>
      )}
    </Phone>
  );
};

/* ---------- 20 e 21. A irmã ---------- */
export const F20Irma: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const r = (s: number) => f(s - start);
  const mC = useVoiceMouth('carol', start);
  if (frame < r(M.irma)) return <AbsoluteFill style={{background: '#000'}} />;
  const ear = r(M.irma + 1.0);
  if (frame >= r(M.carol)) {
    const c = frame - r(M.carol);
    return <CloseUp who="carol" id="f21" expr={{...EXPR.helpful, smile: 0.4, eyeOpen: 0.85, browRaise: 0.2}} mouth={mC} light="#6A4A40" zoom={1.0 + c * 0.004} />;
  }
  if (frame >= ear) {
    // corte seco no brinco da Carol: igual ao da foto
    const z = frame - ear;
    return (
      <AbsoluteFill>
        <CloseUp who="carol" id="f20e" expr={{...EXPR.neutral, smile: 0.2}} look={{x: 0.6, y: 0}} light="#6A4A40" zoom={3.0 + z * 0.004} ox={-858} oy={-174} />
        <div style={{position: 'absolute', left: 540 - 190, top: 960 - 190, width: 380, height: 380, borderRadius: '50%', border: `8px solid ${C.yellow}`, opacity: lin(z, [3, 6], [0, 1])}} />
      </AbsoluteFill>
    );
  }
  return <CloseUp who="noiva" id="f20n" expr={{...EXPR.tense, eyeOpen: 1.2}} light="#6A4A40" zoom={1.05 + (frame - r(M.irma)) * 0.003} veil />;
};

/* ---------- 22. "Quem tá mentindo?" ---------- */
export const F22Mentindo: React.FC<P> = ({start}) => {
  const frame = useCurrentFrame();
  const q = f(M.mentindo + 1.5 - start);
  const m = useVoiceMouth('mentindo', start);
  return <CloseUp who="noiva" id="f22" mouth={m} expr={mixExpr(EXPR.tense, EXPR.serious, lin(frame, [q, q + 6], [0, 1]))} look={{x: frame >= q ? 0 : -0.5, y: 0}} light="#3A2A3A" zoom={punch(frame, [q], 0.2)} veil />;
};

/* ---------- 23. Dilema ---------- */
export const F23Dilema: React.FC<P> = ({start}) => (
  <Dilema label="FALTAM 9 DIAS · EP. 01" a="Mostro a foto pra Carol, ali mesmo." b="Fico quieta e sigo o Caio na despedida." aT={f(M.dA - start)} bT={f(M.dB - start)} cT={f(M.dC - start)} />
);

/* ---------- Contagem fixa no canto ---------- */
export const Countdown: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  if (t < M.acendeu || (t >= M.titulo && t < M.tituloEnd) || (t >= M.pulo && t < M.puloEnd) || t >= M.dilema) return null;
  const n = t < M.pulo ? 9 : 6;
  const pulse = t >= M.mentindo ? 1 + 0.08 * Math.abs(Math.sin(frame / 6)) : 1;
  return (
    <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top - 40, display: 'flex', alignItems: 'center', gap: 14, padding: '10px 24px', borderRadius: 999, background: 'rgba(5,5,15,0.7)', border: `3px solid ${n === 6 ? C.pink : 'rgba(255,246,234,0.5)'}`, transform: `scale(${pulse})`, transformOrigin: '0 50%'}}>
      <div style={{width: 16, height: 16, borderRadius: 8, background: C.pink, opacity: 0.5 + 0.5 * Math.abs(Math.sin(frame / 10))}} />
      <span style={{fontFamily: sans, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: C.cream}}>FALTAM {n} DIAS</span>
    </div>
  );
};

/** Faixas de glitch e flash branco por cima de tudo nos pontos de virada (tempos em segundos). */
export const Hits: React.FC<{glitch: number[]; flash: number[]}> = ({glitch, flash}) => {
  const frame = useCurrentFrame();
  const g = glitch.some((s) => frame >= f(s) && frame < f(s) + 6);
  const fl = flash.some((s) => frame >= f(s) && frame < f(s) + 2);
  return (
    <>
      {g &&
        [0, 1, 2, 3].map((i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: rand(frame * 7 + i) * 1800, height: 20 + rand(frame + i) * 90, background: i % 2 ? 'rgba(37,179,167,0.35)' : 'rgba(255,78,114,0.35)', mixBlendMode: 'screen', transform: `translateX(${(rand(frame + i * 3) - 0.5) * 120}px)`}} />
        ))}
      {fl && <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.85}} />}
    </>
  );
};

/** Deslocamento e cor da imagem inteira durante o glitch. */
export const glitchShift = (frame: number, glitch: number[]) =>
  glitch.some((s) => frame >= f(s) && frame < f(s) + 6) ? {x: (rand(frame) - 0.5) * 50, filter: `hue-rotate(${rand(frame + 1) * 90}deg) contrast(1.3)`} : {x: 0, filter: undefined};
