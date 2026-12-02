# Remove marca d'agua "玄工志" (move em diagonal) por inpainting. A legenda chinesa (y 1460-1535) fica fora do recorte em edit.py.
import cv2, numpy as np, subprocess, sys
W,H,FPS=1080,1920,30
src,out=sys.argv[1],sys.argv[2]
T=cv2.imread('wm_tmpl.png'); tg=cv2.cvtColor(T,cv2.COLOR_BGR2GRAY)
th,tw=tg.shape
tmask=cv2.dilate(((tg>165)).astype(np.uint8)*255,np.ones((11,11),np.uint8))
k5=np.ones((5,5),np.uint8); k9=np.ones((9,9),np.uint8)
rd=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
wr=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
  '-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
i=0
while True:
  b=rd.stdout.read(W*H*3)
  if len(b)<W*H*3: break
  f=np.frombuffer(b,np.uint8).reshape(H,W,3).copy(); t=i/FPS
  # marca d'agua: busca local em volta da trajetoria linear
  px,py=int(51+9.333*t),int(47+19.68*t)
  x0,y0=max(0,px-90),max(0,py-90); x1,y1=min(W,px+tw+90),min(H,py+th+90)
  g=cv2.cvtColor(f[y0:y1,x0:x1],cv2.COLOR_BGR2GRAY)
  if g.shape[0]>th and g.shape[1]>tw:
    r=cv2.matchTemplate(g,tg,cv2.TM_CCOEFF_NORMED); _,mx,_,(lx,ly)=cv2.minMaxLoc(r)
    if mx>0.45:
      X,Y=x0+lx,y0+ly; m=np.zeros((H,W),np.uint8); m[max(0,Y-8):Y+th+8,max(0,X-8):X+tw+8]=255
      a,b2=max(0,Y-20),min(H,Y+th+20); c,d=max(0,X-20),min(W,X+tw+20)
      f[a:b2,c:d]=cv2.inpaint(f[a:b2,c:d],m[a:b2,c:d],9,cv2.INPAINT_NS)
  wr.stdin.write(f.tobytes()); i+=1
wr.stdin.close(); wr.wait(); print('frames',i)
