import React from 'react';
import {AbsoluteFill, Img, interpolate, spring} from 'remotion';
import {BRoll, BigLine, COND, Cam, DarkBg, FPS, Footer, GRAY, HEAD, INK, Icon, Kicker, PAPER, RED, RedBox, Stamp, Vignette, blurIn, cl, ease3, ez, src, useT} from '../kit';
import type {Entry, Fx} from './Episode';
import {At, BLUE, Box, Card, Count, GREEN, Label, Pop, Trend, YEL, gone, useW} from './parts';

// Bloco 6 — O FINAL (S51–S65): a tarja sai, os dados da Gambling Commission e os cuidados.

const GC = 'Fonte: Gambling Commission · ano fiscal 2025/26';

const S51: React.FC = () => {
  const t = useT();
  const w = useW();
  const ano = w('S51', 'Ano fiscal');
  const dados = w('S51', 'Dados da');
  const com = w('S51', 'a comissão');
  const prat = w('S51', 'Praticamente');
  const k = ez(t, dados, 0.8);
  return (
    <AbsoluteFill>
      <BRoll file="v10-londres-rua.mp4" len={10.88} dim={0.26} sat={0.5} blur={2} seed={51} rate={0.9} />
      <Vignette k={0.85} />
      <Cam>
        <Box at={ano} x={110} y={170}>
          <Kicker at={ano}>REINO UNIDO</Kicker>
          <BigLine size={120} at={ano + 0.2}>
            ANO FISCAL <span style={{color: BLUE}}>2025/26</span>
          </BigLine>
          <BigLine size={50} at={com} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            GAMBLING COMMISSION
          </BigLine>
          <BigLine size={50} at={com + 0.3} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            QUEM REGULA AS APOSTAS
          </BigLine>
          <div style={{marginTop: 30}}>
            <RedBox size={66} at={prat}>
              ≈1 ANO COM O LIMITE VALENDO
            </RedBox>
          </div>
        </Box>
        <div style={{position: 'absolute', left: 1180, top: 200, width: 620, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 60}px) rotate(3deg)`}}>
          <div style={{background: PAPER, color: INK, borderRadius: 12, padding: '30px 36px', boxShadow: '0 40px 90px rgba(0,0,0,0.7)', height: 380}}>
            <div style={{fontFamily: COND, fontWeight: 700, fontSize: 28, letterSpacing: 3, borderBottom: `3px solid ${INK}`, paddingBottom: 10}}>GAMBLING COMMISSION</div>
            <div style={{fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 40, lineHeight: 1.2, marginTop: 16}}>Online slots · receita (GGY)</div>
            <div style={{fontFamily: HEAD, fontSize: 120, color: '#c9c4bb', lineHeight: 1.2, marginTop: 10}}>??,?%</div>
          </div>
          <Img src={src('tarja-spoiler.png')} style={{position: 'absolute', left: -30, top: 120, width: 680, transform: `rotate(${-6 + Math.sin(t * 2) * 1}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.75))'}} />
        </div>
      </Cam>
      <Footer text={GC} at={dados} />
    </AbsoluteFill>
  );
};

