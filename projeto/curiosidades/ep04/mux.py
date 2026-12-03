# base.mp4 + legendas + voz + trilha baixa + impacto no gancho, no 'dispara' e no 'é de propósito' -> vídeo final
import subprocess
SFX = '/home/user/Folheano/video/public/sfx/'
FONTS = '/home/user/Folheano/projeto/reviews/fonts'
OUT = '/home/user/Folheano/entregas/FatoZonia_EP04_Selecionadora_de_arroz.mp4'
TOTAL = 82.63
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'base.mp4', '-i', 'voz.wav',
  '-stream_loop', '-1', '-i', SFX+'trilha.mp3', '-i', SFX+'impacto.mp3', '-i', SFX+'impacto.mp3', '-i', SFX+'impacto.mp3',
  '-filter_complex',
  '[1:a]apad[v];'
  f'[2:a]volume=0.12,afade=t=out:st={TOTAL-2.5}:d=2.5[m];'
  '[3:a]volume=0.45[i1];[4:a]adelay=55200|55200,volume=0.45[i2];[5:a]adelay=66500|66500,volume=0.45[i3];'
  '[v][m][i1][i2][i3]amix=inputs=5:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a];'
  f'[0:v]ass=caps.ass:fontsdir={FONTS}[vv]',
  '-map', '[vv]', '-map', '[a]', '-t', str(TOTAL), '-c:v', 'libx264', '-crf', '21', '-preset', 'slow',
  '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT], check=True)
print(OUT)
