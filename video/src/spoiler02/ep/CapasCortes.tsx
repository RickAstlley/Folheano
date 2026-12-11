import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {COND, HEAD, INK, LogoMark, PAPER, RED, SANS, src} from '../kit';

// Spoiler do Brasil — EP02: capas 9:16 (1080×1920) dos 3 cortes, com as fotos do Drive.
// O essencial fica na faixa central 4:5 (y 285–1635), que é o que aparece na grade do Instagram e do TikTok.
// Acentos: títulos com entrelinha 1.14–1.16, para não encostarem na linha de cima.

const H = 1920;

const Flag: React.FC<{c: 'br' | 'uk'; w?: number}> = ({c, w = 96}) => (
  <Img src={src(`bandeira-${c}.png`)} style={{width: w, height: w * 0.67, objectFit: 'cover', borderRadius: 6, border: '3px solid #fff', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'}} />
);

const Logo: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center'}}>
    <LogoMark scale={0.95} />
  </div>
);

const Pill: React.FC<{children: React.ReactNode; top: number; bg?: string; fg?: string; rot?: number; size?: number}> = ({children, top, bg = PAPER, fg = INK, rot = -2, size = 74}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: bg, color: fg, fontFamily: HEAD, fontSize: size, lineHeight: 1.16, padding: '8px 34px 4px', transform: `rotate(${rot}deg)`, boxShadow: '0 16px 34px rgba(0,0,0,0.65)'}}>{children}</div>
  </div>
);

const Seta: React.FC<{w: number; color?: string; style?: React.CSSProperties}> = ({w, color = RED, style}) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 100 60" style={{display: 'inline-block', verticalAlign: 'middle', ...style}}>
    <path d="M0 21 H62 V4 L100 30 L62 56 V39 H0 Z" fill={color} />
  </svg>
);

const shade = (stops: string) => <div style={{position: 'absolute', inset: 0, background: stops}} />;

// Corte 1 — "O Reino Unido limitou a aposta. Olha o que aconteceu com a receita."
const Capa1: React.FC = () => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    {/* mão apertando a máquina caça-níquel (B-roll do Drive), na metade de baixo */}
    <Img src={src('capa-cassino.jpg')} style={{position: 'absolute', left: -930, top: 470, height: 1300, filter: 'brightness(0.85) contrast(1.15) saturate(1.15)'}} />
    {shade('linear-gradient(180deg, #0D0D0F 0%, #0D0D0F 30%, rgba(13,13,15,0.5) 45%, rgba(13,13,15,0) 62%, rgba(13,13,15,0) 78%, rgba(13,13,15,0.9) 100%)')}
    <div style={{position: 'absolute', left: 140, top: 300, width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,22,29,0.35) 0%, rgba(227,22,29,0) 65%)'}} />
    <Logo />

    <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
      <Flag c="uk" />
      <div style={{fontFamily: HEAD, fontSize: 64, lineHeight: 1.16, color: PAPER}}>REINO UNIDO LIMITOU</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: HEAD, color: RED, textShadow: '0 12px 40px rgba(0,0,0,0.85)'}}>
      <span style={{fontSize: 330, lineHeight: 1.05}}>£5</span>
      <span style={{fontSize: 130, lineHeight: 1.05, color: PAPER, marginLeft: 24}}>POR GIRO</span>
    </div>

    {/* card do resultado com a tarja por cima */}
    <div style={{position: 'absolute', left: 170, top: 750, width: 740, transform: 'rotate(3deg)'}}>
      <div style={{background: PAPER, borderRadius: 18, padding: '30px 40px 26px', borderTop: `14px solid ${RED}`, boxShadow: '0 30px 70px rgba(0,0,0,0.8)'}}>
        <div style={{fontFamily: HEAD, fontSize: 54, lineHeight: 1.16, color: INK, textAlign: 'center'}}>RECEITA DOS CAÇA-NÍQUEIS</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: '#555', textAlign: 'center', letterSpacing: 2, marginTop: 4}}>1 ANO DEPOIS DO LIMITE</div>
        <div style={{fontFamily: HEAD, fontSize: 190, lineHeight: 1.08, color: INK, textAlign: 'center'}}>??%</div>
      </div>
      <Img src={src('tarja-spoiler.png')} style={{position: 'absolute', left: -120, top: 128, width: 980, transform: 'rotate(-10deg)', filter: 'drop-shadow(0 18px 26px rgba(0,0,0,0.85))'}} />
    </div>

    <Pill top={1500}>OLHA O QUE ACONTECEU</Pill>
  </AbsoluteFill>
);