/** S52 — a tarja é arrancada: +15,5% e £4,79 bi. */
const S52: React.FC = () => {
  const t = useT();
  const w = useW();
  const rec = w('S52', 'A receita');
  const sub = w('S52', 'subiu');
  const quinze = w('S52', 'quinze');
  const che = w('S52', 'Chegou');
  const rip = sub - 0.05;
  const r = t < rip ? 0 : spring({frame: Math.round((t - rip) * FPS), fps: FPS, config: {damping: 16, stiffness: 90, mass: 0.9}});
  const since = t - rip;
  const flash = since > 0 ? interpolate(since, [0, 0.06, 0.45], [0, 0.22, 0], cl) : 0;
  const shake = since > 0 && since < 0.4 ? Math.sin(since * 90) * 12 * (1 - since / 0.4) : 0;
  const card = ez(t, 0, 0.6);
  return (
    <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.4}px)`}}>
      <DarkBg tint="#14241a" />
      <Vignette k={0.7} />
      <Cam push={0.04}>
        <div
          style={{
            position: 'absolute',
            left: 260,
            top: 110,
            width: 1400,
            height: 660,
            borderRadius: 16,
            background: 'linear-gradient(180deg, #1C1C20, #141417)',
            border: '3px solid rgba(255,255,255,0.12)',
            borderTop: `12px solid ${GREEN}`,
            boxShadow: '0 50px 100px rgba(0,0,0,0.7)',
            padding: '40px 60px',
            opacity: Math.min(1, card * 1.3),
          }}
        >
          <Label>REINO UNIDO · ANO FISCAL 2025/26</Label>
          <div style={{fontFamily: HEAD, fontSize: 76, color: PAPER, lineHeight: 1.16}}>RECEITA DOS CAÇA-NÍQUEIS ONLINE</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 10}}>
            <div style={{fontFamily: HEAD, fontSize: 270, color: GREEN, lineHeight: 1.15, opacity: ez(t, rip, 0.2)}}>
              +<Count to={15.5} at={quinze - 0.1} d={0.9} dec={1} />%
            </div>
            <div style={{opacity: ez(t, rip + 0.1, 0.4)}}>
              <Trend up at={rip + 0.2} size={220} />
            </div>
          </div>
          <div style={{fontFamily: HEAD, fontSize: 90, color: PAPER, lineHeight: 1.16, opacity: ez(t, che, 0.5)}}>
            CHEGOU A <span style={{color: YEL}}>£4,79 BILHÕES</span>
          </div>
        </div>
        {/* tarja em duas metades que voam */}
        {[0, 1].map((h) => (
          <div
            key={h}
            style={{
              position: 'absolute',
              left: 300,
              top: 330,
              width: 1320,
              height: 300,
              overflow: 'hidden',
              clipPath: h === 0 ? 'polygon(0 0, 52% 0, 47% 100%, 0 100%)' : 'polygon(52% 0, 100% 0, 100% 100%, 47% 100%)',
              transform: `translate(${(h === 0 ? -1 : 1) * r * 1300}px, ${r * (h === 0 ? -260 : 340)}px) rotate(${(h === 0 ? -1 : 1) * r * 28 - 4}deg)`,
              opacity: 1 - interpolate(r, [0.7, 1], [0, 1], cl),
            }}
          >
            <Img src={src('tarja-spoiler.png')} style={{width: 1320, marginTop: -40, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.75))'}} />
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', opacity: ez(t, rec - 0.2, 0.4) * gone(t, rip)}}>
          <Label color={PAPER} size={36}>
            A RESPOSTA…
          </Label>
        </div>
      </Cam>
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <Footer text={GC} at={0.2} />
    </AbsoluteFill>
  );
};

const Term: React.FC<{at: number; children: React.ReactNode; color?: string}> = ({at, children, color = PAPER}) => {
  const t = useT();
  const k = ez(t, at, 0.6);
  return (
    <div style={{padding: '26px 36px 18px', borderRadius: 16, background: 'linear-gradient(180deg,#1C1C20,#141417)', border: `3px solid ${color}`, textAlign: 'center', fontFamily: HEAD, fontSize: 70, color, lineHeight: 1.16, opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 50}px)`}}>
      {children}
    </div>
  );
};

const S53: React.FC = () => {
  const t = useT();
  const w = useW();
  const cui = w('S53', 'E aqui vale');
  const ggy = w('S53', 'GGY');
  const conc = w('S53', 'mesmo conceito');
  const ap = w('S53', 'apostas menos');
  const nao = w('S53', 'Não é o total');
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <Cam>
        <Box at={cui} x={0} y={130} w={1920} center>
          <Kicker at={cui}>O MESMO CUIDADO DO BRASIL</Kicker>
          <BigLine size={110} at={ggy}>
            <span style={{color: BLUE}}>GGY</span> (LÁ) = <span style={{color: GREEN}}>GGR</span> (AQUI)
          </BigLine>
          <BigLine size={44} at={conc} font={COND} style={{fontWeight: 600, letterSpacing: 3, color: GRAY}}>
            O MESMO CONCEITO
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 450, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30}}>
          <Term at={ap}>APOSTAS</Term>
          <div style={{fontFamily: HEAD, fontSize: 110, color: GRAY, opacity: ez(t, ap + 0.3, 0.4)}}>−</div>
          <Term at={ap + 0.4}>PRÊMIOS</Term>
          <div style={{fontFamily: HEAD, fontSize: 110, color: GRAY, opacity: ez(t, ap + 0.8, 0.4)}}>=</div>
          <Term at={ap + 1} color={BLUE}>
            GGY
          </Term>
        </div>
        <Box at={nao} x={0} y={700} w={1920} center>
          <span style={{display: 'inline-block', border: `4px solid ${RED}`, borderRadius: 10, padding: '8px 28px 2px', fontFamily: HEAD, fontSize: 56, color: PAPER, lineHeight: 1.2}}>NÃO É O TOTAL APOSTADO</span>
        </Box>
      </Cam>
      <Footer text={GC} at={ggy} />
    </AbsoluteFill>
  );
};

