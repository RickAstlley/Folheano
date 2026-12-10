import React from 'react';
import {AbsoluteFill, Img, interpolate, spring} from 'remotion';
import {C, Globe} from '../Globe';
import {BRoll, BigLine, COND, Cam, DarkBg, FPS, Footer, GRAY, HEAD, INK, Icon, Kicker, PAPER, Photo, RED, RedBox, Stamp, Vignette, blurIn, cl, ease3, ez, src, useT} from '../kit';
import type {Entry, Fx} from './Episode';
import {At, BLUE, Box, Card, GREEN, Label, NoSign, Pop, YEL, gone, useW} from './parts';

// Bloco 5 — ANTES, LÁ FORA (S37–S50): o Reino Unido.

const S37: React.FC = () => {
  const t = useT();
  const w = useW();
  const ag = w('S37', 'Agora vamos');
  const fin = w('S37', 'um final');
  const ru = w('S37', 'o Reino');
  const cres = w('S37', 'também cresceu');
  const prec = w('S37', 'também preocupou');
  const pres = w('S37', 'também gerou');
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Globe
        cx={1290}
        keys={[
          {t: 0, c: C.BR.c, s: 520},
          {t: ag + 0.6, c: [-30, 20], s: 440},
          {t: ru + 0.2, c: C.UK.c, s: 640},
          {t: pres + 2, c: [-1, 54], s: 820},
        ]}
        lit={[
          {id: C.BR.id, color: GREEN, at: -1, out: ru},
          {id: C.UK.id, color: BLUE, at: ru - 0.1},
        ]}
        arcs={[{from: [-47, -15], to: [-1.5, 52.5], at: ag + 0.2, d: 1.3}]}
        pins={[{c: [-0.12, 51.5], label: 'LONDRES', at: ru + 0.6}]}
        spin={0.6}
      />
      <Vignette k={0.6} />
      <Cam>
        <Box at={ag} x={110} y={260} leave={cres - 0.3}>
          <Kicker at={ag}>O PAÍS ONDE A HISTÓRIA JÁ TEM</Kicker>
          <BigLine size={130} at={fin - 0.3}>
            UM <span style={{color: RED}}>FINAL</span>:
          </BigLine>
          <BigLine size={150} at={ru} color={BLUE}>
            REINO UNIDO
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 110, top: 230}}>
          {[
            ['A APOSTA ONLINE CRESCEU', cres],
            ['PREOCUPOU', prec],
            ['GEROU PRESSÃO PRA REGULAR', pres],
          ].map(([txt, a], i) => (
            <Box key={i} at={a as number} x={0} y={i * 150} dx={-60} dy={0}>
              <span style={{display: 'inline-block', background: i === 2 ? RED : 'rgba(20,20,24,0.85)', border: '3px solid rgba(255,255,255,0.2)', borderRadius: 10, padding: '12px 30px 4px', fontFamily: HEAD, fontSize: 70, color: PAPER, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{txt}</span>
            </Box>
          ))}
        </div>
      </Cam>
      <Footer text="Reino Unido · mercado regulado de apostas online" at={ru} />
    </AbsoluteFill>
  );
};

