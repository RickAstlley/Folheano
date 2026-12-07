# voice + trilha (10%, softer backstory, silent on the death beat) + sfx cues from fx.json, captions burned, loudnorm
import json,subprocess as sp,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F=json.load(open("fx.json")); T=json.load(open("timeline.json")); TOTAL=F["TOTAL"]
SFX="/home/user/Folheano/video/public/sfx/"
# trilha 10%; softer in the backstory (takes 9-19); silent on the death beat (take 29) until the ferryman (take 30)
b0,b1=T["offs"][8],T["offs"][19]; d0,d1=T["offs"][28],T["offs"][29]
vol=f"if(lt(t,{b0}),0.10,if(lt(t,{b1}),0.07,if(lt(t,{d0}),0.11,if(lt(t,{d1}),0,0.10))))"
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
  "-c:v","libx264","-preset","medium","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart","../../videos/Review_Cavaleiro_Eterna_Regressao.mp4"],check=True)
print("ok",TOTAL,len(cues))
