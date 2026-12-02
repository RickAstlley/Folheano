"""O troco EP01 (Modelo 3D): monta os planos (clipe animado ou imagem com movimento de câmera),
texto na tela, tela do dilema e trilha. Uso: python3 build.py  ->  /mnt/project-files/videos/O_troco_EP01.mp4"""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont

D = os.path.dirname(os.path.abspath(__file__))
FONTS = "/mnt/project-files/reviews/fonts"
SFX = "/home/user/Folheano/video/public/sfx"
OUT = "/mnt/project-files/videos/O_troco_EP01.mp4"
TMP = "/tmp/troco_build"
os.makedirs(TMP, exist_ok=True)
W, H, FPS = 1080, 1920, 30
NAVY, CREAM, TEAL, PINK, YELLOW = "#12122B", "#FFF6EA", "#2EC4B6", "#FF4F8B", "#FFC93C"

# plano, duração, movimento, texto, posição do texto
SHOTS = [
    ("P1", 3.2, "in",  "Ela errou o troco.\nEm R$ 50.", "top"),
    ("P2", 3.0, "in",  "", ""),
    ("P3", 3.0, "out", "", ""),
    ("P4", 3.0, "in",  "", ""),
    ("P5", 3.6, "out", "A luz corta amanhã.", "top"),
    ("P6", 3.0, "in",  "", ""),
    ("P7", 3.0, "in",  "", ""),
    ("P8", 4.0, "in",  "\"Vai sair do\nseu salário.\"", "top"),
    ("P9", 3.2, "in",  "", ""),
]
DILEMA = 7.0


def font(size, w="ExtraBold"):
    return ImageFont.truetype(f"{FONTS}/Poppins-{w}.ttf", size)


def text_png(path, text, pos, tag=False):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if text:
        y = 300 if pos == "top" else 1280
        d.multiline_text((W // 2, y), text, font=font(86), fill=CREAM, anchor="ma", align="center",
                         spacing=14, stroke_width=9, stroke_fill="#000000")
    if tag:
        d.text((W // 2, 1700), "história fictícia", font=font(34, "SemiBold"), fill=CREAM, anchor="ma",
               stroke_width=4, stroke_fill="#000000")
    im.save(path)


def dilema_png(path):
    im = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(im)
    d.text((W // 2, 330), "O que o Davi faz?", font=font(78), fill=CREAM, anchor="ma")
    for i, (letter, txt, col) in enumerate([("A", "Devolve os R$ 50\npra Bia", TEAL),
                                            ("B", "Dá o dinheiro\npra mãe", PINK)]):
        y0 = 560 + i * 470
        d.rounded_rectangle((90, y0, W - 90, y0 + 400), radius=48, fill=col)
        d.text((190, y0 + 200), letter, font=font(190), fill=NAVY, anchor="mm")
        d.multiline_text((330, y0 + 200), txt, font=font(64, "Bold"), fill=NAVY, anchor="lm", spacing=10)
    d.text((W // 2, 1600), "Comenta A ou B", font=font(84), fill=YELLOW, anchor="ma")
    d.text((W // 2, 1740), "história fictícia", font=font(34, "SemiBold"), fill=CREAM, anchor="ma")
    im.save(path)


def run(cmd):
    subprocess.run(cmd, check=True)


def shot(i, name, dur, move, text, pos):
    out, png = f"{TMP}/s{i:02d}.mp4", f"{TMP}/t{i:02d}.png"
    text_png(png, text, pos, tag=(i == 0))
    clip = f"{D}/clips/{name}.mp4"
    n = int(dur * FPS)
    if os.path.exists(clip):  # plano animado por IA
        src = ["-i", clip]
        base = (f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},"
                f"trim=0:{dur},setpts=PTS-STARTPTS")
    else:  # imagem parada: zoom lento
        src = ["-loop", "1", "-i", f"{D}/img/{name}.png"]
        z = f"1.0+0.10*on/{n}" if move == "in" else f"1.10-0.10*on/{n}"
        base = (f"[0:v]scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
                f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS}")
    run(["ffmpeg", "-v", "error", "-y", *src, "-loop", "1", "-i", png, "-filter_complex",
         f"{base},format=yuv420p[b];[1:v]format=rgba,fade=in:st=0.15:d=0.25:alpha=1[t];"
         f"[b][t]overlay=0:0:shortest=1,fade=in:st=0:d=0.12[v]",
         "-map", "[v]", "-t", str(dur), "-r", str(FPS), "-c:v", "libx264", "-crf", "18",
         "-pix_fmt", "yuv420p", "-an", out])
    return out


def main():
    parts = [shot(i, *s) for i, s in enumerate(SHOTS)]
    dpng, dmp4 = f"{TMP}/dilema.png", f"{TMP}/dilema.mp4"
    dilema_png(dpng)
    n = int(DILEMA * FPS)
    run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", dpng, "-vf",
         f"zoompan=z='1.0+0.03*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS},"
         "fade=in:d=0.3,format=yuv420p", "-t", str(DILEMA), "-c:v", "libx264", "-crf", "18", dmp4])
    parts.append(dmp4)
    lst = f"{TMP}/list.txt"
    with open(lst, "w") as fh:
        fh.writelines(f"file '{p}'\n" for p in parts)
    silent = f"{TMP}/silent.mp4"
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent])
    total = sum(s[1] for s in SHOTS) + DILEMA
    t_twist = int(sum(s[1] for s in SHOTS[:7]) * 1000)  # início da virada (P8)
    t_dil = int((total - DILEMA) * 1000)
    run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", f"{SFX}/trilha.mp3", "-i", f"{SFX}/impacto.mp3",
         "-i", f"{SFX}/impacto.mp3", "-filter_complex",
         f"[1:a]volume=0.55,afade=out:st={total-1.5}:d=1.5[m];"
         f"[2:a]adelay={t_twist}|{t_twist},volume=0.9[i1];[3:a]adelay={t_dil}|{t_dil},volume=0.7[i2];"
         f"[m][i1][i2]amix=inputs=3:normalize=0,atrim=0:{total}[a]",
         "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", OUT])
    print(OUT, total)


if __name__ == "__main__":
    main()
