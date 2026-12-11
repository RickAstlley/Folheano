# Spoiler do Brasil — regras de criação

Este guia junta as regras de criação dos vídeos do canal **Spoiler do Brasil** (@spoilerdobrasil). As regras vêm de duas fontes:

- **Pedidos do dono do canal:** o que foi pedido nas conversas de criação do EP01, EP02 e EP03. Aparecem marcadas com 🗣️.
- **Padrões adotados na produção:** o que foi decidido durante a montagem para cumprir esses pedidos. Estão documentados no repositório `RickAstlley/spoilerdobrasil` (`COMO_E_FEITO.md`, `CLAUDE.md`).

---

## 1. A ideia do canal

O canal é um noticiário com a promessa **"eu sei como termina"**. Cada episódio pega um tema que está acontecendo agora no Brasil e mostra um país que já passou pela mesma coisa. O que aconteceu lá é o "spoiler" do que pode acontecer aqui.

| Episódio | Brasil | Outro lugar |
|---|---|---|
| EP01 | Fim da escala 6x1 | Teste da semana de 4 dias no Reino Unido |
| EP02 | Bets proibidas (MP 1.394/2026) | Reino Unido limitou (£5 / £2 por giro); Índia proibiu antes |
| EP03 | Regulação das Big Techs (PL 4.675/2025) | Digital Markets Act da União Europeia |

**A mecânica-assinatura é a tarja SPOILER.** Ela cobre o resultado do outro país e é **arrancada na virada** do episódio.

---

## 2. Peças de cada episódio

| Peça | Formato | Duração |
|---|---|---|
| Prévia | 16:9 | ~1 min, o começo do episódio, para aprovar o estilo |
| Episódio longo | 16:9, 1920 × 1080 | 13 a 20 min |
| 3 cortes | 9:16, 1080 × 1920 (Reels, TikTok, Shorts) | 60 a 90 s cada |
| Capa do longo | JPG 1280 × 720 | — |
| Capa de cada corte | JPG 1080 × 1920 | — |
| Título e descrição | YouTube (longo) e redes (cortes) | — |

---

## 3. Ordem de trabalho

1. 🗣️ **Entender a pasta antes de criar.** No primeiro contato com o canal, a regra foi: "entre nessa pasta no drive e entenda como montar o vídeo e os cortes. Não faça nenhuma criação, apenas entenda".
   - Pasta no Drive: "Spoilerdobrasil".
   - Ela tem os roteiros em `.md`, B-rolls do Pexels em `videos/` e bandeiras, mapas, gráficos, tarja e logo em `imagens/`.
2. 🗣️ **Ler o projeto inteiro do episódio** na pasta do Drive antes de montar: roteiro, kit, plano de montagem e imagens.
3. 🗣️ **Aprovar em texto antes do vídeo.** Toda mudança de criação (abertura nova, trechos reescritos) é aprovada primeiro só em texto: "aprova toda a criação somente em texto, vídeo ainda não".
4. 🗣️ **Pesquisar antes de mudar palavras.** Antes de alterar uma frase, conferir nas fontes de origem se o que se diz é coerente e verdadeiro.
5. 🗣️ **Montar 1 minuto primeiro.** A prévia mostra o estilo. Só depois de aprovada se monta o episódio completo.
6. **Montar o episódio completo** com a revisão de qualidade a cada 3 minutos (seção 8).
7. **Juntar tudo e fazer a revisão final** do vídeo inteiro.
8. **Fazer os 3 cortes 9:16, as capas e o título e a descrição.**
9. **Entregar.** Subir para a pasta do Drive ou mandar no chat (seção 12).

---

## 4. Roteiro e texto falado

- **Roteiro mestre de gravação:** o arquivo `episodio-XX-roteiro-final.md`.
  - A narração é dividida em trechos S01, S02…
  - Cada trecho tem uma "CENA / MONTAGEM" que diz o que aparece na tela.
  - O EP03 grava a partir do roteiro final, nunca do `episodio-03-narracao-final.md`.