/** Caça-níquel desenhado (3 rolos). `spin` = rolos girando. */
const SYM = ['7', '♦', '★', '♣', 'BAR', '♥'];
const Slot: React.FC<{at: number; spinFrom?: number; spinTo?: number; w?: number; auto?: number; bet?: React.ReactNode}> = ({at, spinFrom = -1, spinTo = -1, w = 640, auto, bet}) => {
  const t = useT();
  const k = ez(t, at, 0.8);
  const spinning = t > spinFrom && t < spinTo;
  return (
    <div style={{width: w, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 12), transform: `translateY(${(1 - k) * 80}px)`}}>
      <div style={{background: 'linear-gradient(180deg,#2a2a31,#17171b)', borderRadius: 30, border: `6px solid ${RED}`, padding: 26, boxShadow: '0 40px 90px rgba(0,0,0,0.7)'}}>
        <div style={{fontFamily: HEAD, fontSize: 44, color: YEL, textAlign: 'center', lineHeight: 1.2, letterSpacing: 4}}>SLOTS</div>
        <div style={{display: 'flex', gap: 14, marginTop: 14}}>
          {[0, 1, 2].map((r) => {
            const off = spinning ? (t * (9 + r * 2)) % SYM.length : (r * 2 + 1) % SYM.length;
            const i = Math.floor(off);
            const f = off - i;
            return (
              <div key={r} style={{flex: 1, height: 200, background: PAPER, borderRadius: 12, overflow: 'hidden', position: 'relative'}}>
                {[-1, 0, 1].map((d) => (
                  <div key={d} style={{position: 'absolute', left: 0, right: 0, top: 50 + (d - f) * 140, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 80, color: SYM[(i + d + 60) % SYM.length] === '7' ? RED : INK, lineHeight: 1, filter: spinning ? 'blur(3px)' : 'none'}}>
                    {SYM[(i + d + 60) % SYM.length]}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20}}>
          <div style={{fontFamily: COND, fontWeight: 700, fontSize: 34, color: PAPER, letterSpacing: 2}}>{bet ?? 'APOSTA'}</div>
          <div style={{display: 'flex', gap: 14}}>
            {auto !== undefined && (
              <div style={{position: 'relative', width: 150, height: 74, borderRadius: 37, background: '#3a3a40', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 36, color: PAPER}}>
                AUTO
                <NoSign at={auto} size={120} />
              </div>
            )}
            <div style={{width: 150, height: 74, borderRadius: 37, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 36, color: '#fff'}}>GIRAR</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const S38: React.FC = () => {
  const w = useW();
  const ja = w('S38', 'E eles já');
  const desde = w('S38', 'Desde');
  const auto = w('S38', 'o autoplay');
  const ban = w('S38', 'banido');
  const soz = w('S38', 'girar sozinho');
  const cli = w('S38', 'sem você');
  return (
    <AbsoluteFill>
      <Photo file="slots.png" dim={0.22} seed={38} blur={3} />
      <Vignette k={0.8} />
      <Cam>
        <Box at={ja} x={110} y={200}>
          <Kicker at={ja}>E ELES JÁ VINHAM APERTANDO</Kicker>
          <BigLine size={140} at={auto}>
            AUTOPLAY
          </BigLine>
          <div style={{marginTop: 10}}>
            <RedBox size={120} at={ban}>
              BANIDO
            </RedBox>
          </div>
          <BigLine size={50} at={desde + 0.3} font={COND} style={{fontWeight: 700, letterSpacing: 2, marginTop: 26}}>
            DESDE 31/10/2021
          </BigLine>
          <BigLine size={46} at={soz} font={COND} style={{fontWeight: 600, letterSpacing: 1, color: GRAY, marginTop: 6}}>
            A FUNÇÃO QUE FAZ O JOGO GIRAR SOZINHO
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 1140, top: 150}}>
          <Slot at={ja + 0.2} spinFrom={soz - 0.2} spinTo={cli + 0.8} auto={ban} w={640} />
        </div>
      </Cam>
      <Footer text="Fonte: Gambling Commission · regras de design de slots online · 31/10/2021" at={desde} />
    </AbsoluteFill>
  );
};

/** Anel de tempo (2,5 s). */
const Ring: React.FC<{at: number; size?: number}> = ({at, size = 420}) => {
  const t = useT();
  const loopT = Math.max(0, t - at) % 3.1;
  const k = Math.min(1, loopT / 2.5);
  const r = 160;
  const C0 = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400">
      <circle cx={200} cy={200} r={r} stroke="rgba(255,255,255,0.12)" strokeWidth={28} fill="none" />
      <circle cx={200} cy={200} r={r} stroke={k >= 1 ? GREEN : YEL} strokeWidth={28} fill="none" strokeDasharray={`${C0 * k} ${C0}`} transform="rotate(-90 200 200)" strokeLinecap="round" />
      <text x={200} y={232} textAnchor="middle" fontFamily="Anton" fontSize={104} fill={PAPER}>
        {(k * 2.5).toFixed(1).replace('.', ',')}s
      </text>
    </svg>
  );
};

const S39: React.FC = () => {
  const w = useW();
  const alem = w('S39', 'Além disso');
  const min = w('S39', 'no mínimo');
  const dev = w('S39', 'mais devagar');
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={alem} x={110} y={230}>
          <Kicker at={alem}>CADA GIRO TEM QUE DURAR</Kicker>
          <BigLine size={120} at={min - 0.2}>
            NO MÍNIMO
          </BigLine>
          <BigLine size={200} at={min + 0.3} color={YEL}>
            2,5 SEGUNDOS
          </BigLine>
          <BigLine size={56} at={dev - 0.2} font={COND} style={{fontWeight: 700, letterSpacing: 2}}>
            POR REGRA, O JOGO FICOU MAIS DEVAGAR.
          </BigLine>
        </Box>
        <Box at={min} x={1340} y={190}>
          <Ring at={min + 0.3} />
        </Box>
      </Cam>
      <Footer text="Fonte: Gambling Commission · giro mínimo de 2,5 s · 31/10/2021" at={alem} />
    </AbsoluteFill>
  );
};

const S40: React.FC = () => {
  const t = useT();
  const w = useW();
  const abr = w('S40', 'Em abril');
  const gov = w('S40', 'o governo britânico');
  const livro = w('S40', 'livro branco');
  const hs = w('S40', 'High');
  const rev = w('S40', 'maior revisão');
  const vinte = w('S40', 'quase vinte');
  const k = ez(t, livro - 0.3, 0.9);
  return (
    <AbsoluteFill>
      <Photo file="westminster.jpg" dim={0.3} seed={40} />
      <Vignette k={0.8} />
      <Cam>
        <Box at={abr} x={110} y={200}>
          <RedBox size={54} at={abr + 0.2}>
            ABRIL DE 2023
          </RedBox>
          <BigLine size={92} at={gov} style={{marginTop: 18}}>
            O GOVERNO BRITÂNICO
          </BigLine>
          <BigLine size={92} at={livro - 0.2}>
            PUBLICA UM <span style={{color: PAPER, background: 'transparent'}}>LIVRO BRANCO</span>
          </BigLine>
          <BigLine size={54} at={rev} font={COND} style={{fontWeight: 700, letterSpacing: 2, marginTop: 20}}>
            A MAIOR REVISÃO DAS REGRAS DE APOSTAS
          </BigLine>
          <BigLine size={54} at={vinte} font={COND} style={{fontWeight: 700, letterSpacing: 2, color: YEL}}>
            EM QUASE 20 ANOS
          </BigLine>
        </Box>
        <div
          style={{
            position: 'absolute',
            left: 1280,
            top: 110,
            width: 470,
            height: 640,
            background: '#f4f2ee',
            borderRadius: '6px 16px 16px 6px',
            borderLeft: '22px solid #d9d4cb',
            boxShadow: '0 50px 100px rgba(0,0,0,0.75)',
            opacity: Math.min(1, k * 1.3),
            filter: blurIn(k, 12),
            transform: `perspective(1400px) rotateY(${-18 + (1 - k) * -30}deg) translateY(${(1 - k) * 60}px)`,
            padding: '60px 40px',
            color: INK,
          }}
        >
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: '#666'}}>WHITE PAPER · 2023</div>
          <div style={{fontFamily: HEAD, fontSize: 100, lineHeight: 1.12, marginTop: 40, opacity: ez(t, hs, 0.5)}}>HIGH</div>
          <div style={{fontFamily: HEAD, fontSize: 100, lineHeight: 1.12, color: RED, opacity: ez(t, hs + 0.2, 0.5)}}>STAKES</div>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 30, lineHeight: 1.3, marginTop: 30, color: '#333'}}>gambling reform for the digital age</div>
          <div style={{fontFamily: COND, fontWeight: 500, fontSize: 18, letterSpacing: 3, color: '#888', position: 'absolute', bottom: 30}}>CAPA RECRIADA PELO CANAL</div>
        </div>
      </Cam>
      <Footer text="Fonte: DCMS · High Stakes: gambling reform for the digital age · 27/04/2023" at={abr} />
    </AbsoluteFill>
  );
};

