# Modelo "Meio a meio": animação 2D + vídeo real (a partir do EP06)

> Cópia do modelo do canal **Spoiler do Brasil** (repositório `spoilerdobrasil`, pasta `modelos/meio-a-meio/`), guardada aqui como referência de criação.

O EP06 (PIX × Suécia, 10 min 57 s) é o exemplo deste modelo. Ele foi aprovado como base para os próximos episódios, com uma mudança: **metade do tempo em vídeo real e metade em animação 2D** (no EP06 o vídeo real ocupou cerca de 1/4).

![Cenas animadas do EP06](animacao.jpg)
![Vídeo real, números e legenda do EP06](video-e-numeros.jpg)

---

## 1. Formato

| | |
|---|---|
| Tela | 16:9, 1920 × 1080 |
| Quadros | gravado a 120 qps e fundido a 60 qps (`tmix`), para o movimento ficar fluido |
| Volume final | −14 LUFS, pico −1 dB |
| Duração | a da narração (EP06: 10 min 57 s) |
| Paleta | cores do Brasil em tudo: verde `#009C3B`, amarelo `#FFDF00`, azul `#002776`, branco. O outro país entra com as cores dele só nas cenas de lá. |

## 2. A mistura: metade vídeo real, metade animação

- **Meta: 50 % do tempo em vídeo real.** Conte em segundos no fim da montagem e anote no relatório.
- **Vídeo real** onde a fala tem algo filmável e o clipe mostra **exatamente** o que é dito: pessoa pagando com o celular, mercadinho, rua, maquininha, gaveta.
- **Animação 2D** no resto: números e gráficos, o que não existe em clipe (o outro país sem B-roll, leis, folhetos, um personagem fazendo algo específico) e as explicações.
- **O clipe tem de bater com a fala.** Se a fala diz "a senhora da fila" e o clipe não mostra uma senhora, o clipe sai. No EP06 o Haiku apontou 4 casos assim e os 4 saíram.
- Cada trecho de vídeo real dura de **3 a 10 s**, normalmente uma ou duas frases.
- **Nenhum clipe se repete no mesmo minuto.** O ideal é não repetir no episódio.
- O clipe começa no ponto em que a ação já está na tela. Nunca abre em parede vazia.
- O clipe nunca congela:
  - se for mais curto que a fala, toca mais devagar (até 0,7×);
  - se nem assim cobrir a fala, a janela encurta e a animação volta.
- Entrada e saída por **fusão de 0,35 s** sobre a animação, com zoom lento de 1,02 a 1,07.
- **Sem filtro nem escurecimento por cima** do vídeo. O título e a legenda têm contorno azul e ficam legíveis sobre qualquer imagem.
- Para chegar a 50 % são precisos muitos clipes (cerca de 5 min num episódio de 11). O conector do Drive só baixa arquivos de até **10 MB**. Clipes maiores têm de ser enviados direto na conversa, ou em versão leve.

## 3. Animação no estilo Caso Frio

- **Cenas ilustradas cheias de detalhe:** prédios com janelas, prateleiras com produtos, placas com nome, árvores, postes, carros, nuvens. Nada de fundo liso com um ícone no meio.
- **Personagens articulados** (cabeça, tronco, braços com cotovelo, pernas, piscar, boca), cada um com roupa, cabelo e acessórios próprios.
  - Entram **no tempo da fala**, no lugar certo da cena.
  - Quem vai falar entra, e quem já falou sai.
  - Passageiros ficam **dentro** do veículo.
  - A pessoa fica na mesma camada do prédio em que está.
- **Móveis e objetos parados são sólidos.** Não balançam com a câmera.
- **A câmera acompanha o que é dito:** aproxima no objeto citado e nunca vai a um lugar sem sentido. Paralaxe por camada (céu, fundo, rua).
- **Um número grande por vez.** O título fica no topo, com até 2 linhas, e não cobre placa nem rosto.
- **Legenda palavra a palavra** embaixo: a palavra dita fica amarela e as próximas, apagadas.
- **Sem tela vazia** e sem plano parado: todo quadro tem algo se mexendo.
- **Pausas curtas.** Pausa longa só nos momentos-chave, como antes de uma revelação.

## 4. Som

- A voz vem na frente. Os efeitos são **curtos e baixos**: pop, papel, bip, carimbo, gaveta, moeda, whoosh com o movimento da câmera.
- **Nunca usar som de fundo contínuo** (rua, multidão, ambiente de loja). Soa como ventilador.
- Não empilhar efeitos: no máximo 3 em 2 s.
- Todo efeito tem uma imagem que acontece no mesmo instante.