const S54: React.FC = () => {
  const w = useW();
  const seg = w('S54', 'Agora, segura');
  const lado = w('S54', 'outro lado');
  const ses = w('S54', 'as sessões');
  const cai = w('S54', 'caíram');
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a1416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={seg} x={110} y={170}>
          <Kicker at={seg}>AGORA, SEGURA</Kicker>
          <BigLine size={110} at={lado - 0.2}>
            O OUTRO LADO DO DADO
          </BigLine>
        </Box>
        <Box at={ses} x={110} y={420}>
          <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
            <Icon name="relogio" size={150} />
            <div>
              <Label color={PAPER} size={40}>
                SESSÕES DE MAIS DE 1 HORA
              </Label>
              <div style={{fontFamily: HEAD, fontSize: 230, color: RED, lineHeight: 1.15}}>
                −<Count to={12} at={cai} d={0.8} />%
              </div>
            </div>
            <Trend up={false} at={cai + 0.1} size={200} />
          </div>
        </Box>
      </Cam>
      <Footer text={GC} at={ses} />
    </AbsoluteFill>
  );
};

const S55: React.FC = () => {
  const t = useT();
  const w = useW();
  const dois = w('S55', 'Então os dois');
  const ver = w('S55', 'verdade');
  const ses = w('S55', 'as sessões longas');
  const rec = w('S55', 'a receita subiu');
  const sp = ez(t, ses - 0.2, 0.7);
  return (
    <AbsoluteFill>
      <DarkBg />
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(227,22,29,${0.16 * sp}) 0%, transparent 50%, rgba(34,181,115,${0.16 * ez(t, rec - 0.2, 0.7)}) 100%)`}} />
      <Vignette k={0.7} />
      <Cam>
        <Box at={dois} x={0} y={100} w={1920} center>
          <BigLine size={90} at={dois}>
            OS DOIS FATOS SÃO <span style={{color: YEL}}>VERDADE</span>
          </BigLine>
          <BigLine size={44} at={ver} font={COND} style={{fontWeight: 600, letterSpacing: 3, color: GRAY}}>
            AO MESMO TEMPO
          </BigLine>
        </Box>
        <Box at={ses} x={160} y={330} w={720} center>
          <Trend up={false} at={ses} size={180} />
          <Label color={PAPER} size={40}>
            SESSÕES LONGAS
          </Label>
          <div style={{fontFamily: HEAD, fontSize: 160, color: RED, lineHeight: 1.15}}>−12%</div>
        </Box>
        <div style={{position: 'absolute', left: 958, top: 330, width: 4, height: 420 * sp, background: 'rgba(255,255,255,0.3)'}} />
        <Box at={rec} x={1040} y={330} w={720} center>
          <Trend up at={rec} size={180} />
          <Label color={PAPER} size={40}>
            RECEITA DOS SLOTS
          </Label>
          <div style={{fontFamily: HEAD, fontSize: 160, color: GREEN, lineHeight: 1.15}}>+15,5%</div>
        </Box>
      </Cam>
      <Footer text={GC} at={dois} />
    </AbsoluteFill>
  );
};

const S56: React.FC = () => {
  const t = useT();
  const w = useW();
  const como = w('S56', 'Como as duas');
  const pis = w('S56', 'Os dados dão');
  const mas = w('S56', 'Mas pista');
  const prova = w('S56', 'não é prova');
  const sep = w('S56', 'E esse vídeo');
  const lx = 1300 + Math.sin(t * 1.3) * 60;
  const ly = 330 + Math.cos(t * 1.1) * 30;
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a2416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={como} x={110} y={170}>
          <Kicker at={como}>COMO AS DUAS COISAS CABEM JUNTAS?</Kicker>
          <BigLine size={120} at={pis}>
            OS DADOS DÃO <span style={{color: YEL}}>PISTAS</span>
          </BigLine>
          <BigLine size={140} at={mas} style={{marginTop: 20}}>
            PISTA <span style={{color: RED}}>≠</span> PROVA
          </BigLine>
          <BigLine size={48} at={sep} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY, marginTop: 14}}>
            ESSE VÍDEO VAI SEPARAR AS DUAS COISAS
          </BigLine>
        </Box>
        <div style={{position: 'absolute', left: lx, top: ly, opacity: ez(t, pis, 0.6)}}>
          <Icon name="lupa" size={300} color={YEL} />
        </div>
        <div style={{position: 'absolute', left: 1250, top: 650}}>
          <Stamp at={prova} size={60} rot={-8}>
            NÃO É PROVA
          </Stamp>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const S57: React.FC = () => {
  const t = useT();
  const w = useW();
  const ano = w('S57', 'Um ano depois');
  const menos = w('S57', 'menos giros');
  const c136 = w('S57', 'cento e trinta');
  const c124 = w('S57', 'pra cento');
  const v = Math.round(interpolate(t, [c124 - 0.1, c124 + 0.8], [136, 124], {...cl, easing: ease3}));
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={ano} x={110} y={150}>
          <Kicker at={ano}>1 ANO DEPOIS DO LIMITE POR GIRO</Kicker>
          <BigLine size={100} at={menos - 0.2}>
            SESSÕES COM <span style={{color: RED}}>MENOS GIROS</span>
          </BigLine>
        </Box>
        <Box at={c136 - 0.2} x={110} y={420}>
          <Label color={PAPER} size={36}>
            MÉDIA DE GIROS POR SESSÃO
          </Label>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 60, marginTop: 20}}>
            {[
              [136, c136, GRAY, 'ANTES'],
              [124, c124, RED, 'DEPOIS'],
            ].map(([n, a, c, l]) => {
              const k = ez(t, (a as number) - 0.1, 0.8);
              return (
                <div key={l as string} style={{textAlign: 'center'}}>
                  <div style={{fontFamily: HEAD, fontSize: 80, color: c as string, lineHeight: 1.15, opacity: k}}>{l === 'DEPOIS' ? v : n}</div>
                  <div style={{width: 200, height: ((n as number) / 136) * 220 * k, background: c as string, borderRadius: 8}} />
                  <Label size={28} style={{marginTop: 8}}>
                    {l}
                  </Label>
                </div>
              );
            })}
          </div>
        </Box>
        <Box at={c124 + 0.6} x={1100} y={470}>
          <div style={{fontFamily: HEAD, fontSize: 200, color: RED, lineHeight: 1.15}}>−12</div>
          <Label color={PAPER} size={36}>
            GIROS POR SESSÃO
          </Label>
        </Box>
      </Cam>
      <Footer text={GC} at={ano} />
    </AbsoluteFill>
  );
};

const Stat: React.FC<{at: number; label: string; big: React.ReactNode; delta: string; x: number}> = ({at, label, big, delta, x}) => (
  <Card at={at} x={x} y={300} w={760} top={GREEN}>
    <Label>{label}</Label>
    <div style={{fontFamily: HEAD, fontSize: 150, color: PAPER, lineHeight: 1.15}}>{big}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <Trend up at={at + 0.3} size={70} />
      <span style={{fontFamily: HEAD, fontSize: 80, color: GREEN, lineHeight: 1.15}}>{delta}</span>
    </div>
  </Card>
);

const S58: React.FC = () => {
  const w = useW();
  const so = w('S58', 'Só que');
  const mais = w('S58', 'teve mais jogo');
  const tri = w('S58', 'No último');
  const g = w('S58', 'vinte e cinco');
  const c = w('S58', 'E as contas');
  return (
    <AbsoluteFill>
      <DarkBg tint="#14241a" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={so} x={110} y={120}>
          <Kicker at={tri}>ÚLTIMO TRIMESTRE DO ANO FISCAL</Kicker>
          <BigLine size={110} at={mais - 0.2}>
            NO TOTAL, <span style={{color: GREEN}}>MAIS JOGO</span>
          </BigLine>
        </Box>
        <Stat at={g - 0.1} x={110} label="GIROS NO TRIMESTRE" big={<><Count to={25.1} at={g} d={1} dec={1} /> BI</>} delta="+7%" />
        <Stat at={c} x={1050} label="CONTAS ATIVAS POR MÊS" big="≈4,8 MI" delta="+6%" />
      </Cam>
      <Footer text={GC} at={tri} />
    </AbsoluteFill>
  );
};

const S59: React.FC = () => {
  const t = useT();
  const w = useW();
  const sej = w('S59', 'Ou seja');
  const mc = w('S59', 'mas mais contas');
  const exp = w('S59', 'É uma explicação');
  const cert = w('S59', 'não uma certeza');
  const ate = w('S59', 'Até porque');
  const mesma = w('S59', 'a mesma pessoa');
  const o1 = gone(t, ate - 0.3);
  const chips: [string, number, string][] = [
    ['MENOS GIROS POR SESSÃO', sej + 0.2, RED],
    ['MAIS CONTAS', mc, GREEN],
    ['MAIS GIROS SOMADOS', mc + 0.6, GREEN],
  ];
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <Cam>
        <div style={{opacity: o1}}>
          <Box at={sej} x={110} y={150}>
            <Kicker at={sej}>OU SEJA</Kicker>
            {chips.map(([txt, a, c]) => (
              <Box key={txt} at={a} x={0} y={0} dx={-50} dy={0} style={{position: 'relative', marginTop: 22}}>
                <span style={{display: 'inline-block', borderLeft: `14px solid ${c}`, background: 'rgba(255,255,255,0.06)', padding: '12px 28px 4px', fontFamily: HEAD, fontSize: 72, color: PAPER, lineHeight: 1.2}}>{txt}</span>
              </Box>
            ))}
          </Box>
          <Box at={exp} x={1120} y={260}>
            <Label color={PAPER} size={40}>
              É UMA EXPLICAÇÃO
            </Label>
            <div style={{fontFamily: HEAD, fontSize: 110, color: YEL, lineHeight: 1.16}}>POSSÍVEL</div>
            <div style={{marginTop: 16}}>
              <Stamp at={cert} size={56} rot={-6}>
                NÃO É CERTEZA
              </Stamp>
            </div>
          </Box>
        </div>
        <Box at={ate} x={0} y={170} w={1920} center>
          <BigLine size={120} at={ate}>
            CONTA ATIVA <span style={{color: RED}}>≠</span> PESSOA
          </BigLine>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50, marginTop: 50}}>
            <Icon name="pessoa" size={190} />
            <div style={{fontFamily: HEAD, fontSize: 120, color: GRAY, opacity: ez(t, mesma, 0.4)}}>→</div>
            {[0, 1, 2].map((i) => (
              <Pop key={i} at={mesma + 0.3 + i * 0.25}>
                <div style={{width: 170, height: 120, borderRadius: 14, border: `4px solid ${PAPER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: COND, fontWeight: 700, fontSize: 34, color: PAPER}}>CONTA {i + 1}</div>
              </Pop>
            ))}
          </div>
        </Box>
      </Cam>
      <Footer text={GC} at={sej} />
    </AbsoluteFill>
  );
};

