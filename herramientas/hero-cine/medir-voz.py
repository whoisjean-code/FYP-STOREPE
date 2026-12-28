"""En qué segundo del video se dice cada palabra: python3 medir-voz.py <carpeta con l0.mp3..l12.mp3>
Compara la voz grabada con una de espeak-ng, de la que sí se saben los tiempos (MFCC + DTW). Las pausas sirven para comprobar"""
import ctypes as C, numpy as np, subprocess, sys
from scipy.fftpack import dct
L=C.CDLL('libespeak-ng.so.1')
class ID(C.Union): _fields_=[('n',C.c_int),('name',C.c_char_p),('s',C.c_char*8)]
class EV(C.Structure): _fields_=[('type',C.c_int),('uid',C.c_uint),('text_position',C.c_int),('length',C.c_int),('audio_position',C.c_int),('sample',C.c_int),('user_data',C.c_void_p),('id',ID)]
SR=L.espeak_Initialize(2,0,None,0); buf=[];evs=[]
CB=C.CFUNCTYPE(C.c_int,C.POINTER(C.c_short),C.c_int,C.POINTER(EV))
def cb(w,n,e):
    if w and n>0: buf.append(np.ctypeslib.as_array(w,(n,)).copy())
    i=0
    while e[i].type!=0:
        if e[i].type==1: evs.append((e[i].text_position,e[i].length,e[i].audio_position/1000))
        i+=1
    return 0
cbk=CB(cb); L.espeak_SetSynthCallback(cbk); L.espeak_SetVoiceByName(b'es-419+f2'); L.espeak_SetParameter(1,165,0)
def tts(t):
    buf.clear();evs.clear(); b=t.encode()+b'\0'; L.espeak_Synth(b,len(b),0,1,0,1,None,None); L.espeak_Synchronize()
    return np.concatenate(buf)/32768,[(t[p-1:p-1+l],a) for p,l,a in evs]
H=.01
def mfcc(x,sr):
    n=int(.025*sr);h=int(H*sr);F=1+(len(x)-n)//h; x=np.append(x[0],x[1:]-.97*x[:-1])
    fr=np.stack([x[i*h:i*h+n] for i in range(F)])*np.hamming(n); P=np.abs(np.fft.rfft(fr,1024))**2
    m=lambda f:2595*np.log10(1+f/700); pts=700*(10**(np.linspace(m(80),m(7600),42)/2595)-1); b=np.floor(1025*pts/sr).astype(int); fb=np.zeros((40,513))
    for i in range(40):
        for k in range(b[i],b[i+1]): fb[i,k]=(k-b[i])/max(1,b[i+1]-b[i])
        for k in range(b[i+1],b[i+2]): fb[i,k]=(b[i+2]-k)/max(1,b[i+2]-b[i+1])
    lg=np.log(P@fb.T+1e-7); e=lg.mean(1,keepdims=True); c=dct(lg,norm='ortho')[:,:13]; d=np.gradient(c,axis=0)
    c=(c-c.mean(0))/(c.std(0)+1e-6); d=(d-d.mean(0))/(d.std(0)+1e-6); return np.hstack([c,.7*d])
def dtw(A,B):
    D=np.sqrt(((A[:,None]-B[None])**2).sum(-1)); n,m=D.shape; S=np.full((n+1,m+1),1e18);S[0,0]=0;K=np.zeros((n+1,m+1),int)
    for i in range(1,n+1):
        for j in range(1,m+1):
            o=(S[i-1,j-1]+D[i-1,j-1]*1.0,S[i-1,j]+D[i-1,j-1]*1.15,S[i,j-1]+D[i-1,j-1]*1.15);k=int(np.argmin(o));S[i,j]=o[k];K[i,j]=k
    i,j=n,m;p={}
    while i>0 and j>0:
        p.setdefault(i-1,[]).append(j-1);k=K[i,j]
        if k==0:i-=1;j-=1
        elif k==1:i-=1
        else:j-=1
    return p,S[n,m]/(n+m)
T=["Somos efe i griega pe corp, distribuidora regional de marcas internacionales, con sede central en Huancayo, Junín.","Nuestra misión: importar y distribuir marcas de calidad, disponibles en todo el Perú.","Trabajamos directamente con las marcas y con su permiso: todo lo que recibes es original.","Exploramos marcas nuevas en otros países, siguiendo las tendencias del mundo,","y en ferias del Perú, como Expoalimentaria, Gastromaq y Gastro Drinks.","Hoy distribuimos Popping Yaqui, té con perlas de jugo, y en dos mil veintisiete llega una marca nueva.","Cada producto tiene registro sanitario, y cada venta, boleta o factura.","Abastecemos a bodegas, minimarkets y cafeterías, con precios por volumen y material publicitario.","Desde Huancayo despachamos a todas las provincias, en cajas selladas.","También nos encuentras en universidades, ferias y eventos.","Nuestra visión: ser líderes en marcas internacionales, por nuestra solidez y cobertura nacional.","Integridad, calidad, compromiso y cercanía.","efe i griega pe corp, cotiza hoy por wasap."]
CO=[2,8.5,14,19.5,24,28.5,35,40,46,50.5,54.5,60.5,64.5]
def trim(x,sr,th=.008):
    e=np.abs(x);i=np.where(e>th)[0];return x[i[0]:i[-1]],i[0]/sr
for q,t in enumerate(T):
    p=subprocess.run(["ffmpeg","-v","error","-i",f"{sys.argv[1]}/l{q}.mp3","-af","silenceremove=start_periods=1:start_threshold=-45dB,atempo=1.1,highpass=f=80","-ac","1","-ar",str(SR),"-f","s16le","-"],capture_output=True).stdout
    v,off=trim(np.frombuffer(p,np.int16)/32768,SR); s,w=tts(t); s,o2=trim(s,SR); 
    M,c=dtw(mfcc(s,SR),mfcc(v,SR)); out=[]
    for a,b in w:
        i=int(max(0,b-o2)/H); i=min(i,max(M)); out.append(f"{a}@{CO[q]+.05+off+np.median(M[i])*H:.2f}")
    # pausas reales de la voz, para comprobar
    fr=int(.02*SR);en=np.array([np.sqrt((v[k:k+fr]**2).mean()) for k in range(0,len(v)-fr,fr)]);sil=en<.012;pz=[];k=0
    while k<len(sil):
        if sil[k]:
            j=k
            while j<len(sil) and sil[j]:j+=1
            if j-k>=5:pz.append(f"{CO[q]+.05+off+k*.02:.2f}-{CO[q]+.05+off+j*.02:.2f}")
            k=j
        else:k+=1
    print(q,round(c,2),' '.join(out));print('   pausas',pz)
