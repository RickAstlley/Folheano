import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {
  ACC,
  BLUE,
  BRoll,
  BigLine,
  Bug,
  COND,
  Cam,
  Captions,
  DarkBg,
  FPS,
  Footer,
  GRAY,
  GREEN,
  Grain,
  HEAD,
  INK,
  Kicker,
  ON_ACC,
  PAPER,
  Panel,
  Photo,
  RedBox,
  SC,
  Shot,
  Stamp,
  Strike,
  Vignette,
  blurIn,
  cl,
  ez,
  mk,
  src,
  tl,
  useAt,
  usePop,
  useT,
} from './kit';

// Spoiler do Brasil — EP05 (CIDE-Digital: quem paga a conta?), prévia do 1º minuto (T01–T03 do roteiro v5).
// Cores da bandeira do Brasil (azul de fundo, amarelo de destaque, verde e branco de apoio); só o logo é vermelho.
// O print do WhatsApp do Mercado Livre (enviado pelo dono do canal) ilustra o aviso; a capa da pasta não entra.
// Só mídia da pasta do EP05 no Drive (vídeos, fotos e o print); nada de imagem de fora.
// Planos ligados por fusão sobre o fundo contínuo; fundos sempre em movimento; cada elemento entra na palavra dita.

const PRINT = {w: 1080, h: 2400};

/** Celular com o print do WhatsApp (sem a barra de status). */
const Phone: React.FC<{at: number; x: number; y: number; w?: number; rot?: number; scroll?: number}> = ({at, x, y, w = 520, rot = 0, scroll = 0}) => {
  const t = useT();
  const k = ez(t, at, 0.8);
  const s = (w - 28) / PRINT.w;
  const h = w * 2.05;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 64,
        background: '#0b0b0e',
        padding: 14,
        boxShadow: '0 50px 120px rgba(0,0,0,0.65), 0 0 0 3px rgba(255,255,255,0.12)',
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 12),
        transform: `translateY(${(1 - k) * 220}px) rotate(${rot}deg)`,
      }}
    >
      <div style={{width: '100%', height: '100%', borderRadius: 50, overflow: 'hidden', position: 'relative', background: '#111'}}>
        <Img src={src('whatsapp-ml.jpg')} style={{position: 'absolute', left: 0, top: -120 * s - scroll * s, width: PRINT.w * s}} />
      </div>
    </div>
  );
};

/** Recorte ampliado do cartão amarelo do print (x 62–832, y 332–1102 no original). */
const PrintCard: React.FC<{size: number; at: number}> = ({size, at}) => {
  const t = useT();
  const k = ez(t, at, 0.8);
  const s = size / 770;
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        overflow: 'hidden',
        borderRadius: 18,
        boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
        opacity: Math.min(1, k * 1.3),
        filter: blurIn(k, 12),
        transform: `translateY(${(1 - k) * 60}px)`,
      }}
    >
      <Img src={src('whatsapp-ml.jpg')} style={{position: 'absolute', left: -62 * s, top: -332 * s, width: PRINT.w * s}} />
    </div>
  );
};

/** Tarja SPOILER grande (CSS, amarela com faixas), batendo sobre a tela. */
const Tarja: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const p = usePop(at, 11);
  if (t < at) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          width: 2400,
          height: 250,
          background: `repeating-linear-gradient(-45deg, ${ACC} 0 60px, #F2C200 60px 120px)`,
          transform: `rotate(-7deg) scale(${interpolate(p, [0, 1], [1.6, 1])})`,
          opacity: Math.min(1, p * 2),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
          borderTop: `12px solid ${ON_ACC}`,
          borderBottom: `12px solid ${ON_ACC}`,
        }}
      >
        <div style={{fontFamily: HEAD, fontSize: 190, color: ON_ACC, letterSpacing: 18, lineHeight: 1.14, paddingTop: 10}}>SPOILER</div>
      </div>
    </AbsoluteFill>
  );
};

