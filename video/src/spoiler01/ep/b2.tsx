import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {
  Arrow,
  BRoll,
  BigLine,
  COND,
  CiteCard,
  DarkBg,
  FlagCard,
  Footer,
  GRAY,
  HEAD,
  INK,
  Icon,
  Item,
  Kicker,
  MiniTarja,
  PAPER,
  Panel,
  RED,
  RedBox,
  SANS,
  Stamp,
  Strike,
  Vignette,
  cl,
  ease3,
  ez,
  out,
  src,
  useAt,
  usePop,
  useShot,
  useT,
} from './kit';

// Bloco 2 — Brasil agora (S05–S15).

/** S05 — manchete da promulgação, depois o cartão da EC 141. */
export const S05: React.FC = () => {
  const t = useT();
  const at = useAt();
  const art = at('S05', 'Ela mexe') - 0.2;
  const toCard = ez(t, art, 0.5);
  const zoom = interpolate(t, [0, art], [1.0, 1.06], cl);
  return (
    <AbsoluteFill style={{background: INK}}>
      <AbsoluteFill style={{opacity: 1 - toCard}}>
        <BRoll file="v10-timelapse.mp4" dim={0.25} sat={0.5} />
        {/* Manchete resumida pelo canal (não é print de site): fonte oficial, como no card do STF. */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, transform: `scale(${zoom})`, transformOrigin: '42% 40%'}}>
          <CiteCard
            source="DOU • DIÁRIO OFICIAL DA UNIÃO"
            date="16/10/2026"
            headline="Promulgada a Emenda Constitucional 141: dois dias de descanso por semana e jornada menor, sem corte de salário"
            style={{left: 360, top: 170}}
            w={1200}
          />
        </div>
        <div style={{position: 'absolute', left: 1290, top: 600, transform: 'rotate(-3deg)'}}>
          <RedBox size={60} at={at('S05', 'Em dezesseis')}>
            16/10/2026
          </RedBox>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: toCard}}>
        <DarkBg />
        <div style={{position: 'absolute', left: 200, top: 140, transform: `translateY(${(1 - toCard) * 40}px)`}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 30}}>
            <div style={{fontFamily: HEAD, fontSize: 200, color: RED, lineHeight: 0.95}}>EC 141</div>
            <div style={{fontFamily: HEAD, fontSize: 90, color: PAPER}}>/2026</div>
          </div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 44, letterSpacing: 3, color: GRAY, marginBottom: 30}}>PROMULGADA EM 16/10/2026</div>
          <Item at={art + 0.3} size={62}>
            ALTERA O ART. 7º DA CONSTITUIÇÃO
          </Item>
          <Item at={at('S05', 'não precisa')} size={62}>
            SEM SANÇÃO DO PRESIDENTE
          </Item>
          <Item at={at('S05', 'foi promulgada')} size={62}>
            PROMULGADA E PUBLICADA NO MESMO DIA
          </Item>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 170,
            top: 150,
            width: 380,
            height: 500,
            background: PAPER,
            borderRadius: 10,
            transform: `rotate(5deg) translateY(${(1 - toCard) * 60}px)`,
            boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
            padding: 36,
          }}
        >
          <div style={{fontFamily: HEAD, fontSize: 40, color: INK}}>CONSTITUIÇÃO</div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 30, color: RED, marginTop: 6}}>ART. 7º</div>
          {[100, 92, 96, 70, 100, 88, 94, 60, 80].map((w, i) => (
            <div key={i} style={{height: 12, borderRadius: 6, background: 'rgba(0,0,0,0.14)', marginTop: 20, width: `${w}%`}} />
          ))}
          <div style={{position: 'absolute', right: 20, bottom: 30}}>
            <Stamp at={at('S05', 'publicada no') + 0.1} size={38} rot={-12}>
              PUBLICADA
            </Stamp>
          </div>
        </div>
      </AbsoluteFill>
      <Footer text="DOU, 16/10/2026" />
    </AbsoluteFill>
  );
};

