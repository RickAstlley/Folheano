import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Half} from './b1';
import {Timeline} from './b2';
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
  Item,
  Kicker,
  PAPER,
  Photo,
  RED,
  RedBox,
  Stamp,
  Vignette,
  ez,
  out,
  useAt,
  useShot,
  useT,
} from './kit';

// Bloco 6 — Brasil x Reino Unido (S39–S47).

const Row: React.FC<{y: number; label: string; la: number; br: React.ReactNode; ba: number; uk: React.ReactNode; ua: number; small?: boolean; hideLabel?: number}> = ({
  y,
  label,
  la,
  br,
  ba,
  uk,
  ua,
  small,
  hideLabel = 9999,
}) => {
  const t = useT();
  const kl = ez(t, la, 0.35) * (t < hideLabel ? 1 : 0);
  const kb = ez(t, ba, 0.4);
  const ku = ez(t, ua, 0.4);
  const fs = small ? 40 : 52;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, height: 110}}>
      <div style={{position: 'absolute', left: 90, width: 700, top: 0, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', textAlign: 'right', opacity: kb, transform: `translateX(${(1 - kb) * -40}px)`}}>
        <div style={{fontFamily: HEAD, fontSize: fs, color: PAPER, lineHeight: 1.05, textShadow: '0 4px 14px rgba(0,0,0,0.8)'}}>{br}</div>
      </div>
      <div style={{position: 'absolute', left: 960 - 130, width: 260, top: 26, height: 58, background: RED, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: COND, fontWeight: 700, fontSize: 32, letterSpacing: 3, color: '#fff', opacity: kl, transform: `scale(${0.7 + 0.3 * kl})`, boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>
        {label}
      </div>
      <div style={{position: 'absolute', left: 1130, width: 700, top: 0, height: 110, display: 'flex', alignItems: 'center', opacity: ku, transform: `translateX(${(1 - ku) * 40}px)`}}>
        <div style={{fontFamily: HEAD, fontSize: fs, color: PAPER, lineHeight: 1.05, textShadow: '0 4px 14px rgba(0,0,0,0.8)'}}>{uk}</div>
      </div>
    </div>
  );
};

/** S39–S43 — tabela comparativa que cresce linha a linha. */
export const S39: React.FC = () => {
  const at = useAt();
  const t = useT();
  const {dur} = useShot();
  const inL = ez(t, 0, 0.6);
  const inR = ez(t, 0.15, 0.6);
  const z = interpolate(t, [0, dur], [1.02, 1.12]);
  const igual = at('S43', 'Nesse ponto');
  return (
    <AbsoluteFill style={{background: INK}}>
      <Half side="l" img="trabalhadores-br-9x16.jpg" pos="50% 55%" k={inL} z={z} dim={0.3} />
      <Half side="r" img="trabalhadores-4-dias.jpg" pos="50% 40%" k={inR} z={z} dim={0.3} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.35), rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.1) 55%, rgba(0,0,0,0.35))'}} />
      <div style={{position: 'absolute', left: 957, top: 0, width: 6, height: 1080, background: PAPER, opacity: inR * 0.7}} />
      <div style={{position: 'absolute', left: 300, top: 120, display: 'flex', alignItems: 'center', gap: 20, opacity: inL}}>
        <FlagCard file="bandeira-br.png" w={120} />
        <div style={{fontFamily: HEAD, fontSize: 80, color: PAPER}}>BRASIL</div>
      </div>
      <div style={{position: 'absolute', left: 1130, top: 120, display: 'flex', alignItems: 'center', gap: 20, opacity: inR}}>
        <FlagCard file="bandeira-uk.png" w={120} />
        <div style={{fontFamily: HEAD, fontSize: 80, color: PAPER}}>REINO UNIDO</div>
      </div>
      <Row y={250} label="TAMANHO" la={at('S39', 'Tamanho')} uk="61 EMPRESAS • ~2.900 TRAB." ua={at('S39', 'no Reino')} br="~14,8 MI NA 6x1" ba={at('S39', 'No Brasil')} />
      <Row y={365} label="ENTRADA" la={at('S40', 'Entrada')} uk="VOLUNTÁRIA" ua={at('S40', 'lá')} br="LEI" ba={at('S40', 'Aqui')} />
      <Row y={480} label="FORMATO" la={at('S41', 'Formato')} uk="CADA EMPRESA O SEU" ua={at('S41', 'lá')} br="REGRA ÚNICA • 16/12/2026" ba={at('S41', 'Aqui')} />
      <Row
        y={595}
        label="JORNADA"
        la={at('S42', 'Redução')}
        uk={
          <>
            5 <Arrow /> 4 DIAS
            <br />
            <span style={{fontSize: 34, fontFamily: COND, fontWeight: 600}}>META: 100% DA PRODUTIVIDADE</span>
          </>
        }
        ua={at('S42', 'lá')}
        br={
          <>
            2 DIAS DE REPOUSO • 44h <Arrow /> 42h
            <br />
            <span style={{fontSize: 34, fontFamily: COND, fontWeight: 600}}>40h SÓ EM DEZ/2027</span>
          </>
        }
        ba={at('S42', 'Aqui')}
        small
      />
      <Row y={710} label="SALÁRIO" la={at('S43', 'Salário')} uk="MESMO SALÁRIO" ua={at('S43', 'lá')} br="SEM REDUÇÃO" ba={at('S43', 'Aqui')} hideLabel={igual + 0.05} />
      <div style={{position: 'absolute', left: 960 - 112, top: 716}}>
        <Stamp at={igual} size={72} rot={-8} color={PAPER} style={{background: RED}}>
          IGUAL
        </Stamp>
      </div>
      <Footer text="Autonomy; DIEESE; Fortune; 4 Day Week Global; EC 141/2026" />
    </AbsoluteFill>
  );
};