/** Cartão de quem paga: foto/vídeo em cima, rótulo embaixo, carimbo. */
const WhoCard: React.FC<{at: number; label: string; children: React.ReactNode; stamp: string; stampAt: number; hot?: boolean}> = ({at, label, children, stamp, stampAt, hot}) => {
  const t = useT();
  const k = ez(t, at, 0.7);
  const glow = hot ? ez(t, stampAt, 0.5) : 0;
  const dim = !hot && t > stampAt + 0.3 ? 0.55 : 1;
  return (
    <div
      style={{
        position: 'relative',
        width: 500,
        opacity: Math.min(1, k * 1.3) * (0.45 + 0.55 * dim),
        filter: blurIn(k, 12),
        transform: `translateY(${(1 - k) * 70}px) scale(${1 + 0.04 * glow})`,
      }}
    >
      <div style={{position: 'relative', width: 500, height: 360, borderRadius: 16, overflow: 'hidden', border: `6px solid ${hot ? `rgba(255,223,0,${0.3 + 0.7 * glow})` : 'rgba(255,255,255,0.18)'}`, boxShadow: '0 30px 70px rgba(0,0,0,0.55)'}}>
        {children}
      </div>
      <div style={{fontFamily: HEAD, fontSize: 52, lineHeight: 1.16, color: hot ? ACC : PAPER, textAlign: 'center', marginTop: 18, textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>{label}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center'}}>
        <Stamp at={stampAt} size={50} color={hot ? ACC : PAPER} rot={hot ? -6 : -10} style={{background: 'rgba(3,17,46,0.78)'}}>
          {stamp}
        </Stamp>
      </div>
    </div>
  );
};

// ───────────────────────── planos ─────────────────────────

const Notificacao: React.FC = () => {
  const t = useT();
  const at = useAt();
  // "vibra": tremidinha do celular no começo
  const vib = t > 0.5 && t < 1.9 ? Math.sin(t * 90) * 5 * (1 - (t - 0.5) / 1.4) : 0;
  const ml = at('E01', 'É o Mercado');
  const wpp = at('E01', 'No WhatsApp');
  const blur = interpolate(t, [ml - 0.2, ml + 0.6], [0, 10], cl);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${vib}px)`}}>
        <BRoll file="A01.mp4" len={7.2} dim={0.6} sat={0.8} z={[1.04, 1.14]} blur={blur} seed={51} />
      </AbsoluteFill>
      <Vignette k={0.6} />
      <Phone at={ml} x={1200} y={40} w={400} rot={3} />
      <div style={{position: 'absolute', left: 150, top: 330}}>
        <div style={{opacity: ez(t, ml, 0.6), filter: blurIn(ez(t, ml, 0.6), 10), transform: `translateY(${(1 - ez(t, ml, 0.6)) * 40}px)`}}>
          <div style={{background: '#fff', borderRadius: 18, padding: '26px 40px', display: 'inline-block', boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
            <Img src={src('A29.png')} style={{width: 420, display: 'block'}} />
          </div>
        </div>
        <div style={{marginTop: 34}}>
          <RedBox at={wpp} size={84}>
            NO WHATSAPP
          </RedBox>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cupom: React.FC = () => {
  const t = useT();
  const at = useAt();
  const cupom = at('E02', 'cupom');
  const nao = at('E02', 'Não é');
  const aviso = at('E02', 'aviso');
  const k = ez(t, cupom - 0.15, 0.6);
  return (
    <AbsoluteFill>
      <BRoll file="A35.mp4" len={15.68} dim={0.42} sat={0.75} z={[1.06, 1.16]} seed={52} />
      <Vignette k={0.7} />
      <Cam>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', paddingBottom: 170}}>
          <div
            style={{
              opacity: Math.min(1, k * 1.3) * (t > aviso ? 0.55 : 1),
              filter: blurIn(k, 12),
              transform: `rotate(-4deg) scale(${0.9 + 0.1 * k})`,
              border: `8px dashed ${ACC}`,
              borderRadius: 26,
              padding: '18px 70px 6px',
              fontFamily: HEAD,
              fontSize: 150,
              lineHeight: 1.14,
              color: ACC,
              background: 'rgba(3,17,46,0.55)',
            }}
          >
            <Strike at={nao} color={PAPER}>
              CUPOM?
            </Strike>
          </div>
          <div style={{marginTop: 60}}>
            <RedBox at={aviso} size={92}>
              UM AVISO CONTRA UM IMPOSTO
            </RedBox>
          </div>
        </AbsoluteFill>
      </Cam>
    </AbsoluteFill>
  );
};

const Mensagem: React.FC = () => {
  const t = useT();
  const at = useAt();
  const a = at('E03', 'Quem vende');
  const b = at('E03', 'Quem compra');
  const size = 760;
  return (
    <AbsoluteFill>
      <Photo file="whatsapp-ml.jpg" dim={0.3} z={[1.3, 1.42]} pos="50% 25%" blur={18} seed={53} />
      <AbsoluteFill style={{background: 'rgba(3,17,46,0.55)'}} />
      <Cam push={0.035}>
        <div style={{position: 'absolute', left: 150, top: 70}}>
          <div style={{position: 'relative'}}>
            <PrintCard size={size} at={0} />
          </div>
        </div>
        <div style={{position: 'absolute', left: 1010, top: 210, width: 800}}>
          <Kicker at={0.2}>O QUE A MENSAGEM DIZ</Kicker>
          <BigLine at={a} size={88}>
            QUEM VENDE
            <br />
            <span style={{color: ACC}}>VAI GANHAR MENOS.</span>
          </BigLine>
          <BigLine at={b} size={88} style={{marginTop: 26}}>
            QUEM COMPRA
            <br />
            <span style={{color: ACC}}>VAI PAGAR MAIS.</span>
          </BigLine>
        </div>
      </Cam>
      <Footer text="Mensagem do Mercado Livre no WhatsApp · print de 12/12/2026" />
    </AbsoluteFill>
  );
};

const Nome: React.FC = () => {
  const t = useT();
  const at = useAt();
  const nome = at('E04', 'Cide-Digital');
  return (
    <AbsoluteFill>
      <BRoll file="A08.mp4" len={9.375} dim={0.22} sat={0.6} z={[1.05, 1.15]} seed={54} />
      <Vignette k={0.8} />
      <Cam push={0.05}>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', paddingBottom: 160}}>
          <Kicker at={0.15} color={GRAY}>
            O NOME DO IMPOSTO
          </Kicker>
          <BigLine at={nome - 0.05} size={230} color={ACC}>
            CIDE-DIGITAL
          </BigLine>
        </AbsoluteFill>
      </Cam>
    </AbsoluteFill>
  );
};

const QuemPaga: React.FC = () => {
  const at = useAt();
  const voce = at('E05', 'Só que');
  const loja = at('E05', 'Nem da');
  const gig = at('E05', 'É cobrado das');
  return (
    <AbsoluteFill>
      <DarkBg />
      <Cam push={0.025}>
        <AbsoluteFill style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', gap: 70, paddingTop: 130}}>
          <WhoCard at={voce} label="VOCÊ" stamp="NÃO É COBRADO" stampAt={at('E05', 'de você')}>
            <Photo file="A06.jpg" dim={0.85} z={[1.05, 1.15]} seed={55} />
          </WhoCard>
          <WhoCard at={loja} label="A LOJINHA" stamp="NÃO É COBRADA" stampAt={at('E05', 'capinha')}>
            <Photo file="A10.jpg" dim={0.85} z={[1.05, 1.15]} pos="50% 30%" seed={56} />
          </WhoCard>
          <WhoCard at={gig} label="AS GIGANTES DA INTERNET" stamp="É COBRADO" stampAt={at('E05', 'gigantes')} hot>
            <BRoll file="A08.mp4" len={9.375} dim={0.8} sat={0.9} z={[1.05, 1.15]} seed={57} />
          </WhoCard>
        </AbsoluteFill>
      </Cam>
    </AbsoluteFill>
  );
};

const Pergunta: React.FC = () => {
  const at = useAt();
  const a = at('E06', 'Então');
  const b = at('E06', 'mandaria');
  const c = at('E06', 'pra você');
  return (
    <AbsoluteFill>
      <BRoll file="A04.mp4" len={8.775} dim={0.32} sat={0.7} z={[1.06, 1.16]} seed={58} />
      <Vignette k={0.7} />
      <Phone at={0} x={1250} y={40} w={400} rot={-3} scroll={40} />
      <Cam>
        <div style={{position: 'absolute', left: 150, top: 250, width: 1000}}>
          <BigLine at={a} size={104}>
            POR QUE UMA GIGANTE
          </BigLine>
          <BigLine at={b} size={104}>
            MANDARIA ESSE RECADO
          </BigLine>
          <div style={{marginTop: 22}}>
            <RedBox at={c} size={112}>
              PRA VOCÊ?
            </RedBox>
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const Aprovou: React.FC = () => {
  const t = useT();
  const at = useAt();
  const fui = at('E07', 'Fui atrás');
  const br = at('E07', 'O Brasil');
  const ap = at('E07', 'aprovar');
  const lupa = ez(t, fui, 0.5) * (1 - ez(t, br - 0.1, 0.35));
  return (
    <AbsoluteFill>
      <Photo file="A19.jpg" dim={0.42} z={[1.05, 1.14]} pos="50% 40%" seed={59} />
      <Vignette k={0.7} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 170, opacity: lupa}}>
        <div style={{fontFamily: HEAD, fontSize: 170, color: PAPER, lineHeight: 1.16, filter: blurIn(ez(t, fui, 0.5), 12), textShadow: '0 10px 30px rgba(0,0,0,0.7)'}}>FUI ATRÁS.</div>
      </AbsoluteFill>
      <Cam>
        <div style={{position: 'absolute', left: 150, top: 300}}>
          <Kicker at={br}>CONGRESSO NACIONAL · DEZEMBRO DE 2026</Kicker>
          <BigLine at={br + 0.1} size={130}>
            O BRASIL APROVOU
          </BigLine>
          <div style={{marginTop: 26, display: 'flex', gap: 24, alignItems: 'center'}}>
            <RedBox at={ap} size={70} bg={GREEN} fg={PAPER}>
              CÂMARA 09/12
            </RedBox>
            <RedBox at={ap + 0.25} size={70} bg={GREEN} fg={PAPER}>
              SENADO 10/12
            </RedBox>
          </div>
        </div>
      </Cam>
      <Footer text="Foto de arquivo: Plenário da Câmara, 04/03/2026 · Bruno Spada/Câmara dos Deputados (CC BY)" />
    </AbsoluteFill>
  );
};

/** Metade da tela com foto da pasta, rótulo do país e ano. */
const Lado: React.FC<{file: string; pos: string; at: number; pais: string; ano: string; anoAt: number; side: 'l' | 'r'; seed: number}> = ({file, pos, at, pais, ano, anoAt, side, seed}) => {
  const t = useT();
  const k = ez(t, at, 0.8);
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: side === 'l' ? 0 : 960,
        width: 960,
        overflow: 'hidden',
        opacity: Math.min(1, k * 1.3),
        clipPath: `inset(0 ${side === 'l' ? (1 - k) * 100 : 0}% 0 ${side === 'r' ? (1 - k) * 100 : 0}%)`,
      }}
    >
      <Photo file={file} dim={0.55} z={[1.08, 1.2]} pos={pos} seed={seed} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,17,46,0.25) 0%, rgba(3,17,46,0) 40%, rgba(3,17,46,0.85) 100%)'}} />
      <div style={{position: 'absolute', left: 70, top: 120}}>
        <BigLine at={at + 0.15} size={110}>
          {pais}
        </BigLine>
        <div style={{marginTop: 14}}>
          <RedBox at={anoAt} size={62}>
            {ano}
          </RedBox>
        </div>
      </div>
    </div>
  );
};

const Mundo: React.FC = () => {
  const t = useT();
  const at = useAt();
  const fr = at('E08', 'França');
  const uk = at('E08', 'Reino Unido');
  const anos = at('E08', 'anos atrás');
  const conf = at('E08', 'conferir');
  const k = ez(t, conf - 0.1, 0.6);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Lado file="C19.jpg" pos="56% 38%" at={fr - 0.15} pais="FRANÇA" ano="IMPOSTO DIGITAL · 2019" anoAt={anos} side="l" seed={62} />
      <Lado file="C21.jpg" pos="50% 50%" at={uk - 0.15} pais="REINO UNIDO" ano="IMPOSTO DIGITAL · 2020" anoAt={anos + 0.3} side="r" seed={63} />
      <div style={{position: 'absolute', left: 957, top: 0, bottom: 0, width: 6, background: ACC, opacity: ez(t, uk - 0.15, 0.6)}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 330, opacity: Math.min(1, k * 1.3)}}>
        <RedBox at={conf - 0.1} size={84}>
          JÁ CONFERIRAM QUEM PAGOU
        </RedBox>
      </AbsoluteFill>
      <Footer text="Imposto digital: França (2019) · Reino Unido (2020)" at={anos} />
    </AbsoluteFill>
  );
};

const Conta: React.FC = () => {
  const at = useAt();
  const a = at('E09', 'O imposto');
  const b = at('E09', 'mas quem');
  return (
    <AbsoluteFill>
      <BRoll file="A05.mp4" len={8.88} dim={0.3} sat={0.7} z={[1.06, 1.16]} seed={60} />
      <Vignette k={0.75} />
      <Cam push={0.04}>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', paddingBottom: 170}}>
          <BigLine at={a} size={120}>
            O IMPOSTO É DAS GIGANTES
          </BigLine>
          <div style={{marginTop: 30}}>
            <RedBox at={b} size={104}>
              MAS QUEM PAGA A CONTA NO FINAL?
            </RedBox>
          </div>
        </AbsoluteFill>
      </Cam>
    </AbsoluteFill>
  );
};

const Termina: React.FC = () => {
  const t = useT();
  const at = useAt();
  const eu = at('E10', 'Eu sei');
  const term = at('E10', 'termina');
  return (
    <AbsoluteFill>
      <Photo file="C23.jpg" dim={0.3} z={[1.06, 1.16]} seed={64} />
      <AbsoluteFill style={{background: 'rgba(3,17,46,0.5)'}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 120}}>
        <BigLine at={eu} size={150} style={{opacity: 1 - ez(t, term + 0.12, 0.2)}}>
          EU SEI COMO TERMINA.
        </BigLine>
      </AbsoluteFill>
      <Tarja at={term + 0.2} />
    </AbsoluteFill>
  );
};

const Sigla: React.FC = () => {
  const t = useT();
  const at = useAt();
  const parts: [string, string, string][] = [
    ['C', 'CONTRIBUIÇÃO', 'Contribuição'],
    ['I', 'INTERVENÇÃO', 'Intervenção'],
    ['D', 'DOMÍNIO', 'Domínio'],
    ['E', 'ECONÔMICO', 'Econômico'],
  ];
  const trib = at('E11', 'É um tributo');
  const lei = at('E11', 'criar por lei');
  return (
    <AbsoluteFill>
      <Photo file="A14.jpg" dim={0.3} z={[1.05, 1.14]} seed={61} />
      <Vignette k={0.75} />
      <Cam push={0.03}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', gap: 46}}>
          {parts.map(([l, w, phrase], i) => {
            const a = at('E11', phrase);
            const k = ez(t, 0.15 + i * 0.12, 0.6);
            const on = ez(t, a - 0.05, 0.4);
            return (
              <div key={l} style={{width: 330, textAlign: 'center', opacity: Math.min(1, k * 1.3), filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 50}px)`}}>
                <div
                  style={{
                    margin: '0 auto',
                    width: 190,
                    height: 220,
                    borderRadius: 18,
                    background: on > 0.01 ? ACC : 'rgba(255,255,255,0.08)',
                    border: `4px solid ${on > 0.01 ? ACC : 'rgba(255,255,255,0.25)'}`,
                    color: on > 0.01 ? ON_ACC : PAPER,
                    fontFamily: HEAD,
                    fontSize: 170,
                    lineHeight: 1.3,
                    transform: `scale(${1 + 0.08 * on * (1 - on)})`,
                  }}
                >
                  {l}
                </div>
                <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 2, color: PAPER, marginTop: 20, opacity: on, filter: blurIn(on, 8), transform: `translateY(${(1 - on) * 16}px)`}}>{w}</div>
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', gap: 26}}>
          <RedBox at={trib} size={66} bg={GREEN} fg={PAPER}>
            TRIBUTO FEDERAL
          </RedBox>
          <RedBox at={lei} size={66} bg={GREEN} fg={PAPER}>
            CRIADO POR LEI
          </RedBox>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const Projeto: React.FC = () => {
  const t = useT();
  const at = useAt();
  const pl = at('E12', 'Projeto de Lei');
  const aj = at('E12', 'ajuste fiscal');
  const outras = at('E13', 'outras coisas');
  const bancos = at('E13', 'imposto dos bancos');
  const aqui = at('E13', 'Aqui fica');
  const dig = at('E13', 'parte digital');
  const slide = ez(t, outras - 0.2, 0.9);
  const row = (label: string, a: number, hot = false) => {
    const k = ez(t, a, 0.6);
    const off = !hot && t > aqui ? 1 - 0.6 * ez(t, aqui, 0.4) : 1;
    const h = hot ? ez(t, dig, 0.5) : 0;
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          padding: '14px 26px',
          marginTop: 16,
          borderRadius: 12,
          background: h > 0 ? `rgba(255,223,0,${h})` : 'rgba(255,255,255,0.07)',
          color: h > 0.5 ? ON_ACC : PAPER,
          opacity: Math.min(1, k * 1.3) * off,
          filter: blurIn(k, 10),
          transform: `translateX(${(1 - k) * 50}px) scale(${1 + 0.05 * h})`,
          transformOrigin: 'left center',
          fontFamily: HEAD,
          fontSize: 58,
          lineHeight: 1.16,
        }}
      >
        <div style={{width: 16, height: 16, borderRadius: 8, background: hot ? (h > 0.5 ? ON_ACC : ACC) : GRAY}} />
        {label}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Photo file="A15.jpg" dim={0.28} z={[1.05, 1.14]} seed={65} />
      <Vignette k={0.7} />
      <Cam push={0.025}>
        <Panel at={pl - 0.3} light style={{left: 560 - 420 * slide, top: 130, width: 800, height: 600, padding: '60px 70px', borderTop: `14px solid ${GREEN}`}}>
          <div style={{fontFamily: COND, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: '#4A5A7A', whiteSpace: 'nowrap'}}>CÂMARA DOS DEPUTADOS · SENADO FEDERAL</div>
          <div style={{fontFamily: HEAD, fontSize: 92, color: ON_ACC, lineHeight: 1.16, marginTop: 34}}>PROJETO DE LEI</div>
          <div style={{fontFamily: HEAD, fontSize: 130, color: ON_ACC, lineHeight: 1.14, whiteSpace: 'nowrap', opacity: ez(t, pl + 0.6, 0.5)}}>6.155/2026</div>
          <div style={{position: 'absolute', right: 60, bottom: 70}}>
            <Stamp at={aj} size={64} color={GREEN} rot={-8}>
              AJUSTE FISCAL
            </Stamp>
          </div>
        </Panel>
        <div style={{position: 'absolute', left: 1050, top: 170, width: 760, opacity: slide}}>
          <Kicker at={outras}>O PROJETO MEXE EM</Kicker>
          {row('IMPOSTO DOS BANCOS', bancos)}
          {row('OUTROS PONTOS DO AJUSTE', bancos + 0.5)}
          {row('A PARTE DIGITAL: CIDE-DIGITAL', aqui + 0.2, true)}
        </div>
      </Cam>
      <Footer text="PL 6.155/2026 · Câmara dos Deputados e Senado Federal" at={pl} />
    </AbsoluteFill>
  );
};

