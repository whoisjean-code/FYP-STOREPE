# Nombre FYP CORP como máscara de los videos + resplandor y luz final · python3 post.py h|v entrada salida
# Los videos son las tomas de Canva de la web: video-assets/ (puerto, almacén, ruta y bodega)
import sys,cv2,numpy as np,glob,os,json
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFont
AQUI=os.path.dirname(os.path.abspath(__file__)); VID=os.path.join(AQUI,'../../video-assets/')
FMT,I,O=sys.argv[1:4]; os.makedirs(O,exist_ok=True); cv2.setNumThreads(1)
V=FMT=='v'; W,H=(810,1440) if V else (1600,900)
n=lambda k:.2+.6235*k   # pulsos de la música
T_NOMBRE,T_MARCA,T_LUZ=n(1),n(13),n(16)
# Tomas en orden: del puerto a la bodega. En laptop cada palabra lleva la suya, porque el nombre es una tira muy angosta
# (segundo en que entra, [(video, desde qué segundo, centro x, centro y)] de FYP y de CORP)
A_=('clip01_importacion',.3,.52,.55); B_=('clip02_mision_almacen',.4,.5,.52); C_=('clip10_vision',.4,.5,.55); D_=('clip08_clientes',.6,.5,.45)
PARES=[(0,A_,('clip04_otros_paises',.5,.5,.42)),(n(4),B_,('clip11_valores',.4,.5,.45)),(n(7),C_,('clip05_ferias_peru',.4,.5,.5)),(n(10),D_,('clip07_boleta',.5,.5,.45))]
CLIPS=[(t,a,None if V else b) for t,a,b in PARES]
cl=lambda x,a=0,b=1:np.clip(x,a,b)
def paso(t,a,b): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
def sale(t,a,b): return 1-(1-cl((t-a)/(b-a)))**4

# ---------- Letras: en celular dos líneas del mismo ancho; en laptop una sola ----------
FT=AQUI+'/pj800.ttf'
def linea(txt,ancho):
    f=ImageFont.truetype(FT,1000); av=[f.getlength(c)-50 for c in txt]; b0=f.getbbox(txt[0])[0]; fin=sum(av[:-1])+f.getbbox(txt[-1])[2]
    return ancho/(fin-b0),b0,av
def dibujar(txt,x,base,k,b0,av):
    f=ImageFont.truetype(FT,1000*k*2); o=[]; px=x-b0*k
    for c,a in zip(txt,av):
        m=Image.new('L',(W*2,H*2)); ImageDraw.Draw(m).text((px*2,base*2),c,fill=255,font=f,anchor='ls'); o.append(cv2.resize(np.asarray(m),(W,H),interpolation=cv2.INTER_AREA).astype('f4')/255); px+=a*k
    return o
cap=-ImageFont.truetype(FT,1000).getbbox('F',anchor='ls')[1]
if V:
    A=W*.885; x=(W-A)/2; k1,b1,a1=linea('FYP',A); k2,b2,a2=linea('CORP',A)
    y0=H*.372; s1=y0+cap*k1; s2=s1+H*.026+cap*k2
    L=dibujar('FYP',x,s1,k1,b1,a1)+dibujar('CORP',x,s2,k2,b2,a2); BASES=[(y0,s1)]*3+[(s1+H*.026,s2)]*4
else:
    A=W*.885; x=(W-A)/2; f=ImageFont.truetype(FT,1000); esp=230
    k1,b1,a1=linea('FYP',1); k2,b2,a2=linea('CORP',1); k=A/(1/k1+1/k2+esp)
    y0=H*.462; s1=s2=y0+cap*k
    L=dibujar('FYP',x,s1,k,b1,a1)+dibujar('CORP',x+(1/k1+esp)*k,s1,k,b2,a2); BASES=[(y0,s1)]*7
Y0,Y1=y0,s2; X0,X1=(W-A)/2,(W+A)/2; CX,CY=W/2,(Y0+Y1)/2
yy,xx=np.mgrid[0:H,0:W].astype('f4')
# relleno final: FYP blanco y CORP con el degradado dorado de la web
def rampa(u,ps): return np.stack([np.interp(u,[p for p,_ in ps],[int(h[i:i+2],16)/255 for _,h in ps]) for i in(4,2,0)],-1).astype('f4')
blanco=rampa(cl((yy-BASES[0][0])/(BASES[0][1]-BASES[0][0])),[(0,'FFFFFF'),(.55,'FBF6E9'),(1,'D8CFB8')])
cx0=X0 if V else x+(1/k1+esp)*k
u=((xx-cx0)/(X1-cx0)*.8+(yy-BASES[-1][0])/(BASES[-1][1]-BASES[-1][0])*.2)
oro=rampa(cl(u),[(0,'B98A22'),(.3,'E3BC46'),(.52,'FFEDB0'),(.75,'DDAF3C'),(1,'B98A22')])

_c={}
XM=x+(1/k1+esp/2)*k if not V else 0
MARCOS=[(X0,Y0,X1,Y1)] if V else [(X0,Y0,x+k/k1,Y1),(cx0,Y0,X1,Y1)]
def encuadre(nom,ini,fx,fy,caja,dt):
    if nom not in _c: _c[nom]=cv2.VideoCapture(VID+nom+'.mp4')
    c=_c[nom]; q=min(int(c.get(7))-1,max(0,int((ini+dt)*c.get(5))))
    if int(c.get(1))!=q: c.set(1,q)
    a=c.read()[1]; h,w=a.shape[:2]; x0,y0,x1,y1=caja; mx,my=(x0+x1)/2,(y0+y1)/2
    bw,bh=(x1-x0)*1.04,(y1-y0)*1.04; e=max(bw/w,bh/h)*(1.10-.05*cl(dt/2.2))
    tx=min(mx-bw/2,max(mx+bw/2-w*e,mx-w*e*fx)); ty=min(my-bh/2,max(my+bh/2-h*e,my-h*e*fy))
    return cv2.warpAffine(a,np.float32([[e,0,tx],[0,e,ty]]),(W,H),flags=cv2.INTER_LINEAR if e>.6 else cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE).astype('f4')/255