/** Cartão de valor (£). */
const Pound: React.FC<{v: string; at: number; on?: number; off?: number; sub?: string; size?: number}> = ({v, at, on, off, sub, size = 300}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  const hi = on !== undefined ? ez(t, on, 0.4) : 0;
  const lo = off !== undefined ? ez(t, off, 0.4) : 0;
  return (
    <div
      style={{
        width: size,
        height: size * 1.15,
        borderRadius: 20,
        background: hi > 0.5 ? RED : 'linear-gradient(180deg,#1C1C20,#141417)',
        border: `4px solid ${hi > 0.5 ? '#fff' : 'rgba(255,255,255,0.18)'}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: Math.min(1, k * 1.3) * (1 - 0.7 * lo),
        filter: blurIn(k, 10),
        transform: `translateY(${(1 - k) * 60 - hi * 20}px) scale(${1 + 0.06 * hi - 0.08 * lo})`,
        boxShadow: hi > 0.5 ? '0 0 50px rgba(227,22,29,0.6)' : '0 30px 60px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{fontFamily: HEAD, fontSize: size * 0.48, color: PAPER, lineHeight: 1.15}}>{v}</div>
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: size * 0.1, letterSpacing: 2, color: hi > 0.5 ? '#fff' : GRAY}}>{sub ?? 'POR GIRO'}</div>
    </div>
  );
};

const S41: React.FC = () => {
  const w = useW();
  const per = w('S41', 'Uma das perguntas');
  const lim = w('S41', 'limite por giro');
  const cons = w('S41', 'A consulta');
  const vals: [string, number][] = [
    ['£2', w('S41', 'Duas')],
    ['£5', w('S41', 'cinco')],
    ['£10', w('S41', 'dez')],
    ['£15', w('S41', 'quinze')],
  ];
  return (
    <AbsoluteFill>
      <Photo file="westminster.jpg" dim={0.2} seed={41} blur={3} />
      <Vignette k={0.8} />
      <Cam>
        <Box at={per} x={0} y={110} w={1920} center>
          <Kicker at={per}>A PERGUNTA CENTRAL</Kicker>
          <BigLine size={100} at={lim - 0.3}>
            QUAL O LIMITE <span style={{color: RED}}>POR GIRO</span>?
          </BigLine>
          <BigLine size={44} at={cons} font={COND} style={{fontWeight: 600, letterSpacing: 3, color: GRAY}}>
            A CONSULTA PÚBLICA PÔS 4 OPÇÕES NA MESA
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center', gap: 40}}>
          {vals.map(([v, a]) => (
            <Pound key={v} v={v} at={a - 0.1} size={250} />
          ))}
        </div>
      </Cam>
      <Footer text="Fonte: consulta pública do Reino Unido · DCMS, 26/07–04/10/2023" at={per} />
    </AbsoluteFill>
  );
};

const S42: React.FC = () => {
  const w = useW();
  const fim = w('S42', 'No fim');
  const c5 = w('S42', 'cinco libras');
  const v5 = w('S42', 'valendo desde');
  const d2 = w('S42', 'E duas libras');
  const v2 = w('S42', 'valendo desde', 0, 1);
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={fim} x={0} y={90} w={1920} center>
          <Kicker at={fim}>NO FIM, FICOU ASSIM</Kicker>
        </Box>
        <Card at={c5 - 0.1} x={200} y={190} w={700} top={BLUE}>
          <Label>25 ANOS OU MAIS</Label>
          <div style={{fontFamily: HEAD, fontSize: 210, color: PAPER, lineHeight: 1.15}}>£5</div>
          <Label color={PAPER} size={36}>
            POR GIRO
          </Label>
          <div style={{marginTop: 20}}>
            <RedBox size={46} at={v5}>
              DESDE 09/04/2025
            </RedBox>
          </div>
        </Card>
        <Card at={d2 - 0.1} x={1020} y={190} w={700} top={YEL}>
          <Label>18 A 24 ANOS</Label>
          <div style={{fontFamily: HEAD, fontSize: 210, color: PAPER, lineHeight: 1.15}}>£2</div>
          <Label color={PAPER} size={36}>
            POR GIRO
          </Label>
          <div style={{marginTop: 20}}>
            <RedBox size={46} at={v2}>
              DESDE 21/05/2025
            </RedBox>
          </div>
        </Card>
      </Cam>
      <Footer text="Fonte: limites por giro, Reino Unido · 09/04/2025 e 21/05/2025" at={fim} />
    </AbsoluteFill>
  );
};

const S43: React.FC = () => {
  const w = useW();
  const rep = w('S43', 'Repara');
  const esc = w('S43', 'escolheram');
  const uma = w('S43', 'uma pra cada');
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={rep} x={0} y={110} w={1920} center>
          <Kicker at={rep}>DAS 4 OPÇÕES…</Kicker>
          <BigLine size={100} at={esc}>
            ESCOLHERAM AS <span style={{color: RED}}>2 MAIS BAIXAS</span>
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', gap: 40}}>
          <Pound v="£2" at={rep} on={esc + 0.1} sub={'18–24 ANOS'} size={250} />
          <Pound v="£5" at={rep + 0.08} on={esc + 0.25} sub={'25+ ANOS'} size={250} />
          <Pound v="£10" at={rep + 0.16} off={esc} size={250} />
          <Pound v="£15" at={rep + 0.24} off={esc} size={250} />
        </div>
        <Box at={uma} x={0} y={730} w={1920} center>
          <Label color={PAPER} size={40}>
            UMA PRA CADA FAIXA DE IDADE
          </Label>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

const S44: React.FC = () => {
  const t = useT();
  const w = useW();
  const det = w('S44', 'E aqui tem');
  const muda = w('S44', 'muda tudo');
  const lim = w('S44', 'O limite');
  const cada = w('S44', 'Cada vez');
  const passar = w('S44', 'não pode passar');
  const duas = w('S44', 'de duas');
  return (
    <AbsoluteFill>
      <Photo file="slots.png" dim={0.2} seed={44} blur={4} />
      <Vignette k={0.8} />
      <Cam>
        <Box at={det} x={0} y={280} w={1920} center leave={lim - 0.3}>
          <BigLine size={110} at={det}>
            O DETALHE QUE
          </BigLine>
          <BigLine size={150} at={muda} color={RED}>
            MUDA TUDO
          </BigLine>
        </Box>
        <div>
          <Box at={lim} x={110} y={210}>
            <Kicker at={lim}>O LIMITE É</Kicker>
            <BigLine size={170} at={lim + 0.2}>
              POR <span style={{color: RED}}>GIRO</span>
            </BigLine>
            <div style={{marginTop: 20}}>
              <RedBox size={86} at={passar}>
                MÁX. £5 POR GIRO
              </RedBox>
            </div>
            <BigLine size={50} at={duas} font={COND} style={{fontWeight: 700, letterSpacing: 2, marginTop: 20, color: YEL}}>
              OU £2, SE VOCÊ TEM MENOS DE 25 ANOS
            </BigLine>
          </Box>
          <div style={{position: 'absolute', left: 1180, top: 170}}>
            <Slot at={lim + 0.1} spinFrom={cada - 0.1} spinTo={cada + 1.4} w={600} bet={<span>APOSTA <span style={{color: RED}}>£5,00</span> · MÁX</span>} />
          </div>
        </div>
      </Cam>
      <Footer text="Fonte: limites por giro, Reino Unido · 09/04/2025 e 21/05/2025" at={lim} />
    </AbsoluteFill>
  );
};

/** Barras: cada aposta travada vs total que soma. */
const S45: React.FC = () => {
  const t = useT();
  const w = useW();
  const sej = w('S45', 'Ou seja');
  const total = w('S45', 'não trava quanto');
  const tam = w('S45', 'Ele trava');
  const N = 14;
  const capY = 420;
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <Cam>
        <Box at={sej} x={110} y={140}>
          <Kicker at={sej}>OU SEJA</Kicker>
          <BigLine size={88} at={total}>
            NÃO TRAVA O <span style={{color: GRAY}}>TOTAL</span>
          </BigLine>
          <BigLine size={88} at={tam}>
            TRAVA <span style={{color: RED}}>CADA APOSTA</span>
          </BigLine>
        </Box>
        {/* apostas (barras curtas sob o teto) */}
        <div style={{position: 'absolute', left: 110, top: capY, width: 1000, height: 330}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 120, height: 4, background: RED, opacity: ez(t, tam, 0.4)}} />
          <div style={{position: 'absolute', right: 0, top: 80, fontFamily: COND, fontWeight: 700, fontSize: 30, color: RED, letterSpacing: 2, opacity: ez(t, tam, 0.4)}}>TETO: £5</div>
          {Array.from({length: N}, (_, i) => {
            const k = ez(t, sej + 0.2 + i * 0.12, 0.4);
            const h = 90 + ((i * 53) % 110);
            return <div key={i} style={{position: 'absolute', left: i * 70, bottom: 0, width: 50, height: Math.min(h, 210) * k, background: PAPER, opacity: 0.85, borderRadius: 4}} />;
          })}
          <div style={{position: 'absolute', left: 0, bottom: -44, fontFamily: COND, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: GRAY}}>CADA GIRO</div>
        </div>
        {/* total que soma */}
        <div style={{position: 'absolute', left: 1300, top: 160, width: 300, height: 590}}>
          {Array.from({length: N}, (_, i) => {
            const k = ez(t, total + 0.2 + i * 0.1, 0.3);
            return <div key={i} style={{position: 'absolute', left: 0, bottom: i * 40, width: 300, height: 36 * k, background: i % 2 ? '#8a8a90' : '#b8b8bd', borderRadius: 4, opacity: k}} />;
          })}
          <div style={{position: 'absolute', left: 0, bottom: -44, fontFamily: COND, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: GRAY, whiteSpace: 'nowrap'}}>TOTAL GASTO: SEM TETO</div>
        </div>
      </Cam>
      <Footer text="Ilustração: o limite vale por giro, não por dia nem por mês" at={sej} />
    </AbsoluteFill>
  );
};

const S46: React.FC = () => {
  const t = useT();
  const w = useW();
  const so = w('S46', 'E vale só');
  const slots = w('S46', 'slots online');
  const esp = w('S46', 'Aposta esportiva');
  const fora = w('S46', 'ficou de fora');
  const ring = ez(t, slots, 0.9);
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={so} x={110} y={180}>
          <Kicker at={so}>O LIMITE VALE SÓ PROS</Kicker>
          <BigLine size={130} at={slots - 0.1} color={YEL}>
            SLOTS ONLINE
          </BigLine>
          <BigLine size={48} at={slots + 0.6} font={COND} style={{fontWeight: 600, letterSpacing: 2}}>
            OS CAÇA-NÍQUEIS DE INTERNET
          </BigLine>
        </Box>
        <svg width={560} height={560} style={{position: 'absolute', left: 1220, top: 140}}>
          <circle cx={280} cy={280} r={240} stroke={YEL} strokeWidth={12} fill="rgba(255,201,60,0.08)" strokeDasharray={`${1508 * ring} 2000`} transform="rotate(-90 280 280)" />
        </svg>
        <Box at={slots + 0.3} x={1340} y={290}>
          <Icon name="dado" size={150} color={YEL} />
          <Label color={PAPER} size={34} style={{marginTop: 10}}>
            SLOTS
          </Label>
        </Box>
        <Box at={esp} x={110} y={600}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{position: 'relative', width: 110, height: 110, borderRadius: 55, background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80}}>⚽</div>
            <div>
              <div style={{fontFamily: HEAD, fontSize: 70, color: PAPER, lineHeight: 1.16}}>APOSTA ESPORTIVA</div>
              <Label color={GRAY}>FICOU DE FORA DESSE LIMITE</Label>
            </div>
            <Stamp at={fora} size={50} rot={-6} color={GRAY}>
              FORA
            </Stamp>
          </div>
        </Box>
      </Cam>
      <Footer text="Fonte: limites por giro, Reino Unido · só slots online · 09/04 e 21/05/2025" at={so} />
    </AbsoluteFill>
  );
};

const S47: React.FC = () => {
  const t = useT();
  const w = useW();
  const mais = w('S47', 'Teve mais');
  const chk = w('S47', 'Checagens');
  const dep = w('S47', 'Quando os depósitos');
  const cento = w('S47', 'cento e cinquenta');
  const olhar = w('S47', 'olhar com mais');
  const v = interpolate(t, [dep, cento + 0.6], [0, 180], {...cl, easing: ease3});
  const over = v >= 150;
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={mais} x={110} y={150}>
          <Kicker at={mais}>TEVE MAIS</Kicker>
          <BigLine size={96} at={chk}>
            CHECAGEM DE
          </BigLine>
          <BigLine size={96} at={chk + 0.3} color={YEL}>
            VULNERABILIDADE FINANCEIRA
          </BigLine>
        </Box>
        <Box at={dep} x={110} y={430}>
          <Label color={PAPER} size={36}>
            DEPÓSITOS − SAQUES · EM 30 DIAS
          </Label>
          <div style={{position: 'relative', width: 1300, height: 80, background: 'rgba(255,255,255,0.08)', borderRadius: 10, marginTop: 14}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(v / 200) * 100}%`, background: over ? RED : PAPER, borderRadius: 10}} />
            <div style={{position: 'absolute', left: `${(150 / 200) * 100}%`, top: -20, bottom: -20, width: 6, background: YEL}} />
            <div style={{position: 'absolute', left: `${(150 / 200) * 100 - 3}%`, top: 100, fontFamily: HEAD, fontSize: 56, color: YEL}}>£150</div>
          </div>
        </Box>
        <Box at={olhar - 0.2} x={860} y={690}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Icon name="lupa" size={90} color={over ? RED : GRAY} />
            <span style={{fontFamily: HEAD, fontSize: 56, color: PAPER, lineHeight: 1.2}}>EMPRESA OLHA COM MAIS CUIDADO</span>
          </div>
        </Box>
      </Cam>
      <Footer text="Fonte: Gambling Commission · checagens financeiras · gatilho de £150 desde 28/02/2025 (introduzidas em ago/2024)" at={chk} />
    </AbsoluteFill>
  );
};