// ───────────────────────── montagem ─────────────────────────

const X = 0.35;
const W0 = (id: string, phrase: string) => mk(id, phrase) - 0.1;
const b = (id: string) => SC[id].start - 0.05;
type ShotDef = {name: string; C: React.FC; from: number; to: number; fadeIn?: number; fadeOut?: boolean};
export const SHOTS: ShotDef[] = [
  {name: 'E01 celular vibra · Mercado Livre no WhatsApp', C: Notificacao, from: 0, to: b('E02') + X, fadeIn: 0, fadeOut: true},
  {name: 'E02 cupom? aviso', C: Cupom, from: b('E02'), to: b('E03') + X, fadeOut: true},
  {name: 'E03 a mensagem', C: Mensagem, from: b('E03'), to: b('E04') + 0.15 + X, fadeOut: true},
  {name: 'E04 CIDE-Digital', C: Nome, from: b('E04') + 0.15, to: b('E05') + X, fadeOut: true},
  {name: 'E05 quem é cobrado', C: QuemPaga, from: b('E05'), to: b('E06') + X, fadeOut: true},
  {name: 'E06 por que pra você', C: Pergunta, from: b('E06'), to: b('E07') + X, fadeOut: true},
  {name: 'E07 o Brasil aprovou', C: Aprovou, from: b('E07'), to: b('E08') + X, fadeOut: true},
  {name: 'E08 França e Reino Unido', C: Mundo, from: b('E08'), to: b('E09') + X, fadeOut: true},
  {name: 'E09 quem paga a conta', C: Conta, from: b('E09'), to: b('E10') + X, fadeOut: true},
  {name: 'E10 eu sei como termina', C: Termina, from: b('E10'), to: b('E11') + X, fadeOut: true},
  {name: 'E11 a sigla', C: Sigla, from: b('E11'), to: b('E12') + X, fadeOut: true},
  {name: 'E12–E13 o projeto', C: Projeto, from: b('E12'), to: tl.end + 0.5},
];