def toma(i,t):
    """Cuadro de la toma, encuadrado en el nombre y con las sombras levantadas para que la letra se lea."""
    t0,p,s=CLIPS[i]; dt=t-(t0 or T_NOMBRE-.3)
    a=encuadre(*p,MARCOS[0],dt)
    if s: a=np.where((xx>XM)[...,None],encuadre(*s,MARCOS[1],dt),a)
    a=a**.64; g=a.mean(-1,keepdims=True); a=cl(g+(a-g)*1.22); a=a*1.06+(1-a)*np.array([.045,.09,.14],'f4')
    return cl(a)

def uno(fn):
    a=cv2.imread(fn); k=int(os.path.basename(fn)[:-4]); t=k/30
    if a.shape[1]!=W: a=cv2.resize(a,(W,H))
    q=cv2.resize(a,(W//4,H//4),interpolation=cv2.INTER_AREA).astype('f4')/255
    br=cl(q-.30)*1.35; u=1
    g=cv2.GaussianBlur(br,(0,0),2.2*u)*.55+cv2.GaussianBlur(br,(0,0),8*u)*.42+cv2.GaussianBlur(br,(0,0),28*u)*.45
    g=cv2.resize(g,(W,H),interpolation=cv2.INTER_LINEAR)
    f=a.astype('f4')/255; f=1-(1-f)*(1-cl(g))
    f*=1-.35*paso(t,T_NOMBRE,T_NOMBRE+1)
    if t>T_NOMBRE-.3:
        # cada letra sube dentro de su línea, sin rebote
        m=np.zeros((H,W),'f4'); lleno=m.copy(); tomas=np.zeros((H,W,3),'f4'); vis={}
        for j,l in enumerate(L):
            ti=T_NOMBRE-.25+j*.07; s=sale(t,ti,ti+.9)
            if s<=0: continue
            b0,b1=BASES[j]; d=(b1-b0)*1.08*(1-s)
            if d>.3:
                l=cv2.warpAffine(l,np.float32([[1,0,0],[0,1,d]]),(W,H)); l[int(b1)+4:]=0
            m=np.maximum(m,l)
            # las tomas y el color final entran letra por letra, de izquierda a derecha
            for i,c in enumerate(CLIPS):
                w=1. if i==0 else float(paso(t,c[0]-.2+j*.045,c[0]+.15+j*.045))
                sig=float(paso(t,CLIPS[i+1][0]-.2+j*.045,CLIPS[i+1][0]+.15+j*.045)) if i+1<len(CLIPS) else 0
                p=w*(1-sig)
                if p>0:
                    if i not in vis: vis[i]=toma(i,t)
                    tomas+=vis[i]*(l*p)[...,None]
            ll=float(paso(t,T_MARCA-.25+j*.04,T_MARCA+.2+j*.04)); lleno=np.maximum(lleno,l*ll)
        color=tomas/np.maximum(m,1e-3)[...,None]
        marca=np.where((yy>s1+2 if V else xx>cx0-20)[...,None],oro,blanco)
        br_=np.exp(-((xx+yy*.35-(X0-300+(W+900)*paso(t,T_MARCA+.1,T_MARCA+1.5)))/70)**2)*.55
        marca=marca+(1-marca)*br_[...,None]
        r=(lleno/np.maximum(m,1e-3))[...,None]; color=color*(1-r)+marca*r
        # acercamiento lento de todo el nombre
        e=.965+.05*paso(t,T_NOMBRE,T_MARCA+.3)+.008*max(0,t-T_MARCA)
        M=np.float32([[e,0,CX*(1-e)],[0,e,CY*(1-e)]])
        m,color=cv2.warpAffine(m,M,(W,H)),cv2.warpAffine(color,M,(W,H),borderMode=cv2.BORDER_REPLICATE)
        mq=cv2.resize(m,(W//4,H//4),interpolation=cv2.INTER_AREA)
        som=cv2.resize(cv2.GaussianBlur(mq,(0,0),9),(W,H)); f*=(1-.80*cl(som*1.5))[...,None]
        borde=cl(cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))-m)
        halo=cv2.resize(cv2.GaussianBlur(mq,(0,0),11),(W,H))*(.10+.20*math_exp(t))
        f=f+(1-f)*halo[...,None]*np.array([.25,.62,1.],'f4')
        f=f*(1-borde[...,None])+borde[...,None]*np.array([.42,.74,.95],'f4')
        f=f*(1-m[...,None])+color*m[...,None]
    f+=np.random.default_rng(k).normal(0,.005,(H,W,1)).astype('f4')*(f.max(-1,keepdims=True)>.02)
    # la luz nace del nombre y abre la web
    d=np.hypot(xx-CX,yy-CY)/np.hypot(W/2,H/2); b=cl((t-T_LUZ)/.62*1.7-d*.7); b=(b*b*(3-2*b))[...,None]; f=f*(1-b)+b
    cv2.imwrite(f'{O}/{k:04d}.jpg',(cl(f)*255+.5).astype('u1'),[1,97])
def math_exp(t): return float(np.exp(-max(0,t-T_MARCA)*1.6)*(t>T_MARCA-.1))
if __name__=='__main__':
    with Pool(4) as p: p.map(uno,sorted(glob.glob(I+'/*.png')),chunksize=8)