/** S06 — o que muda: 2 dias de repouso, limite de horas cai, sem redução de salário. */
export const S06: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <BRoll file="v10-timelapse.mp4" from={6} dim={0.22} sat={0.4} blur={3} />
      <Vignette />
      <div style={{position: 'absolute', left: 200, top: 150}}>
        <Kicker at={0.1}>EC 141/2026</Kicker>
        <BigLine size={130} at={0.2}>
          O QUE <span style={{color: RED}}>MUDA</span>
        </BigLine>
        <div style={{height: 24}} />
        <Item at={at('S06', 'Primeira')} mark="1" size={70}>
          REPOUSO SEMANAL REMUNERADO: 2 DIAS
        </Item>
        <Item at={at('S06', 'Segunda')} mark="2" size={70}>
          O LIMITE DE HORAS CAI
        </Item>
        <div style={{marginTop: 40}}>
          <RedBox size={74} at={at('S06', 'tudo isso')}>
            SEM REDUÇÃO DE SALÁRIO
          </RedBox>
        </div>
      </div>
      <Footer text="EC 141/2026" />
    </AbsoluteFill>
  );
};

/** Linha do tempo da EC 141 (S07, S09, S47). */
export const Timeline: React.FC<{
  p1: number;
  p2: number;
  p3: number;
  gap?: number;
  fake?: [number, number];
  now?: number;
  so40?: number;
  lupas?: [number, number, number];
  focus?: [number, number][]; // [tempo, x do foco]
  labels?: [string, string][];
}> = ({p1, p2, p3, gap, fake, now, so40, lupas, focus = [], labels}) => {
  const t = useT();
  const X = [360, 960, 1560];
  const pts = [
    {at: p1, date: '16/10/2026', lab: 'PROMULGAÇÃO'},
    {at: p2, date: '16/12/2026', lab: 'COMEÇA A VALER'},
    {at: p3, date: 'DEZ/2027', lab: '40h'},
  ].map((p, i) => (labels ? {...p, date: labels[i][0], lab: labels[i][1]} : p));
  // câmera: zoom leve no ponto em foco
  let fx = 960;
  let z = 1;
  for (const [ft, x] of focus) {
    const k = ez(t, ft, 0.9);
    fx = fx + (x - fx) * k;
    z = z + (1.08 - z) * k;
  }
  const line = Math.max(ez(t, p1 - 0.4, 0.5) * 0.04, Math.max(ez(t, p1, 0.4) * 0.33, ez(t, p2, 0.8) * 0.5, ez(t, p3, 0.8) * 1));
  return (
    <AbsoluteFill style={{transform: `scale(${z}) translateX(${(960 - fx) * 0.18}px)`, transformOrigin: `${fx}px 540px`}}>
      <div style={{position: 'absolute', left: X[0], top: 520, width: X[2] - X[0], height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.15)'}} />
      <div style={{position: 'absolute', left: X[0], top: 520, width: (X[2] - X[0]) * line, height: 10, borderRadius: 5, background: RED, boxShadow: '0 0 20px rgba(227,22,29,0.6)'}} />
      {pts.map((p, i) => {
        const k = ez(t, p.at, 0.45);
        const pop = Math.max(0, 1 - Math.abs(t - p.at - 0.25) * 4);
        return (
          <div key={i} style={{position: 'absolute', left: X[i] - 260, top: 280, width: 520, textAlign: 'center', opacity: (0.25 + 0.75 * k) * ez(t, Math.min(p1, p2, p3) - 0.7, 0.4)}}>
            <div style={{fontFamily: HEAD, fontSize: 84, color: k > 0.5 ? PAPER : GRAY, lineHeight: 1}}>{p.date}</div>
            <div style={{fontFamily: COND, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: k > 0.5 ? RED : GRAY, marginTop: 8}}>{p.lab}</div>
            <div
              style={{
                margin: '46px auto 0',
                width: 54,
                height: 54,
                borderRadius: '50%',
                background: k > 0.5 ? RED : INK,
                border: `6px solid ${k > 0.5 ? PAPER : GRAY}`,
                transform: `scale(${1 + pop * 0.4})`,
                boxShadow: k > 0.5 ? '0 0 0 12px rgba(227,22,29,0.25)' : 'none',
              }}
            />
          </div>
        );
      })}
      {gap !== undefined && (
        <div style={{position: 'absolute', left: X[0] + 30, top: 620, width: X[1] - X[0] - 60, opacity: ez(t, gap, 0.4)}}>
          <svg width="100%" height={40} viewBox="0 0 540 40" preserveAspectRatio="none">
            <path d="M2 2 V20 H538 V2" fill="none" stroke={PAPER} strokeWidth={4} />
          </svg>
          <div style={{textAlign: 'center', fontFamily: HEAD, fontSize: 58, color: PAPER, marginTop: 4}}>+ 2 MESES</div>
        </div>
      )}
      {fake && (
        <div style={{position: 'absolute', left: X[1] - 330, top: 150, opacity: ez(t, fake[0], 0.3), transform: 'rotate(-6deg)'}}>
          <div style={{fontFamily: HEAD, fontSize: 70, color: GRAY}}>
            <Strike at={fake[1]}>15/12</Strike>
          </div>
        </div>
      )}
      {now !== undefined && (
        <div style={{position: 'absolute', left: X[1] - 120, top: 690}}>
          <Stamp at={now} size={64} rot={-8}>
            AGORA: 42h
          </Stamp>
        </div>
      )}
      {so40 !== undefined && (
        <div style={{position: 'absolute', left: X[2] - 250, top: 690, width: 500, textAlign: 'center'}}>
          <RedBox size={48} at={so40}>
            40h SÓ EM DEZ/2027
          </RedBox>
        </div>
      )}
      {lupas &&
        lupas.map((la, i) => {
          const p = popAt(t, la);
          return (
            <div key={i} style={{position: 'absolute', left: X[i] - 60, top: 640, transform: `scale(${p}) rotate(${(1 - p) * 20}deg)`, opacity: Math.min(1, p * 2)}}>
              <div style={{width: 120, height: 120, borderRadius: '50%', background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 30px rgba(0,0,0,0.6)'}}>
                <Icon name="lupa" size={76} color="#fff" />
              </div>
            </div>
          );
        })}
    </AbsoluteFill>
  );
};
// pop sem hook (para usar dentro de map)
const popAt = (t: number, at: number) => {
  const x = interpolate(t, [at, at + 0.35], [0, 1], cl);
  return x <= 0 ? 0 : ease3(x) + 0.15 * Math.sin(x * Math.PI);
};

/** S07 — calendário: 16/10 promulgação, 16/12 começa a valer, não é 15/12. */
export const S07: React.FC = () => {
  const at = useAt();
  const t = useT();
  return (
    <AbsoluteFill>
      <DarkBg />
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', opacity: out(t, at('S07', 'Passo um') - 1.05, 0.35)}}>
        <Kicker at={0.1} color={RED}>
          PRESTA ATENÇÃO
        </Kicker>
        <BigLine size={110} at={0.3}>
          O CALENDÁRIO DA EC 141
        </BigLine>
      </div>
      <Timeline
        p1={at('S07', 'Passo um')}
        p2={at('S07', 'Passo dois')}
        p3={9999}
        gap={at('S07', 'dois meses depois da')}
        fake={[at('S07', 'Não é dia'), at('S07', 'É dia', 1)]}
        focus={[[at('S07', 'Não é dia') - 0.3, 960]]}
      />
      <Footer text="EC 141/2026, art. 10, I" />
    </AbsoluteFill>
  );
};

/** S08 — a partir de 16/12: 2 dias de repouso e 44h → 42h. */
export const S08: React.FC = () => {
  const at = useAt();
  const t = useT();
  const strikeAt = at('S08', 'para quarenta e duas');
  const novo = usePop(at('S08', 'quarenta e duas'), 11);
  return (
    <AbsoluteFill>
      <DarkBg />
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center'}}>
        <Kicker at={0.1}>A PARTIR DE 16/12/2026</Kicker>
      </div>
      <div style={{position: 'absolute', left: 170, top: 290, width: 700}}>
        <Panel at={at('S08', 'nesse dia')} style={{position: 'relative', padding: '40px 50px'}}>
          <div style={{fontFamily: HEAD, fontSize: 230, color: RED, lineHeight: 0.9}}>2</div>
          <div style={{fontFamily: HEAD, fontSize: 70, color: PAPER, lineHeight: 1.05}}>DIAS DE REPOUSO POR SEMANA</div>
        </Panel>
      </div>
      <div style={{position: 'absolute', left: 980, top: 290, width: 780}}>
        <Panel at={at('S08', 'E o limite') - 0.2} style={{position: 'relative', padding: '40px 50px', height: 404}}>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 4, color: GRAY}}>LIMITE DA JORNADA</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 20}}>
            <div style={{fontFamily: HEAD, fontSize: 200, color: PAPER, lineHeight: 1, opacity: ez(t, at('S08', 'quarenta e quatro') - 0.1, 0.3)}}>
              <Strike at={strikeAt}>44h</Strike>
            </div>
            <div style={{fontFamily: HEAD, fontSize: 200, color: RED, lineHeight: 1, transform: `scale(${novo})`, opacity: Math.min(1, novo * 2)}}>42h</div>
          </div>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 36, letterSpacing: 3, color: GRAY, opacity: ez(t, at('S08', 'por semana'), 0.4)}}>POR SEMANA</div>
        </Panel>
      </div>
      <Footer text="EC 141/2026, art. 10, I" />
    </AbsoluteFill>
  );
};

