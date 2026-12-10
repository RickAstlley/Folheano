import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  Arrow,
  BRoll,
  BigLine,
  COND,
  DarkBg,
  FlagCard,
  Footer,
  GRAY,
  HEAD,
  INK,
  PAPER,
  RED,
  RedBox,
  Squares,
  Vignette,
  cl,
  ez,
  src,
  useAt,
  usePop,
  useShot,
  useT,
} from './kit';

// Bloco 1 — abertura + gancho (S01–S04b).

/** S01 — "O fim da escala 6x1 está chegando no Brasil. Mas o Reino Unido já testou ir além." */
export const S01: React.FC = () => {
  const t = useT();
  const at = useAt();
  const {dur} = useShot();
  const brT = at('S01', 'Brasil');
  const ukT = at('S01', 'Mas o Reino');
  const seiT = at('S01', 'E eu sei');
  const br = ez(t, brT - 0.3, 0.7);
  const map = ez(t, ukT - 0.2, 0.8);
  const arrow = ez(t, ukT + 0.6, 0.9);
  const sei = usePop(seiT, 12);
  return (
    <AbsoluteFill>
      <BRoll file="v01-londres-big-ben.mp4" from={1} dim={0.38} />
      <Vignette k={0.85} />
      <div style={{position: 'absolute', left: 120, top: 230}}>
        <RedBox size={78} at={0}>
          FIM DA ESCALA 6x1
        </RedBox>
        <div style={{height: 26}} />
        <BigLine size={128} at={ukT}>
          O REINO UNIDO
        </BigLine>
        <BigLine size={128} at={ukT + 0.25}>
          JÁ VIU ESSE FILME
        </BigLine>
        <div style={{marginTop: 30, transform: `scale(${sei})`, transformOrigin: 'left center', opacity: Math.min(1, sei * 2)}}>
          <span style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 56, padding: '4px 20px 0'}}>
            E EU SEI COMO <span style={{color: RED}}>TERMINA</span>
          </span>
        </div>
      </div>
      <Img
        src={src('mapa-uk-alpha.png')}
        style={{
          position: 'absolute',
          right: 120,
          top: 120 + (1 - map) * 40,
          height: 680,
          opacity: map,
          transform: `scale(${interpolate(t, [0, dur], [1, 1.08])})`,
          filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7))',
        }}
      />
      <div style={{position: 'absolute', left: interpolate(br, [0, 1], [-420, 1010]), top: 640, transform: `rotate(${(1 - br) * -10}deg)`}}>
        <FlagCard file="bandeira-br.png" w={260} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path
          d="M 1290 700 C 1380 640, 1420 600, 1460 540"
          fill="none"
          stroke={PAPER}
          strokeWidth={6}
          strokeDasharray="14 12"
          strokeDashoffset={-t * 40}
          strokeLinecap="round"
          style={{opacity: arrow}}
        />
      </svg>
      <Footer text="Fontes: EC 141/2026; Autonomy" />
    </AbsoluteFill>
  );
};

/** S02 — ficha do teste e contador 56 de 61. */
export const S02: React.FC = () => {
  const t = useT();
  const at = useAt();
  const {dur} = useShot();
  // A contagem fecha em 56 enquanto a voz diz "56 de 61" (não no fim da frase).
  const cont = at('S02', 'empresas');
  const prova = at('S02', 'Mas será');
  const lit = Math.round(interpolate(t, [0.15, cont], [0, 56], {...cl, easing: (x) => 1 - Math.pow(1 - x, 2)}));
  const pan = interpolate(t, [0.3, dur - 0.5], [0, -1240], {...cl, easing: (x) => x * x * (3 - 2 * x)});
  const card = ez(t, 0.05, 0.5);
  const q = usePop(prova, 11);
  return (
    <AbsoluteFill>
      <BRoll file="v03-escritorio.mp4" dim={0.25} sat={0.4} />
      <Vignette />
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 130,
          width: 470,
          height: 700,
          overflow: 'hidden',
          borderRadius: 14,
          boxShadow: '0 30px 70px rgba(0,0,0,0.7)',
          border: '4px solid #fff',
          opacity: card,
          transform: `translateY(${(1 - card) * 50}px) rotate(-2deg)`,
          background: '#fff',
        }}
      >
        <Img src={src('ficha-forbes.jpg')} style={{width: 470, transform: `translateY(${pan}px)`}} />
      </div>
      <div style={{position: 'absolute', left: 760, top: 150, width: 1020}}>
        <div style={{fontFamily: HEAD, fontSize: 210, lineHeight: 0.95, color: PAPER, opacity: ez(t, 0.1, 0.3)}}>
          <span style={{color: RED}}>{lit}</span> DE 61
        </div>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 46, color: PAPER, letterSpacing: 2, opacity: ez(t, 0.4, 0.4)}}>EMPRESAS CONTINUARAM</div>
        <div style={{marginTop: 30}}>
          <Squares total={61} lit={lit} cols={16} />
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 655,
          transform: `scale(${0.6 + 0.4 * q}) rotate(${(1 - q) * 6 - 2}deg)`,
          transformOrigin: 'left center',
          opacity: Math.min(1, q * 1.5),
        }}
      >
        <div style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 76, padding: '6px 26px 2px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
          ISSO PROVA QUE <span style={{color: RED}}>FUNCIONA?</span>
        </div>
      </div>
      <Footer text="Autonomy / 4 Day Week Global, fev/2023" />
    </AbsoluteFill>
  );
};