/** S44–S45 — o que o teste ensina (1, 2, 3). */
export const S44: React.FC = () => {
  const at = useAt();
  const t = useT();
  const p3 = at('S45', 'Terceiro');
  const mov = ez(t, p3 - 0.4, 0.6);
  return (
    <AbsoluteFill>
      <BRoll file="v09-reuniao.mp4" from={25} dim={0.22} sat={0.45} />
      <AbsoluteFill style={{opacity: mov}}>
        <Photo file="trabalhadores-br-9x16.jpg" dim={0.3} pos="50% 55%" />
      </AbsoluteFill>
      <Vignette />
      <div style={{position: 'absolute', left: 170, top: 130, transform: `translateY(${mov * -10}px)`}}>
        <Kicker at={0.1} color={RED}>
          O QUE O TESTE BRITÂNICO ENSINA
        </Kicker>
        <div style={{opacity: 1 - 0.55 * mov}}>
          <Item at={at('S44', 'Primeiro')} mark="1" size={60}>
            ENTRE QUEM TENTOU, A MAIORIA MANTEVE
          </Item>
          <div style={{marginLeft: 78, fontFamily: COND, fontWeight: 600, fontSize: 34, letterSpacing: 2, color: GRAY, opacity: ez(t, at('S44', 'reduzir'), 0.4)}}>
            SEM CORTAR SALÁRIO, NÃO FOI UM DESASTRE • 1 ANO DEPOIS, MAIS DA METADE PERMANENTE
          </div>
          <Item at={at('S44', 'Segundo')} mark="2" size={60}>
            LÁ: LIBERDADE DE FORMATO
          </Item>
          <Item at={at('S44', 'Aqui, a margem')} mark="2" size={60} markBg={PAPER} markFg={INK}>
            <span>
              AQUI: REGRA ÚNICA, <span style={{color: RED}}>2 MESES</span> PARA SE ADAPTAR
            </span>
          </Item>
        </div>
        <Item at={p3} mark="3" size={60}>
          EM HORAS: PASSO MENOR (44 <Arrow /> 42)
        </Item>
        <Item at={at('S45', 'Mas ele')} mark="3" size={60}>
          EM ESCALA: MILHÕES DE UMA VEZ
        </Item>
      </div>
      <Footer text={t < p3 ? 'Autonomy, fev/2024; EC 141/2026' : 'EC 141/2026; DIEESE'} />
    </AbsoluteFill>
  );
};

/** S46 — o que o teste não responde; quem vai responder é o Brasil. */
export const S46: React.FC = () => {
  const at = useAt();
  const t = useT();
  const quem = at('S46', 'Quem vai');
  const qs = out(t, quem - 0.3, 0.4);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Vignette k={0.55} />
      <div style={{position: 'absolute', left: 170, top: 140, opacity: qs}}>
        <Kicker at={0.1}>O QUE O TESTE NÃO RESPONDE</Kicker>
        <Item at={at('S46', 'Ele não diz')} mark="?" size={68}>
          E A EMPRESA QUE NÃO QUERIA MUDAR?
        </Item>
        <Item at={at('S46', 'Não diz como')} mark="?" size={68}>
          E UM PAÍS INTEIRO MUDANDO JUNTO?
        </Item>
        <div style={{marginTop: 30}}>
          <RedBox size={54} at={at('S46', 'Isso o Reino')} bg={PAPER} fg={INK}>
            ISSO O REINO UNIDO NÃO TESTOU
          </RedBox>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ez(t, quem, 0.45)}}>
        <Kicker at={quem}>QUEM VAI RESPONDER</Kicker>
        <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 20}}>
          <FlagCard file="bandeira-br.png" w={300} />
          <div>
            <BigLine size={150} at={quem + 0.1}>
              O BRASIL
            </BigLine>
            <RedBox size={70} at={at('S46', 'a partir')}>
              A PARTIR DE 16/12
            </RedBox>
          </div>
        </div>
      </div>
      <Footer text="Análise do canal" />
    </AbsoluteFill>
  );
};

/** S47 — o que observar: a linha do tempo com 3 lupas. */
export const S47: React.FC = () => {
  const at = useAt();
  const t = useT();
  const cap = at('S47', 'Cada uma');
  const labs: [string, number, number][] = [
    ['ESCALAS', 360, at('S47', 'Primeiro')],
    ['SALÁRIO IGUAL', 960, at('S47', 'Segundo')],
    ['40h', 1560, at('S47', 'E terceiro')],
  ]; // [rótulo, x, tempo]
  return (
    <AbsoluteFill>
      <DarkBg />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: out(t, cap - 0.3, 0.35)}}>
        <Kicker at={0.1} color={RED}>
          DAQUI PARA FRENTE
        </Kicker>
        <BigLine size={90} at={0.25}>
          O QUE OBSERVAR
        </BigLine>
      </div>
      <div style={{position: 'absolute', inset: 0, top: 40}}>
        <Timeline
          p1={labs[0][2]}
          p2={labs[1][2]}
          p3={labs[2][2]}
          lupas={[labs[0][2], labs[1][2], labs[2][2]]}
          labels={[
            ['16/12/2026', 'ESCALAS'],
            ['TODO MÊS', 'SALÁRIO IGUAL'],
            ['DEZ/2027', '40h'],
          ]}
        />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: ez(t, cap, 0.4)}}>
        <RedBox size={46} at={cap} bg={PAPER} fg={INK}>
          CADA FASE PODE VIRAR UM NOVO CAPÍTULO AQUI NO CANAL
        </RedBox>
      </div>
      <Footer text="EC 141/2026" />
    </AbsoluteFill>
  );
};
