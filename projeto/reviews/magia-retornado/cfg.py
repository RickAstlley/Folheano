# Caption text per section (tags removed), and shots: (page, chunk, k, panel rect, bubble rect or None) in sheet display coords
SCRIPT=[
"Imagina zerar o jogo mais difícil do mundo, matar o boss final... e o boss explodir na sua cara. Pois é, mano. Bem-vindo a mais uma review: A Magia de um Retornado Deve Ser Especial!",
"A história já começa no fim do inferno, literalmente: \"No fim do inferno, lá residem os Labirintos das Sombras.\" Labirinto das Sombras é tipo um escape room, só que se você errar o enigma, o mundo acaba. Tranquilo, né?",
"E o chefão da vez é esse grandão: o Dragão da Destruição, Napolitan. Napolitan, tipo sorvete napolitano, só que esse aí não derrete. Ele derrete você. E ainda chega se achando: \"Meros humanos... tentando me enfrentar...\" Ô Napolitan, menos, pô.",
"Do outro lado sobrou o que dá pra chamar de time dos sobreviventes. Dez anos nessa ralação. Perderam amigo, perderam amor, perderam até a esperança de ter wi-fi. \"Este mundo infernal reivindicou a vida de todos eles.\"",
"Aí entra o nosso prota, o Desir, com a cara de quem não dorme desde a outra encarnação: \"O fim chegou, Napolitan.\" Ele analisa a magia do dragão e manda: \"Selei a sua Voz do Dragão!\" Ou seja: deixou o dragão no mudo. Mutou o boss igual a gente faz no grupo da família.",
"Aí o time desce o sarrafo! \"É o fim!\" \"Matem-no!\" E o dragão vai pro chão, desesperado: \"Não pode ser!\" Pode sim, parceiro. Pode sim.",
"Final feliz? Calma. A galera senta pra descansar e faz a conta: de 150 milhões de pessoas, só sobraram eles seis. Taxa de sobrevivência de 0,000004%. É menos chance que ganhar na Mega-Sena. E o melhor: o Desir, que carregou tudo isso, é só um mago de terceiro círculo. O estagiário salvou a empresa, mano! E ele ainda solta: \"Sou apenas um plebeu, nunca fui treinado.\" Humildade de quem carregou o time nas costas.",
"Todo mundo emocionado, falando dos planos, clima de formatura... quando de repente: pulsa. \"Ele ainda estava vivo?!\" O sábio do grupo explica que o coração do dragão funciona igual a um motor, e quando o dono morre, o motor perde o controle: \"Um motor superaquecido, na maioria das vezes, explode.\" Resumindo: o dragão morreu e virou bomba. Tipo aquele boss que explode quando morre e leva o seu save junto.",
"E o Desir, encarando aquela luz, só pensa: \"É assim que tudo acaba.\" Só que não! Ele abre o olho de camisa social, num corredor de escola, com corpo de moleque de novo. Voltou no tempo, mano! Com toda a memória do fim do mundo na cabeça. E a reação dele? \"Hã?\" Exatamente a minha cara também.",
"Agora me fala: se você voltasse no tempo sabendo como o mundo acaba, qual seria a primeira coisa que você faria? Comenta aí! E pra mais vídeos assim, segue a página e deixa aquele like, porque o algoritmo também é um labirinto das sombras, e só sai dele quem vai junto. Valeu, falou!",
]
P=lambda page,ch,k,r,b=None:(page,ch,k,r,b)
SHOTS=[
 [P(25,3,3,(1500,0,2000,833)), P(4,2,2,(1030,200,1480,833))],
 [P(2,0,0,(0,0,500,833),(1,1,(640,140,870,235))), P(2,2,2,(1000,220,1500,505),(3,3,(1590,150,1910,255)))],
 [P(4,0,0,(0,180,500,833)), P(4,2,2,(1030,200,1480,833)), P(5,0,0,(0,280,500,550),(180,70,365,240))],
 [P(5,1,1,(500,115,1000,420)), P(5,2,2,(1000,280,1500,833)), P(6,0,0,(0,0,500,475))],
 [P(6,1,1,(540,215,958,760),(585,125,765,245)), P(7,2,2,(1000,0,1500,833)), P(8,0,0,(0,70,500,420)), P(8,1,1,(670,525,960,833),(535,600,760,750)), P(8,1,1,(670,525,960,833))],
 [P(9,0,0,(0,0,500,833)), P(9,2,2,(1000,0,1500,833)), P(10,0,0,(0,540,500,833),(240,420,430,640))],
 [P(12,0,0,(0,520,500,833),(20,320,230,450)), P(13,1,1,(568,75,1000,315)), P(13,1,1,(568,75,1000,315),(770,380,962,545)), P(13,2,2,(1000,40,1500,445)), P(17,0,0,(25,160,437,357),(235,300,490,555)), P(17,1,1,(520,365,982,833),(550,265,775,450)), P(17,1,1,(520,365,982,833))],
 [P(18,1,1,(585,255,920,500),(540,105,755,290)), P(21,2,2,(1213,228,1413,325)), P(22,1,1,(500,630,1000,833),(710,550,995,660)), P(24,0,0,(58,75,473,593)), P(24,3,3,(1500,140,2000,278),(1740,10,1975,215)), P(25,3,3,(1500,0,2000,833)), P(25,3,3,(1500,0,2000,833))],
 [P(26,2,3,(1500,35,2000,420),(1,2,(1105,590,1400,830))), P(27,2,3,(1500,575,2000,833)), P(28,0,1,(500,0,1000,315)), P(28,1,2,(1000,415,1500,833)), P(29,0,0,(0,0,500,380),(65,325,250,478))],
 [("cover",)],
]