/** Medidor semicircular de 0 a 50%. */
const Gauge: React.FC<{from: number; to: number; at: number; label: string}> = ({from, to, at, label}) => {
  const t = useT();
  const v = interpolate(t, [at, at + 1.2], [from, to], {...cl, easing: ease3});
  const a = Math.PI * (1 - v / 50);
  const r = 200;
  const x = 250 + Math.cos(a) * r * 0.85;
  const y = 250 - Math.sin(a) * r * 0.85;
  return (
    <div style={{textAlign: 'center'}}>
      <svg width={500} height={290} viewBox="0 0 500 290">
        <path d="M50 250 A200 200 0 0 1 450 250" stroke="rgba(255,255,255,0.12)" strokeWidth={34} fill="none" />
        <path d="M50 250 A200 200 0 0 1 450 250" stroke={RED} strokeWidth={34} fill="none" strokeDasharray={`${628 * (v / 50)} 700`} />
        <line x1={250} y1={250} x2={x} y2={y} stroke={PAPER} strokeWidth={10} strokeLinecap="round" />
        <circle cx={250} cy={250} r={18} fill={PAPER} />
      </svg>
      <div style={{fontFamily: HEAD, fontSize: 110, color: PAPER, lineHeight: 1.15, marginTop: -10}}>{Math.round(v)}%</div>
      <Label color={GRAY}>{label}</Label>
    </div>
  );
};