/** S09 — passo três: 40h só em dezembro de 2027; agora é 42h. */
export const S09: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <DarkBg />
      <Timeline
        p1={-5}
        p2={-5}
        p3={at('S09', 'Passo três')}
        now={at('S09', 'Agora o limite')}
        so40={at('S09', 'As quarenta')}
        focus={[
          [at('S09', 'Passo três'), 1400],
          [at('S09', 'Agora o limite') - 0.3, 960],
        ]}
      />
      <Footer text="EC 141/2026" />
    </AbsoluteFill>
  );
};

/** S10 — liminar do STF manteve 16/12. */
export const S10: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <DarkBg tint="#26262c" />
      <Vignette />
      <CiteCard
        source="STF • SUPREMO TRIBUNAL FEDERAL"
        date="12/11/2026"
        headline="Liminar mantém o início da nova jornada em 16 de dezembro"
        at={0.2}
        style={{left: 230, top: 150}}
        w={1060}
      />
      <div style={{position: 'absolute', left: 1180, top: 520, transform: 'rotate(-3deg)'}}>
        <RedBox size={62} at={at('S10', 'manteve')}>
          INÍCIO MANTIDO: 16/12
        </RedBox>
      </div>
      <div style={{position: 'absolute', left: 1380, top: 660}}>
        <Stamp at={at('S10', 'continua de pé')} size={56} rot={-9}>
          DATA DE PÉ
        </Stamp>
      </div>
      <Footer text="STF, liminar de 12/11/2026" />
    </AbsoluteFill>
  );
};

