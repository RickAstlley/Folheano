import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import subprocess as sp, json, re, difflib, wave, numpy as np, sys, os
S=os.path.dirname(os.path.abspath(__file__)); os.chdir(S)
from cfg import SCRIPT
GAP=0.3
def dur(f): return float(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
# 1) voice track
durs=[];offs=[];t=0
for i in range(len(SCRIPT)):
    sp.run(["ffmpeg","-v","error","-y","-i",f"vo/s{i+1}.mp3","-af",f"atempo=1.10,apad=pad_dur={GAP}","-ar","44100","-ac","1",f"vo/p{i+1}.wav"],check=True)
    d=dur(f"vo/p{i+1}.wav"); offs.append(t); durs.append(d); t+=d
open("vo/list.txt","w").write("".join(f"file 'p{i+1}.wav'\n" for i in range(len(SCRIPT))))
sp.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i","vo/list.txt","voice.wav"],check=True)
TOTAL=t; print("total",TOTAL)
# 2) word timings
from faster_whisper import WhisperModel
m=WhisperModel("medium",device="cpu",compute_type="int8")
norm=lambda w: re.sub(r"[^\w]","",w.lower())
words=[]
for i in range(len(SCRIPT)):
    sp.run(["ffmpeg","-v","error","-y","-i",f"vo/p{i+1}.wav","-ar","16000",f"vo/w{i+1}.wav"],check=True)
    w=wave.open(f"vo/w{i+1}.wav"); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language="pt",word_timestamps=True,initial_prompt=SCRIPT[i])
    ww=[x for s in segs for x in s.words]
    toks=SCRIPT[i].split()
    st=[None]*len(toks); en=[None]*len(toks)
    sm=difflib.SequenceMatcher(None,[norm(x) for x in toks],[norm(x.word) for x in ww],autojunk=False)
    for a0,b0,n in sm.get_matching_blocks():
        for k in range(n): st[a0+k]=ww[b0+k].start; en[a0+k]=ww[b0+k].end
    # interpolate gaps
    known=[k for k in range(len(toks)) if st[k] is not None]
    for k in range(len(toks)):
        if st[k] is None:
            p=max([j for j in known if j<k],default=None); q=min([j for j in known if j>k],default=None)
            t0=en[p] if p is not None else 0; t1=st[q] if q is not None else durs[i]-GAP
            lo=p if p is not None else -1; hi=q if q is not None else len(toks)
            frac=(k-lo)/(hi-lo); fr2=(k+1-lo)/(hi-lo)
            st[k]=t0+(t1-t0)*frac- (0 if True else 0); en[k]=t0+(t1-t0)*fr2
    print(i+1,"matched",len(known),"/",len(toks))
    for k,tok in enumerate(toks): words.append((offs[i]+st[k],offs[i]+en[k],tok))
json.dump(dict(total=TOTAL,offs=offs,durs=durs,words=words),open("timeline.json","w"),ensure_ascii=False)