// Corte 2 — "79 empresas viraram zero em 30 dias. Mas ainda não acabou."
const Capa2: React.FC = () => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    {/* Congresso Nacional (foto do Drive) ocupando a tela, escurecido e puxado pro vermelho */}
    <Img src={src('congresso.jpg')} style={{position: 'absolute', left: -260, top: 0, height: H, filter: 'grayscale(0.25) brightness(0.55) contrast(1.15)'}} />
    {shade('linear-gradient(180deg, rgba(13,13,15,0.92) 0%, rgba(13,13,15,0.55) 30%, rgba(60,6,8,0.55) 62%, rgba(13,13,15,0.95) 100%)')}
    <Logo />

    <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
      <Flag c="br" />
      <div style={{fontFamily: HEAD, fontSize: 64, lineHeight: 1.16, color: PAPER}}>BRASIL · SET/2026</div>
    </div>

    <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: HEAD, fontSize: 380, lineHeight: 1.02, color: PAPER, textShadow: '0 14px 44px rgba(0,0,0,0.9)'}}>
      79
      <Seta w={210} style={{margin: '0 26px', position: 'relative', top: -10}} />
      <span style={{color: RED}}>0</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: HEAD, fontSize: 96, lineHeight: 1.14, color: PAPER, textShadow: '0 8px 24px rgba(0,0,0,0.9)'}}>
      EMPRESAS DE APOSTA
      <br />
      EM <span style={{color: RED}}>30 DIAS</span>
    </div>

    {/* carimbo */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1085, display: 'flex', justifyContent: 'center'}}>
      <div style={{border: `12px solid ${RED}`, color: RED, fontFamily: HEAD, fontSize: 130, lineHeight: 1.1, padding: '4px 40px 0', transform: 'rotate(-9deg)', background: 'rgba(13,13,15,0.55)', boxShadow: '0 0 40px rgba(227,22,29,0.35)'}}>PROIBIDO</div>
    </div>

    <Pill top={1420}>MAS AINDA NÃO ACABOU</Pill>
  </AbsoluteFill>
);

// Corte 3 — "£5 por giro. Um ano depois, os números do Reino Unido."
const Row: React.FC<{k: string; v: React.ReactNode}> = ({k, v}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '2px solid rgba(255,255,255,0.14)'}}>
    <div style={{fontFamily: COND, fontWeight: 600, fontSize: 40, letterSpacing: 1.5, color: 'rgba(255,255,255,0.8)'}}>{k}</div>
    <div style={{fontFamily: HEAD, fontSize: 70, lineHeight: 1.14, color: PAPER}}>{v}</div>
  </div>
);

const Capa3: React.FC = () => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    {/* Westminster e o Big Ben (foto do Drive) no alto */}
    <Img src={src('westminster.jpg')} style={{position: 'absolute', left: -930, top: 120, height: 1150, filter: 'brightness(0.55) contrast(1.15) saturate(1.05)'}} />
    {shade('linear-gradient(180deg, rgba(13,13,15,0.9) 0%, rgba(13,13,15,0.35) 22%, rgba(13,13,15,0.45) 42%, #0D0D0F 64%)')}
    <Logo />

    <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
      <Flag c="uk" />
      <div style={{fontFamily: HEAD, fontSize: 64, lineHeight: 1.16, color: PAPER}}>£5 POR GIRO · 1 ANO DEPOIS</div>
    </div>

    <div style={{position: 'absolute', left: 40, right: 40, top: 420, textAlign: 'center', fontFamily: HEAD, lineHeight: 1.14, color: PAPER, textShadow: '0 12px 40px rgba(0,0,0,0.9)'}}>
      <div style={{fontSize: 210}}>LIMITAR</div>
      <div style={{fontSize: 140, whiteSpace: 'nowrap'}}>
        <span style={{color: RED}}>MATOU</span> O JOGO?
      </div>
    </div>

    <div style={{position: 'absolute', left: 110, right: 110, top: 1010, background: 'rgba(13,13,15,0.78)', borderTop: `10px solid ${RED}`, padding: '14px 40px 18px', boxShadow: '0 24px 60px rgba(0,0,0,0.7)'}}>
      <Row k="GIROS POR SESSÃO" v={<>136 <Seta w={56} style={{margin: '0 10px', position: 'relative', top: -4}} /> 124</>} />
      <Row k="SESSÕES DE +1 HORA" v={<span style={{color: RED}}>−12%</span>} />
      <div style={{position: 'relative'}}>
        <Row k="RECEITA DOS SLOTS" v="+??%" />
        <Img src={src('tarja-spoiler.png')} style={{position: 'absolute', right: -70, top: 0, width: 360, transform: 'rotate(-6deg)', filter: 'drop-shadow(0 10px 16px rgba(0,0,0,0.8))'}} />
      </div>
    </div>

    <Pill top={1440} bg={RED} fg="#fff">OS NÚMEROS DO REINO UNIDO</Pill>
  </AbsoluteFill>
);

export const Spoiler02CapaCorte: React.FC<{id: string}> = ({id}) => (id === '1' ? <Capa1 /> : id === '2' ? <Capa2 /> : <Capa3 />);
