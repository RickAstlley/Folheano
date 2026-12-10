import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {HEAD, INK, LogoMark, PAPER, RED, SANS, src} from './kit';

// Spoiler do Brasil — EP01: capa (thumbnail) do vídeo longo, 1920×1080 (exportada também em 1280×720).
// Leitura em 1 s: "FIM DA 6x1" enorme + promessa "EU SEI COMO TERMINA" + a mecânica do canal (o resultado
// do Reino Unido escondido debaixo da tarja SPOILER). Canto inferior direito livre (duração do YouTube).

export const Spoiler01Capa: React.FC = () => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
    {/* fundo: trabalhadores (Brasil) à esquerda, escurecidos; brilho vermelho atrás do card */}
    <AbsoluteFill>
      <Img src={src('trabalhadores-br-9x16.jpg')} style={{position: 'absolute', left: -120, top: -520, width: 1300, filter: 'grayscale(0.7) brightness(0.32) contrast(1.1)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(13,13,15,0.2) 0%, rgba(13,13,15,0.75) 45%, #0D0D0F 62%)'}} />
      <div style={{position: 'absolute', left: 1080, top: 60, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,22,29,0.42) 0%, rgba(227,22,29,0) 68%)'}} />
    </AbsoluteFill>

    {/* mapa do Reino Unido atrás do card */}
    <Img src={src('mapa-uk-alpha.png')} style={{position: 'absolute', left: 1330, top: 40, height: 760, opacity: 0.9, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7))'}} />

    {/* título */}
    <div style={{position: 'absolute', left: 80, top: 205}}>
      <div style={{fontFamily: HEAD, fontSize: 190, lineHeight: 0.95, color: PAPER, textShadow: '0 8px 30px rgba(0,0,0,0.8)'}}>FIM DA</div>
      <div style={{fontFamily: HEAD, fontSize: 430, lineHeight: 0.92, color: RED, letterSpacing: -4, textShadow: '0 10px 40px rgba(0,0,0,0.85)'}}>6x1</div>
      <div style={{display: 'inline-block', marginTop: 26, background: PAPER, color: INK, fontFamily: HEAD, fontSize: 96, lineHeight: 1.1, padding: '6px 28px 2px', transform: 'rotate(-2deg)', boxShadow: '0 14px 30px rgba(0,0,0,0.6)'}}>
        EU SEI COMO TERMINA
      </div>
    </div>

    {/* card do resultado, com a tarja por cima */}
    <div style={{position: 'absolute', left: 1080, top: 300, width: 720, transform: 'rotate(3deg)'}}>
      <div style={{background: PAPER, borderRadius: 18, padding: '34px 40px 30px', boxShadow: '0 30px 70px rgba(0,0,0,0.75)', borderTop: `14px solid ${RED}`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Img src={src('bandeira-uk.png')} style={{width: 92, height: 62, objectFit: 'cover', borderRadius: 6}} />
          <div style={{fontFamily: HEAD, fontSize: 58, color: INK, lineHeight: 1}}>1 ANO DEPOIS:</div>
        </div>
        <div style={{fontFamily: HEAD, fontSize: 250, color: INK, lineHeight: 1.05, marginTop: 10, textAlign: 'center'}}>??%</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK, textAlign: 'center', letterSpacing: 1}}>DAS EMPRESAS…</div>
      </div>
      <Img src={src('tarja-spoiler.png')} style={{position: 'absolute', left: -110, top: 160, width: 940, transform: 'rotate(-11deg)', filter: 'drop-shadow(0 18px 26px rgba(0,0,0,0.8))'}} />
    </div>

    {/* bandeira do Brasil encostada no card */}
    <div style={{position: 'absolute', left: 1000, top: 760, width: 230, height: 160, borderRadius: 14, overflow: 'hidden', border: '5px solid #fff', boxShadow: '0 20px 40px rgba(0,0,0,0.7)', transform: 'rotate(-6deg)'}}>
      <Img src={src('bandeira-br.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>

    <div style={{position: 'absolute', left: 84, top: 50}}>
      <LogoMark scale={0.72} style={{transformOrigin: 'left top'}} />
    </div>
  </AbsoluteFill>
);
