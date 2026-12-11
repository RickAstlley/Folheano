import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, Globe} from '../Globe';
import {BigLine, COND, Cam, DarkBg, Footer, HEAD, INK, Kicker, PAPER, RED, RedBox, Vignette, blurIn, ez, useSC, usePop, useT} from '../kit';
import {Flag, IndiaFlag, LawChip} from '../Previa';
import {GREEN, gone, useW} from './parts';

// S01 novo ("O fim das bets no Brasil já aconteceu em outro lugar") + S02 até a Índia, no mesmo globo.
// O país do "outro lugar" não é mostrado aqui: o globo gira rápido e só aparece um "?".

export const AberturaEp: React.FC = () => {
  const t = useT();
  const w = useW();
  const SC = useSC();
  const fim = w('S01', 'O fim');
  const br = w('S01', 'Brasil');
  const ja = w('S01', 'já aconteceu');
  const outro = w('S01', 'outro lugar');
  const sei = w('S01', 'E eu sei');
  const s02 = SC.S02.start;
  const naoFoi = w('S02', 'não foi');
  const agosto = w('S02', 'Em agosto');
  const india = w('S02', 'Índia');
  const populoso = w('S02', 'país mais');
  const proibiu = w('S02', 'proibiu todo');
  const jogo = w('S02', 'jogo online');
  const soAposta = w('S02', 'Não foi só');
  const seiP = usePop(sei, 12);
  const q = usePop(outro + 0.15, 9);
  const o1 = gone(t, s02 - 0.05, 0.35);
  const o2 = gone(t, agosto - 0.2, 0.35);
  // giro rápido no "outro lugar": desfoque de movimento curto
  const whirl = interpolate(t, [outro - 0.1, outro + 0.25, outro + 0.8], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const footA = ez(t, 0.4, 0.6) * gone(t, s02, 0.4);
  const footB = ez(t, agosto + 0.2, 0.6);
  return (
    <AbsoluteFill>
      <DarkBg />
      <AbsoluteFill style={{filter: whirl > 0.01 ? `blur(${(whirl * 6).toFixed(2)}px)` : 'none'}}>
        <Globe
          cx={1290}
          keys={[
            {t: 0, c: [-48, -12], s: 470},
            {t: ja, c: [-40, -6], s: 440},
            {t: outro + 0.5, c: [40, 10], s: 400},
            {t: s02 + 0.3, c: [-24, 20], s: 420},
            {t: agosto, c: [-10, 22], s: 430},
            {t: india + 0.2, c: C.IN.c, s: 560},
            {t: proibiu + 0.4, c: [80, 22], s: 1050},
          ]}
          lit={[
            {id: C.BR.id, color: GREEN, at: br - 0.1, out: agosto - 0.1},
            {id: C.IN.id, color: RED, at: india - 0.15},
          ]}
          pins={[{c: [77.2, 28.6], label: 'NOVA DÉLHI', at: populoso}]}
          spin={0.9}
        />
      </AbsoluteFill>
      <Vignette k={0.55} />
      <Cam push={0.025}>
        {/* S01 */}
        <div style={{position: 'absolute', left: 110, top: 190, opacity: o1}}>
          <BigLine size={112} at={fim}>
            O FIM DAS BETS
          </BigLine>
          <BigLine size={112} at={br - 0.2}>
            NO <span style={{color: GREEN}}>BRASIL</span>
          </BigLine>
          <BigLine size={112} at={ja}>
            JÁ ACONTECEU
          </BigLine>
          <BigLine size={112} at={outro} color={RED}>
            EM OUTRO LUGAR.
          </BigLine>
          <div style={{marginTop: 30, transform: `scale(${seiP})`, transformOrigin: 'left center', opacity: Math.min(1, seiP * 2)}}>
            <span style={{background: PAPER, color: INK, fontFamily: HEAD, fontSize: 56, padding: '8px 22px 2px', lineHeight: 1.2}}>
              E EU SEI COMO <span style={{color: RED}}>TERMINA</span>
            </span>
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 1190,
            top: 330,
            width: 200,
            height: 200,
            borderRadius: 100,
            background: RED,
            boxShadow: '0 0 60px rgba(227,22,29,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: HEAD,
            fontSize: 150,
            color: '#fff',
            lineHeight: 1,
            transform: `scale(${q})`,
            opacity: Math.min(1, q * 2) * o1,
          }}
        >
          ?
        </div>
        {/* S02 — o Brasil não foi o primeiro */}
        <div style={{position: 'absolute', left: 110, top: 280, opacity: o2}}>
          <Kicker at={s02 + 0.5}>O QUE QUASE NINGUÉM CONTOU</Kicker>
          <BigLine size={118} at={naoFoi - 0.5}>
            O <span style={{color: GREEN}}>BRASIL</span>
          </BigLine>
          <BigLine size={118} at={naoFoi}>
            NÃO FOI
          </BigLine>
          <BigLine size={118} at={naoFoi + 0.5}>
            O PRIMEIRO.
          </BigLine>
        </div>
        {/* S02 — Índia */}
        <div style={{position: 'absolute', left: 110, top: 130}}>
          <RedBox size={54} at={agosto + 0.4}>
            AGO / 2025
          </RedBox>
          <BigLine size={220} at={india} style={{marginTop: 26}}>
            ÍNDIA
          </BigLine>
          <BigLine size={44} at={populoso} font={COND} style={{fontWeight: 600, letterSpacing: 3, marginTop: -4}}>
            O PAÍS MAIS POPULOSO DO MUNDO
          </BigLine>
          <BigLine size={128} at={proibiu} color={RED} style={{marginTop: 14}}>
            PROIBIU TUDO
          </BigLine>
          <div style={{width: interpolate(ez(t, proibiu + 0.3, 0.8), [0, 1], [0, 760]), height: 7, background: RED, marginTop: 10}} />
          <BigLine size={52} at={jogo} font={COND} style={{fontWeight: 600, marginTop: 16}}>
            TODO JOGO ONLINE COM DINHEIRO
          </BigLine>
        </div>
        <Flag at={india + 0.15} style={{left: 1630, top: 190}}>
          <IndiaFlag w={170} />
        </Flag>
        <LawChip at={soAposta - 0.2} />
      </Cam>
      <div style={{opacity: footA}}>
        <Footer text="Conteúdo informativo. Não incentiva apostas." at={0} />
      </div>
      <div style={{opacity: footB}}>
        <Footer text="Fonte: Promotion and Regulation of Online Gaming Act, 2025 · Índia · 22/08/2025" at={0} />
      </div>
    </AbsoluteFill>
  );
};

export {blurIn};