- 🗣️ **A abertura cita o tema do título logo de cara.** Os primeiros segundos dizem do que é o episódio:
  - EP01: a abertura passou a citar a 6x1. A mudança foi feita **só no roteiro**, sem mexer no vídeo.
  - EP02: "O fim das bets no Brasil já aconteceu em outro lugar. E eu sei como termina."
  - EP03: "A regulação das Big Techs que o Brasil está propondo já teve um desfecho em outro lugar. E eu vou te mostrar como ficou."
- 🗣️ **No EP03, um vídeo ou imagem forte desde o primeiro segundo.** O EP03 abre com o celular cheio de apps e o Parlamento Europeu.
- 🗣️ **Vídeo informativo do início ao fim.** Trechos fracos ou vagos foram reescritos com dados conferidos e regravados. No EP03 foram seis trechos.
- **Rigor com os números:**
  - Todo número na tela tem fonte e data no rodapé.
  - Estimativa é chamada de estimativa.
  - Nada é afirmado além do que a fonte diz.
  - Cuidados de cada episódio:
    - **EP01:** 89 % e 51 % são números **das empresas**. As 40 h são só "dezembro de 2027", sem dia.
    - **EP02:** o R$ 3 bi do Bolsa Família é Pix bruto e preliminar. Dizer "mandaram por Pix", nunca "perderam".
    - **EP03:**
      - O vídeo 01 do Drive é Estrasburgo: nunca legendar "Bruxelas".
      - DMA não é DSA.
      - R$ 50,6 bi é estimativa.
      - As empresas do PL ainda não foram designadas.

---

## 5. Narração (voz)

- 🗣️ **Voz "não tão de LLM" e boa para curiosidade.** A escolhida foi a da ElevenLabs **"Fernando Will – Narration & Storytelling"**, com o modelo `eleven_v4`.
  - Custo: 1 crédito por caractere.
  - Nunca repetir uma geração para "tentar de novo": cada tentativa gasta créditos.
- **Gravação por bloco ou trecho** (`take_*.mp3`).
  - O texto enviado à voz fica salvo em `fala_*.txt`.
  - Os números vão em dígitos. A exceção são o número do PL, as moedas e o regulamento, escritos por extenso para a voz ler certo.
- 🗣️ **Alinhar as falas do narrador.** Nenhuma fala pode começar "travada" e depois continuar. As emendas entre tomadas têm de ficar limpas.
- 🗣️ **Cortar os silêncios entre as falas** para a narração ficar contínua.
  - O corte só é feito onde o áudio está abaixo de −60 dB, para nunca comer o fim de uma palavra.
  - Pausas maiores ficam só onde o roteiro pede respiro, como antes de uma revelação.
- **Tempos de cada palavra** (`words_*.json`): vêm do Scribe da ElevenLabs ou do alinhamento local, que não gasta créditos. Eles servem para sincronizar legenda, cartões e efeitos com a fala.

---

## 6. Visual e câmera

### Identidade

| | EP01 e EP02 (padrão do canal) | EP03 (paleta própria) |
|---|---|---|
| Fundo | preto / grafite | azul-petróleo quase preto |
| Destaque | vermelho `#E3161D` | amarelo-ouro `#F2C94C`, verde `#3CB878`, azul `#4A86E8` ("cores do Brasil suaves") |
| Logo | vermelho | continua vermelho |
| Tarja SPOILER | imagem da tarja | feita em CSS, amarela com faixas zebradas |

- Títulos em **Anton**, apoio em **Oswald** e legenda em **Poppins**.
- Legenda palavra por palavra, sincronizada com a fala.

### Movimento

- 🗣️ **"Mesmo estilo do primeiro na câmera"**: o EP02 e o EP03 seguem a linguagem de câmera do EP01.
- 🗣️ **Nada fica parado no fundo**, nem vídeo nem imagem.
  - Todo fundo tem zoom lento e deriva.
  - Um vídeo curto repete com fusão e nunca congela.
- 🗣️ **Taxa de quadros alta:** do EP02 em diante, tudo é feito a **60 fps**, para as entradas de imagens e letras ficarem mais suaves. O EP01 foi a 30 fps.
- **Entradas com desfoque.** Elementos entram e saem com aceleração e desaceleração naturais, nunca "piscando".
- No EP03, os planos são ligados por fusão sobre um fundo escuro contínuo. A fusão nunca passa pelo preto.
- **As telas-modelo do Drive** (mapas, linhas do tempo, gráficos) são **recriadas animadas**, nunca coladas como imagem parada.
- **Montagem ancorada na fala.** Cada cartão, número e título entra na palavra exata em que é dito, não num segundo fixo.

