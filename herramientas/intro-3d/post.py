# Resplandor, fondo cálido y grano · python3 post.py h|v entrada salida [paso]
import sys,cv2,numpy as np,glob,os
from multiprocessing import Pool
FMT,I,O=sys.argv[1:4]; os.makedirs(O,exist_ok=True); cv2.setNumThreads(1)
def uno(fn):
    a=cv2.imread(fn); h,w=a.shape[:2]; k=int(os.path.basename(fn)[:-4]); t=k/30
    q=cv2.resize(a,(w//4,h//4),interpolation=cv2.INTER_AREA).astype('f4')/255
    br=np.clip(q-.30,0,1)*1.35; u=h/900 if FMT=='h' else w/810
    g=cv2.GaussianBlur(br,(0,0),2.2*u)*.55+cv2.GaussianBlur(br,(0,0),8*u)*.42+cv2.GaussianBlur(br,(0,0),28*u)*.45
    y,x=np.mgrid[0:h//4,0:w//4].astype('f4'); cy=.32 if FMT=='h' else .345; R=(h if FMT=='h' else w)/4*.62
    d=np.hypot(x-w/8,y-h/4*cy)/R; s=np.clip(t/1.3,0,1)*(1+.7*np.exp(-max(0,t-8.3)*2.2)*(t>8.3))
    g+=(np.exp(-d*d*1.6)*.06*s)[...,None]*np.array([.16,.52,1.],'f4')
    g=cv2.resize(g,(w,h),interpolation=cv2.INTER_LINEAR)
    r=np.random.default_rng(k).normal(0,.006,(h,w,1)).astype('f4')
    f=a.astype('f4')/255; f=1-(1-f)*(1-np.clip(g+r*(g>.004),0,1))
    b=np.clip((t-10.93)/.2,0,1); f=f+(1-f)*b*b
    cv2.imwrite(f'{O}/{k:04d}.jpg',(np.clip(f,0,1)*255+.5).astype('u1'),[1,97])
if __name__=='__main__':
    with Pool(4) as p: p.map(uno,sorted(glob.glob(I+'/*.png')))
