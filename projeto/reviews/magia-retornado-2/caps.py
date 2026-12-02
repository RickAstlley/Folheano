import json,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
T=json.load(open("timeline.json")); W=T["words"]
def ts(x): x=max(0,x); return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
groups=[];cur=[]
for w in W:
    cur.append(w)
    if len(cur)==3 or re.search(r"[.,!?:…\"]$",w[2]): groups.append(cur);cur=[]
if cur: groups.append(cur)
clean=lambda s: s.replace('"','').upper()
ev=[]
for gi,g in enumerate(groups):
    gend=min(groups[gi+1][0][0],g[-1][1]+0.45) if gi+1<len(groups) else g[-1][1]+0.5
    for wi,w in enumerate(g):
        s=w[0]; e=g[wi+1][0] if wi+1<len(g) else gend
        txt=" ".join(("{\\c&H003CC9FF&}"+clean(x[2])+"{\\c&H00FFFFFF&}") if j==wi else clean(x[2]) for j,x in enumerate(g))
        pop="{\\fscx110\\fscy110\\t(0,90,\\fscx100\\fscy100)}" if wi==0 else ""
        ev.append(f"Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{{\\pos(540,1120)}}{pop}{txt}")
hdr=open("../magia-retornado/caps.ass").read().split("[Events]")[0]
open("caps.ass","w").write(hdr+"[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+"\n".join(ev)+"\n")
print(len(ev))