/** Cartão "UM ANO DEPOIS: ___" com a tarja (S03, volta em S27–S29). */
export const TarjaCard: React.FC<{
  showFinal: number;
  showAno: number;
  pointer?: [number, number];
  tarjaAt: number | null;
  slam?: boolean;
  shakeFrom?: number;
  ripAt?: number;
  under?: React.ReactNode;
  footer: string;
  extra?: React.ReactNode;
}> = ({showFinal, showAno, pointer, tarjaAt, slam = true, shakeFrom, ripAt, under, footer, extra}) => {
  const t = useT();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const hit = tarjaAt === null ? 0 : slam ? spring({frame: frame - tarjaAt * fps, fps, config: {damping: 9, stiffness: 260, mass: 0.6}}) : 1;
  const since = tarjaAt === null ? -1 : t - tarjaAt;
  const slamShake = slam && since > 0 && since < 0.45 ? Math.sin(since * 90) * 14 * (1 - since / 0.45) : 0;
  const flash = slam && since > 0 ? interpolate(since, [0, 0.12, 0.35], [0, 0.5, 0], cl) : 0;
  // tremor crescente antes do rasgo
  const pre = shakeFrom !== undefined && ripAt !== undefined ? interpolate(t, [shakeFrom, ripAt], [0, 1], cl) : 0;
  const jitter = pre > 0 && (ripAt === undefined || t < ripAt) ? Math.sin(t * 70) * 9 * pre * pre : 0;
  // rasgo: duas metades voam para lados opostos
  const rip = ripAt !== undefined ? interpolate(t, [ripAt, ripAt + 0.55], [0, 1], {...cl, easing: (x) => x * x}) : 0;
  const ripFlash = ripAt !== undefined ? interpolate(t - ripAt, [0, 0.08, 0.4], [0, 0.32, 0], cl) : 0;
  const ptr = pointer ? ez(t, pointer[0], 0.3) * (t < pointer[1] ? 1 : 0) : 0;
  const tarjaStyle = (side: 'l' | 'r'): React.CSSProperties => ({
    position: 'absolute',
    left: 400,
    top: 455,
    width: 1150,
    clipPath:
      ripAt === undefined
        ? undefined
        : side === 'l'
          ? 'polygon(0 0, 52% 0, 47% 22%, 53% 41%, 46% 63%, 52% 81%, 48% 100%, 0 100%)'
          : 'polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 52% 81%, 46% 63%, 53% 41%, 47% 22%)',
    transform: `translate(${(side === 'l' ? -1 : 1) * rip * 1300 + jitter}px, ${rip * 420 + jitter * 0.4}px) scale(${interpolate(hit, [0, 1], [1.9, 1])}) rotate(${interpolate(hit, [0, 1], [-14, -4]) + (side === 'l' ? -1 : 1) * rip * 28}deg)`,
    opacity: Math.min(1, hit * 3),
    filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.75))',
  });
  return (
    <AbsoluteFill style={{transform: `translate(${slamShake}px, ${slamShake * 0.4}px)`}}>
      <DarkBg />
      <Vignette k={0.6} />
      <div
        style={{
          position: 'absolute',
          left: 260,
          right: 260,
          top: 150,
          height: 620,
          background: 'linear-gradient(180deg, #1C1C20, #141417)',
          border: '3px solid rgba(255,255,255,0.12)',
          borderTop: `10px solid ${RED}`,
          borderRadius: 10,
          boxShadow: '0 40px 90px rgba(0,0,0,0.6)',
          padding: '56px 80px',
          opacity: ez(t, 0.0, 0.4),
        }}
      >
        <BigLine size={50} at={showFinal} color={GRAY} font={COND} style={{fontWeight: 600, letterSpacing: 4}}>
          O FINAL DE VERDADE:
        </BigLine>
        <BigLine size={150} at={showAno} style={{marginTop: 14}}>
          UM ANO DEPOIS:
        </BigLine>
        <div style={{position: 'relative', marginTop: 36, display: 'flex', alignItems: 'center', gap: 30, opacity: ez(t, showAno + 0.3, 0.4)}}>
          <div style={{width: 1000, height: 190, borderBottom: `10px solid ${RED}`, background: 'rgba(255,255,255,0.04)', position: 'relative', overflow: 'hidden'}}>
            {ripAt !== undefined && t >= ripAt + 0.05 ? under : null}
          </div>
          <div style={{position: 'absolute', right: -10, fontFamily: HEAD, fontSize: 120, color: RED, opacity: ptr, transform: `translateX(${Math.sin(t * 9) * 10}px)`}}>◀</div>
        </div>
      </div>
      {extra}
      {tarjaAt !== null && since > -0.05 && rip < 1 && (
        <>
          <Img src={src('tarja-spoiler.png')} style={tarjaStyle('l')} />
          {ripAt !== undefined && <Img src={src('tarja-spoiler.png')} style={tarjaStyle('r')} />}
        </>
      )}
      <AbsoluteFill style={{background: '#fff', opacity: flash + ripFlash}} />
      <Footer text={footer} />
    </AbsoluteFill>
  );
};