const A = (id: string, phrase: string, d = 0) => W0(id, phrase) + d;
// Efeitos: [arquivo, tempo absoluto (s), volume]. Sem trilha.
export const SFX: [string, number, number][] = [
  ['pulso', 0.55, 0.22],
  ['pulso', 0.8, 0.22],
  ['pulso', 1.05, 0.18],
  ['whoosh', A('E01', 'É o Mercado', -0.1), 0.26],
  ['seco', A('E01', 'No WhatsApp'), 0.32],
  ['swish', b('E02') + 0.05, 0.2],
  ['ding', A('E02', 'cupom'), 0.26],
  ['risco', A('E02', 'Não é', 0.1), 0.36],
  ['impacto', A('E02', 'aviso'), 0.36],
  ['swish', b('E03') + 0.05, 0.2],
  ['risco', A('E03', 'Quem vende', 0.15), 0.22],
  ['risco', A('E03', 'Quem compra', 0.15), 0.22],
  ['whoosh', b('E04') + 0.15, 0.24],
  ['impacto', A('E04', 'Cide-Digital'), 0.4],
  ['swish', b('E05') + 0.05, 0.2],
  ['carimbo', A('E05', 'de você', 0.1), 0.32],
  ['carimbo', A('E05', 'capinha', 0.1), 0.32],
  ['impacto', A('E05', 'gigantes', 0.1), 0.38],
  ['whoosh', b('E06') + 0.02, 0.24],
  ['seco', A('E06', 'pra você'), 0.34],
  ['swish', b('E07') + 0.05, 0.2],
  ['tick', A('E07', 'aprovar', 0.1), 0.3],
  ['tick', A('E07', 'aprovar', 0.35), 0.3],
  ['whoosh', b('E08') + 0.02, 0.26],
  ['whoosh', A('E08', 'França', -0.15), 0.24],
  ['whoosh', A('E08', 'Reino Unido', -0.15), 0.24],
  ['ding', A('E08', 'anos atrás', 0.1), 0.24],
  ['ding', A('E08', 'anos atrás', 0.4), 0.22],
  ['seco', A('E08', 'conferir'), 0.3],
  ['swish', b('E09') + 0.05, 0.2],
  ['impacto', A('E09', 'mas quem'), 0.4],
  ['swish', b('E10') + 0.05, 0.2],
  ['impacto', A('E10', 'termina', 0.3), 0.55],
  ['whoosh', b('E11') + 0.02, 0.26],
  ['tick', A('E11', 'Contribuição'), 0.26],
  ['tick', A('E11', 'Intervenção'), 0.26],
  ['tick', A('E11', 'Domínio'), 0.26],
  ['tick', A('E11', 'Econômico'), 0.26],
  ['seco', A('E11', 'É um tributo'), 0.26],
  ['seco', A('E11', 'criar por lei'), 0.26],
  ['pagina', b('E12') + 0.1, 0.3],
  ['carimbo', A('E12', 'ajuste fiscal'), 0.4],
  ['swish', A('E13', 'outras coisas', -0.2), 0.22],
  ['tick', A('E13', 'imposto dos bancos'), 0.26],
  ['ding', A('E13', 'parte digital'), 0.32],
];

export const previaFrames = Math.ceil(tl.end * FPS);

export const Spoiler05Previa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const endFade = interpolate(t, [tl.end - 0.5, tl.end - 0.05], [0, 1], cl);
  return (
    <AbsoluteFill style={{background: INK}}>
      <DarkBg />
      {SHOTS.map((s) => (
        <Shot key={s.name} name={s.name} from={s.from} to={s.to} fadeIn={s.fadeIn ?? 0.3} fadeOut={s.fadeOut}>
          <s.C />
        </Shot>
      ))}
      <Bug />
      {/* a tarja e o nome do imposto já ocupam a tela: sem legenda duplicada ali */}
      <Captions hide={[[SC.E10.start - 0.05, SC.E11.start - 0.05]]} />
      <Grain />
      <AbsoluteFill style={{background: '#000', opacity: endFade}} />
      <Audio src={staticFile('spoiler05/previa_narracao.mp3')} />
      {SFX.map(([f, at, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3.2 * FPS)} name={`sfx ${f}`}>
          <Audio src={staticFile(`spoiler05/sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