const S60: React.FC = () => {
  const w = useW();
  const mer = w('S60', 'E o mercado');
  const som = w('S60', 'somando');
  const dez = w('S60', 'Dezessete');
  const q = w('S60', 'Quatro');
  return (
    <AbsoluteFill>
      <BRoll file="v10-londres-rua.mp4" len={10.88} from={3} dim={0.24} sat={0.5} blur={3} seed={60} rate={0.9} />
      <Vignette k={0.85} />
      <Cam>
        <Box at={mer} x={110} y={150}>
          <Kicker at={mer}>O MERCADO INTEIRO DO REINO UNIDO</Kicker>
          <BigLine size={54} at={som} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            SOMANDO TODOS OS TIPOS DE APOSTA
          </BigLine>
          <div style={{fontFamily: HEAD, fontSize: 300, color: PAPER, lineHeight: 1.15, opacity: 1}}>
            £<Count to={17.5} at={dez} d={1.1} dec={1} /> BI
          </div>
        </Box>
        <Box at={q} x={1220} y={360}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Trend up at={q} size={140} />
            <span style={{fontFamily: HEAD, fontSize: 150, color: GREEN, lineHeight: 1.15}}>+4,4%</span>
          </div>
          <Label color={PAPER} size={36}>
            NO ANO
          </Label>
        </Box>
      </Cam>
      <Footer text={GC} at={dez} />
    </AbsoluteFill>
  );
};

