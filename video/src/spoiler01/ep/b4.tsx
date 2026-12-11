import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {TarjaCard} from './b1';
import {
  BigLine,
  COND,
  CiteCard,
  DarkBg,
  Footer,
  GRAY,
  HEAD,
  INK,
  Icon,
  Kicker,
  MiniTarja,
  PAPER,
  RED,
  RedBox,
  Squares,
  Strike,
  Vignette,
  cl,
  useShot,
  ease3,
  ez,
  out,
  useAt,
  usePop,
  useT,
} from './kit';

// Bloco 4 — virada + o final (S25–S32).

const Alert: React.FC<{at: number; size?: number}> = ({at, size = 220}) => {
  const t = useT();
  const p = usePop(at, 9);
  const pulse = 1 + 0.06 * Math.sin((t - at) * 6);
  return (
    <div style={{transform: `scale(${p * pulse})`, opacity: Math.min(1, p * 2), filter: `drop-shadow(0 0 ${30 + 20 * Math.sin((t - at) * 6)}px rgba(227,22,29,0.8))`}}>
      <Icon name="alerta" size={size} color={RED} />
    </div>
  );
};

/** S25 — a tela escurece: alerta antes do resultado. */
export const S25: React.FC = () => {
  const at = useAt();
  const t = useT();
  const dif = at('S25', 'tem uma');
  const guarda = at('S25', 'Guarda isso');
  const prim = at('S25', 'Primeiro');
  const a = out(t, prim - 0.3, 0.4);
  const {dur} = useShot();
  const push = interpolate(t, [0, dur], [1, 1.06], cl); // card longo (~15 s): aproximação lenta
  return (
    <AbsoluteFill style={{background: '#050506', transform: `scale(${push})`}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, rgba(227,22,29,${0.18 + 0.06 * Math.sin(t * 3)}) 0%, transparent 55%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: a}}>
        <Alert at={0.15} />
        <BigLine size={110} at={0.35} color={RED} style={{marginTop: 10}}>
          ATENÇÃO
        </BigLine>
        <BigLine size={64} at={dif} style={{textAlign: 'center', marginTop: 16}}>
          UMA DIFERENÇA IMPORTANTE
          <br />
          ENTRE ESSE TESTE E O BRASIL
        </BigLine>
        <div style={{marginTop: 26}}>
          <RedBox size={50} at={guarda} bg={PAPER} fg={INK}>
            GUARDA ISSO
          </RedBox>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}>
        <BigLine size={150} at={prim}>
          PRIMEIRO, <span style={{color: RED}}>O FINAL.</span>
        </BigLine>
      </div>
      <MiniTarja at={0.6} />
      <Footer text="Análise do canal" />
    </AbsoluteFill>
  );
};

/** S26 — fim do teste: 56 de 61 (92%), 18 permanentes. */
export const S26: React.FC = () => {
  const at = useAt();
  const t = useT();
  const c56 = at('S26', 'cinquenta e seis');
  const p92 = at('S26', 'Isso dá');
  const d18 = at('S26', 'E dezoito');
  const lit = Math.round(interpolate(t, [at('S26', 'Das sessenta') , c56 + 0.4], [0, 56], cl));
  const hi = Math.round(interpolate(t, [d18, d18 + 1.2], [0, 18], cl));
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.55} />
      <div style={{position: 'absolute', left: 150, top: 130}}>
        <Kicker at={0.1} color={RED}>
          FIM DO TESTE (DEZ/2022)
        </Kicker>
        <div style={{fontFamily: HEAD, fontSize: 190, color: PAPER, lineHeight: 0.95, opacity: ez(t, 0.3, 0.4)}}>
          <span style={{color: RED}}>{lit}</span> DE 61
        </div>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 44, color: PAPER, letterSpacing: 2, opacity: ez(t, 0.5, 0.4)}}>EMPRESAS CONTINUARAM</div>
        <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}>
          <RedBox size={70} at={p92}>
            92%
          </RedBox>
          <RedBox size={70} at={d18} bg={PAPER} fg={INK}>
            18 TORNARAM PERMANENTE
          </RedBox>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1150, top: 190}}>
        <Squares total={61} lit={lit} cols={8} size={60} gap={14} hi={hi} />
      </div>
      <MiniTarja at={0.4} />
      <Footer text="Autonomy / 4 Day Week Global, fev/2023" />
    </AbsoluteFill>
  );
};

