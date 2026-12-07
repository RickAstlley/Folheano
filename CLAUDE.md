# Folheando — histórias que você decide

Novela interativa em vídeos curtos (Reels, TikTok, Shorts). Documento completo: `docs/Folheando_MVP.pdf`.

## Formato
- Episódios de 60 a 90 s, vertical 9:16 (1080 × 1920), narrados em primeira pessoa.
- Todo episódio termina num dilema A ou B. O público vota nos comentários; a opção vencedora vira o episódio do dia seguinte.
- Técnica "ramifica e junta": a partir do ep. 2, cada episódio tem duas aberturas curtas (A e B, 15 a 20 s) e um corpo comum. Só o ep. 7 tem dois finais completos.
- Temporada 1 = 13 vídeos: EP01, EP02-A/B … EP06-A/B, EP07-A/B. Nomeie arquivos assim.
- É ficção. Toda legenda e a bio dizem "história fictícia".

## Anatomia de um episódio
| Tempo | Conteúdo |
|---|---|
| 0–3 s | Frase-gancho em texto grande, voz já falando |
| 3–8 s | "Anteriormente" (a partir do ep. 2) |
| 8–25 s | Abertura A ou B: "vocês escolheram…" |
| 25–75 s | Corpo comum, terminando numa revelação |
| últimos 8 s | Tela do dilema com A e B + "Comenta A ou B" |

Legenda grande, centralizada, palavra por palavra. Trilha tensa e baixa. Imagens lentas e escuras.

