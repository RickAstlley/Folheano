# Shorten long pauses in voice.wav (silences > MAXP s -> KEEP s) and optionally speed up; remaps timeline.json. Run after build.py.
import json, wave, numpy as np, subprocess as sp, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
MAXP,KEEP,SPEED=0.42,0.26,float(sys.argv[1]) if len(sys.argv)>1 else 1.0
# always start from build.py's raw output (re-running squash must not compound)
if json.load(open("timeline.json")).get("sq"): os.replace("voice_raw.wav","voice.wav"); os.replace("timeline_raw.json","timeline.json")
T=json.load(open("timeline.json")); w=wave.open("voice.wav"); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)
hop=sr//100; e=np.sqrt(np.convolve(a.astype(np.float32)**2,np.ones(hop)/hop,"same")[::hop]); th=0.06*np.percentile(e,95)
sil=[];q=None
for i,v in enumerate(list(e)+[th*10]):
    if v<th: q=i if q is None else q
    else:
        if q is not None and (i-q)/100>MAXP: sil.append((q/100,i/100))
        q=None
# remove the middle of each long pause, keeping KEEP/2 on each side
rm=[(s+KEEP/2,t-KEEP/2) for s,t in sil]
def mp(x): return x-sum(min(max(x-r0,0),r1-r0) for r0,r1 in rm)
keep=np.ones(len(a),bool)
for r0,r1 in rm: keep[int(r0*sr):int(r1*sr)]=False
b=a[keep]
tmp="voice_sq.wav"; o=wave.open(tmp,"wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(b.tobytes()); o.close()
if SPEED!=1.0: sp.run(["ffmpeg","-v","error","-y","-i",tmp,"-af",f"atempo={SPEED}",tmp+".x.wav"],check=True); os.replace(tmp+".x.wav",tmp)
f=lambda x: mp(x)/SPEED
os.replace("voice.wav","voice_raw.wav"); os.replace(tmp,"voice.wav")
json.dump(T,open("timeline_raw.json","w"),ensure_ascii=False)
T=dict(total=f(T["total"]),offs=[f(x) for x in T["offs"]],durs=None,ends=[f(x) for x in T["ends"]],words=[(f(s),f(t),k) for s,t,k in T["words"]])
T["sq"]=True
T["durs"]=[b_-a_ for a_,b_ in zip(T["offs"],T["offs"][1:]+[T["total"]])]
json.dump(T,open("timeline.json","w"),ensure_ascii=False)
print("pauses",len(rm),"removed",round(sum(r1-r0 for r0,r1 in rm),1),"total",round(T["total"],1))
