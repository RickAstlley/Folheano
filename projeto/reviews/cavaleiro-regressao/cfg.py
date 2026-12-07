# Cavaleiro em Eterna Regressão cap. 1 — one entry per voice take (GENS). eleven_v4 [tags] inline.
# shots: (anchor, shot). anchor = phrase where the shot starts (None = take start, "+0.3" = after last word).
# Panel P(sheet,col,row0,row1) = full-width strip read off sheets/sNN.jpg; PG("slice:y","slice:y") = global coords.
# Balloon: "b<id>" (balloons.json, detected) or (sheet,col,x0,r0,x1,r1) in sheet pixels (rect cut).
# fx: shake, flash, punch, kin=kinetic text, kc color; m= balloon motion: pop|slam|ghost|slide (auto if omitted); hl=1 highlight glow.
import re, json, os
from strip import sy, g, tight
_D=os.path.dirname(os.path.abspath(__file__))
BAL=json.load(open(os.path.join(_D,"balloons.json")))
V=dict(E="4XmhZ74tBbUVCXIYNMMo",   # Encrid / narrador: Leonardo - Deep & Resonant
       F="NvHN9pLXN2C3JhUv7ZCi",   # barqueiro: Rannox Elion
       R="ELBrtmIkk40wCZ5YnlwM",   # Rem: Thiago
       M="zoe2cQFqDDW4DteHDEWI",   # mercenário aposentado: Manoel Lopes
       T="r4jY5hfuHMGDRJvImtRm",   # mercenários na taverna: Mr. Horwards
       K="O4zHchxaTYyyLhoM3tNt")   # menino: Zel
def P(s,c,r0,r1): return (sy(s,c,r0),sy(s,c,r1))
def PG(a,b): return (g(a),g(b))
def B(*a):
    if len(a)==1:
        x0,y0,x1,y1=BAL[a[0]]; return dict(box=[x0,y0,x1,y1],rect=False)
    s,c,x0,r0,x1,r1=a; return dict(box=tight((x0-c*410)*2,sy(s,c,r0)-30,(x1-c*410)*2,sy(s,c,r1)+30),rect=True)
