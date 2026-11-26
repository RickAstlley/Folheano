# Folheando · vídeos

Projeto [Remotion](https://www.remotion.dev/) que monta os episódios em 9:16 (1080 × 1920, 30 fps).

## Como funciona

1. **Voz (ElevenLabs, modelo `eleven_v4`)**: a narração é gerada em partes (narradora antes do pai, fala do pai, narradora depois).
   - Narradora: voz "Aline – Warm & Narrative" (`hDHD10Ms9Fhra3KMKKkc`).
   - Pai (Arlindo): voz "Pai Wesley V4" (`u4sbCzXyUVxIAihOtCss`).
2. **Tempo de cada palavra**: transcrição Scribe da ElevenLabs, salva em `public/epXX/raw/*_words.json`.
3. **Linha do tempo**: `node scripts/build-timeline-ep01.mjs` junta os áudios, tira as tags (`[pause]` etc.), marca o início de cada cena pelas palavras e grava `src/ep01/timeline.json`.
4. **Cenas** (`src/ep01/scenes`): ilustração 2D e 2,5D em SVG com câmera e paralaxe, e cenas 3D com three.js (`src/ep01/three`). Personagens e expressões ficam em `src/components/Characters.tsx`.
5. **Trilha e efeitos** (`public/sfx`): gerados na ElevenLabs (música `eleven_music_v2_5`, efeitos `eleven_text_to_sound_v3`). A trilha serve para a temporada toda.

## Comandos

```bash
npm install
```

```bash
npx remotion studio
```

```bash
npm run render:ep01
```

O script renderiza e normaliza o áudio em −14 LUFS (padrão de Reels, TikTok e Shorts).

O render usa o Chromium headless já instalado no ambiente e WebGL por software (`remotion.config.ts`).
As fontes ficam em `public/fonts` porque o Chromium do render não acessa o Google Fonts por trás do proxy.