const S48: React.FC = () => {
  const t = useT();
  const w = useW();
  const desde = w('S48', 'Desde');
  const levy = w('S48', 'um leve');
  const imp = w('S48', 'E o imposto');
  const de21 = w('S48', 'foi de');
  const pra40 = w('S48', 'pra 40');
  return (
    <AbsoluteFill>
      <Photo file="westminster.jpg" dim={0.2} seed={48} blur={3} pos="40% 50%" />
      <Vignette k={0.8} />
      <Cam>
        <Card at={desde} x={110} y={150} w={760} top={BLUE}>
          <Label>DESDE 06/04/2025</Label>
          <div style={{fontFamily: HEAD, fontSize: 110, color: PAPER, lineHeight: 1.16}}>LEVY</div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, color: PAPER, lineHeight: 1.3, opacity: 1}}>CONTRIBUIÇÃO OBRIGATÓRIA DAS EMPRESAS</div>
          <div style={{marginTop: 20}}>
            <Pop at={levy + 0.3}>
              <span style={{fontFamily: HEAD, fontSize: 52, color: GREEN}}>+ NOVA</span>
            </Pop>
          </div>
        </Card>
        <Box at={imp} x={1000} y={130} w={760} center>
          <Kicker at={imp}>REMOTE GAMING DUTY</Kicker>
          <Gauge from={21} to={40} at={pra40} label={t > pra40 ? 'DESDE ABR/2026 · QUASE DOBROU' : 'IMPOSTO SOBRE JOGO REMOTO'} />
          <Label color={PAPER} size={30} style={{opacity: ez(t, de21, 0.5)}}>
            21% → 40%
          </Label>
        </Box>
      </Cam>
      <Footer text="Fonte: levy · 06/04/2025 · HMRC, Remote Gaming Duty 21% → 40% · abr/2026" at={desde} />
    </AbsoluteFill>
  );
};
const S49: React.FC = () => {
  const t = useT();
  const w = useW();
  const pensa = w('S49', 'Então pensa');
  const items: [string, number, 'engrenagem' | 'relogio' | 'lupa' | 'mao' | 'alerta'][] = [
    ['LIMITE POR GIRO', w('S49', 'Limite por giro'), 'engrenagem'],
    ['GIRO MAIS LENTO', w('S49', 'giro mais lento'), 'relogio'],
    ['CHECAGEM FINANCEIRA', w('S49', 'checagem'), 'lupa'],
    ['CONTRIBUIÇÃO NOVA', w('S49', 'contribuição'), 'mao'],
    ['IMPOSTO QUASE DOBRANDO', w('S49', 'imposto quase'), 'alerta'],
  ];
  const se = w('S49', 'Se você fosse');
  const rec = w('S49', 'da receita');
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={pensa} x={0} y={110} w={1920} center>
          <Kicker at={pensa}>ENTÃO PENSA COMIGO</Kicker>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', gap: 34}}>
          {items.map(([txt, a, ic]) => (
            <Box key={txt} at={a - 0.1} x={0} y={0} style={{position: 'relative', width: 300, textAlign: 'center'}}>
              <div style={{width: 160, height: 160, margin: '0 auto', borderRadius: 80, background: 'rgba(255,255,255,0.07)', border: '3px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={ic} size={96} />
              </div>
              <div style={{fontFamily: HEAD, fontSize: 40, color: PAPER, lineHeight: 1.2, marginTop: 16}}>{txt}</div>
            </Box>
          ))}
        </div>
        <Box at={se} x={0} y={560} w={1920} center>
          <Label color={GRAY} size={40}>
            SE VOCÊ FOSSE DONO DE UMA EMPRESA DE CAÇA-NÍQUEL…
          </Label>
          <BigLine size={130} at={rec - 0.4} color={RED}>
            E A RECEITA?
          </BigLine>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

const PollOpt: React.FC<{at: number; txt: string; color: string; i: number}> = ({at, txt, color, i}) => {
  const t = useT();
  const p = t < at ? 0 : spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping: 12, stiffness: 170, mass: 0.7}});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 26, opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * -80}px)`}}>
      <div style={{width: 90, height: 90, borderRadius: 14, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 58, color: '#fff'}}>{'ABC'[i]}</div>
      <div style={{fontFamily: HEAD, fontSize: 92, color: PAPER, lineHeight: 1.16}}>{txt}</div>
    </div>
  );
};

const S50: React.FC = () => {
  const t = useT();
  const w = useW();
  const caiu = w('S50', 'Caiu');
  const par = w('S50', 'Ficou parecido');
  const sub = w('S50', 'Subiu');
  const esc = w('S50', 'Escolhe');
  const arr = w('S50', 'antes de eu');
  const tj = ez(t, caiu - 0.3, 0.7);
  const shake = t > arr ? Math.sin(t * 40) * 3 * Math.min(1, (t - arr) / 0.5) : 0;
  return (
    <AbsoluteFill>
      <BRoll file="v10-londres-rua.mp4" len={10.88} dim={0.22} sat={0.5} blur={3} seed={50} rate={0.9} />
      <Vignette k={0.85} />
      <Cam>
        <Box at={caiu - 0.3} x={110} y={150}>
          <Kicker at={caiu - 0.3}>A RECEITA DOS SLOTS ONLINE…</Kicker>
          <PollOpt at={caiu} txt="CAIU?" color={RED} i={0} />
          <PollOpt at={par} txt="FICOU PARECIDA?" color="#6b6b72" i={1} />
          <PollOpt at={sub} txt="SUBIU?" color={GREEN} i={2} />
        </Box>
        <Box at={esc} x={110} y={690}>
          <span style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 52, padding: '8px 24px 2px', lineHeight: 1.2}}>ESCOLHE A SUA AGORA, ANTES DA TARJA SAIR</span>
        </Box>
        <div style={{position: 'absolute', left: 1080, top: 230, width: 740, opacity: Math.min(1, tj * 1.3), filter: blurIn(tj, 10), transform: `translate(${shake}px, ${(1 - tj) * 60}px) rotate(${-5 + shake * 0.3}deg)`}}>
          <div style={{background: 'linear-gradient(180deg,#1C1C20,#141417)', borderTop: `10px solid ${RED}`, borderRadius: 14, padding: '30px 40px', height: 300}}>
            <Label>RESULTADO · ANO FISCAL 2025/26</Label>
            <div style={{fontFamily: HEAD, fontSize: 150, color: RED, opacity: 0.8, lineHeight: 1.15}}>??,?%</div>
          </div>
          <Img src={src('tarja-spoiler.png')} style={{position: 'absolute', left: -20, top: 70, width: 780, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.75))'}} />
        </div>
      </Cam>
      <Footer text="Dado da Gambling Commission · revelado no próximo bloco" at={caiu} />
    </AbsoluteFill>
  );
};

export const B5: Entry[] = [
  ['S37', null, S37],
  ['S38', null, S38],
  ['S39', null, S39],
  ['S40', null, S40],
  ['S41', null, S41],
  ['S42', null, S42],
  ['S43', null, S43],
  ['S44', null, S44],
  ['S45', null, S45],
  ['S46', null, S46],
  ['S47', null, S47],
  ['S48', null, S48],
  ['S49', null, S49],
  ['S50', null, S50],
];

const A = At;
export const SFX5: Fx[] = [
  ['whoosh', A('S37', 'Agora vamos', 0.2), 0.3],
  ['tick', A('S37', 'o Reino'), 0.3],
  ...(['também cresceu', 'também preocupou', 'também gerou'] as const).map((p) => ['swish', A('S37', p), 0.24] as Fx),
  ['carimbo', A('S38', 'banido'), 0.45],
  ...Array.from({length: 10}, (_, i) => ['pulso', A('S38', 'girar sozinho', -0.2) + i * 0.1, 0.12] as Fx),
  ...Array.from({length: 3}, (_, i) => ['tick', A('S39', 'no mínimo', 0.3) + i * 3.1, 0.24] as Fx),
  ['pagina', A('S40', 'livro branco', -0.3), 0.3],
  ['impacto', A('S40', 'High'), 0.35],
  ...(['Duas', 'cinco', 'dez', 'quinze'] as const).map((p) => ['tick', A('S41', p), 0.3] as Fx),
  ['impacto', A('S42', 'cinco libras'), 0.38],
  ['impacto', A('S42', 'E duas libras'), 0.38],
  ['ding', A('S43', 'escolheram', 0.15), 0.3],
  ['impacto', A('S44', 'muda tudo'), 0.42],
  ['carimbo', A('S44', 'não pode passar'), 0.42],
  ...Array.from({length: 12}, (_, i) => ['pulso', A('S44', 'Cada vez') + i * 0.11, 0.12] as Fx),
  ['seco', A('S45', 'Ele trava'), 0.4],
  ['swish', A('S46', 'slots online'), 0.28],
  ['carimbo', A('S46', 'ficou de fora'), 0.4],
  ['tick', A('S47', 'cento e cinquenta', 0.5), 0.35],
  ['impacto', A('S48', 'Desde'), 0.3],
  ['impacto', A('S48', 'pra 40'), 0.45],
  ...(['Limite por giro', 'giro mais lento', 'checagem', 'contribuição', 'imposto quase'] as const).map((p) => ['tick', A('S49', p), 0.28] as Fx),
  ['impacto', A('S49', 'da receita', -0.4), 0.4],
  ['carimbo', A('S50', 'Caiu'), 0.38],
  ['carimbo', A('S50', 'Ficou parecido'), 0.38],
  ['carimbo', A('S50', 'Subiu'), 0.38],
];

export {BRoll, HEAD};
