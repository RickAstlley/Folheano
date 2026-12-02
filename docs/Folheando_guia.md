# Folheando: guia do canal e prompts de imagem

## 1. Do que se trata o canal

**Folheando** é um canal do YouTube sobre **mangá (Japão), manhwa (Coreia) e manhua (China)**.
A proposta: "folhear" as obras pelo público, com resumos, curiosidades e os melhores momentos
dos títulos mais lidos. Um **narrador ilustrado** (personagem original do canal) aparece de vez em
quando nos vídeos, com um livro na mão, para comentar, apresentar ou citar trechos.

**Bio do canal (155 caracteres)**

> Mangás, manhwas e manhuas folheados pra você: resumos, histórias e os melhores momentos dos títulos mais lidos. Inscreva-se e vire cada página com a gente!

Alternativa (155 caracteres):

> Mangá, manhwa e manhua sem enrolação: resumos, curiosidades e os momentos mais épicos dos títulos que todo mundo lê. Vem folhear com a gente. Inscreva-se!!

---

## 2. Resumo de tudo que conversamos

1. **Ponto de partida:** discussão sobre as pessoas estarem presas em TikTok, Reels e YouTube, e se ainda
   preferem o ar livre. Conclusão: as duas coisas crescem juntas; o que trava o lazer fora de casa é custo e distância.
2. **Ideias de produto:** em vez de competir com as redes pelo tempo de tela, o caminho é criar um
   **ritual diário** que faça a pessoa voltar amanhã (frequência, não duração). Ganchos de retorno:
   história em capítulos, escassez (um por dia), social, coleção, sequência, surpresa.
3. **Arquivo Vivo:** descartado depois de uma semana com poucas views (observação: o problema foi
   mais divulgação do que o produto).
4. **Primeira versão do Folheando:** novela interativa de drama cotidiano nos Reels, em que o público
   votava A ou B. Foi feito um **MVP completo em PDF** com a Temporada 1 "O saldo" (7 episódios,
   técnica "ramifica e junta", 13 vídeos produzidos antes de postar, métricas e regra de decisão).
5. **Identidade visual:** capa de Reels, várias rodadas de logo e, por fim, a logo escolhida:
   **círculo com um "F" de folha de papel** dividindo o círculo em duas metades.
6. **Mudança de foco (dez/2026):** o Folheando passou a ser **só sobre mangá, manhwa e manhua**, no YouTube.
   Foram feitos: logo versão mangá, logo recortada da arte do canal (só o círculo, fundo transparente),
   **banner do YouTube 2560×1440** com a logo e o nome na área segura, e a bio.
7. **Narrador do canal:** personagem original gerado no ElevenLabs (variação escolhida: a última das 4).
   As poses extras ficaram pendentes porque os créditos acabaram. Os prompts estão na seção 4.

**Cuidado com direitos autorais:** não usar personagens, artes, nomes ou logos de obras reais
(Solo Leveling, O Começo Depois do Fim, Xiao Yan etc.) na logo, no banner ou nas miniaturas
criadas pelo canal. Nos vídeos, use trechos curtos e comentados, sempre com crédito à obra.

---

## 3. Ficha fixa do narrador (cole no início de TODO prompt)

> Use sempre o mesmo texto para o personagem sair igual em todas as imagens.
> Se a ferramenta aceitar imagem de referência, envie também a imagem do narrador escolhido.

```text
Anime / Korean manhwa style character illustration, clean bold lineart, cel shading, rich detail,
original character. A mysterious but friendly young male storyteller who narrates a manga channel:
long slightly messy dark navy hair with violet highlights falling past his shoulders, sharp violet
eyes. He wears a black and dark-navy gothic long coat with a dark fur collar and ornate gold
embroidery and trim, a high-collar black shirt with a small violet gem brooch and a thin gold chain,
a gold shield-shaped crest with a single letter F on the left lapel, and black fingerless gloves.
He carries an old leather-bound book whose pages glow faintly with small violet magic sparks.
Same character, outfit, colors and art style as the reference image.
```

**Final fixo (cole no FIM de todo prompt):**

```text
Waist-up shot, centered with space around him. Plain solid flat chroma-key green background
(#00B140), evenly lit, no shadow on the background. No text, no logos, no other characters,
no frame. Aspect ratio 16:9.
```

O fundo verde serve para recortar no CapCut (Recorte > Chroma key ou Remover fundo) e colocar o
narrador no canto do vídeo.

---

## 4. Prompts das poses

Monte cada prompt assim: **Ficha fixa + Pose + Final fixo**.

### 4.1 Explicando (pose base)
```text
His right hand is raised in an open, explaining gesture, as if telling a story to the viewer,
calm confident half-smile, the open book in his left hand.
```

### 4.2 Apontando (apresentar algo na tela)
```text
He points with his right index finger toward the right side of the frame, as if presenting
something on screen to the viewer, confident smile, the open book still held in his left hand.
```

### 4.3 Surpreso (plot twist, revelação)
```text
Shocked and surprised, eyes wide, eyebrows raised, mouth open, right hand raised near his face,
the open book held tightly in his left hand with violet sparks bursting from the pages.
```

### 4.4 Lendo (citando um trecho)
```text
Reading the open book held in both hands, eyes looking down at the pages, focused and calm,
one gloved finger following a line on the page, soft violet glow from the book lighting his face.
```

### 4.5 Pensativo (teoria, mistério)
```text
Thoughtful and mysterious, right hand on his chin, slight knowing smirk, eyes looking at the
viewer, the closed book held against his chest with his left arm.
```

### 4.6 Despedida (fim do vídeo)
```text
Saying goodbye at the end of the video, closing the book with his left hand while giving a
friendly wave with his right hand, warm smile, eyes slightly closed.
```

### 4.7 Rindo (momento engraçado)
```text
Laughing out loud, eyes closed, head tilted slightly back, right hand on his stomach,
the book tucked under his left arm.
```

### 4.8 Sério / alerta (spoiler)
```text
Serious warning expression, frowning slightly, right index finger raised in a "wait" gesture,
the open book glowing brighter violet in his left hand.
```

---

## 5. Prompts para outras artes do canal

### Miniatura (thumbnail) 1280×720
```text
[Ficha fixa do narrador] He leans toward the viewer from the right third of the frame with an
intense expression, holding the glowing open book. Left two thirds: dramatic dark navy and violet
background with floating blank manga pages, speed lines and violet magic sparks, empty space for
a title. Anime / manhwa style, high contrast, no text, no logos, no real manga characters.
Aspect ratio 16:9.
```
Depois, escreva o título por cima no CapCut ou Canva (texto grande, poucas palavras).

### Cenário de fundo dos vídeos
```text
Gothic library interior at night, tall bookshelves, a large arched window with cold blue moonlight,
floating blank manga pages and small violet sparks in the air, anime / manhwa illustration style,
soft depth of field, no characters, no text. Aspect ratio 16:9.
```

---

## 6. Dicas de uso

- **Mesma ferramenta, mesmo modelo** para todas as poses: muda menos o rosto e a roupa.
- **Sempre envie a imagem de referência** do narrador escolhido quando a ferramenta permitir.
- Gere 2 a 4 variações por pose e guarde só a que mais parece o personagem original.
- Nomeie os arquivos: `narrador_explicando.png`, `narrador_apontando.png`, `narrador_surpreso.png`...
- **Paleta do canal:** azul-marinho escuro, violeta, dourado e o creme das páginas.
- Não peça personagens, nomes ou logos de obras reais nos prompts.
