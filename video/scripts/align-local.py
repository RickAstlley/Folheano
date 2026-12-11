# Alinhamento local texto→áudio (sem modelo): pausas do áudio + sílabas.
import json, re, subprocess, sys, numpy as np
def env(path):
    pcm = subprocess.run(['ffmpeg','-v','error','-i',path,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout
    x = np.frombuffer(pcm, np.int16).astype(np.float32)/32768
    n = 160; m = len(x)//n
    e = 10*np.log10((x[:m*n].reshape(m,n)**2).mean(1)+1e-12)
    return e
def syl(w):
    w = w.lower()
    g = re.findall(r'[aeiouáéíóúâêôãõàyü]+', w)
    return max(1, len(g)) if re.search(r'[a-z0-9áéíóúâêôãõàç]', w) else 0
def align(path, text):
    e = env(path); T = len(e)*0.01
    thr = -50
    sp = e > thr
    # intervalos de fala (junta buracos < 60 ms)
    segs=[]; i=0
    while i < len(sp):
        if sp[i]:
            j=i
            while j < len(sp) and sp[j]: j+=1
            segs.append([i,j]); i=j
        else: i+=1
    merged=[]
    for s in segs:
        if merged and s[0]-merged[-1][1] < 6: merged[-1][1]=s[1]
        else: merged.append(s)
    segs=[(a*0.01,b*0.01) for a,b in merged if b-a>=3]
    gaps=[(segs[k][1],segs[k+1][0]) for k in range(len(segs)-1)]
    words = text.split()
    sy = [syl(w)+0.6 for w in words]
    # fronteiras fortes: após . ? ! :
    strong = [k for k,w in enumerate(words[:-1]) if re.search(r'[.?!:]$', w)]
    tot_speech = sum(b-a for a,b in segs); rate = tot_speech/sum(sy)
    t0, t1 = segs[0][0], segs[-1][1]
    # DP: fronteira i -> gap g
    P = len(strong); G = len(gaps)
    starts = [0]+[k+1 for k in strong]; ends=[k+1 for k in strong]+[len(words)]
    exp = [sum(sy[a:b])*rate for a,b in zip(starts,ends)]
    def speech(a,b): return sum(max(0,min(b,y)-max(a,x)) for x,y in segs)
    INF=1e18
    best=[[INF]*G for _ in range(P)]; prev=[[-1]*G for _ in range(P)]
    for g in range(G):
        d=speech(t0,gaps[g][0]); best[0][g]=(d-exp[0])**2 - 0.5*(gaps[g][1]-gaps[g][0])
    for p in range(1,P):
        for g in range(G):
            gl=gaps[g][1]-gaps[g][0]
            for h in range(g):
                if best[p-1][h]>=INF: continue
                d=speech(gaps[h][1],gaps[g][0])
                c=best[p-1][h]+(d-exp[p])**2-0.5*gl
                if c<best[p][g]: best[p][g]=c; prev[p][g]=h
    # fim
    fin=INF; gb=-1
    for g in range(G):
        if best[P-1][g]>=INF: continue
        c=best[P-1][g]+(speech(gaps[g][1],t1)-exp[-1])**2
        if c<fin: fin=c; gb=g
    ch=[0]*P; g=gb
    for p in range(P-1,-1,-1): ch[p]=g; g=prev[p][g]
    bounds=[t0]+[x for g in ch for x in gaps[g]]+[t1]
    # 2º passo: vírgulas dentro da frase presas à pausa mais próxima (se houver)
    S2=[];E2=[];B2=[]
    for n,(a,b) in enumerate(zip(starts,ends)):
        pa,pb=bounds[2*n],bounds[2*n+1]
        inner_g=[gp for gp in gaps if gp[0]>pa+0.05 and gp[1]<pb-0.05 and gp[1]-gp[0]>=0.08]
        cuts=[]
        L=speech(pa,pb); tot=sum(sy[a:b]); c=0
        for k in range(a,b-1):
            c+=sy[k]
            if re.search(r'[,;]$',words[k]) and inner_g:
                # posição prevista em tempo de fala
                target=c/tot*L
                bestg=min(inner_g,key=lambda gp:abs(speech(pa,gp[0])-target))
                if abs(speech(pa,bestg[0])-target)<0.7 and (not cuts or bestg[0]>cuts[-1][1][0]):
                    cuts.append((k,bestg))
        st=a; sp_=pa
        for k,gp in cuts:
            S2.append(st);E2.append(k+1);B2.append((sp_,gp[0])); st=k+1; sp_=gp[1]
        S2.append(st);E2.append(b);B2.append((sp_,pb))
    out=[]
    for n,(a,b) in enumerate(zip(S2,E2)):
        pa,pb=B2[n]
        inner=[(max(x,pa),min(y,pb)) for x,y in segs if y>pa and x<pb]
        L=sum(y-x for x,y in inner); tot=sum(sy[a:b])
        def at(frac):
            r=frac*L
            for x,y in inner:
                if r<=y-x+1e-9: return x+r
                r-=y-x
            return pb
        c=0
        for k in range(a,b):
            s=at(c/tot); c+=sy[k]; en=at((c-0.6*0.5)/tot)
            out.append({'text':words[k],'type':'word','start':round(s,3),'end':round(max(en,s+0.04),3)})
    return out
if __name__=='__main__':
    path,txt,dst=sys.argv[1:4]
    w=align(path,open(txt).read())
    json.dump({'words':w,'aligned':'local'},open(dst,'w'),ensure_ascii=False)
    print(len(w),'palavras')
