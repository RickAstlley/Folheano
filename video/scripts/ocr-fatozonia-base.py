# Passo 1 do FatoZonia: OCR (RapidOCR, modelos PP-OCR chinês no pacote pip) a cada 3 quadros do vídeo base.
# Uso: python3 ocr-fatozonia-base.py base_original.mp4 ocr.json

import cv2, json, sys
from rapidocr_onnxruntime import RapidOCR
ocr=RapidOCR()
cap=cv2.VideoCapture(sys.argv[1]); n=int(cap.get(7)); res={}
i=0
while True:
    ok,f=cap.read()
    if not ok: break
    if i%3==0:
        s=cv2.resize(f,(540,960))
        r,_=ocr(s)
        res[i]=[[ [[p[0]*2,p[1]*2] for p in b], t, float(c)] for b,t,c in (r or [])]
    i+=1
json.dump({'n':i,'ocr':res},open(sys.argv[2],'w'),ensure_ascii=False)
print('frames',i)
