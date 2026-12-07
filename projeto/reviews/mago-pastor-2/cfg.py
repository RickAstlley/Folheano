# O Mago Pastor cap. 2 (EP02) — one entry per voice take (GENS). eleven_v4 [tags] inline.
# shots: (anchor, shot). anchor = phrase where the shot starts (None = take start, "+0.3" = after last word).
# Panel = (global y0, global y1), full width. Balloon: B(id) from balloons.json (shaped cut) or BS(sheet,col,x0,r0,x1,r1) read off sheets/sNN.jpg (rect).
# fx: shake, flash, punch, kin=kinetic text, kc color; m= balloon motion: pop|slam|ghost|slide (auto if omitted); hl=1 highlight glow.
import re, json, os
from strip import sy, tight
_D=os.path.dirname(os.path.abspath(__file__))
BAL=json.load(open(os.path.join(_D,"balloons.json")))
from takes import VOICE as V
def B(i): return dict(box=list(BAL[i]),rect=False)
def BR(i): return dict(box=list(BAL[i]),rect=True)
def BS(s,c,x0,r0,x1,r1): return dict(box=tight((x0-c*370)*2,sy(s,c,r0)-20,(x1-c*370)*2,sy(s,c,r1)+20),rect=True)
def S(p,b=None,**fx): return dict(p=p,b=b,**fx)
G=lambda v,text,shots,pre=0.0,gap=0.4,cut=(): dict(v=v,text=text,shots=shots,pre=pre,gap=gap,cut=cut)
from takes import TAKES
SH=[
 [(None,S((197300,198860),shake=1,punch=1)),("E essa pessoa",S((196391,197400))),("Comendo",S((169800,170850)))],
 [(None,S((3700,4400))),("No último",S((1100,2400))),("Porque eu",S((3300,3800),B(3),hl=1)),("E ninguém",S((41700,42800),B(51)))],
 [(None,S((5900,7000))),("as toras",S((7000,9400)))],
 [(None,S((10066,11300),B(10))),("Olha,",S((13400,14200),B(13),hl=1))],
 [(None,S((15800,17000),B(16),shake=1,m="slam"))],
 [(None,S((17100,17600),B(17))),("ficou brava",S((16300,17000)))],
 [(None,S((19300,20576),B(20))),("Prometa",S((23500,24900),B(29))),("Você herdou",S((37800,39400),B(48))),("Lá fora",S((39700,40400),B(49))),("Ninguém pode",S((41700,43900),B(51),hl=1))],
 [(None,S((44300,46600),B(53))),("E eu mantive",S((45300,45800),B(54))),("Até hoje",S((55000,56250),shake=1))],
 [(None,S((56173,57350),B(68),shake=1,m="slam")),("Você feriu",S((67800,69400),B(77),shake=1))],
 [(None,S((71300,72300),B(80))),("O homem",S((72700,74000),B(83))),("Me culpar",S((74700,76400),B(85)))],
 [(None,S((76700,78000),B(87),shake=1,punch=1,m="slam"))],
 [(None,S((78987,80800),B(90))),("Se eu desejo",S((84000,85400))),("acontece",S((86700,87200),B(94))),("Caia.",S((87400,88350))),("Não preciso",S((88363,90600),B(96))),("Só um pouco",S((92200,93200),B(100))),("O suficiente",S((94387,96200),B(101),shake=1))],
 [(None,S((103301,104400))),("essa força",S((105100,106300),B(108)))],
 [(None,S((116547,118900),shake=1)),("Quem é?!",S((120800,122350),shake=1))],
 [(None,S((123366,124900))),("Pensei",S((126700,127500),B(124))),("Mas peguei",S((128500,129400)))],
 [(None,S((130300,131200))),("Com uma espada.",S((134040,134850),hl=1)),("Nessa vila",S((134800,135300))),("E morrendo",S((135600,137100)))],
 [(None,S((142200,143400),B(137))),("Pra alguém",S((151500,152800),B(147)))],
 [(None,S((153300,153800),B(149))),("Ela morreu",S((153728,155300)))],
 [(None,S((160397,161200),B(158))),("Estavam",S((161700,162950),B(160))),("Eu sou um mago.",S((163500,164100),B(161),shake=1,punch=1,m="slam"))],
 [(None,S((164394,165300))),("O mago",S((165900,167050),B(162)))],
 [(None,S((169300,170850),B(167))),("mas não vejo",S((171000,172300),B(168))),("E você",S((175600,176650),B(173))),("Quem é você?",S((176700,178800),shake=1,punch=1))],
 [(None,S((184249,185500),B(182))),("os cavaleiros",S((185100,186100),B(183))),("Eles podem",S((185967,186800),B(184))),("mas podem",S((186649,188400),B(187)))],
 [(None,S((192300,194000))),("Pra não ser",S((195550,196400))),("eu posso ter",S((198380,198860),shake=1,punch=1))],
 [(None,S((196391,198000))),("segue a página",S((177950,178750),kin="SEGUE A PÁGINA",kc="gold")),("No próximo...",S((196800,197900),kin="PASTOR x MAGO",kc="red",punch=1))],
]
GENS=[G(v,t,sh) for (v,t),sh in zip(TAKES,SH)]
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
