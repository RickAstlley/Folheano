# base.mp4 + legendas + voz + trilha baixa + impacto no gancho e no peixe -> video final
import subprocess
SFX = '/home/user/Folheano/video/public/sfx/'
OUT = '/mnt/project-files/videos/Curiosidades_EP01_Aldeia_do_Peixe.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'base.mp4', '-i', 'voz.wav',
  '-stream_loop', '-1', '-i', SFX+'trilha.mp3', '-i', SFX+'impacto.mp3', '-i', SFX+'impacto.mp3',
  '-filter_complex',
  '[1:a]adelay=0|0,apad[v];'
  '[2:a]volume=0.13,afade=t=out:st=70.4:d=2[m];'
  '[3:a]volume=0.5[i1];[4:a]adelay=55600|55600,volume=0.5[i2];'
  '[v][m][i1][i2]amix=inputs=4:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a];'
  '[0:v]ass=caps.ass[vv]',
  '-map', '[vv]', '-map', '[a]', '-t', '72.4', '-c:v', 'libx264', '-crf', '21', '-preset', 'slow',
  '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT], check=True)
print(OUT)