export const S03: React.FC = () => {
  const at = useAt();
  return (
    <TarjaCard
      showFinal={at('S03', 'O final') - 0.2}
      showAno={at('S03', 'um ano') - 0.2}
      pointer={[at('S03', 'E ele está'), at('S03', 'tarja') - 0.1]}
      tarjaAt={at('S03', 'tarja') - 0.1}
      footer="Autonomy, fev/2024"
    />
  );
};

/** S04a — Brasil: calendário de dezembro com o dia 16 marcado. */
export const S04a: React.FC = () => {
  const t = useT();
  const at = useAt();
  const dez = at('S04a', '16 de');
  const circle = ez(t, dez - 0.1, 0.6);
  const flag = ez(t, 0.05, 0.6);
  const cells = [...Array(2).fill(0), ...Array.from({length: 31}, (_, i) => i + 1)]; // dez/2026 começa numa terça
  const {dur} = useShot();
  const push = interpolate(t, [0, dur], [1, 1.05], cl); // aproximação lenta: o plano dura ~9 s
  return (
    <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: '55% 40%'}}>
      <BRoll file="v05-paulista.mp4" dim={0.33} sat={0.8} />
      <Vignette />
      <div style={{position: 'absolute', left: 150, top: 170, transform: `translateX(${(1 - flag) * -80}px)`, opacity: flag}}>
        <FlagCard file="bandeira-br.png" w={420} />
        <div style={{marginTop: 34}}>
          <RedBox size={70} at={dez}>
            16/12/2026
          </RedBox>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 110,
          width: 1000,
          padding: '28px 40px 32px',
          background: PAPER,
          borderRadius: 16,
          boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
          opacity: ez(t, 0.2, 0.5),
          transform: `translateY(${(1 - ez(t, 0.2, 0.5)) * 40}px)`,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontFamily: HEAD, fontSize: 64, color: INK}}>DEZEMBRO</div>
          <div style={{fontFamily: HEAD, fontSize: 48, color: RED}}>2026</div>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginTop: 10, rowGap: 4}}>
          {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
            <div key={`h${i}`} style={{textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 26, color: GRAY}}>
              {d}
            </div>
          ))}
          {cells.map((d, i) => (
            <div key={i} style={{position: 'relative', textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 40, color: d === 16 ? RED : INK, height: 60, lineHeight: '60px'}}>
              {d || ''}
              {d === 16 && (
                <svg width={110} height={84} style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)'}}>
                  <ellipse cx={55} cy={42} rx={48} ry={34} fill="none" stroke={RED} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circle} transform="rotate(-8 55 42)" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 760, top: 700, display: 'flex', gap: 22}}>
        <RedBox size={50} at={at('S04a', 'dois dias')}>
          2 FOLGAS POR SEMANA
        </RedBox>
        <RedBox size={50} at={at('S04a', 'sem perder')} bg={PAPER} fg={INK}>
          SEM CORTE DE SALÁRIO
        </RedBox>
      </div>
      <Footer text="EC 141/2026, art. 10, I" />
    </AbsoluteFill>
  );
};

