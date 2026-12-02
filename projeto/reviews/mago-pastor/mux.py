# voice + trilha (10%, drops in the forest, silent on the payoff cut) + sfx cues from fx.json, captions burned, loudnorm
import json,subprocess as sp,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F=json.load(open("fx.json")); T=json.load(open("timeline.json")); TOTAL=F["TOTAL"]
SFX="/home/user/Folheano/video/public/sfx/"
cut0=T["offs"][20]; cut1=T["words"][sum(len(x.split()) for x in __import__("cfg").SCRIPT[:20])][0]  # take 21 = "Uma única palavra", hard cut
drop=T["offs"][14]
vol=f"if(lt(t,{drop}),0.10,if(lt(t,{cut0}),0.065,if(lt(t,{cut1}),0,0.11)))"
cues=[c for c in F["cues"] if c[1]>0.3]
ins=["-i","base.mp4","-i","voice.wav","-stream_loop","-1","-i",SFX+"trilha.mp3"]
fl=[f"[2:a]volume='{vol}':eval=frame,afade=t=out:st={TOTAL-2.5}:d=2.5[mu]"]
lab=["[vo]","[mu]"]
for k,(name,t) in enumerate(cues):
    ins+=["-i",SFX+name+".mp3"]; v=0.55 if name=="impacto" else 0.25
    fl.append(f"[{3+k}:a]volume={v},adelay={int(t*1000)}|{int(t*1000)}[s{k}]"); lab.append(f"[s{k}]")
fl.insert(0,f"[1:a]apad=pad_dur={TOTAL}[vo]")
fl.append(f"{''.join(lab)}amix=inputs={len(lab)}:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]")
fl.append("[0:v]ass=caps.ass:fontsdir=../fonts[v]")
os.makedirs("../../videos",exist_ok=True)
sp.run(["ffmpeg","-v","error","-y",*ins,"-filter_complex",";".join(fl),"-map","[v]","-map","[a]","-t",f"{TOTAL:.3f}",
  "-c:v","libx264","-preset","medium","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart","../../videos/Review_Mago_Pastor.mp4"],check=True)
print("ok",TOTAL,len(cues))
