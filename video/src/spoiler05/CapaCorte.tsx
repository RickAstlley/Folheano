import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {ACC, HEAD, LogoMark, ON_ACC, PAPER, SANS, src} from './kit';

// Capa 9:16 do corte 2 do EP05 ("Mensagem no WhatsApp"): o print do aviso do Mercado Livre (mídia da pasta do EP05)
// em tela cheia, pouco texto e grande. O texto fica dentro do recorte 3:4 do feed do Instagram (y 240–1680).
export const Spoiler05CapaCorte2: React.FC = () => (
  <AbsoluteFill style={{background: '#03112E', overflow: 'hidden'}}>
    {/* print sem a barra de status: cabeçalho "Mercado Livre ✓" e o cartão amarelo, com a frase "quem compra vai pagar mais" marcada */}
    <AbsoluteFill style={{transform: 'rotate(-3deg) scale(1.02)', transformOrigin: '50% 30%'}}>
      <Img src={src('whatsapp-ml.jpg')} style={{position: 'absolute', left: -60, top: -130, width: 1200, filter: 'saturate(1.1)'}} />
      <div style={{position: 'absolute', left: -60 + 118 * (1200 / 1080), top: -130 + 588 * (1200 / 1080), width: 585 * (1200 / 1080), height: 56 * (1200 / 1080), border: `9px solid ${ON_ACC}`, borderRadius: 18, boxShadow: '0 0 0 5px #fff'}} />
    </AbsoluteFill>
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, rgba(3,17,46,0.35) 0%, rgba(3,17,46,0) 12%, rgba(3,17,46,0) 46%, rgba(3,17,46,0.88) 60%, rgba(3,17,46,0.97) 100%)',
      }}
    />
    <div style={{position: 'absolute', left: 60, right: 60, top: 1090, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
      <div style={{fontFamily: HEAD, fontSize: 150, lineHeight: 1.12, color: PAPER, textShadow: '0 12px 40px rgba(0,0,0,0.8)'}}>ESSE AVISO</div>
      <div style={{display: 'inline-block', background: ACC, color: ON_ACC, fontFamily: HEAD, fontSize: 170, lineHeight: 1.14, padding: '10px 48px 0', transform: 'skewX(-6deg)', boxShadow: '0 18px 44px rgba(0,0,0,0.55)', marginTop: 10}}>
        <div style={{transform: 'skewX(6deg)'}}>TEM LADO</div>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: PAPER, marginTop: 34, textShadow: '0 4px 14px rgba(0,0,0,0.8)'}}>CIDE-DIGITAL · QUEM PAGA?</div>
      <div style={{marginTop: 50}}>
        <LogoMark scale={0.95} />
      </div>
    </div>
  </AbsoluteFill>
);
