# voice track + word timings. vo/g{i}.mp3 (one take per GENS entry) -> voice.wav + timeline.json
# Sentences listed in a take's "cut" are removed from its audio (no re-generation).
import subprocess as sp, json, re, difflib, wave, numpy as np, os
S=os.path.dirname(os.path.abspath(__file__)); os.chdir(S)
from cfg import GENS, FULL, SCRIPT
SR=44100
trim="silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
from faster_whisper import WhisperModel
m=WhisperModel("medium",device="cpu",compute_type="int8")
norm=lambda w: re.sub(r"[^\w]","",w.lower())
def rd(f):
    w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16).copy()
def wr(f,a):
    w=wave.open(f,"wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.astype(np.int16).tobytes()); w.close()
def align(a16,text):
    toks=text.split(); st=[None]*len(toks); en=[None]*len(toks); best=None
    for prompt in (text,None):   # the prompt sometimes makes whisper drop the tail; keep the better match
        segs,_=m.transcribe(a16,language="pt",word_timestamps=True,initial_prompt=prompt)
        ww=[x for s in segs for x in s.words]
        sm=difflib.SequenceMatcher(None,[norm(x) for x in toks],[norm(x.word) for x in ww],autojunk=False)
        n=sum(b.size for b in sm.get_matching_blocks())
        if best is None or n>best[0]: best=(n,ww,sm)
        if n>=0.9*len(toks): break
    n,ww,sm=best
    for a0,b0,k in sm.get_matching_blocks():
        for j in range(k): st[a0+j]=ww[b0+j].start; en[a0+j]=ww[b0+j].end
    return toks,st,en,n
def fill(toks,st,en,lo_t,hi_t):
    known=[k for k in range(len(toks)) if st[k] is not None]
    for k in range(len(toks)):
        if st[k] is None:
            p=max([j for j in known if j<k],default=None); q=min([j for j in known if j>k],default=None)
            t0=en[p] if p is not None else lo_t; t1=st[q] if q is not None else hi_t
            lo=p if p is not None else -1; hi=q if q is not None else len(toks)
            st[k]=t0+(t1-t0)*(k-lo)/(hi-lo); en[k]=t0+(t1-t0)*(k+1-lo)/(hi-lo)
offs=[];durs=[];ends=[];words=[];t=0
for i,g in enumerate(GENS):
    pre=int(g["pre"]*1000)
    sp.run(["ffmpeg","-v","error","-y","-i",f"vo/g{i+1}.mp3","-af",f"{trim},atempo=1.10,adelay={pre}|{pre},apad=pad_dur={g['gap']}","-ar",str(SR),"-ac","1",f"vo/p{i+1}.wav"],check=True)
    a=rd(f"vo/p{i+1}.wav"); a16=a[::1].astype(np.float32)/32768
    a16=np.interp(np.arange(0,len(a16),SR/16000),np.arange(len(a16)),a16).astype(np.float32)
    cf=f"vo/w{i+1}.json"  # whisper cache (same take + same text -> same alignment)
    c_=json.load(open(cf)) if os.path.exists(cf) else None
    if c_ and c_[0]==FULL[i]: toks,st,en,n=c_[1:]
    else: toks,st,en,n=align(a16,FULL[i]); json.dump([FULL[i],toks,st,en,n],open(cf,"w"))
    fill(toks,st,en,g["pre"],len(a)/SR-g["gap"])
    keep=[True]*len(toks); cuts=[]
    for c in g["cut"]:
        ct=[norm(x) for x in c.split()]; nt=[norm(x) for x in toks]
        j=next(j for j in range(len(toks)) if nt[j:j+len(ct)]==ct); k=j+len(ct)
        t0=st[j]-0.03; t1=(st[k]-0.03) if k<len(toks) else len(a)/SR-g["gap"]
        cuts.append((t0,t1))
        for q in range(j,k): keep[q]=False
    for t0,t1 in sorted(cuts,reverse=True):
        fd=int(0.01*SR); s0,s1=max(fd,int(t0*SR)),int(t1*SR)  # clamp: a cut at the take start must not wrap to a negative index
        a=np.concatenate([a[:s0-fd],(a[s0-fd:s0]*np.linspace(1,0,fd)).astype(np.int16),(a[s1:s1+fd]*np.linspace(0,1,fd)).astype(np.int16),a[s1+fd:]])
    shift=lambda x: x-sum(t1-t0 for t0,t1 in cuts if t1<=x+1e-6)
    wr(f"vo/p{i+1}.wav",a); d=len(a)/SR
    kept=[(shift(st[k]),shift(en[k]),toks[k]) for k in range(len(toks)) if keep[k]]
    assert [w[2] for w in kept]==SCRIPT[i].split()
    print(i+1,"matched",n,"/",len(toks),"cut",round(sum(t1-t0 for t0,t1 in cuts),2))
    for s_,e_,tok in kept: words.append((t+s_,t+e_,tok))
    offs.append(t); durs.append(d); ends.append(t+max(w[1] for w in kept)); t+=d
open("vo/list.txt","w").write("".join(f"file 'p{i+1}.wav'\n" for i in range(len(GENS))))
sp.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i","vo/list.txt","voice.wav"],check=True)
print("total",t)
json.dump(dict(total=t,offs=offs,durs=durs,ends=ends,words=words),open("timeline.json","w"),ensure_ascii=False)