/** S11 — escala 6x1: 6 dias de trabalho, 1 de folga → 2 folgas. */
export const S11: React.FC = () => {
  const at = useAt();
  const t = useT();
  const sabe = at('S11', 'você sabe');
  const turn = ez(t, sabe, 0.6);
  const days = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
  const intro = at('S11', 'seis dias de');
  return (
    <AbsoluteFill>
      <BRoll file="v07-supermercado.mp4" from={4} dim={0.3} sat={0.7} />
      <Vignette />
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}>
        <BigLine size={120} at={at('S11', 'escala') - 0.1}>
          ESCALA <span style={{color: RED}}>6x1</span>
        </BigLine>
        <Kicker at={intro} color={PAPER} style={{marginTop: 6}}>
          6 DIAS DE TRABALHO • 1 DE FOLGA
        </Kicker>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center', gap: 22}}>
        {days.map((d, i) => {
          const k = ez(t, intro + i * 0.12, 0.3);
          // dia 3 (QUA) é a folga da 6x1; na virada a QUI também vira folga
          const off = i === 3 || (i === 4 && turn > 0.5);
          return (
            <div key={d} style={{textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
              <div
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 18,
                  background: off ? 'transparent' : RED,
                  border: off ? `6px dashed ${PAPER}` : 'none',
                  boxShadow: off ? 'none' : '0 14px 30px rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: HEAD,
                  fontSize: 44,
                  color: PAPER,
                  transform: i === 4 ? `rotateY(${turn * 180}deg)` : undefined,
                }}
              >
                <span style={{transform: i === 4 && turn > 0.5 ? 'rotateY(180deg)' : undefined}}>{off ? 'FOLGA' : ''}</span>
              </div>
              <div style={{fontFamily: COND, fontWeight: 600, fontSize: 34, color: PAPER, marginTop: 12, letterSpacing: 2}}>{d}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', opacity: ez(t, sabe + 0.4, 0.4)}}>
        <RedBox size={52} at={sabe + 0.4} bg={PAPER} fg={INK}>
          COM A EC 141: 2 FOLGAS POR SEMANA
        </RedBox>
      </div>
      <Footer text="EC 141/2026" />
    </AbsoluteFill>
  );
};

/** S12 — pergunta para os comentários. */
export const S12: React.FC = () => {
  const at = useAt();
  const t = useT();
  const q = at('S12', 'você trabalha');
  const typed = 'Trabalho na 6x1 hoje.';
  const n = Math.round(interpolate(t, [q + 0.6, q + 2.0], [0, typed.length], cl));
  return (
    <AbsoluteFill>
      <DarkBg tint="#3a1012" />
      <Vignette />
      <div style={{position: 'absolute', left: 180, top: 170}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{background: RED, borderRadius: 20, padding: 18, transform: `scale(${usePop(0.1)})`}}>
            <Icon name="chat" size={96} color="#fff" />
          </div>
          <BigLine size={110} at={0.2}>
            COMENTA AÍ
          </BigLine>
        </div>
        <BigLine size={96} at={q - 0.1} style={{marginTop: 30}}>
          VOCÊ TRABALHA NA <span style={{color: RED}}>6x1</span> HOJE?
        </BigLine>
      </div>
      <Panel at={q + 0.3} light style={{left: 1080, top: 520, width: 680, padding: '26px 32px', borderTop: `10px solid ${RED}`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 64, height: 64, borderRadius: '50%', background: '#c9c4bb'}} />
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: INK}}>@você</div>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: INK, marginTop: 16, minHeight: 50}}>
          {typed.slice(0, n)}
          <span style={{opacity: Math.floor(t * 2.5) % 2 ? 1 : 0}}>|</span>
        </div>
      </Panel>
      <Footer text="Spoiler do Brasil" />
    </AbsoluteFill>
  );
};