/** O que fica por baixo da tarja. */
const Under: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontFamily: HEAD, color: PAPER}}>
    <div style={{textAlign: 'center'}}>
      <div style={{fontSize: 120, color: RED, lineHeight: 1}}>89%</div>
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 28, letterSpacing: 2}}>DAS EMPRESAS • AINDA EM 4 DIAS</div>
    </div>
    <div style={{textAlign: 'center'}}>
      <div style={{fontSize: 120, color: PAPER, lineHeight: 1}}>51%</div>
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 28, letterSpacing: 2}}>DAS EMPRESAS • PERMANENTE</div>
    </div>
  </div>
);

/** S27–S28 — volta o cartão; a tarja treme e é arrancada. */
export const S27: React.FC = () => {
  const at = useAt();
  const t = useT();
  const ag = at('S27', 'Porque aguentar');
  const rip = at('S28', 'sai') + 0.12;
  const showAg = ez(t, ag, 0.4) * out(t, at('S28', 'Então') - 0.2, 0.35);
  return (
    <TarjaCard
      showFinal={-1}
      showAno={-1}
      tarjaAt={-1}
      slam={false}
      shakeFrom={at('S28', 'Então')}
      ripAt={rip}
      under={<Under />}
      footer={t < at('S28', 'Então') ? 'Análise do canal' : "Autonomy, 'Making It Stick', fev/2024"}
      extra={
        <div style={{position: 'absolute', left: 0, right: 0, top: 762, textAlign: 'center', opacity: showAg}}>
          <span style={{background: RED, color: '#fff', fontFamily: HEAD, fontSize: 56, padding: '4px 26px 0'}}>AGUENTAR 6 MESES ≠ MANTER</span>
        </div>
      }
    />
  );
};

/** S29 — revelado: 89% e 51% DAS EMPRESAS. */
export const S29: React.FC = () => {
  const at = useAt();
  const t = useT();
  const a = at('S29', 'oitenta e nove');
  const b = at('S29', 'cinquenta e um');
  // Os números já foram revelados no rasgo (S28): aqui eles crescem sem recontar do zero
  // e pulsam quando a voz diz cada um.
  const grow = ez(t, 0, 0.7);
  const pulse = (x: number) => 1 + 0.07 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (t - (x - 0.15)) / 0.4))));
  const n89 = 89;
  const n51 = 51;
  const ka = grow * pulse(a);
  const kb = grow * pulse(b);
  return (
    <AbsoluteFill>
      <DarkBg tint="#2b0d0f" />
      <Vignette k={0.6} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}>
        <Kicker at={0} color={RED}>
          UM ANO DEPOIS (FEV/2024)
        </Kicker>
      </div>
      <div style={{position: 'absolute', left: 150, right: 150, top: 200, display: 'flex', justifyContent: 'space-around'}}>
        <div style={{textAlign: 'center', opacity: grow, transform: `scale(${0.8 + 0.2 * ka})`}}>
          <div style={{fontFamily: HEAD, fontSize: 330, color: RED, lineHeight: 0.95}}>{n89}%</div>
          <div style={{fontFamily: HEAD, fontSize: 64, color: PAPER}}>DAS EMPRESAS</div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 2, color: GRAY}}>AINDA NA SEMANA DE 4 DIAS</div>
        </div>
        <div style={{textAlign: 'center', opacity: grow, transform: `scale(${0.8 + 0.2 * kb})`}}>
          <div style={{fontFamily: HEAD, fontSize: 330, color: PAPER, lineHeight: 0.95}}>{n51}%</div>
          <div style={{fontFamily: HEAD, fontSize: 64, color: PAPER}}>DAS EMPRESAS</div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 2, color: GRAY}}>TORNARAM PERMANENTE</div>
        </div>
      </div>
      <Footer text="Autonomy, 'Making It Stick', fev/2024" />
    </AbsoluteFill>
  );
};