### Texto na tela

- 🗣️ **Acentos não podem encostar em outras linhas.** As palavras acentuadas não podem sobrepor a linha de cima nem a de baixo.
  - Legendas usam altura de linha 1,5.
  - Títulos usam altura de linha de 1,14 a 1,16.
- Nada de texto cortado, encavalado ou escondido atrás de outro elemento.
- Todo dado tem rodapé com a fonte.

---

## 7. Som

- **Sem trilha sonora.** O som é só narração e efeitos.
- Efeitos usados: impacto nas revelações, whoosh e swish quando há movimento, tique nas listas, pulso nos números e o rasgo da tarja.
- Os efeitos seguem a seção 10 das regras do Haiku (abaixo):
  - Efeito só onde há ação visual que o justifique.
  - Volume abaixo da voz.
  - Sem efeito em todo movimento.
- **Áudio final normalizado a −14 LUFS**, com pico de −1,5 dBTP, em AAC 192 kbps a 48 kHz.

---

## 8. Revisão de qualidade com o Haiku (regra completa)

🗣️ Esta é a regra pedida para todos os episódios: "use o haiku para conferir como está ficando cada detalhe do vídeo a cada 3 minutos de vídeo". O Haiku tem de verificar:

- as sobreposições;
- a velocidade e o detalhamento das cenas;
- os cortes e as viradas de câmera;
- o foco;
- a qualidade das falas e os cortes das falas;
- a sustentação do que está sendo dito;
- as entradas e saídas nas animações.

O mesmo vale para o EP02 ("siga as mesmas regras da haiku") e para o EP03 ("seguindo as regras do haiku de avaliações").

Na prática, cada trecho de 3 min renderizado vira um pacote de revisão para o Haiku. O pacote tem:

- folhas de contato com 1 quadro por segundo;
- os quadros das trocas de cena;
- a transcrição com tempos;
- os dados do áudio (volume, silêncios, picos);
- a lista de efeitos.

O Haiku devolve um relatório. As correções são feitas antes do trecho seguinte.

O Haiku não ouve o áudio. Ele julga a narração e os efeitos pelos dados e pela sincronia com a imagem. Por isso o ouvido humano continua sendo a palavra final sobre a voz.

Texto da regra, como foi passado:

### Supervisão avançada de qualidade audiovisual — Haiku

Durante toda a montagem do vídeo, utilize o Haiku como revisor audiovisual contínuo. A cada 3 minutos de duração do vídeo, faça uma análise detalhada do material produzido até aquele momento. Não espere o vídeo ficar pronto para identificar problemas.

**1. Qualidade visual e cinematográfica**
- Verifique nitidez, resolução, iluminação, contraste e exposição.
- Identifique imagens borradas, artificiais, pixelizadas ou com aparência de baixa qualidade.
- Avalie enquadramento, composição, profundidade e equilíbrio visual.
- Verifique se os movimentos de câmera são naturais, suaves e justificáveis.
- Analise zooms, panorâmicas, aproximações, afastamentos e mudanças de perspectiva.
- Identifique movimentos bruscos, desnecessários ou repetitivos.
- Confira se o foco visual está direcionado ao elemento mais importante da cena.
- Verifique se existe consistência visual entre cenas consecutivas.

**2. Montagem, cortes e transições**
- Avalie o ritmo de edição e a velocidade de sucessão das cenas.
- Identifique cortes abruptos, atrasados, antecipados ou sem justificativa narrativa.
- Verifique se as transições são naturais e não chamam mais atenção do que o conteúdo.
- Observe se existem cenas longas demais ou curtas demais.
- Identifique repetições visuais e imagens utilizadas além do necessário.
- Confira se existe continuidade entre o final de uma cena e o início da seguinte.
- Verifique se os cortes acompanham a intenção da narração e os momentos de impacto.