/** S13 — 14,8 milhões na 6x1 (DIEESE) e o que muda para eles. */
export const S13: React.FC = () => {
  const at = useAt();
  const t = useT();
  const c0 = at('S13', 'são cerca');
  const c1 = at('S13', 'catorze vírgula oito');
  const val = interpolate(t, [c0, c1 + 0.6], [0, 14.8], {...cl, easing: ease3});
  const mte = at('S13', 'O próprio');
  const muita = at('S13', 'é muita gente');
  const para = at('S13', 'Para essas');
  const left = out(t, para - 0.4, 0.5);
  return (
    <AbsoluteFill>
      <BRoll file="v06-mercado.mp4" from={2} dim={0.24} sat={0.6} />
      <Vignette />
      {/* capa estilizada do DIEESE */}
      <div style={{position: 'absolute', left: 1180, top: 150, opacity: ez(t, 0.1, 0.5) * left, transform: `rotate(4deg) translateY(${(1 - ez(t, 0.1, 0.5)) * 40}px)`}}>
        <div style={{width: 520, height: 640, background: PAPER, borderRadius: 8, padding: 40, boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: COND, fontWeight: 700, fontSize: 52, color: RED, letterSpacing: 3}}>DIEESE</div>
          <div style={{height: 6, background: INK, margin: '16px 0 26px'}} />
          <div style={{fontFamily: HEAD, fontSize: 58, color: INK, lineHeight: 1.05}}>SÍNTESE ESPECIAL Nº 24</div>
          <div style={{fontFamily: COND, fontWeight: 500, fontSize: 34, color: '#444', marginTop: 18, lineHeight: 1.2}}>ESCALA 6x1 NO BRASIL — DADOS DA RAIS/MTE 2024</div>
          {[90, 70, 84, 60, 76].map((w, i) => (
            <div key={i} style={{height: 12, borderRadius: 6, background: 'rgba(0,0,0,0.13)', marginTop: 22, width: `${w}%`}} />
          ))}
          <div style={{position: 'absolute', bottom: 34, left: 40, fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: RED}}>ILUSTRAÇÃO DO CANAL</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 180, top: 150, opacity: left}}>
        <Kicker at={0.1}>TRABALHADORES NA ESCALA 6x1</Kicker>
        <div style={{fontFamily: HEAD, fontSize: 260, color: PAPER, lineHeight: 0.95, opacity: ez(t, c0 - 0.2, 0.3)}}>
          <span style={{color: RED}}>{val.toFixed(1).replace('.', ',')}</span>
        </div>
        <div style={{fontFamily: HEAD, fontSize: 110, color: PAPER, lineHeight: 1, opacity: ez(t, c0, 0.3)}}>MILHÕES</div>
        <div style={{marginTop: 30}}>
          <RedBox size={46} at={mte} bg={PAPER} fg={INK}>
            MTE: ~14,9 MILHÕES
          </RedBox>
        </div>
        <div style={{marginTop: 22}}>
          <RedBox size={56} at={muita}>
            É MUITA GENTE
          </RedBox>
        </div>
      </div>
      {/* o que muda para eles */}
      <div style={{position: 'absolute', left: 200, top: 170, opacity: ez(t, para, 0.4)}}>
        <Kicker at={para}>PARA ESSAS PESSOAS</Kicker>
        <Item at={para + 0.4} size={76}>
          2 DIAS DE FOLGA REMUNERADA
        </Item>
        <Item at={at('S13', 'Em horas')} size={76}>
          44h <Arrow /> 42h = −2h POR SEMANA
        </Item>
        <Item at={at('S13', 'E o salário')} size={76}>
          SALÁRIO: IGUAL
        </Item>
      </div>
      <Footer text={t < para ? 'DIEESE, Síntese Especial nº 24 (RAIS/MTE 2024); MTE' : 'EC 141/2026'} />
    </AbsoluteFill>
  );
};

