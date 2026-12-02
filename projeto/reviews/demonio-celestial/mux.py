import json,subprocess as sp,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
R=json.load(open("render_meta.json")); TOTAL=R["TOTAL"]; TAIL=R["TAIL"]
music="/home/user/Folheano/video/public/sfx/trilha.mp3"
sp.run(["ffmpeg","-v","error","-y","-i","base.mp4","-i","voice.wav","-stream_loop","-1","-i",music,
  "-filter_complex",f"[0:v]ass=caps.ass:fontsdir=../fonts[v];[1:a]apad=pad_dur={TAIL}[vo];[2:a]volume=0.10,afade=t=out:st={TOTAL-2.5}:d=2.5[mu];[vo][mu]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]",
  "-map","[v]","-map","[a]","-t",f"{TOTAL:.3f}","-c:v","libx264","-preset","medium","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart","Review_Demonio_Celestial.mp4"],check=True)