## 5. Ordem de trabalho

1. Ler o roteiro e a pasta do episódio. Listar os clipes disponíveis com o que cada um mostra.
2. Montar o **plano de mistura**: para cada frase, escrever se ela vira vídeo real (e qual clipe) ou animação. Conferir se a soma dá cerca de 50 %.
3. Montar o **primeiro minuto** e mandar para aprovação.
4. Montar o episódio em **blocos de cerca de 3 minutos**. Depois de cada bloco, rodar a análise do Haiku (seção 6) e corrigir.
5. Gravar o vídeo inteiro e rodar a **análise final do Haiku** sobre ele.
6. Entregar o vídeo, a fonte e os relatórios do Haiku.

## 6. Análise do Haiku a cada 3 minutos

![Folha de contato usada na análise](folha-haiku-exemplo.jpg)

- Para cada bloco, gerar uma **folha de contato com um quadro por segundo**, cada quadro com o tempo marcado. Gerar também um briefing com as frases, os tempos e os efeitos sonoros.
- O Haiku dá **notas de 0 a 10** para visual, edição e ritmo, áudio, coerência entre fala e imagem e retenção. Depois lista os problemas com o segundo exato, o que se vê e a correção.
- Regra para o Haiku: "não invente problemas, não aprove por conveniência; cite o quadro".
- **Conferir cada apontamento no quadro antes de mudar.** O que for verdade se corrige. O que não for fica registrado como "não aplicado" e com o motivo.
- O relatório de cada bloco fica em `analises-haiku/haiku-blocoN.md`. O da revisão final fica em `haiku-final.md`.
- Na análise final, a amostra de um quadro a cada 3 s faz parecer que a câmera está parada. Antes de mexer, confirme com quadros por segundo.

## 7. Como o gerador funciona (pasta `gerador/`)

É uma página HTML desenhada em SVG e gravada quadro a quadro pelo Chromium (Playwright). O resultado é o mesmo a cada gravação.

| Arquivo | O que faz |
|---|---|
| `pagina.html` | molde da página: camadas de cena, vídeo real, título e legenda; `render(t)` desenha o instante `t` |
| `js/00-base.js`, `js/02-motor.js` | tempos das frases (`fi`, `ff`, `wt(frase, 'palavra')`), curvas de movimento, câmera, título e legenda |
| `js/03-cenario.js` | peças de cenário: céu, chão, prédio, árvore, carro, ônibus, maquininha, cédula, celular, placa… |
| `js/01-pessoa.js` | `pessoa(id, {pele, roupa, cabelo…})`, `pose()`, `chega()`, `andar()`, piscar |
| `js/10-abertura.js`, `js/20…50-bloco*.js` | as cenas do episódio: `cena(nome, início, fim, camadas, câmera)` + `ANIMA[nome] = (t) => …` + `TIT.push(...)` + `som(...)` |
| `js/90-video.js` | lista `VIDEO` dos trechos em vídeo real: `[clipe, início, fim, deslocamento, ritmo]` |
| `montar.js` | junta tudo em `ep06.html` |
| `amostra.cjs ini fim passo pasta` | grava quadros de conferência e avisa sobre ids repetidos |
| `folhas.sh pasta prefixo` | monta as folhas de contato para o Haiku |
| `briefing.py ini fim saida.md` | frases e efeitos de um trecho, para o Haiku |
| `exportar_som.cjs` + `sons.py` | lista os efeitos e mistura os efeitos com a voz em `mix.wav` |
| `gravar.cjs saida.mp4 120` | gravação final: 120 qps fundidos a 60, AAC 160k, −14 LUFS |

- Os clipes reais são guardados como quadros JPG a 30 qps em `src/m/<CLIPE>/0001.jpg…` (`ffmpeg -i CLIPE.mp4 -vf fps=30 src/m/CLIPE/%04d.jpg`). O caminho fica em `MID`, no topo de `js/90-video.js`.
- A voz (`voz.wav`) e os tempos por palavra (`tempos.json`) vêm do alinhamento da narração.
- Cuidado com nomes repetidos: duas cenas ou duas funções com o mesmo nome se sobrescrevem. Use prefixos por cena nos ids.
- `montar.js` lê as fontes Montserrat de `../node_modules/@fontsource/montserrat` (`npm i @fontsource/montserrat`) e o contorno do mapa de `../src/mapa.json`. Ajuste os dois caminhos ao copiar o gerador.