**3. Narração e qualidade das falas**
- Avalie clareza, dicção, naturalidade e inteligibilidade das falas.
- Verifique se a velocidade da narração está adequada.
- Identifique pausas excessivas, falas aceleradas e intervalos desconfortáveis.
- Confira se os cortes de áudio estão limpos.
- Detecte palavras cortadas, sílabas incompletas, repetições e emendas perceptíveis.
- Verifique se a entonação transmite a emoção adequada ao contexto.
- Analise se a narração mantém a atenção e evita uma apresentação monótona.
- Confira a sincronização entre fala, imagem e elementos sonoros.

**4. Sustentação narrativa e coerência**
- Verifique se cada imagem realmente sustenta o que está sendo dito.
- Identifique imagens que contradizem a narração ou podem induzir o espectador ao erro.
- Confira se as cenas acrescentam informações ou apenas ocupam espaço.
- Avalie se existe progressão narrativa entre os acontecimentos.
- Identifique informações repetidas ou explicações desnecessárias.
- Verifique se o espectador consegue compreender o contexto sem precisar voltar o vídeo.
- Confira se os momentos de suspense, revelação e impacto estão bem construídos.
- Identifique promessas narrativas que não são cumpridas posteriormente.

**5. Sobreposições, textos e elementos gráficos**
- Confira posicionamento, tamanho, legibilidade e duração dos textos.
- Verifique se legendas estão sincronizadas com as falas.
- Identifique sobreposição de elementos que prejudicam a leitura da imagem.
- Confira se imagens, documentos, fotografias, setas, destaques e gráficos entram no momento correto.
- Avalie animações de entrada e saída dos elementos.
- Verifique se as animações possuem aceleração, desaceleração e duração naturais.
- Identifique elementos que aparecem ou desaparecem abruptamente.
- Confira se nenhum elemento importante fica escondido ou cortado na tela.

**6. Áudio e ambientação**
- Avalie equilíbrio entre narração, música e efeitos sonoros.
- Verifique se a música está adequada à emoção de cada momento.
- Identifique mudanças bruscas de volume.
- Confira se os efeitos sonoros estão sincronizados com as ações.
- Verifique ruídos, estalos, chiados, distorções e silêncio acidental.
- Confira se a trilha não compete com a compreensão da narração.
- Avalie se o áudio mantém consistência de volume ao longo do vídeo.

(No Spoiler do Brasil não há música. Os itens sobre trilha valem para os efeitos e a narração.)

**7. Retenção e experiência do espectador**
- Identifique momentos em que o vídeo fica visualmente parado.
- Verifique se existem períodos longos sem mudanças relevantes de imagem, enquadramento ou informação.
- Avalie se cada sequência desperta curiosidade para a próxima.
- Identifique momentos em que a edição entrega informação cedo demais ou demora para entregá-la.
- Observe possíveis quedas de ritmo.
- Verifique se os momentos mais importantes recebem destaque visual e sonoro.
- Avalie se existe equilíbrio entre estímulos visuais e compreensão da informação.

**8. Revisão obrigatória a cada 3 minutos.** Em cada checkpoint, produza um relatório com:
1. Nota de qualidade visual (0–10).
2. Nota de edição e ritmo (0–10).
3. Nota de narração e áudio (0–10).
4. Nota de coerência narrativa (0–10).
5. Nota de retenção (0–10).
6. Problemas encontrados, com seus respectivos timestamps.
7. Elementos que precisam ser corrigidos.
8. Sugestões objetivas de melhoria.
9. Elementos que estão funcionando bem e devem ser preservados.

Não aprove automaticamente uma sequência apenas porque ela está tecnicamente correta. Avalie também se ela funciona como experiência audiovisual.

**9. Revisão final.** Depois que a montagem estiver concluída:
- Assista e analise o vídeo completo, do início ao fim.
- Verifique novamente todas as transições entre sequências.
- Identifique problemas que só aparecem quando o vídeo é assistido continuamente.
- Confira se a abertura prende a atenção.
- Verifique se o desenvolvimento mantém o interesse.
- Avalie se o encerramento entrega uma conclusão satisfatória.
- Confira consistência de imagem, áudio, cores, legendas e animações.
- Identifique erros técnicos que passaram despercebidos nos checkpoints.

**Regra principal:** não invente problemas, não aprove por conveniência e não recomende alterações apenas por preferência estética. Toda crítica deve apontar o momento específico, explicar o problema e apresentar uma solução prática. O objetivo é alcançar qualidade audiovisual profissional, com narrativa envolvente, edição precisa, imagens coerentes e acabamento cuidadoso.

