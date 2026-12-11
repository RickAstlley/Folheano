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

## FatoZonia — canal de curiosidades
Vídeos-base ficam no Drive, pasta "canal de curiosidade FatoZonia" (o dono tem os direitos). Fluxo: baixar o último upload → `video/scripts/ocr-fatozonia-base.py` (OCR) → `video/scripts/clean-fatozonia-base.py` (tira legendas/títulos chineses) → trechos com letreiro grande refeitos na ElevenLabs (FLUX 3 Video Edit, ~582 créditos por trecho de 3,2 s) e colados com `video/scripts/splice-fatozonia-gen.py` (só a área do texto, sem borrão) → `public/fatozoniaXX/base.mp4` (fora do git) → narração PT-BR nova na ElevenLabs (voz "Lotus – Educacional e Cativante", `hzcQtaL2e6Qrqg03np6e`, `eleven_v4`) → Scribe → `scripts/build-timeline-fatozoniaXX.mjs` → Remotion. Sem trilha sonora. Tom brasileiro (referências daqui: garapa, rapadura, cachaça, etanol do posto).
#01 "O que sai de uma cana?": roteiro `roteiros/FatoZonia_01_Cana.md`, código `video/src/fatozonia01`, arquivo `FatoZonia_01_Cana.mp4`.
#02 "Como a tela touch sente o seu dedo?": outro formato — animação própria em 2D/2,5D (fundo chapado com paralaxe, etiquetas e legendas 2D) com só os itens em 3D (`@remotion/three`), mesmas informações do vídeo-base e voz caricata ("Jonas – Empathetic and Calm", ex-"Stitchu – Ohana Storyweaver", `IGmfzACCDHYu8YfQJuVi`, `eleven_v4`). Roteiro `roteiros/FatoZonia_02_Touch.md`, código `video/src/fatozonia02`, linha do tempo `scripts/build-timeline-fatozonia02.mjs` (sem `public/fatozonia02/raw/narracao_words.json` ela estima os tempos), fotos de conferência `scripts/stills.mjs`, arquivo `FatoZonia_02_Touch.mp4`.