def BX(x0,y0,x1,y1,rect=True): return dict(box=[x0,y0,x1,y1],rect=rect)
def S(p,b=None,**fx): return dict(p=p,b=b,**fx)
G=lambda v,text,shots,pre=0.0,gap=0.25,cut=(): dict(v=v,text=text,shots=shots,pre=pre,gap=gap,cut=cut)
GENS=[
G("E","[frio, lento] Uma estocada perfeita. [sério] A ponta da lâmina que eu vi pela décima sétima vez. [baixo, pesado] Minha décima sétima morte. [sério, misterioso] E amanhã... eu vou acordar no mesmo dia. De novo.",
  [(None,S(P(0,0,0,1200),BX(130,4985,670,5190),punch=1,m="slam")),
   ("A ponta",S(P(0,1,175,945),BX(90,7920,720,8180))),
   ("Minha décima",S(P(0,3,30,940),kin="17ª MORTE",kc="red",shake=1)),
   ("E amanhã",S(P(1,1,0,700))),
   ("eu vou",S(P(2,3,650,1410))),
   ("De novo.",S(P(2,3,650,1410),kin="DE NOVO.",punch=1))]),
G("E","[sério, seco] Meu nome é Encrid. Eu sou soldado. E eu tô preso no pior dia da minha vida.",
  [(None,S(P(13,3,0,1250),kin="ENCRID",kc="gold")),
   ("E eu",S(P(1,2,0,1300)))]),
G("E","[baixo, arrependido] Se eu tivesse manejado a espada com um pouco mais de esforço... talvez eu não tivesse morrido aqui.",
  [(None,S(P(1,0,0,975),B(1,0,40,980,360,1100))),
   ("talvez",S(P(1,2,600,1567),B(1,2,860,1055,1180,1170)))]),
G("F","[sombrio, lento] Você realmente acha isso? [frio] Tente lutar. [sussurrando, cruel] Sinta isso apropriadamente... e desista.",
  [(None,S(P(1,3,330,1300),B(1,3,1300,1330,1540,1475),m="ghost")),
   ("Tente",S(P(2,0,400,1340),B(2,0,20,1360,265,1462),m="ghost")),
   ("Sinta",S(P(2,1,0,640),B(2,1,505,680,775,880),m="ghost",hl=1))]),
G("R","[animado, alto] Comandante do esquadrão, você acordou na hora hoje!",
  [(None,S(P(3,0,0,620),B(2)))]),
G("E","[entediado, seco] Rem, tem um inseto na sua bota.",
  [(None,S(P(3,0,620,1200),B(3)))]),
G("R","[gritando, com nojo] Porra! Maldição! [furioso] Foi você que colocou isso aí?! Que tipo de palhaçada é essa?!",
  [(None,S(P(3,1,0,480),BX(60,58990,540,59330,rect=False),shake=1,m="slam")),
   ("Foi você",S(P(3,2,480,1130),B(6)))]),
G("E","[sério, seco] Cala a boca. Eu vi ele rastejando mais cedo. [baixo, cansado] Essa é a décima oitava vez que eu vejo o cadáver desse inseto. [cansado] Será que eu consigo terminar o dia?",
  [(None,S(P(3,2,1320,1567),B(8))),
   ("Essa é",S(P(3,3,460,960),B(9),kin="18ª VEZ")),
   ("Será",S(P(4,0,0,640),B(14),hl=1))]),
G("E","[sério, intrigante] Mas pra entender por que eu nunca desisto... você precisa saber quem eu era. [nostálgico] Desde moleque eu empunho uma espada. Um mercenário aposentado me ensinou esgrima na minha vila.",
  [(None,S(P(4,0,640,1080),punch=1)),
   ("Desde",S(P(4,1,0,560),B(15))),
   ("Um mercenário",S(P(4,1,1000,1567),B(19)))]),
G("M","[orgulhoso, sorrindo] Incrível, Encrid. Se você já está tão bom assim... no futuro você pode até se tornar um cavaleiro.",
  [(None,S(P(4,2,360,1000),B(20))),
   ("Se você",S(P(4,2,360,1000),B(22))),
   ("no futuro",S(P(4,3,0,650),B(23),hl=1))]),
G("E","[sonhador, baixo] Eu... um cavaleiro? [épico, crescente] Um cavaleiro que mata mil pessoas sozinho. Um herói invencível. O Cavaleiro do Fim. [amargo] Eu achei que era o protagonista da canção que um trovador cantava.",
  [(None,S(P(4,3,1040,1567),B(4,3,1290,1055,1575,1140))),
   ("Um cavaleiro que",S(P(5,0,0,1567),B(25))),
   ("Um herói",S(P(5,2,0,890),B(28),punch=1)),
   ("O Cavaleiro",S(P(5,2,1200,1567),kin="O CAVALEIRO DO FIM",kc="gold")),
   ("Eu achei",S(P(5,3,0,480),B(30)))]),
G("T","[gargalhando, debochado] O covarde que teve medo de um simples cão vadio sonha em se tornar um cavaleiro? [rindo alto] Você não serve nem pra ser um mercenário andarilho!",
  [(None,S(P(5,3,870,1567),B(6,0,15,195,395,345),m="slam")),
   ("Você não",S(P(6,0,340,940),B(6,0,20,765,300,905),shake=1))]),
G("E","[sério, determinado] Eu aprendi que o meu talento não era nada especial. Mas o trabalho duro nunca te trai. [intenso] Ganhei experiência. Ganhei força. [gritando, eufórico] Eu tô ficando mais forte! Eu posso me tornar um cavaleiro!",
  [(None,S(P(6,1,600,1230),B(6,1,525,355,795,505))),
   ("Mas o",S(P(6,2,650,1567),B(6,1,485,1365,735,1465),hl=1)),
   ("Ganhei experiência.",S(P(7,2,1000,1567),BX(170,129150,630,129385))),
   ("Ganhei força.",S(P(7,1,450,1567),punch=1)),
   ("Eu tô",S(P(7,3,680,1430),B(7,3,1252,555,1455,685),shake=1,m="slam")),
   ("Eu posso",S(P(7,3,680,1430),B(7,3,1240,1405,1630,1530),punch=1))]),
G("E","[sombrio] Até que uma criança da vila me pediu um duelo.",
  [(None,S(P(8,2,0,740),B(8,2,890,755,1145,895)))]),
G("K","[frio, indiferente] Velho... você é fraco.",
  [(None,S(P(8,2,1080,1567),B(58),hl=1))]),
G("E","[amargo, baixo] Ele tinha doze anos. Seis meses de espada. E eu, mais de uma década, com as palmas das mãos destroçadas... [quebrado] todo o meu esforço foi em vão?",
  [(None,S(P(8,3,0,310),B(59))),
   ("E eu,",S(P(8,3,620,1567),B(60))),
   ("todo o",S(P(9,0,520,1430),B(63)))]),
G("E","[gritando, desesperado] Não tem... nenhuma maneira?!",
  [(None,S(P(9,1,100,700),B(64),shake=1,m="slam"))]),
G("E","[determinado, crescente] Eu quero me tornar um cavaleiro. Todos podem me menosprezar. Mas eu sigo balançando, e balançando, e balançando... [esgotado, ofegante] Mesmo que eu não vire cavaleiro... posso ao menos ser um soldado experiente.",
  [(None,S(P(9,3,0,680),B(65),hl=1)),
   ("Todos",S(P(9,3,920,1567),B(66))),
   ("balançando,",S(P(10,0,1150,1567),B(69))),
   ("e balançando,",S(P(10,1,0,1290),B(70))),
   ("e balançando...",S(P(10,1,0,1290),B(71))),
   ("Mesmo",S(P(11,1,0,700),B(76))),
   ("posso",S(P(12,0,600,1200),B(78))),
   ("+0.05",S(P(12,1,300,1200),shake=1,flash=1))],gap=0.7),
G("E","[sério, frio] Três anos depois. Comandante de um esquadrão de segunda categoria. Foi o melhor que eu consegui. [seco] Até que, numa manhã qualquer, eu chamo o Rem.",
  [(None,S(P(12,2,0,1000),B(80))),
   ("Comandante",S(P(12,3,450,1567),B(83))),
   ("Foi o",S(P(13,0,330,1050),B(85))),
   ("Até que",S(P(13,2,0,1000)))]),
G("E","[sério, decidido] Rem. Coração da Besta. Eu quero tentar aprender isso de novo.",
  [(None,S(P(13,2,1050,1567),B(96))),
   ("Coração",S(P(13,3,380,1260),B(99),punch=1,hl=1)),
   ("Eu quero",S(P(13,3,380,1260),B(100)))]),
G("R","[debochado, sorrindo] Você não desistiu de tentar aprender isso da última vez? Acha que vai conseguir agora?",
  [(None,S(P(14,0,330,1350),B(101)))]),
G("E","[sério, misterioso] O que ele não sabe... é que ele já me ensinou isso vinte vezes. [grave] Porque eu morri nessa batalha. E desde então... eu revivo o mesmo dia. Vez após vez. [intenso] Hoje... com certeza.",
  [(None,S(P(14,1,0,1340))),
   ("Porque",S(P(14,2,330,1567),B(103),shake=1)),
   ("E desde",S(P(14,3,350,900),B(106),hl=1)),
   ("Hoje...",S(P(15,1,0,1567),B(111),punch=1,m="slam"))]),
G("E","[tenso, rápido] Vigésima primeira vez no mesmo campo de batalha. Eu decorei tudo. Desvia da lança que vem por trás. O próximo vem do cara atrás de mim. E aquele soldado de outro esquadrão... vai morrer em breve. [frio] Não. Ele morreu.",
  [(None,S(P(15,3,300,1180),B(112),shake=1)),
   ("Eu decorei",S(P(16,1,0,1000),B(113))),
   ("Desvia",S(P(16,2,0,1100),B(116),punch=1)),
   ("O próximo",S(P(16,3,0,1030),B(117),shake=1)),
   ("E aquele",S(P(17,1,160,830),B(119))),
   ("vai morrer",S(P(17,1,160,830),B(121))),
   ("Não.",S(P(17,2,1300,1567),B(129),flash=1))]),
G("E","[frio, satisfeito] Primeiro objetivo de hoje: cumprido. [sombrio] O que resta agora... é ele.",
  [(None,S(P(18,1,960,1567),BX(270,292760,760,293070))),
   ("O que",S(P(18,2,450,1567),B(133),shake=1))]),
G("E","[ódio contido] Eu sempre acabo enfrentando esse desgraçado. Ele já perfurou o meu pescoço e me matou vinte vezes. [firme] Desta vez... eu vou sobreviver.",
  [(None,S(P(19,1,380,1567),B(135))),
   ("Ele já",S(P(19,2,640,1567),B(137),kin="20 MORTES",kc="red")),
   ("Desta vez",S(P(19,3,280,1567),B(138))),
   ("eu vou",S(P(19,3,280,1567),B(140),punch=1,hl=1))]),
G("R","[bronca, firme] Você sempre fecha os olhos nas situações perigosas. [gritando] Olhe! Olhe! [firme, sério] Torne-se um bastardo que não sabe nada sobre a morte. [intenso, baixo] Como uma besta. Esse... é o Coração da Besta.",
  [(None,S(P(20,0,600,1250),B(141))),
   ("Olhe!",S(P(20,2,1100,1567),B(145),shake=1,m="slam")),
   ("Torne-se",S(P(20,3,600,1567),B(149))),
   ("Como",S(P(21,0,330,1567),B(21,0,15,330,385,525),punch=1)),
   ("Esse...",S(P(21,2,350,1100),B(153))),
   ("é o",S(P(21,2,350,1100),B(154),punch=1,hl=1))]),
G("E","[frio, firme] Eu tenho medo da morte? Não. [intenso] A morte me torna mais forte.",
  [(None,S(P(22,0,470,1567),B(156))),
   ("Não.",S(P(22,1,640,1300),B(157),m="slam")),
   ("A morte",S(P(22,1,640,1300),B(158),flash=1,hl=1))]),
G("E","[ofegante, crescente] Pela primeira vez... na minha vigésima primeira tentativa... eu desviei do golpe dele!",
  [(None,S(PG("105:1100","105:2500"),B(160))),
   ("na minha",S(PG("107:382","107:2100"),B(161))),
   ("eu desviei",S(PG("108:1200","109:200"),B(163),shake=1,m="slam"))]),
G("E","[baixo, devastado] E mesmo assim... eu morri.",
  [(None,S(PG("113:1642","114:280"),flash=1,shake=1)),
   ("eu morri.",S(PG("114:286","114:2000")))],pre=0.4,gap=0.6),
G("F","[sombrio, sussurrando] Desista e entre no barco. Reconheça sua fraqueza... e fique em paz.",
  [(None,S(P(26,0,0,680),B(26,0,20,700,265,905),m="ghost")),
   ("Reconheça",S(P(26,1,600,1567),B(26,1,465,385,745,565),m="ghost"))]),
G("E","[frio, firme] Não. [determinado, intenso] No meu vigésimo segundo dia... eu vou desafiar isso de novo.",
  [(None,S(P(26,2,280,1567),B(26,2,925,135,1135,235),m="slam")),
   ("No meu",S(P(26,2,280,1567),B(170),hl=1))],pre=0.3),
G("E","[confiante] Se você curte prota que não desiste nem morrendo, segue a página. No próximo... a vigésima segunda tentativa.",
  [(None,S(P(26,2,280,1567),kin="SEGUE A PÁGINA",kc="gold")),
   ("No próximo",S(P(0,0,0,1200),kin="TENTATIVA 22",kc="red",punch=1))]),
]
clean=lambda s: re.sub(r"\[[^\]]*\]\s*","",s).strip()
FULL=[clean(g_["text"]) for g_ in GENS]
CUTS={2: ['Eu sou soldado.'], 8: ['Eu vi ele rastejando mais cedo.', 'Será que eu consigo terminar o dia?'], 9: ['Um mercenário aposentado me ensinou esgrima na minha vila.'], 10: ['Se você já está tão bom assim...'], 11: ['Um herói invencível.', 'Eu achei que era o protagonista da canção que um trovador cantava.'], 13: ['Eu aprendi que o meu talento não era nada especial.'], 16: ['Seis meses de espada.'], 18: ['Todos podem me menosprezar.', 'Mesmo que eu não vire cavaleiro... posso ao menos ser um soldado experiente.'], 19: ['Foi o melhor que eu consegui.', 'Até que, numa manhã qualquer, eu chamo o Rem.'], 22: ['Vez após vez.'], 23: ['O próximo vem do cara atrás de mim.'], 12: ['Você não serve nem pra ser um mercenário andarilho!'], 21: ['Acha que vai conseguir agora?'], 25: ['Eu sempre acabo enfrentando esse desgraçado.']}
for _i,_c in CUTS.items():
    _g=GENS[_i-1]; _g["cut"]=tuple(_c)
    _g["shots"]=[(a,sh) for a,sh in _g["shots"] if not (a and not a.startswith("+") and any(c.startswith(a) or (" "+a) in (" "+c) for c in _c))]
def _cut(t,c):
    for x in c: assert x in t, x; t=t.replace(x," ")
    return " ".join(t.split())
SCRIPT=[_cut(FULL[i],g_["cut"]) for i,g_ in enumerate(GENS)]
if __name__=="__main__":
    n=sum(len(s.split()) for s in SCRIPT); print(len(GENS),"takes",n,"words ~",round(n/2.9/1.1),"s")
