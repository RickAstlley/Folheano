# A Magia de um Retornado Deve Ser Especial cap. 2 — one entry per voice take (GENS). eleven_v4 [tags] inline.
# shots: (anchor, shot). anchor = phrase where the shot starts (None = take start, "+0.3" = after last word).
# Panel = (global y0, global y1), full width. Balloon: B(id) from balloons.json (shaped cut) or BS(sheet,col,x0,r0,x1,r1) read off sheets/sNN.jpg (rect).
# fx: shake, flash, punch, kin=kinetic text, kc color; m= balloon motion: pop|slam|ghost|slide (auto if omitted); hl=1 highlight glow.
import re, json, os
from strip import sy, tight
_D=os.path.dirname(os.path.abspath(__file__))
BAL=json.load(open(os.path.join(_D,"balloons.json")))
V=dict(E="4XmhZ74tBbUVCXIYNMMo",   # Desir: Leonardo - Deep & Resonant
       B="JGtej6zmb7gr7TwbIdRU",   # professora Bridgette: Karine Janiques
       R="RqO9a86p7KIlAA8RMw0I",   # Radoria: Betina
       A="r4jY5hfuHMGDRJvImtRm")   # aluno: Mr. Horwards
def B(i): return dict(box=list(BAL[i]),rect=False)
def BR(i): return dict(box=list(BAL[i]),rect=True)
def BS(s,c,x0,r0,x1,r1): return dict(box=tight((x0-c*370)*2,sy(s,c,r0)-20,(x1-c*370)*2,sy(s,c,r1)+20),rect=True)
def S(p,b=None,**fx): return dict(p=p,b=b,**fx)
G=lambda v,text,shots,pre=0.0,gap=0.25,cut=(): dict(v=v,text=text,shots=shots,pre=pre,gap=gap,cut=cut)
from takes import TAKES
SH=[
 [(None,S((38087,39300),shake=1)),("Eu derrotei",S((36943,38087))),("E agora...",S((3300,4900))),("Treze anos",S((30500,31300),kin="13 ANOS NO PASSADO",kc="red",punch=1))],
 [(None,S((33898,34400))),("No último",S((77591,78821),flash=1)),("Só que",S((3300,4900)))],
 [(None,S((76,1300),B(0),shake=1)),("Eu não",S((1200,1750),B(3)))],
 [(None,S((7758,8500),B(8))),("Sou a",S((9100,10500),B(10),hl=1))],
 [(None,S((12100,12900),B(14))),("Ela é",S((12100,12900),B(15)))],
 [(None,S((12900,13900),B(16),shake=1,m="slam"))],
 [(None,S((15240,16000),B(18))),("Apenas",S((16800,18000),B(22))),("E o exame",S((19744,20500),B(27))),("concluir",S((21268,22100),B(29),kin="MUNDO DAS SOMBRAS",kc="red",shake=1))],
 [(None,S((24024,25000))),("Puta",S((23216,23700),B(31),shake=1,m="slam"))],
 [(None,S((29094,30300),B(42),shake=1)),("A melhor",S((32784,33500),B(44))),("Já fazem",S((33898,34400),B(45)))],
 [(None,S((33898,34400),B(46))),("eu entrei",S((33898,34400),B(47))),("Fiquei",S((35276,36000),B(48))),("Então",S((36247,36800),B(49),shake=1,punch=1))],
 [(None,S((36247,36900),B(50))),("qual foi",S((36943,38087),B(51))),("E a angústia?",S((36943,38087),B(52))),("E os sacrifícios",S((38087,39300),B(53),shake=1)),("Tudo aquilo...",S((39687,40900),B(54))),("não vale",S((39687,40900),B(55),shake=1,flash=1,m="slam"))],
 [(None,S((44500,45900))),("Eu ainda",S((49380,49900),B(68),hl=1)),("Ainda lembro de todos.",S((50259,50900),B(69),punch=1))],
 [(None,S((51187,51800),B(70),shake=1,m="slam")),("Você é",S((53701,54900),B(73)))],
 [(None,S((55639,56500),B(78))),("Sou segundanista",S((55639,56500),B(79)))],
 [(None,S((58300,59100),BR(82))),("E eu...",S((56879,57300),kin="3º CÍRCULO",kc="gold"))],
 [(None,S((61619,62200),B(88))),("Bom...",S((63300,64000),B(90))),("ainda que",S((64585,64950),B(91)))],
 [(None,S((66055,67300),BR(96))),("Os plebeus,",S((66055,67300),BR(98))),("Mesmo que",S((66055,67300),BR(99))),("Nada mudou.",S((63300,64000),punch=1))],
 [(None,S((69305,70300),B(101)))],
 [(None,S((72919,73700),BS(3,3,1212,782,1367,868))),("Uma calamidade",S((73319,74100),BS(3,3,1272,978,1442,1113))),("que se",S((73500,74300),BS(3,3,1143,1190,1270,1280))),("Mundos paralelos",S((75000,76000),BR(112))),("classificados",S((75600,76455),BR(113))),("E quanto",S((76055,76700),BS(4,0,62,885,224,978),hl=1))],
 [(None,S((77300,78000),BR(117))),("Eu sei.",S((77591,78821),flash=1))],
 [(None,S((78821,79700),B(118))),("concluir",S((80077,80600),B(119))),("Dessa vez...",S((81647,82383),punch=1))],
 [(None,S((81647,82383),kin="SEGUE A PÁGINA",kc="gold")),("No próximo...",S((73319,74455),kin="MUNDO DAS SOMBRAS",kc="red",punch=1))],
]
GENS=[G(v,t,sh) for (v,t),sh in zip(TAKES,SH)]
GENS[10]["gap"]=0.5; GENS[11]["pre"]=0.3; GENS[20]["gap"]=0.5
clean=lambda s: re.sub(r"\[[^\]]*\]\s*","",s).strip()
FULL=[clean(g_["text"]) for g_ in GENS]
def _cut(t,c):
    for x in c: assert x in t, x; t=t.replace(x," ")
    return " ".join(t.split())
SCRIPT=[_cut(FULL[i],g_["cut"]) for i,g_ in enumerate(GENS)]
if __name__=="__main__":
    assert len(SH)==len(TAKES)
    for i,g_ in enumerate(GENS):
        for a,_ in g_["shots"]:
            if a and not a.startswith("+"): assert a in FULL[i], (i+1,a)
    n=sum(len(s.split()) for s in SCRIPT); print(len(GENS),"takes",n,"words")