const S61: React.FC = () => {
  const t = useT();
  const w = useW();
  const jp = w('S61', 'E o jogo');
  const que = w('S61', 'que é quando');
  const fic = w('S61', 'Ficou em');
  const est = w('S61', 'Estável');
  const k = interpolate(t, [fic - 0.2, fic + 1.2], [0, 1], {...cl, easing: ease3});
  const pts = Array.from({length: 9}, (_, i) => [i * 130, 120 + Math.sin(i * 1.7) * 8] as [number, number]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  return (
    <AbsoluteFill>
      <DarkBg tint="#16202e" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={jp} x={110} y={150}>
          <Kicker at={jp}>JOGO PROBLEMÁTICO</Kicker>
          <BigLine size={52} at={que} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            QUANDO A APOSTA JÁ VIROU UM PROBLEMA NA VIDA DA PESSOA
          </BigLine>
          <div style={{fontFamily: HEAD, fontSize: 250, color: PAPER, lineHeight: 1.15, opacity: ez(t, fic, 0.5)}}>2,4%</div>
        </Box>
        <svg width={1100} height={260} style={{position: 'absolute', left: 720, top: 470, overflow: 'visible'}}>
          <line x1={0} y1={240} x2={1050} y2={240} stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
          <path d={d} stroke={YEL} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${1100 * k} 2000`} />
        </svg>
        <div style={{position: 'absolute', left: 1400, top: 360}}>
          <Stamp at={est} size={70} rot={-6} color={YEL}>
            ESTÁVEL
          </Stamp>
        </div>
      </Cam>
      <Footer text={GC + ' · linha ilustrativa (só a tendência)'} at={fic} />
    </AbsoluteFill>
  );
};

const S62: React.FC = () => {
  const t = useT();
  const w = useW();
  const dois = w('S62', 'Agora, dois');
  const pri = w('S62', 'Primeiro');
  const set = w('S62', 'setenta');
  const resto = w('S62', 'O resto');
  const k = interpolate(t, [set - 0.2, set + 1], [0, 0.7], {...cl, easing: ease3});
  const R = 200;
  const C0 = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a2416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={dois} x={110} y={150}>
          <Kicker at={dois}>DOIS CUIDADOS ANTES DE CONCLUIR</Kicker>
          <BigLine size={100} at={pri}>
            <span style={{color: YEL}}>1.</span> COBERTURA
          </BigLine>
          <BigLine size={54} at={pri + 0.6} font={COND} style={{fontWeight: 600, letterSpacing: 2}}>
            OS DADOS DAS OPERADORAS DE SLOTS
          </BigLine>
          <BigLine size={54} at={set - 0.3} font={COND} style={{fontWeight: 600, letterSpacing: 2}}>
            COBREM CERCA DE <span style={{color: YEL}}>70% DO MERCADO</span>
          </BigLine>
          <BigLine size={54} at={resto} font={COND} style={{fontWeight: 600, letterSpacing: 2, color: GRAY}}>
            O RESTO NÃO ESTÁ NESSA CONTA.
          </BigLine>
        </Box>
        <svg width={520} height={520} style={{position: 'absolute', left: 1260, top: 160, opacity: ez(t, set - 0.4, 0.5)}}>
          <circle cx={260} cy={260} r={R} stroke="rgba(255,255,255,0.12)" strokeWidth={80} fill="none" />
          <circle cx={260} cy={260} r={R} stroke={YEL} strokeWidth={80} fill="none" strokeDasharray={`${C0 * k} ${C0}`} transform="rotate(-90 260 260)" />
          <text x={260} y={290} textAnchor="middle" fontFamily="Anton" fontSize={100} fill={PAPER}>
            {Math.round(k * 100)}%
          </text>
        </svg>
        <Box at={resto + 0.2} x={1440} y={700}>
          <span style={{fontFamily: HEAD, fontSize: 60, color: GRAY}}>30% ?</span>
        </Box>
      </Cam>
      <Footer text={GC} at={set} />
    </AbsoluteFill>
  );
};

const S63: React.FC = () => {
  const w = useW();
  const imp = w('S63', 'Isso importa');
  const parte = w('S63', 'se uma parte');
  const est = w('S63', 'E as estimativas');
  const prop = w('S63', 'E a própria');
  const pode = w('S63', 'Isso pode');
  const cards: [number, string, string, React.ReactNode][] = [
    [parte, 'MERCADO ILEGAL', 'QUEM FOI JOGAR FORA DO MERCADO LEGAL NÃO APARECE', <Icon key="a" name="alerta" size={90} color={RED} />],
    [est, 'ESTIMATIVAS', 'O TAMANHO DO ILEGAL MUDA CONFORME QUEM PAGA A PESQUISA', <Icon key="b" name="lupa" size={90} color={YEL} />],
    [prop, 'MEDIÇÃO MUDOU', 'ALGUMAS OPERADORAS MUDARAM COMO MEDEM A SESSÃO', <Icon key="c" name="relogio" size={90} color={BLUE} />],
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="#2a2416" />
      <Vignette k={0.7} />
      <Cam>
        <Box at={imp} x={110} y={110}>
          <BigLine size={90} at={imp}>
            <span style={{color: YEL}}>2.</span> O QUE OS DADOS NÃO MOSTRAM
          </BigLine>
        </Box>
        {cards.map(([a, h, txt, ic], i) => (
          <Card key={h} at={a} x={110 + i * 580} y={290} w={540} h={420} top={i === 0 ? RED : i === 1 ? YEL : BLUE}>
            {ic}
            <div style={{fontFamily: HEAD, fontSize: 60, color: PAPER, lineHeight: 1.16, marginTop: 14}}>{h}</div>
            <Label color={GRAY} size={28} style={{marginTop: 10}}>
              {txt}
            </Label>
          </Card>
        ))}
        <Box at={pode} x={0} y={745} w={1920} center>
          <Label color={PAPER} size={34}>
            ISSO PODE TER MEXIDO NESSES NÚMEROS
          </Label>
        </Box>
      </Cam>
      <Footer text={GC + ' · notas sobre os dados'} at={imp} />
    </AbsoluteFill>
  );
};

const S64: React.FC = () => {
  const t = useT();
  const w = useW();
  const da = w('S64', 'Então o que');
  const que = w('S64', 'Que no ano');
  const nd = w('S64', 'O que não');
  const caus = w('S64', 'uma coisa causou');
  const junto = w('S64', 'Acontecer junto');
  const o1 = gone(t, junto - 0.3);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.7} />
      <Cam>
        <div style={{opacity: o1}}>
          <Card at={da} x={110} y={150} w={820} h={560} top={GREEN}>
            <div style={{fontFamily: HEAD, fontSize: 80, color: GREEN, lineHeight: 1.16}}>✓ DÁ PRA DIZER</div>
            <div style={{fontFamily: HEAD, fontSize: 58, color: PAPER, lineHeight: 1.2, marginTop: 20, opacity: ez(t, que, 0.5)}}>NO ANO DO LIMITE:</div>
            <div style={{fontFamily: HEAD, fontSize: 58, color: PAPER, lineHeight: 1.2, opacity: ez(t, que + 0.6, 0.5)}}>SESSÕES LONGAS ↓</div>
            <div style={{fontFamily: HEAD, fontSize: 58, color: PAPER, lineHeight: 1.2, opacity: ez(t, que + 1.2, 0.5)}}>RECEITA ↑</div>
          </Card>
          <Card at={nd} x={990} y={150} w={820} h={560}>
            <div style={{fontFamily: HEAD, fontSize: 80, color: RED, lineHeight: 1.16}}>✕ NÃO DÁ PRA DIZER</div>
            <div style={{fontFamily: HEAD, fontSize: 58, color: PAPER, lineHeight: 1.2, marginTop: 20, opacity: ez(t, caus, 0.5)}}>QUE UMA COISA</div>
            <div style={{fontFamily: HEAD, fontSize: 58, color: PAPER, lineHeight: 1.2, opacity: ez(t, caus + 0.4, 0.5)}}>CAUSOU A OUTRA</div>
          </Card>
        </div>
        <Box at={junto} x={0} y={300} w={1920} center>
          <BigLine size={140} at={junto}>
            JUNTO <span style={{color: RED}}>≠</span> CAUSA
          </BigLine>
        </Box>
      </Cam>
    </AbsoluteFill>
  );
};

/** Gráfico ilustrativo: duas linhas (sessões longas descendo, receita subindo) com holofotes. */
const S65: React.FC = () => {
  const t = useT();
  const w = useW();
  const def = w('S65', 'Quem defende');
  const crit = w('S65', 'Quem critica');
  const mesmo = w('S65', 'É o mesmo');
  const k = interpolate(t, [0, 1.4], [0, 1], {...cl, easing: ease3});
  const spotL = ez(t, def, 0.5) * gone(t, crit - 0.1, 0.4);
  const spotR = ez(t, crit, 0.5) * gone(t, mesmo - 0.1, 0.4);
  const both = ez(t, mesmo, 0.5);
  const ox = 360;
  const oy = 220;
  return (
    <AbsoluteFill>
      <DarkBg />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g transform={`translate(${ox} ${oy})`}>
          <line x1={0} y1={500} x2={1200} y2={500} stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={500} stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
          <path d="M0 180 C 300 200, 700 300, 1150 400" stroke={RED} strokeWidth={12} fill="none" strokeDasharray={`${1300 * k} 2000`} strokeLinecap="round" />
          <path d="M0 360 C 300 330, 700 200, 1150 90" stroke={GREEN} strokeWidth={12} fill="none" strokeDasharray={`${1300 * k} 2000`} strokeLinecap="round" />
          <text x={1170} y={410} fontFamily="Oswald" fontWeight={700} fontSize={34} fill={RED}>SESSÕES LONGAS</text>
          <text x={1170} y={95} fontFamily="Oswald" fontWeight={700} fontSize={34} fill={GREEN}>RECEITA</text>
        </g>
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at 1250px 600px, transparent 0, transparent 230px, rgba(0,0,0,${0.75 * spotL}) 320px)`}} />
      <AbsoluteFill style={{background: `radial-gradient(circle at 1250px 300px, transparent 0, transparent 230px, rgba(0,0,0,${0.75 * spotR}) 320px)`}} />
      <Vignette k={0.6} />
      <Cam>
        <Box at={def} x={110} y={640} leave={crit - 0.1}>
          <RedBox size={56} at={def}>
            QUEM DEFENDE O LIMITE OLHA AQUI
          </RedBox>
        </Box>
        <Box at={crit} x={110} y={640} leave={mesmo - 0.1}>
          <RedBox size={56} at={crit} bg={GREEN}>
            QUEM CRITICA OLHA AQUI
          </RedBox>
        </Box>
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: both}}>
          <span style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 66, padding: '8px 30px 2px', lineHeight: 1.2}}>O MESMO GRÁFICO, DUAS LEITURAS</span>
        </div>
      </Cam>
      <Footer text="Gráfico ilustrativo: só a direção das duas medidas (Gambling Commission, 2025/26)" at={0.3} />
    </AbsoluteFill>
  );
};