/** Metade da tela dividida (reusada no Bloco 6). */
export const Half: React.FC<{side: 'l' | 'r'; img: string; pos?: string; k: number; z?: number; dim?: number; children?: React.ReactNode}> = ({
  side,
  img,
  pos = '50% 50%',
  k,
  z = 1.05,
  dim = 0.5,
  children,
}) => (
  <div style={{position: 'absolute', left: side === 'l' ? 0 : 960, top: 0, width: 960, height: 1080, overflow: 'hidden', transform: `translateX(${(1 - k) * (side === 'l' ? -960 : 960)}px)`}}>
    <Img src={src(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z})`, filter: `brightness(${dim})`}} />
    {children}
  </div>
);

/** S04b — tela dividida Brasil x Reino Unido. */
export const S04b: React.FC = () => {
  const t = useT();
  const at = useAt();
  const {dur} = useShot();
  const inL = ez(t, 0.0, 0.6);
  const inR = ez(t, at('S04b', 'No Reino') + 0.1, 0.6);
  const badge = usePop(at('S04b', 'mais longe'), 12);
  const neq = usePop(at('S04b', 'não é igual') - 0.05, 10);
  const z = interpolate(t, [0, dur], [1.02, 1.1]);
  const longe = at('S04b', 'mais longe');
  return (
    <AbsoluteFill style={{background: INK}}>
      <Half side="l" img="trabalhadores-br-9x16.jpg" pos="50% 60%" k={inL} z={z} dim={0.55}>
        <div style={{position: 'absolute', left: 110, top: 190}}>
          <FlagCard file="bandeira-br.png" w={200} />
          <BigLine size={110} at={0.2} style={{marginTop: 22}}>
            BRASIL
          </BigLine>
          <div style={{marginTop: 14}}>
            <RedBox size={46} at={longe - 0.4}>
              6 <Arrow /> 5 DIAS • LEI
            </RedBox>
          </div>
        </div>
      </Half>
      <Half side="r" img="trabalhadores-4-dias.jpg" pos="50% 40%" k={inR} z={z} dim={0.55}>
        <Img src={src('mapa-uk-alpha.png')} style={{position: 'absolute', right: 50, top: 120, height: 340, opacity: 0.9, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,0.6))'}} />
        <div style={{position: 'absolute', left: 130, top: 190}}>
          <BigLine size={110} at={at('S04b', 'No Reino') + 0.3} style={{marginTop: 172}}>
            REINO UNIDO
          </BigLine>
          <div style={{marginTop: 14}}>
            <RedBox size={46} at={longe}>
              5 <Arrow /> 4 DIAS • TESTE
            </RedBox>
          </div>
        </div>
      </Half>
      <div style={{position: 'absolute', left: 957, top: 0, width: 6, height: 1080, background: PAPER, opacity: inR}} />
      <div
        style={{
          position: 'absolute',
          left: 960 - 85,
          top: 380 - 85,
          width: 170,
          height: 170,
          borderRadius: '50%',
          background: RED,
          border: `6px solid ${PAPER}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${badge})`,
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          fontFamily: HEAD,
          fontSize: 110,
          color: '#fff',
        }}
      >
        <span style={{position: 'absolute', opacity: 1 - neq, transform: `scale(${1 - neq})`}}>x</span>
        <span style={{position: 'absolute', opacity: neq, transform: `scale(${neq}) translateY(-4px)`}}>≠</span>
      </div>
      <Vignette k={0.5} />
      <Footer text="EC 141/2026; Autonomy" />
    </AbsoluteFill>
  );
};
