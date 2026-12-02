# Shorten the review to ~2:30 without regenerating the voice: drop sentences (cut the audio at word/onset boundaries),
# compress long pauses, then speed up slightly. Rewrites voice.wav, timeline.json and cfg.py (SCRIPT + shots).
import json, wave, numpy as np, subprocess as sp, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import cfg
DROPS={1:["Cercado pela elite da sociedade marcial."],
 4:["o sacerdote do Monte Hua,"],
 5:["Eu levanto e pergunto:"],
 9:["e vira explosão pra todo lado.",'"Surpreendente."']}
SPEED=1.01
T=json.load(open("v2/timeline_full.json")); W=T["words"]
w=wave.open("v2/voice_full.wav"); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).copy()
hop=sr//100; rms=np.sqrt(np.convolve(a.astype(np.float32)**2,np.ones(hop)/hop,"same")[::hop]); th=0.12*np.percentile(rms,95)
on=[];q=0
for i,v in enumerate(rms):
    if v<th: q+=1
    else:
        if q>=8: on.append(i/100)
        q=0
on=np.array(on)
def snap(t,r=0.25):
    c=on[np.abs(on-t)<=r]; return float(c[np.abs(c-t).argmin()])-0.02 if len(c) else t-0.03
# 1) token drop list
keep=[True]*len(W); sec_of=[]; b=0; toks_all=[]
for i,s in enumerate(cfg.SCRIPT):
    tk=s.split(); toks_all.append(tk); sec_of+= [i]*len(tk)
    for ph in DROPS.get(i+1,[]):
        p=ph.split(); j=next(j for j in range(len(tk)) if tk[j:j+len(p)]==p)
        for k in range(j,j+len(p)): keep[b+k]=False
    b+=len(tk)
cuts=[]; k=0
while k<len(W):
    if keep[k]: k+=1; continue
    s=k
    while k<len(W) and not keep[k]: k+=1
    def onset_in(lo,hi,default):
        c=on[(on>=lo)&(on<=hi)]; return float(c[-1])-0.02 if len(c) else default
    prev_end=W[s-1][1] if s>0 else 0
    c0=onset_in(prev_end,W[s][0]+0.1,W[s][0]-0.03)
    c1=onset_in(W[k-1][1],W[k][0]+0.1,W[k][0]-0.03) if k<len(W) else T["total"]
    if k<len(W) and sec_of[k]!=sec_of[s]: c1=snap(T["offs"][sec_of[k]]+0.0)-0.25
    cuts.append((c0,c1))
# 2) long pauses -> 0.22 s (only silences >0.35 s)
sil=[];q0=None
for i,v in enumerate(rms):
    if v<th:
        if q0 is None: q0=i
    else:
        if q0 is not None and (i-q0)/100>0.45: sil.append(((q0)/100+0.15,(i)/100-0.15))
        q0=None
rem=sorted(cuts+[s for s in sil if s[1]>s[0]])
merged=[]
for s,e in rem:
    if merged and s<=merged[-1][1]: merged[-1]=(merged[-1][0],max(merged[-1][1],e))
    else: merged.append((s,e))
total=len(a)/sr; segs=[]; t=0
for s,e in merged:
    if s>t: segs.append((t,s))
    t=max(t,e)
segs.append((t,total))
def mp(x):
    acc=0
    for s,e in segs:
        if x<s: return acc/SPEED
        if x<=e: return (acc+x-s)/SPEED
        acc+=e-s
    return acc/SPEED
out=np.concatenate([a[int(s*sr):int(e*sr)] for s,e in segs])
ww=wave.open("v2/cut.wav","wb"); ww.setnchannels(1); ww.setsampwidth(2); ww.setframerate(sr); ww.writeframes(out.tobytes()); ww.close()
sp.run(["ffmpeg","-v","error","-y","-i","v2/cut.wav","-af",f"atempo={SPEED}","voice.wav"],check=True)
dur=float(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0","voice.wav"]))
# 3) new timeline + script
words=[(mp(s),mp(e),tok) for (s,e,tok),kp in zip(W,keep) if kp]
offs=[mp(o) for o in T["offs"]]; durs=[(offs[i+1] if i+1<len(offs) else dur)-offs[i] for i in range(len(offs))]
json.dump(dict(total=dur,offs=offs,durs=durs,words=words),open("timeline.json","w"),ensure_ascii=False)
script=[]; b=0
for tk in toks_all:
    script.append(" ".join(x for x,kp in zip(tk,keep[b:b+len(tk)]) if kp)); b+=len(tk)
src=open("cfg.py").read()
s0=src.index("SCRIPT=["); s1=src.index("]\n",s0)+2
src=src[:s0]+"SCRIPT="+json.dumps(script,ensure_ascii=False,indent=0)+"\n"+src[s1:]
open("cfg.py","w").write(src)
print("new total",round(dur,2),"removed words",keep.count(False))