/** S30 — sujeito da frase: empresas, não trabalhadores. */
export const S30: React.FC = () => {
  const at = useAt();
  const t = useT();
  const emp = at('S30', 'empresas');
  const nao = at('S30', 'não oitenta');
  const u = ez(t, emp, 0.5);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.55} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}>
        <Kicker at={0.1}>REPARA NO SUJEITO DA FRASE</Kicker>
        <div style={{display: 'inline-block', position: 'relative', marginTop: 10}}>
          <BigLine size={150} at={emp - 0.1}>
            EMPRESAS
          </BigLine>
          <div style={{position: 'absolute', left: 0, bottom: -6, height: 14, width: `${u * 100}%`, background: RED, borderRadius: 7}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 230, right: 230, top: 430, display: 'flex', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: ez(t, at('S30', 'São'), 0.4)}}>
          <div style={{background: RED, borderRadius: 20, padding: 16}}>
            <Icon name="predio" size={150} color="#fff" />
          </div>
          <div style={{fontFamily: HEAD, fontSize: 64, color: PAPER, lineHeight: 1.05}}>
            89% DAS
            <br />
            61 EMPRESAS
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: ez(t, nao, 0.4)}}>
          <div style={{position: 'relative', border: `4px solid ${GRAY}`, borderRadius: 20, padding: 16}}>
            <Icon name="pessoa" size={150} color={GRAY} />
            <svg width={190} height={190} style={{position: 'absolute', left: -4, top: -4}}>
              <path d="M20 20 L170 170" stroke={RED} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ez(t, nao + 0.5, 0.3)} />
            </svg>
          </div>
          <div style={{fontFamily: HEAD, fontSize: 64, color: GRAY, lineHeight: 1.05}}>
            <Strike at={nao + 0.5}>NÃO 89% DOS</Strike>
            <br />
            <Strike at={nao + 0.6}>TRABALHADORES</Strike>
          </div>
        </div>
      </div>
      <Footer text="Autonomy, fev/2024" />
    </AbsoluteFill>
  );
};

/** S31 — 51% = mais da metade: experiência virou regra da casa. */
export const S31: React.FC = () => {
  const at = useAt();
  const t = useT();
  const fill = interpolate(t, [0.3, at('S31', 'mais da') + 0.3], [0, 0.51], {...cl, easing: ease3});
  const half = ez(t, at('S31', 'mais da'), 0.4);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.55} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center'}}>
        <BigLine size={130} at={0.1}>
          <span style={{color: RED}}>51%</span> DAS EMPRESAS
        </BigLine>
      </div>
      <div style={{position: 'absolute', left: 260, right: 260, top: 380, height: 120, borderRadius: 14, background: 'rgba(255,255,255,0.1)', border: `3px solid rgba(255,255,255,0.25)`, overflow: 'hidden'}}>
        <div style={{width: `${fill * 100}%`, height: '100%', background: RED}} />
      </div>
      <div style={{position: 'absolute', left: 958, top: 350, width: 4, height: 180, background: PAPER, opacity: half}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 545, textAlign: 'center', opacity: half}}>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 4, color: PAPER}}>METADE</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 24}}>
        <RedBox size={56} at={at('S31', 'mais da')}>
          MAIS DA METADE
        </RedBox>
        <RedBox size={56} at={at('S31', 'transformaram')} bg={PAPER} fg={INK}>
          EXPERIÊNCIA VIROU REGRA DA CASA
        </RedBox>
      </div>
      <Footer text="Autonomy, fev/2024" />
    </AbsoluteFill>
  );
};

/** S32 — a maioria não voltou atrás... mas lembra do alerta? */
export const S32: React.FC = () => {
  const at = useAt();
  const t = useT();
  const so = at('S32', 'Só que');
  const lembra = at('S32', 'Lembra');
  const cardOut = out(t, so - 0.2, 0.4);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.6} />
      <div style={{opacity: cardOut}}>
        <CiteCard
          source="THE GUARDIAN"
          date="22/02/2024"
          headline="Um ano depois, a maioria das empresas do teste britânico manteve a semana de quatro dias"
          at={0.1}
          style={{left: 330, top: 130}}
          w={1260}
        />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ez(t, so, 0.4)}}>
        <BigLine size={96} at={so}>
          NÃO É O FIM DA HISTÓRIA
        </BigLine>
        <div style={{marginTop: 30}}>{t > lembra - 0.2 && <AlertAt at={lembra} />}</div>
        <BigLine size={120} at={lembra} color={RED} style={{marginTop: 10}}>
          LEMBRA DO ALERTA?
        </BigLine>
      </div>
      <Footer text="The Guardian, 22/02/2024" />
    </AbsoluteFill>
  );
};
const AlertAt: React.FC<{at: number}> = ({at}) => <Alert at={at} size={180} />;
