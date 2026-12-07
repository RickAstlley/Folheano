# Faltam 9 dias · EP01 — roteiro de produção

Série 3 (tema casamento). Mesmo formato de "O holerite": 9:16, 30 fps, **~72 s**, termina em dilema A ou B.
**Sem voz** nesta versão: a ElevenLabs estava bloqueada na nuvem, então a legenda é a narração e o tempo vem do tempo de leitura (`video/src/faltam01/script.json` → `node scripts/build-timeline-faltam01.mjs`).

Personagens: narradora (noiva, ~28, sem nome), Caio (noivo), Carol (irmã e madrinha, ruiva, brinco de pérola em gota).

| Tempo | Cena | Texto |
|---|---|---|
| 0:00–2:4 | Gancho: quarto escuro, Caio dormindo, celular acendendo. "FALTAM **9 DIAS** pro meu casamento." | — |
| 2:5–6:0 | Quarto → corte seco no celular vibrando | E às duas da manhã, o celular do meu noivo acendeu. |
| 6:0–6:5 | Preto e silêncio | — |
| 6:5–8:9 | Notificação bate na tela (impacto, flash) | **Oficina do Beto 🔧:** "Ela ainda não desconfia?" |
| 9:0–11:7 | Close dela; punch-in na sobrancelha | Oficina do Beto. O Caio nem tem carro. |
| 11:8–12:9 | Título com glitch "Faltam 9 dias · EP 01" | — |
| 13:0–15:8 | Senha 1-3-1-2: "13/12 · o dia do casamento" | A senha dele? A data do nosso casamento. |
| 15:9–21:5 | Conversa: "Esta mensagem foi apagada"; "digitando…"; corte rápido no rosto dela | Abri a conversa. Só tinha isso. / E do outro lado… alguém tava digitando. |
| 21:6–24:5 | Mensagem nova (impacto, flash) | "Apaga tudo. No sábado ela não pode saber de nada." |
| 24:6–26:3 | Bateria 1% → tela apaga (glitch) → reflexo dela no vidro preto, trilha some | Um por cento. |
| 26:4–30:0 | Preto → Caio acordado, luz do abajur | **Caio:** "Amor? Que que cê tá fazendo com meu celular?" |
| 30:0–36:7 | Ela tensa / Caio rindo; entra a trilha quente | Perguntei quem era o Beto. / **Caio:** "O Beto, ué. Meu padrinho. Tá organizando minha despedida. Era surpresa." |
| 36:8–39:6 | Abraço, luz quente (falso alívio) | E eu acreditei. Juro que acreditei. |
| 39:7–41:0 | Contagem vira de 9 pra 6: "3 DIAS DEPOIS" | — |
| 41:1–45:7 | Prova do vestido; close da Carol chorando, **brinco de pérola à vista** (detalhe plantado) | Prova do vestido. Minha irmã Carol, a madrinha, chorou mais que eu. |
| 45:7–49:0 | Preto → trilha cortada → celular dela vibra | Aí meu celular vibrou. Número desconhecido. |
| 49:1–51:9 | Foto do Caio dormindo + mensagem | "Pergunta pro Caio quem é o Beto." |
| 52:0–54:8 | Zoom seco no canto da foto: mecha ruiva e brinco de pérola | No canto da foto… um brinco de pérola. |
| 54:8–58:7 | Silêncio, coração batendo → close dela → corte seco no brinco da Carol (impacto) | Igualzinho ao que eu dei pra minha irmã. |
| 58:8–60:9 | Carol sorrindo | **Carol:** "Tá tudo bem, maninha?" |
| 60:9–64:5 | Close dela de véu, contagem em 6 pulsando | Faltam seis dias. E agora me diz: quem tá mentindo? |
| 64:6–72:2 | Tela do dilema | A: mostro a foto pra Carol, ali mesmo. B: fico quieta e sigo o Caio na despedida. Comenta A ou B. |

**Dilema:** A) Mostro a foto pra Carol, ali mesmo. B) Fico quieta e sigo o Caio na despedida.

## Ganchos escolhidos
Contagem regressiva (fixa no canto), contato salvo com nome estranho, mensagem apagada + "digitando…", bateria 1% como quebra visual, alívio seguido de nova ameaça, detalhe escondido (o brinco), virada a cada ~10–15 s e pergunta de julgamento antes do A/B.
Ficaram de fora: spoiler invertido (briga com a contagem e com o voto), áudio vulnerável (sem voz), prints do grupo da família, vilão vencendo cedo, "marca um amigo" e "parte 2 com X comentários" (o A/B já é o pedido de comentário).

## Edição
Cortes secos (nenhum fade), punch-ins no meio da frase, preto e silêncio antes de cada virada, impacto + flash branco, glitch nas viradas, troca de trilha (tensa → quente → corte seco → coração).
Sons novos sintetizados localmente: `sfx/trilha_quente.mp3`, `sfx/coracao.mp3`, `sfx/glitch.mp3`.
