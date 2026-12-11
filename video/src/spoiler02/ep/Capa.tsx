import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {HEAD, INK, LogoMark, PAPER, RED, src} from '../kit';

// Spoiler do Brasil — EP02: capa (thumbnail) do vídeo longo, 1920×1080 (exportada também em 1280×720).
// Pouco texto, leitura em 1 s: "FIM DAS BETS" + o resultado do Reino Unido escondido pela tarja SPOILER,
// sobre a mão apertando a máquina caça-níquel (B-roll do Drive). Canto inferior direito livre (duração).

export const Spoiler02Capa: React.FC = () => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    <Img src={src('capa-cassino.jpg')} style={{position: 'absolute', left: -80, top: 60, width: 2080, transform: 'scaleX(-1)', filter: 'brightness(0.7) contrast(1.15) saturate(1.15)'}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(13,13,15,0.85) 0%, rgba(13,13,15,0.2) 45%, rgba(13,13,15,0.55) 100%)'}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(13,13,15,0.5) 0%, rgba(13,13,15,0) 40%, rgba(13,13,15,0.2) 60%, rgba(13,13,15,0.85) 100%)'}} />
    <div style={{position: 'absolute', left: 1150, top: 40, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,22,29,0.4) 0%, rgba(227,22,29,0) 66%)'}} />

    {/* título */}
    <div style={{position: 'absolute', left: 80, top: 150, textShadow: '0 12px 40px rgba(0,0,0,0.9)'}}>
      <div style={{fontFamily: HEAD, fontSize: 190, lineHeight: 1.0, color: PAPER}}>FIM DAS</div>
      <div style={{fontFamily: HEAD, fontSize: 400, lineHeight: 0.95, color: RED, letterSpacing: -2}}>BETS</div>
    </div>

    {/* bandeira do Brasil */}
    <div style={{position: 'absolute', left: 92, top: 790, width: 230, height: 154, borderRadius: 12, overflow: 'hidden', border: '5px solid #fff', boxShadow: '0 20px 40px rgba(0,0,0,0.7)', transform: 'rotate(-5deg)'}}>
      <Img src={src('bandeira-br.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>

    {/* card do Reino Unido com o resultado escondido */}
    <div style={{position: 'absolute', left: 1180, top: 190, width: 620, transform: 'rotate(3deg)'}}>
      <div style={{background: PAPER, borderRadius: 18, padding: '30px 36px 24px', borderTop: `14px solid ${RED}`, boxShadow: '0 30px 70px rgba(0,0,0,0.8)', textAlign: 'center'}}>
        <Img src={src('bandeira-uk.png')} style={{width: 150, height: 100, objectFit: 'cover', borderRadius: 8}} />
        <div style={{fontFamily: HEAD, fontSize: 250, lineHeight: 1.08, color: INK}}>??%</div>
      </div>
      <Img src={src('tarja-spoiler.png')} style={{position: 'absolute', left: -110, top: 150, width: 880, transform: 'rotate(-9deg)', filter: 'drop-shadow(0 18px 26px rgba(0,0,0,0.85))'}} />
    </div>

    <div style={{position: 'absolute', left: 84, top: 44}}>
      <LogoMark scale={0.62} style={{transformOrigin: 'left top'}} />
    </div>
  </AbsoluteFill>
);
