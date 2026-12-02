import subprocess as sp, json, re, difflib, wave, numpy as np, sys, os
S=os.path.dirname(os.path.abspath(__file__)); os.chdir(S)
SCRIPT=[
"Bem-vindo a mais uma review! Esse mangá já começa pesado: uma seca devastadora, um território onde as pessoas estão morrendo por falta de água. E logo em seguida, um vilarejo em chamas, tomado por soldados que matam sem piedade nenhuma.",
"No meio deles tem o Zbeck, que eu vou chamar de Beck pra facilitar. Diferente do resto, ele parece sentir pena das vítimas. Mas o comandante percebe, e castiga ainda mais uma garota que segurava um homem amarrado num poste. A regra é clara: ele só pode ser desamarrado depois de três dias.",
"Pelo azar da garota, ela desmaia. Mas, por sorte do destino, o Beck volta escondido e ajuda. Ele crava uma estaca no peito do homem pra sustentar o corpo, só que isso ia machucar demais. Ela recusa, volta a segurar ele sozinha, e pergunta o nome do Beck, dizendo que vai pedir pros Arautos pouparem ele.",
"O Beck volta pra base todo confuso, e ainda leva zoação do comandante por ter amolecido.",
"Quando cai a noite, ele volta ao local... e a garota já está morta, caída no chão. Aí vem a lembrança: o homem amarrado era o namorado dela. Foi ele quem explicou pra ela quem eram os Arautos, e ainda deu um beijo na bochecha dela. Esse cara é jogador, viu? De volta ao presente, os dois mortos. Um pendurado, e ela estirada no chão.",
"E é aí que aparece o nosso prota. Do nada, a espada já está no pescoço do Beck: você é o contratante? Mas ele vê a garota no chão e entende que foi ela quem contratou. O Beck fica chocado com a velocidade, e pergunta se ele é um mago. Nosso prota diz que não. E então se apresenta: Azadin, dos 108 espíritos. O Arauto do Imperador.",
"Uma coruja aparece zoando que essa foi a moeda mais fácil que ele já ganhou. O Beck pergunta se ele vai só pegar o pagamento e ir embora. E o nosso sábio prota solta essa: acha que vai derramar sangue com uma espada que ficou em silêncio diante da injustiça? O Beck não responde. O prota desce o corpo e começa a cavar a cova com as próprias mãos... e o Beck, envergonhado, ajuda.",
"Quando terminam, o prota tira o arco das costas. O mestre do Beck está chegando, ainda humilhando a garota morta. E o nosso prota, sem mais nem menos, puxa a flecha... O nome do mangá vai estar nos comentários. Deixa aquele like, comenta aí, e boa leitura!",
]
ORIG=[(0,19),(19,37),(37,68.9),(68.9,80),(80,111),(111,158),(158,203),(203,226)]
GAP=0.35
def dur(f): return float(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
# 1) voice track
durs=[];offs=[];t=0
for i in range(8):
    sp.run(["ffmpeg","-v","error","-y","-i",f"vo/s{i+1}.mp3","-af",f"atempo=1.06,apad=pad_dur={GAP}","-ar","44100","-ac","1",f"vo/p{i+1}.wav"],check=True)
    d=dur(f"vo/p{i+1}.wav"); offs.append(t); durs.append(d); t+=d
open("vo/list.txt","w").write("".join(f"file 'p{i+1}.wav'\n" for i in range(8)))
sp.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i","vo/list.txt","voice.wav"],check=True)
TOTAL=t; print("total",TOTAL)
# 2) word timings
from faster_whisper import WhisperModel
m=WhisperModel("small",device="cpu",compute_type="int8")
norm=lambda w: re.sub(r"[^\w]","",w.lower())
words=[]
for i in range(8):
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