## Spoiler do Brasil — canal de notícias "eu sei como termina"
Pasta no Drive "Spoilerdobrasil" (roteiros `.md`, `videos/` com B-rolls do Pexels, `imagens/` com bandeiras, mapa, gráfico, tarja SPOILER, logo). Formato: vídeo longo 16:9 (~14 min) e 3 cortes 9:16 tirados dele por frase-âncora. Identidade: preto/grafite, vermelho (~#E3161D), branco, títulos em Anton; tarja SPOILER cobre o resultado e é arrancada na virada. Sem trilha, só efeitos (impacto, whoosh).
EP01 (fim da 6x1 x teste da semana de 4 dias no Reino Unido): roteiro mestre `episodio-01-roteiro-final.md` no Drive (trechos S01–S51). Prévia de 1 min (Bloco 1 + S05): código `video/src/spoiler01`, linha do tempo `scripts/build-spoiler01.mjs` (junta as narrações, põe as pausas, gera os efeitos), `npm run render:spoiler01` → `out/Spoiler_do_Brasil_EP01_previa.mp4`. Assets do Drive em `public/spoiler01/src/` (fora do git). Episódio completo (~13 min 21 s, composição `SPOILER-01`): código `video/src/spoiler01/ep` (`kit.tsx` com peças comuns, `b1`…`b7.tsx` por bloco, `Episode.tsx` com a ordem das cenas e os efeitos), linha do tempo `scripts/build-spoiler01-ep.mjs` (corta as tomadas por bloco `raw/take_b2..b7.mp3` + `words_*.json` do Scribe, põe pausas e vinhetas, gera os efeitos), `npm run render:spoiler01ep` → `out/Spoiler_do_Brasil_EP01.mp4`. S01 do episódio já usa a frase nova com a 6x1. Cortes 9:16 (os 3 sugeridos no roteiro): `video/src/spoiler01/ep/Cortes.tsx` (o episódio roda "sem fixos" numa janela 16:9 e cada corte desenha logo, título, legenda grande e chamada), composições `SPOILER-01-CORTE1..3`, `npm run render:spoiler01cortes` (precisa do build do episódio antes) → `out/Spoiler_do_Brasil_EP01_corte1..3.mp4`. Capa do vídeo longo: `Capa.tsx`, composição `SPOILER-01-CAPA` (`npx remotion still SPOILER-01-CAPA out/Spoiler_do_Brasil_EP01_capa.png`, depois JPG 1280×720). Voz ElevenLabs "Fernando Will – Narration & Storytelling" (`SWnJtSNPFBZm03EETsy1`, `eleven_v4`).
EP02 (bets: Brasil proibiu com a MP 1.394/2026 x Reino Unido limitou £5/£2 por giro; Índia proibiu antes, ago/2025): roteiro de gravação `episodio-02-roteiro-final.md` (v2, S01–S81, 9 blocos) no Drive; telas-modelo no Drive (`mapa-india`, `preco-bc-*`, `preco-cnc`, `penalidade-maxima`) são recriadas animadas, não coladas. Vídeo a 60 fps, fundos sempre em movimento (zoom + deriva; vídeo curto repete com fusão, nunca congela), entradas com desfoque, globo 3D (d3-geo + world-atlas) em `src/spoiler02/Globe.tsx`. Prévia do 1º minuto (S01–S05; S06 já montado no código): `src/spoiler02/Previa.tsx`, linha do tempo `scripts/build-spoiler02.mjs` (encurta silêncios entre e dentro das frases, só onde o áudio está abaixo de −60 dB), `npm run render:spoiler02previa` → `out/Spoiler_do_Brasil_EP02_previa.mp4`. Assets do Drive em `public/spoiler02/src/` (fora do git). Risco: o R$ 3 bi do Bolsa Família é Pix bruto e preliminar — dizer "mandaram por Pix", nunca "perderam".
Episódio completo do EP02 (~15 min 28 s, 60 fps, composição `SPOILER-02`): abertura nova "O fim das bets no Brasil já aconteceu em outro lugar. E eu sei como termina." Código em `src/spoiler02/ep` (`parts.tsx` com peças e `useW`/`At` para ancorar na frase, `b1`…`b7.tsx` por bloco, `Episode.tsx` com a ordem das cenas, vinhetas e efeitos). A linha do tempo é por contexto (`makeTime`/`TimeProvider` no `kit.tsx`), assim a prévia e o episódio usam as mesmas cenas. Linha do tempo: `scripts/build-spoiler02-ep.mjs` (tomadas `raw/take_s01,b2..b8.mp3` + `words_*.json`; b6–b8 alinhados localmente com `scripts/align-local.py`, porque o Scribe ficou sem créditos). Render: `npm run render:spoiler02ep` → `out/Spoiler_do_Brasil_EP02.mp4`, ou em trechos de 3 min (`--frames=a-b --muted`), juntados com o áudio e normalizados a −14 LUFS. Rodapés de fonte seguem a revisão v2 do roteiro (seção "Fontes resolvidas"). Para os acentos não encostarem nas linhas vizinhas, as legendas usam line-height 1.5 e os títulos 1.14–1.16.
Cortes 9:16 do EP02 (seção "CORTES 9:16" do roteiro v2, a 60 fps): `src/spoiler02/ep/Cortes.tsx` (o episódio roda com `bare`, sem vinhetas, legenda e selo, numa janela 16:9; cada corte desenha logo, gancho no topo, legenda grande, fonte legível e chamada). Trechos marcados pela frase, porque a numeração S do roteiro não bate 1:1 com a gravação: corte 1 = "Praticamente um ano inteiro…" (S51) até S55 + veredito S76–S78; corte 2 = S22–S24 (com o selo "79 operadoras · outorga R$ 30 mi cada") + "Uma medida provisória…" (S34) até S36; corte 3 = S57–S60 + S76. Composições `SPOILER-02-CORTE1..3`, `npm run render:spoiler02cortes` → `out/Spoiler_do_Brasil_EP02_corte1..3.mp4`.
EP03 (Big Techs: PL 4.675/2025 aprovado na Câmara em 03/12/2026, 311 × 160, relator Aliel Machado, ainda falta Senado e sanção × Digital Markets Act da UE, Regulamento (UE) 2022/1925): roteiro de gravação `episodio-03-roteiro-final.md` no Drive (S01–S10, montagem LINEAR, sem título de bloco nem vinheta). Não gravar a partir de `episodio-03-narracao-final.md`. Paleta própria do EP03: cores do Brasil suaves (amarelo-ouro `#F2C94C` como destaque, verde `#3CB878`, azul `#4A86E8`, fundo azul-petróleo quase preto); só o logo continua vermelho; a tarja SPOILER é feita em CSS (amarela, faixas zebradas). Modelos do Drive (linha do tempo, mapa da UE) são refeitos animados. O vídeo 01 do Drive é Estrasburgo: nunca legendar "Bruxelas". DMA ≠ DSA; R$ 50,6 bi é estimativa; empresas do PL não foram designadas.
Prévia de ~1 min (começo do S01, cenas A01–A07): `src/spoiler03/kit.tsx`, `src/spoiler03/Previa.tsx` (ordem da "CENA / MONTAGEM" do S01, planos ligados por fusão sobre um fundo contínuo), linha do tempo `scripts/build-spoiler03.mjs` (usa `raw/take_s01v2.mp3` + `raw/words_s01v2.json`: abertura nova "A regulação das Big Techs que o Brasil está propondo já teve um desfecho em outro lugar. E eu vou te mostrar como ficou." sobre o vídeo do celular com apps e o do Parlamento Europeu, emendada no S01 original a partir de "Olha só"; abre silêncio entre cenas onde a pausa pedida é maior que a da voz, gera `previa_narracao.mp3`; sem a tomada, estima os tempos e sai muda). `npm run render:spoiler03previa` → `out/Spoiler_do_Brasil_EP03_previa.mp4`. Assets em `public/spoiler03/src/` (fora do git).
Narração do EP03 completa (voz Fernando Will, `eleven_v4`, 1 crédito por caractere): `public/spoiler03/raw/take_s01..s04.mp3`, `take_s05a.mp3` (S05 até "…também faz parte do placar."), `take_s05b.mp3` (fim do S05), `take_s06..s10.mp3` e `take_corte1..3_fecho.mp3`, com o texto enviado em `fala_*.txt` (números em dígitos, menos o PL, as moedas e o regulamento, escritos por extenso). `words_s10.json` e `words_corte1/2_fecho.json` vieram da própria ElevenLabs; para as outras tomadas, alinhar sem gastar créditos: `python3 scripts/align-local.py take.mp3 texto_com_numeros_por_extenso.txt words.json`. Próximo passo: os 3 cortes e a capa.
Episódio completo do EP03 (~20 min 32 s, 60 fps, composição `SPOILER-03`): seis trechos fracos do roteiro foram reescritos com dados conferidos e regravados (~2.000 créditos): S01 ganhou a tramitação (envio 18/09/2025, Câmara 14 meses depois, agora no Senado); S02 o caminho até a primeira obrigação; S03 o acordo Cade × Apple de 23/12/2025 (lojas e pagamento fora da App Store, 105 dias, multa até R$ 150 mi; a regra antiga "não pode avisar de preço fora" virou passado); S04 as sanções do DMA (10% / 20% / 5% ao dia / venda de partes, arts. 18, 30 e 31); S05 a conta da multa da Apple (US$ 391 bi de faturamento, € 500 mi < 0,2%, teto ≈ US$ 39 bi); S08 o que acompanhar. Textos novos em `public/spoiler03/raw/v2/r*.txt`; `scripts/splice-spoiler03-v2.py` cola os trechos nas tomadas (`take_*_v2.mp3` + `words_*_v2.json`). `scripts/extenso.py` escreve números por extenso para o alinhamento local. Linha do tempo: `scripts/build-spoiler03-ep.mjs` → `public/spoiler03/ep_narracao.mp3` + `src/spoiler03/ep/timeline.json`. Montagem: `src/spoiler03/ep/order.ts` (um plano por frase-âncora; cada plano vira uma subcena, então frases repetidas não se confundem), `parts.tsx` (`Slide`: plano montado a partir de uma configuração — cartões, números, barras, linha do tempo, lista, carimbo, ficha de dados à direita e fonte no rodapé — e os efeitos automáticos `slideSfx`), `s01.tsx` a `s08.tsx` (planos por trecho; S01 reaproveita os planos da prévia), `Episode.tsx` (ordem, fusões, efeitos). Render: `npm run render:spoiler03ep` → `out/Spoiler_do_Brasil_EP03.mp4`, ou em trechos de 3 min (`--frames=a-b --muted`, ~40 min cada), juntados com o áudio e normalizados a −14 LUFS.
