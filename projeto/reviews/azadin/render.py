import json, subprocess as sp, os, re
S=os.path.dirname(os.path.abspath(__file__)); os.chdir(S)
T=json.load(open("timeline.json")); W=T["words"]; TAIL=1.6; TOTAL=T["total"]+TAIL
ORIG=[(0,19),(19,37),(37,68.9),(68.9,80),(80,111),(111,158),(158,203),(203,226)]
def ts(x):
    x=max(0,x); h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h}:{m:02d}:{s:05.2f}"
# group words: max 3, break after punctuation
groups=[];cur=[]
for w in W:
    cur.append(w)
    if len(cur)==3 or re.search(r"[.,!?:…]$",w[2]): groups.append(cur);cur=[]
if cur: groups.append(cur)
YEL="&H003CC9FF&"; CRE="&H00EAF6FF&"
ev=[]
for gi,g in enumerate(groups):
    gend=groups[gi+1][0][0] if gi+1<len(groups) else g[-1][1]+0.5
    gend=min(gend,g[-1][1]+0.6)
    for k,w in enumerate(g):
        s=w[0]; e=g[k+1][0] if k+1<len(g) else gend
        txt=" ".join((r"{\c"+YEL+"}"+x[2].upper()+r"{\c"+CRE+"}") if j==k else x[2].upper() for j,x in enumerate(g))
        pop=r"{\fscx108\fscy108\t(0,90,\fscx100\fscy100)}" if k==0 else ""
        ev.append(f"Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{pop}{txt}")
hdr=f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins ExtraBold,104,{CRE},&H000000FF&,&H002B1212&,&H96000000&,0,0,0,0,100,100,0,0,1,8,4,5,70,70,0,1
Style: Tag,Poppins Bold,54,&H00EAF6FF&,&H000000FF&,&H002B1212&,&H00000000&,0,0,0,0,100,100,4,0,3,14,0,8,0,0,90,1
Style: End,Poppins ExtraBold,92,&H003CC9FF&,&H000000FF&,&H002B1212&,&H96000000&,0,0,0,0,100,100,0,0,1,8,4,5,80,80,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ev=[e.replace(",Cap,,0,0,0,,",",Cap,,0,0,0,,{\\pos(540,1380)}",1) for e in ev]
ev.append(f"Dialogue: 1,{ts(0)},{ts(4.5)},Tag,,0,0,0,,{{\\fad(200,400)}}REVIEW DE MANGÁ")
ev.append(f"Dialogue: 1,{ts(T['total']-0.2)},{ts(TOTAL)},End,,0,0,0,,{{\\pos(540,960)\\fad(200,0)}}BOA LEITURA!")
open("caps.ass","w").write(hdr+"\n".join(ev)+"\n")
# video segments retimed to each narration section
segs=[]
for i,(a,b) in enumerate(ORIG):
    d=T["durs"][i]+(TAIL if i==7 else 0)
    f=(b-a)/d
    out=f"seg{i}.mp4"
    sp.run(["ffmpeg","-v","error","-y","-ss",str(a),"-t",str(b-a),"-i","src/orig.mp4","-an","-vf",
      f"setpts=PTS/{f:.5f},fps=30,scale=1080:1920:flags=lanczos,eq=contrast=1.06:saturation=1.08,tpad=stop_mode=clone:stop_duration=2",
      "-t",f"{d:.3f}","-c:v","libx264","-preset","veryfast","-crf","16",out],check=True)
    segs.append(out)
open("segs.txt","w").write("".join(f"file '{s}'\n" for s in segs))
sp.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i","segs.txt","-c","copy","base.mp4"],check=True)
music="/home/user/Folheano/video/public/sfx/trilha.mp3"
sp.run(["ffmpeg","-v","error","-y","-i","base.mp4","-i","voice.wav","-stream_loop","-1","-i",music,
  "-filter_complex",
  f"[0:v]vignette=PI/5,ass=caps.ass:fontsdir=fonts[v];[1:a]apad=pad_dur={TAIL}[vo];[2:a]volume=0.10,afade=t=out:st={TOTAL-2.5}:d=2.5[mu];[vo][mu]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]",
  "-map","[v]","-map","[a]","-t",f"{TOTAL:.3f}","-c:v","libx264","-preset","medium","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart","Review_Manga_Azadin.mp4"],check=True)
print("ok",TOTAL)