## Identidade visual (do PDF)
- Fundo azul-marinho escuro (~#12122B), texto creme (~#FFF6EA).
- A = verde-água (~#2EC4B6), B = rosa (~#FF4F8B), ponto amarelo (~#FFC93C).
- Títulos em serifa; texto em sans geométrica (estilo Poppins).

## Modelos de vídeo (nomes do Asty)
- **Modelo Novela**: cenas em tela cheia com personagens animados (corpo inteiro, close-ups), narração em primeira pessoa, vozes dos personagens e legenda palavra por palavra. É o formato de O Saldo, O Holerite, Faltam 9 dias e Demitida por áudio. Padrão para novelas.
- **Modelo WhatsApp**: personagem em cima e tela de mensagens do WhatsApp embaixo (séries Conversas). Só use quando pedirem.

## Temporada 1 — "O saldo"
Filha descobre que o pai (Arlindo) escondeu R$ 4,2 milhões de um bolão da fábrica. Personagens: Narradora (~25 anos, sem nome), Arlindo, Cida (mãe), Léo (irmão), Zé (morto), Sônia (viúva do Zé), Valdir, Nena e Tião.
Roteiros completos dos 7 episódios estão no PDF (páginas 8 a 14).

## Série 2 — "O holerite" (tema trabalho)
A narradora (~27, sem nome) descobre na impressora que a melhor amiga Paula, contratada no mesmo dia e no mesmo cargo, ganha o dobro (R$ 7.800 contra R$ 3.900). O aumento foi aprovado pela gerente (R. Moura) três dias depois de negar aumento à narradora. Roteiro do EP01 em `roteiros/O_holerite_EP01.md`; código em `video/src/holerite01`. Vozes: narradora "Bruna da Costa", Paula "Bea".
Arquivos desta série: `O_holerite_EP01.mp4`, `O_holerite_EP02-A.mp4`…

## Série 3 — "Faltam 9 dias" (tema casamento)
A narradora (~28, sem nome, noiva) acha mensagens de "Oficina do Beto 🔧" no celular do noivo Caio a 9 dias do casamento; uma foto anônima mostra um brinco de pérola igual ao da irmã Carol (madrinha, ruiva). Roteiro em `roteiros/Faltam9dias_EP01.md`; código em `video/src/faltam01`. EP01 com voz ElevenLabs (narradora "Bruna da Costa", Caio "Yuri", Carol "Rayane"), falas em `video/public/faltam01/`.
Arquivos desta série: `Faltam9dias_EP01.mp4`, `Faltam9dias_EP02-A.mp4`…

## Série 4 — "Demitida por áudio" (tema trabalho, Modelo Novela)
A narradora (~30, "Dani" no chat, 8 anos de casa na Ramos Distribuidora) é demitida pelo gerente Marcelo com um áudio de 14 s no grupo da equipe; a amiga Rita avisa que o papel do RH é um "pedido de demissão" (ela perderia ~R$ 41 mil) e Marcelo oferece R$ 9 mil e ameaça. Roteiro em `roteiros/Demitida_por_audio_EP01.md`; código em `video/src/demitida01` (a versão antiga no Modelo WhatsApp fica em `video/src/demissao01`, arquivo `_whatsapp`). Vozes: narradora "Bruna da Costa", Marcelo "Will Brian".
Arquivos desta série: `Demitida_por_audio_EP01.mp4`, `Demitida_por_audio_EP02-A.mp4`…
EP02-B (opção B: não assina, vai à advogada, Rita manda o áudio, a notificação extrajudicial com o áudio transcrito entrega tudo, Marcelo ameaça descobrir quem mandou, empresa oferece R$ 25 mil para desistir e Rita avisa que o celular dela é o próximo) em `roteiros/Demitida_por_audio_EP02-B.md`, código `video/src/demitida02b`. Dilema: A aceita os R$ 25 mil / B recusa e entra na justiça mesmo arriscando a Rita.
EP03-B (opção B: recusa; o Marcelo recolhe os celulares, a Rita apaga tudo antes e ele não acha prova, só desconfia; o relógio da Rita gravou a ordem dele; ele viu o relógio piscando e ameaça levar a Rita à delegacia) em `roteiros/Demitida_por_audio_EP03-B.md`, código `video/src/demitida03b`. Dilema: A retira o processo para proteger a Rita / B mantém o processo e usa a gravação.

## O Regressor (recap de mangá)
Recap narrado de *Cavaleiro em Eterna Regressão* (오늘만 사는 기사), um capítulo por vídeo. Referência de formato: vídeo do cap. 1 na pasta "Eterno Regresso" do Drive (painel em tela cheia com câmera lenta, legenda palavra por palavra no meio, barra amarela no topo, títulos tipo "33ª VEZ", fim com "SEGUE A PÁGINA" + "TENTATIVA N"). Voz: ElevenLabs "Leo Antonio — Narrator" (`QyWUOLLpCqeUq1ZnuAup`), `eleven_v4`. Cap. 2: roteiro em `roteiros/O_regressor_CAP02.md`, código em `video/src/regressor02`, páginas em `video/public/regressor02/pages`. Arquivos: `O_Regressor_CAP02.mp4`, `O_Regressor_CAP03.mp4`…

## Validação (dia 8)
Retenção > 40% (ótimo > 60%), taxa de voto > 0,5% (ótimo > 1%), retorno estável ou crescendo. Regras de decisão na seção 5 do PDF.

## Editor de vídeo (OpenChatCut)
Para editar vídeo com a LLM no computador da nuvem, use **só o OpenChatCut** (editor web + MCP). Guia, testes e armadilhas em `docs/OpenChatCut.md`; instalação em `scripts/openchatcut/setup.sh`; exemplo de edição pelo MCP em `scripts/openchatcut/exemplo.mjs`.

## Skills instaladas
Ficam em `.agents/skills/` (link em `.claude/skills/`) e em `skills-lock.json`. Plugins em `.claude/settings.json`.
- Vídeo por código: `remotion-*` (melhor para montar episódios 9:16 com legenda e tela de dilema), `whiteboard-video`, `huashu-art-motion`, `manim-*`; plugins `anidoodle` e `javascript-animation-skills`.
- Movimento e design: `motion-design`, `frontend-design`, `impeccable`, `canvas-design` (capas), `algorithmic-art`.
- Imagem: `claude` (Claude Drawing, pintura por código), `nano-banana` (precisa do Gemini CLI e de chave do Google), `img2threejs`.
- Verificação: `playwright-cli`.

Peça uma skill pelo nome quando quiser usar uma específica.