**10. Direção e aplicação profissional de efeitos sonoros (SFX).** O Haiku deve supervisionar a escolha, a aplicação, a sincronização e a qualidade dos efeitos sonoros em todo o vídeo.

*Aplicação dos efeitos:*
- Identifique oportunidades em que efeitos sonoros podem reforçar ações, movimentos, transições e acontecimentos.
- Utilize efeitos de impacto em momentos de revelação, surpresa ou destaque, sem exageros.
- Adicione sons sutis de movimento em entradas e saídas de elementos gráficos, textos, fotografias e documentos.
- Utilize sons de passagem (whoosh) somente quando houver movimento visual que justifique sua presença.
- Sincronize efeitos com movimentos de câmera, aproximações, cortes e animações.
- Utilize sons ambientes coerentes com o local e a época representados.
- Considere sons de passos, portas, vento, chuva, máquinas, multidões e objetos quando fizerem sentido para a cena.
- Em momentos de tensão, utilize ambientação sonora progressiva para reforçar a atmosfera.
- Em revelações importantes, trabalhe com pausas, silêncios e efeitos pontuais.
- Evite adicionar efeitos sonoros a absolutamente todos os movimentos.

*Sincronização e precisão:*
- Verifique se cada efeito começa exatamente no momento da ação correspondente.
- Confira se a duração do efeito acompanha o movimento visual.
- Evite efeitos que terminem abruptamente ou permaneçam tocando depois que a ação terminou.
- Verifique se os efeitos possuem volume adequado e não competem com a narração.
- Analise se os efeitos estão posicionados espacialmente de maneira coerente, quando aplicável.
- Evite sobreposição excessiva de efeitos simultâneos.
- Confira se não existem cliques, estalos ou ruídos causados por emendas de áudio.

*Escolha e coerência dos sons:*
- Escolha efeitos que combinem com a estética e a atmosfera do vídeo.
- Não utilize efeitos genéricos apenas para preencher espaços vazios.
- Evite sons caricatos, exagerados ou com aparência de vídeos amadores.
- Não utilize efeitos modernos em reconstituições históricas quando isso comprometer a ambientação.
- Diferencie sons reais, efeitos de biblioteca e reconstruções sonoras.
- Nunca utilize um efeito que sugira um acontecimento que não está sendo representado.

*Integração com a trilha e a narração:*
- Faça o volume dos efeitos acompanhar a hierarquia sonora da cena.
- Preserve a inteligibilidade da narração em todos os momentos.
- Utilize ducking quando necessário para reduzir música e efeitos durante as falas.
- Confira se a música não mascara detalhes sonoros importantes.
- Evite mudanças bruscas de volume entre cenas.
- Utilize silêncio intencional como recurso narrativo quando apropriado.

*Revisão obrigatória:* em cada checkpoint de 3 minutos, o Haiku deve:
1. Identificar efeitos ausentes em momentos que realmente precisam deles.
2. Identificar efeitos desnecessários ou exagerados.
3. Conferir a sincronização com imagens, movimentos e animações.
4. Avaliar o volume, a duração e a qualidade dos efeitos.
5. Verificar conflitos entre efeitos, música e narração.
6. Sugerir o efeito adequado e indicar seu ponto exato de entrada e saída.

Toda recomendação deve apresentar o timestamp, o efeito sugerido, sua finalidade narrativa e o ajuste necessário.

**Regra fundamental:** os efeitos sonoros devem complementar a imagem e a narrativa, nunca competir com elas. O resultado precisa transmitir acabamento profissional, naturalidade e imersão.

### Depois do Haiku

🗣️ Depois de juntar o episódio inteiro, a análise final é feita **"mantendo as regras do haiku"**. Ela confere o vídeo contínuo, as transições entre trechos e o alinhamento das falas.

Nem tudo o que o Haiku aponta é corrigido. Um ponto pode ser recusado quando é intencional, por exemplo:

- a tarja de propósito;
- a tela preta final;
- um contador ainda no meio da animação.

Quando um ponto é recusado, o motivo é explicado.

---

## 9. Cortes 9:16

