# FatoZonia EP03 — "A máquina que não gera energia e segura o país"

Fonte: vídeo Douyin licenciado (pasta "Canal De Curiosidade FatoZonia" no Drive, snapdouyin-hd ...1796227367247.mp4, 1920x1080, 6:14): animação 3D sobre o compensador síncrono (同步调相机) e o apagão da Península Ibérica.
Texto chinês: OCR das legendas embutidas (`zh.txt`, RapidOCR).
Voz: ElevenLabs "Lotus - Educacional e Cativante" (hzcQtaL2e6Qrqg03np6e), eleven_v4, 3 partes, atempo 1.08 (`voz.py`). Flow 4Rb1CwMx5gExfHUG7k0Q.
Edição (`edit.py`): horizontal vira vertical com painel 1080x700 sobre fundo desfocado; 6:14 condensado em 2:44.
Legenda chinesa (y > 945) e títulos chineses do topo (y < 150) ficam fora do recorte; marca "我是五月" flutuante apagada por template + inpainting, a fixa fica fora do recorte.
Cortes: tirei a apresentação do canal original (mascote e "122 anos desmontando o princípio de tudo"), os gráficos com texto chinês grande e a parte final de propaganda da rede chinesa.

Checagem dos fatos usados:
- Apagão ibérico: 28/04/2025, por volta de 12h33; Espanha e Portugal, mais de 50 milhões de pessoas sem luz.
- Naquele momento a geração era majoritariamente solar e eólica; a sequência foi sobretensão e desligamento em massa de geração (relatório oficial espanhol).
- Rede europeia a 50 Hz; alívio de carga automático por volta de 49 Hz; desligamento de geradores por volta de 47,5 Hz (padrões ENTSO-E).
- Compensador síncrono: máquina síncrona sem máquina primária (sem caldeira/turbina), gira a 3.000 rpm em rede de 50 Hz (2 polos), consome um pouco de potência ativa, dá inércia e potência reativa (segura a tensão).
- Números da máquina (300 Mvar, estator 200+ t, rotor ~100 t, 5–8x corrente de curto, ~5.000 g no rotor, resfriamento a água desionizada) vêm do vídeo original.

Texto narrado:
Essa máquina de mais de trezentas toneladas fica ligada na rede elétrica o dia inteiro... e não gera energia nenhuma. Pelo contrário: ela gasta.
Então por que pagar uma fortuna por ela? Olha o que aconteceu na Espanha e em Portugal.
Vinte e oito de abril de 2025, meio-dia. Em poucos segundos, mais de cinquenta milhões de pessoas ficaram sem luz.
Tudo gira em torno de um número: cinquenta hertz.
A energia da tomada é corrente alternada. E todos os geradores do país giram juntos, como engrenagens presas no mesmo eixo.
Se um deles adianta ou atrasa meio passo, é como um curto-circuito gigante.
Numa noite de verão, milhões de ar-condicionados ligam ao mesmo tempo. Os geradores sentem isso como um freio, e a frequência cai.
Em quarenta e nove hertz, a rede corta bairros inteiros pra se salvar. Em quarenta e sete e meio, as turbinas das usinas se desligam pra não quebrar.
As que sobram perdem velocidade ainda mais rápido... e o país inteiro cai como dominó.
E as baterias? E a energia solar? Elas entram na rede por inversores, comandados por chips.
E o chip tem dois pontos fracos. Primeiro: ele precisa medir, calcular e só então agir. Sempre chega atrasado.
Segundo: quando a tensão dispara, os inversores se desligam pra se proteger.
Foi o que aconteceu na Península Ibérica. Ao meio-dia, a maior parte da energia vinha do sol e do vento. A tensão subiu, inversores caíram em massa... e dois países apagaram.
A defesa é essa máquina: o compensador síncrono.
Ele é um gerador sem caldeira e sem turbina. Por fora, mais de duzentas toneladas de aço e cobre. No meio, um rotor de quase cem toneladas, forjado numa peça só.
Ele puxa um pouco de energia da rede só pra girar a três mil rotações por minuto, no mesmo ritmo dela.
Primeiro truque: quando a rede é freada, ele reage no instante zero, antes de qualquer chip. A superfície do rotor passa de seiscentos quilômetros por hora. Essa massa não para de uma vez: ela devolve energia pra rede e segura a queda.
Segundo truque: segurar a tensão. Num curto-circuito, o rotor solta sozinho de cinco a oito vezes a corrente normal. E se a tensão dispara, ele faz o contrário: absorve o excesso.
Ele segura o primeiro segundo. Depois entram as baterias e as térmicas, e em algumas dezenas de segundos as hidrelétricas trazem a rede de volta aos cinquenta hertz.
Construir isso é brutal. O rotor gira quase trinta vezes mais rápido que uma turbina de hidrelétrica. A força centrífuga passa de cinco mil vezes a gravidade: cada quilo de cobre puxa como cinco toneladas.
Por isso, anéis de aço especial prendem as bobinas. E pra não derreter, ele é resfriado por dentro com água ultrapura, que quase não conduz eletricidade.
Hoje, baterias com chips cada vez mais espertos tentam imitar essa máquina. Mas quem segura a rede no primeiro segundo ainda é o aço girando.
E você? Acha que os chips vão substituir esses gigantes? Comenta aí e segue a página pra mais curiosidades assim.