/** S14 — as empresas precisam refazer escalas: a empresa aguenta? */
export const S14: React.FC = () => {
  const at = useAt();
  const t = useT();
  const refaz = at('S14', 'refazer');
  const es = at('S14', 'eSocial');
  const q = usePop(at('S14', 'a empresa aguenta'), 10);
  const rows = ['ANA', 'BETO', 'CAIO', 'DUDA', 'EDU', 'FÁBIO'];
  const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const off1 = [3, 1, 4, 2, 5, 0];
  const off2 = [4, 2, 5, 3, 6, 1];
  const gridOut = out(t, at('S14', 'E aí aparece') - 0.2, 0.5);
  return (
    <AbsoluteFill>
      <BRoll file="v08-call-center.mp4" from={3} dim={0.25} sat={0.5} />
      <Vignette />
      <div style={{position: 'absolute', left: 150, top: 140, width: 760, opacity: gridOut}}>
        <Kicker at={0.1}>DO OUTRO LADO</Kicker>
        <BigLine size={104} at={0.2}>
          AS EMPRESAS
        </BigLine>
        <Item at={refaz} size={52}>
          REFAZER ESCALAS
        </Item>
        <Item at={at('S14', 'reorganizar')} size={52}>
          REORGANIZAR FOLGAS
        </Item>
        <Item at={at('S14', 'ajustar')} size={52}>
          AJUSTAR REGISTROS (EX.: eSOCIAL)
        </Item>
      </div>
      <Panel at={0.3} style={{left: 1000, top: 140, width: 780, padding: '30px 36px', opacity: gridOut}}>
        <div style={{display: 'grid', gridTemplateColumns: '140px repeat(7, 1fr)', gap: 8}}>
          <div />
          {days.map((d, i) => (
            <div key={i} style={{textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 28, color: GRAY}}>
              {d}
            </div>
          ))}
          {rows.map((r, ri) => {
            const swap = ez(t, refaz + 0.3 + ri * 0.25, 0.35);
            return (
              <React.Fragment key={r}>
                <div style={{fontFamily: COND, fontWeight: 600, fontSize: 28, color: PAPER, lineHeight: '58px'}}>{r}</div>
                {days.map((_, di) => {
                  const isOff = di === off1[ri] || (swap > 0.5 && di === off2[ri]);
                  return <div key={di} style={{height: 58, borderRadius: 8, background: isOff ? RED : 'rgba(255,255,255,0.14)', transform: `scale(${di === off2[ri] ? 1 + 0.18 * Math.sin(swap * Math.PI) : 1})`}} />;
                })}
              </React.Fragment>
            );
          })}
        </div>
        <div style={{display: 'flex', gap: 24, marginTop: 18, fontFamily: COND, fontWeight: 600, fontSize: 26, color: GRAY}}>
          <span>
            <span style={{display: 'inline-block', width: 22, height: 22, background: RED, borderRadius: 4, verticalAlign: -3}} /> FOLGA
          </span>
          <span style={{opacity: ez(t, es, 0.3), color: PAPER}}>→ REGISTRO NO eSOCIAL</span>
        </div>
      </Panel>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', transform: `scale(${q})`, opacity: Math.min(1, q * 2)}}>
        <div style={{display: 'inline-block', background: PAPER, color: INK, fontFamily: HEAD, fontSize: 150, padding: '10px 50px 0', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)'}}>
          A EMPRESA <span style={{color: RED}}>AGUENTA?</span>
        </div>
      </div>
      <Footer text="EC 141/2026" />
    </AbsoluteFill>
  );
};

/** S15 — "outro país já testou": sai o Brasil, entra o Reino Unido. */
export const S15: React.FC = () => {
  const at = useAt();
  const t = useT();
  const {dur} = useShot();
  const pais = at('S15', 'Outro país');
  const sw = ez(t, pais - 0.2, 0.8);
  const sai = ez(t, pais - 0.25, 0.3); // texto antigo sai antes de "OUTRO PAÍS" entrar (sem texto sobre texto)
  return (
    <AbsoluteFill>
      <BRoll file="v02-londres-rua.mp4" dim={interpolate(sw, [0, 1], [0.12, 0.35])} sat={0.6} />
      <Vignette />
      <div style={{position: 'absolute', left: 260 - sw * 900, top: 230, opacity: 1 - sw}}>
        <FlagCard file="bandeira-br.png" w={460} />
      </div>
      <div style={{position: 'absolute', left: 820, top: 300, width: 900, opacity: 1 - sai}}>
        <BigLine size={110} at={0.1}>
          ESSA PERGUNTA
        </BigLine>
        <BigLine size={110} at={0.3}>
          <span style={{color: RED}}>NÃO É NOVA</span>
        </BigLine>
      </div>
      <Img
        src={src('mapa-uk-alpha.png')}
        style={{
          position: 'absolute',
          right: 180,
          top: 90,
          height: 720,
          opacity: sw,
          transform: `translateX(${(1 - sw) * 500}px) scale(${interpolate(t, [0, dur], [1, 1.06])})`,
          filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7))',
        }}
      />
      <div style={{position: 'absolute', left: 150, top: 270}}>
        <BigLine size={130} at={pais + 0.2}>
          OUTRO PAÍS
        </BigLine>
        <BigLine size={130} at={pais + 0.45}>
          JÁ <span style={{color: RED}}>TESTOU</span>
        </BigLine>
        <div style={{marginTop: 30}}>
          <RedBox size={56} at={at('S15', 'resolveu testar')} bg={PAPER} fg={INK}>
            EM VEZ DE SÓ DISCUTIR
          </RedBox>
        </div>
      </div>
      <MiniTarja at={pais} />
      <Footer text="Autonomy / 4 Day Week Global" />
    </AbsoluteFill>
  );
};