🗣️ São 3 cortes em 9:16 para Reels e TikTok.

- **Os trechos são escolhidos pela frase-âncora do roteiro.** A numeração S nem sempre bate 1:1 com a gravação.
- O episódio roda "limpo", sem vinheta, legenda e selo, numa janela 16:9. Por cima, o corte desenha:
  - o logo;
  - o gancho no topo;
  - a legenda grande;
  - a fonte legível;
  - a chamada final.
- Cada corte termina com uma frase de fechamento própria, gravada à parte.

---

## 10. Capas

- 🗣️ **Capa do longo com pouco texto.** Poucas palavras, grandes e legíveis.
- 🗣️ **Fotos do Drive para puxar atenção.** As capas dos cortes usam as fotos e os vídeos da pasta do episódio.
- O longo usa JPG 1280 × 720. Os cortes usam JPG 1080 × 1920.

---

## 11. Título e descrição

### Vídeo longo (YouTube)

- 🗣️ **Título com no máximo 7 palavras.** Exemplo do EP02: "Bets proibidas: eu sei como termina".
- 🗣️ **3 hashtags sobre o vídeo no topo da descrição.**
- 🗣️ **SEO muito forte**, com palavras-chave do tema no título, no primeiro parágrafo e nos capítulos.
- 🗣️ **Capítulos separados por minutagem.** Os tempos são tirados da linha do tempo real do episódio.
- 🗣️ **Parágrafos que explicam do que se trata**, também com SEO forte.
- Também entram na descrição:
  - as fontes;
  - os créditos dos B-rolls (Pexels);
  - o aviso de que o conteúdo é informativo;
  - uma pergunta para comentários.

### Cortes (Reels, TikTok, Shorts)

- 🗣️ **Título mais chamativo.**
- 🗣️ **Descrição informativa, com poucas palavras, SEO forte e hashtags fortes.**

---

## 12. Entrega

- 🗣️ **Prévias e trechos de 3 min vão para aprovação ao longo da montagem.** O vídeo inteiro não precisa ficar pronto para o dono ver.
- 🗣️ **Subir na pasta do Drive "Spoilerdobrasil"** quando possível.
  - O conector do Drive só aceita arquivos pequenos (~7 MB).
  - O chat aceita até 400 MB por arquivo.
- 🗣️ **Versão mais leve, "sem cortar nada".** Quando o arquivo é grande demais, o episódio inteiro é recodificado num arquivo só.
  - Fica com menos de 400 MB.
  - Mantém 1080p a 60 fps, com vídeo a ~2,3 Mbps e áudio AAC de 128 kbps.
  - A alternativa é dividir o original em partes de até 400 MB.
- **Repositório do canal:** `RickAstlley/spoilerdobrasil`.
  - Guarda roteiros, narrações completas, modelos, o projeto Remotion e as skills de vídeo.
  - Os `.mp4` finais não vão para o repositório.

---

## 13. Resumo rápido (checklist)

- [ ] Li a pasta do Drive e o roteiro final do episódio inteiro.
- [ ] A abertura cita o tema do título nos primeiros segundos, com imagem forte.
- [ ] Mudanças de texto foram pesquisadas na fonte e aprovadas em texto.
- [ ] A prévia de 1 min foi aprovada.
- [ ] A voz é Fernando Will (`eleven_v4`), sem fala travada e sem silêncio sobrando.
- [ ] O vídeo está a 60 fps, sem fundo parado, com entradas com desfoque e telas-modelo recriadas animadas.
- [ ] Os acentos não encostam nas linhas vizinhas e todo número tem fonte no rodapé.
- [ ] Não há trilha; os efeitos estão no lugar certo e abaixo da voz; o áudio está a −14 LUFS.
- [ ] Houve revisão do Haiku a cada 3 min e revisão final do vídeo inteiro.
- [ ] Os 3 cortes 9:16 foram feitos por frase-âncora, com fechamento próprio.
- [ ] As capas têm pouco texto e usam fotos do Drive.
- [ ] O título tem no máximo 7 palavras.
- [ ] A descrição tem 3 hashtags no topo, capítulos por minuto e SEO forte.
- [ ] O vídeo foi entregue (Drive ou chat, com versão leve se precisar).