export const B6: Entry[] = [
  ['S51', null, S51],
  ['S52', null, S52],
  ['S53', null, S53],
  ['S54', null, S54],
  ['S55', null, S55],
  ['S56', null, S56],
  ['S57', null, S57],
  ['S58', null, S58],
  ['S59', null, S59],
  ['S60', null, S60],
  ['S61', null, S61],
  ['S62', null, S62],
  ['S63', null, S63],
  ['S64', null, S64],
  ['S65', null, S65],
];

const A = At;
export const SFX6: Fx[] = [
  ['tick', A('S51', 'Ano fiscal'), 0.28],
  ['carimbo', A('S51', 'Praticamente'), 0.38],
  ['rasgo', A('S52', 'subiu', -0.08), 0.7],
  ['impacto', A('S52', 'subiu'), 0.6],
  ['ding', A('S52', 'quinze', 0.8), 0.3],
  ['tick', A('S52', 'Chegou'), 0.3],
  ['carimbo', A('S53', 'apostas menos', 1), 0.38],
  ['seco', A('S54', 'caíram'), 0.5],
  ['swish', A('S55', 'as sessões longas'), 0.25],
  ['swish', A('S55', 'a receita subiu'), 0.25],
  ['carimbo', A('S56', 'não é prova'), 0.45],
  ['tick', A('S57', 'cento e trinta'), 0.28],
  ['seco', A('S57', 'pra cento'), 0.45],
  ['impacto', A('S58', 'vinte e cinco'), 0.35],
  ['impacto', A('S58', 'E as contas'), 0.35],
  ['carimbo', A('S59', 'não uma certeza'), 0.42],
  ...Array.from({length: 3}, (_, i) => ['pulso', A('S59', 'a mesma pessoa', 0.3) + i * 0.25, 0.22] as Fx),
  ['impacto', A('S60', 'Dezessete'), 0.4],
  ['carimbo', A('S61', 'Estável'), 0.42],
  ['tick', A('S62', 'setenta'), 0.3],
  ...(['se uma parte', 'E as estimativas', 'E a própria'] as const).map((p) => ['swish', A('S63', p), 0.25] as Fx),
  ['impacto', A('S64', 'Acontecer junto'), 0.42],
  ['swish', A('S65', 'Quem defende'), 0.25],
  ['swish', A('S65', 'Quem critica'), 0.25],
];

export {Pop, RedBox};
