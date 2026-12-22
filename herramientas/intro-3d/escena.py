# Intro 3D de FYP CORP · uso: python3 escena.py h|v carpeta_salida inicio fin paso [escala%] [muestras]
import bpy, sys, json, math, os
import numpy as np
from mathutils import Matrix, Vector
from PIL import Image, ImageDraw
from scipy.interpolate import PchipInterpolator
AQUI=os.path.dirname(os.path.abspath(__file__))
FMT,OUT=sys.argv[1],sys.argv[2]
F0,F1,PASO=map(int,sys.argv[3:6])
ESC=int(sys.argv[6]) if len(sys.argv)>6 else 100
SPP=int(sys.argv[7]) if len(sys.argv)>7 else 24
FPS=30
V=FMT=='v'
RES=(810,1440) if V else (1600,900)
ANCHO=4.7 if V else 9.6            # ancho visible en el plano del logo
ZG,R=(1.30,1.72) if V else (.98,1.42)
CAP,ZL=(.565,-1.42) if V else (.76,-1.36)
B=.6235; n=lambda k:.2+B*k         # pulsos de la música
T_FRASES,T_TIENDA,T_CORP,T_PUERTA=n(2),n(10),n(13),n(16)
rng=np.random.default_rng(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
col=sc.collection
cl=lambda x,a=0,b=1:max(a,min(b,x))
def paso(t,a,b): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
def sale(t,a,b): return 1-(1-cl((t-a)/(b-a)))**4
def rebote(t,a,b):
    x=cl((t-a)/(b-a)); s=1.9
    return 1+(s+1)*(x-1)**3+s*(x-1)**2

def mat(nombre,color,metal=0,rug=.3,emi=0,emic=None):
    m=bpy.data.materials.new(nombre); m.use_nodes=True
    p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=(*color,1); p.inputs['Metallic'].default_value=metal
    p.inputs['Roughness'].default_value=rug
    p.inputs['Emission Color'].default_value=(*(emic or color),1); p.inputs['Emission Strength'].default_value=emi
    m['p']=1
    return m
def emi(m,v): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=v
ORO=(.93,.58,.13)
m_oro=mat('oro',ORO,1,.17,.03)
m_orol=mat('oroletra',ORO,1,.2,.04)
m_blanco=mat('blanco',(.93,.91,.86),0,.22,.12)
m_negro=mat('negro',(.004,.004,.005),0,.16)
m_nuc=mat('nucleo',(.003,.003,.004),0,.32); m_nuc.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.05
m_toldo=mat('toldo',(.006,.005,.004),0,.5); m_toldo.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.03
m_muro=mat('muro',(.005,.005,.005),0,.3); m_muro.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.06
m_punto=mat('punto',(0,0,0),0,1,1.6,(1,.60,.16))
m_arco=mat('arco',(0,0,0),0,1,4,(1,.72,.30))
m_cab=mat('cabeza',(0,0,0),0,1,14,(1,.86,.6))
m_peru=mat('peru',(0,0,0),0,1,8,(1,.85,.55))
m_luz=mat('luzpuerta',(0,0,0),0,1,0,(1,.97,.9))
m_vent=mat('luzvent',(0,0,0),0,1,0,(1,.66,.25))
m_polvo=mat('polvo',(0,0,0),0,1,2.2,(1,.68,.25))

def obj(nombre,data,m=None,padre=None):
    o=bpy.data.objects.new(nombre,data); col.objects.link(o)
    if m: data.materials.append(m)
    if padre: o.parent=padre
    return o
def malla(nombre,v,f,m,padre=None,suave=False):
    me=bpy.data.meshes.new(nombre); me.from_pydata([tuple(x) for x in v],[],f); me.update()
    if suave: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return obj(nombre,me,m,padre)
def esfera(nombre,r,m,padre=None,sub=3):
    import bmesh
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r)
    me=bpy.data.meshes.new(nombre); bm.to_mesh(me); bm.free()
    me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return obj(nombre,me,m,padre)
def tubo(nombre,pts,r,m,padre=None,cerrado=False):
    c=bpy.data.curves.new(nombre,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=3; c.use_fill_caps=True
    if cerrado: pts=list(pts)+[pts[0]]
    s=c.splines.new('POLY'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_smooth=True
    c.bevel_factor_mapping_end='SPLINE'; c.bevel_factor_mapping_start='SPLINE'
    return obj(nombre,c,m,padre)
def caja(nombre,x0,x1,y0,y1,z0,z1,m,padre=None):
    v=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
    return malla(nombre,v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,padre)

# ---------- Mundo ----------
def ll(lat,lon,r=1):
    a,o=math.radians(lat),math.radians(lon)
    return np.array([math.cos(a)*math.sin(o),-math.cos(a)*math.cos(o),math.sin(a)])*r
W,H=1440,720
im=Image.new('L',(W,H)); d=ImageDraw.Draw(im)
for f in json.load(open(AQUI+'/land.json'))['features']:
    g=f['geometry']; ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    for p in ps:
        d.polygon([((x+180)/360*W,(90-y)/180*H) for x,y in p[0]],fill=255)
from scipy.ndimage import binary_opening
tierra=binary_opening(np.asarray(im)>0,np.ones((3,3)))
N=11000; i=np.arange(N); z=1-2*(i+.5)/N; lon=(i*137.50776405)%360-180; lat=np.degrees(np.arcsin(z))
ok=tierra[np.clip(((90-lat)/180*H).astype(int),0,H-1),np.clip(((lon+180)/360*W).astype(int),0,W-1)]&(lat>-62)
P=np.array([ll(a,o) for a,o in zip(lat[ok],lon[ok])]); K=len(P)
mundo=bpy.data.objects.new('mundo',None); col.objects.link(mundo)
nucleo=esfera('nucleo',R*.985,m_nuc,mundo,5)
# discos de 8 lados orientados hacia fuera
up=np.array([0,0,1.]); u=np.cross(up,P); u/=np.linalg.norm(u,axis=1)[:,None]; w=np.cross(P,u)
an=np.arange(8)*math.pi/4; rad=.0135*R/1.42
disco=(np.cos(an)[None,:,None]*u[:,None,:]+np.sin(an)[None,:,None]*w[:,None,:])*rad
puntos=malla('puntos',(P[:,None,:]*R+disco).reshape(-1,3),[tuple(range(k*8,k*8+8)) for k in range(K)],m_punto,mundo)
ori=rng.normal(size=(K,3)); ori/=np.linalg.norm(ori,axis=1)[:,None]; ori*=rng.uniform(2.2,6.5,(K,1))
ret=rng.uniform(0,.55,K)
PERU=ll(-10,-75.5)
PAISES=[('zh',24,121),('ko',37,127.5),('ja',36,138),('en',39,-98),('fr',47,2.5),('pt',-12,-50)]
arcos=[]
def camino(a,b,alt,m=70):
    om=math.acos(float(np.clip(a@b,-1,1))); s=np.linspace(0,1,m)
    q=(np.sin((1-s)*om)[:,None]*a+np.sin(s*om)[:,None]*b)/math.sin(om)
    return q*(R*(1.004+alt*np.sin(np.pi*s)))[:,None]
PASO_F=(T_TIENDA-T_FRASES)/6
for k,(c,la,lo) in enumerate(PAISES):
    a=ll(la,lo); om=math.acos(float(a@PERU)); q=camino(a,PERU,.10+.13*om/math.pi*2)
    t0=T_FRASES+k*PASO_F
    o=tubo('arco'+c,q,.011,m_arco,mundo); h=esfera('cab'+c,.045,m_cab,mundo,2); s=esfera('pais'+c,.04,m_cab,mundo,2); s.location=a*R
    arcos.append((o,h,s,q,t0))
pin=esfera('pin',.05,m_peru,mundo,2); pin.location=PERU*R*1.005
anillo_g=[]
ax=np.cross(PERU,up); ax/=np.linalg.norm(ax); ay=np.cross(PERU,ax)
for k in range(2):
    a_=tubo('onda%d'%k,[ax*math.cos(x)+ay*math.sin(x) for x in np.linspace(0,2*math.pi,48,endpoint=False)],.012,m_peru,mundo,True); a_.location=PERU*R*1.02
    anillo_g.append(a_)
CEN=PchipInterpolator([0,1.45,2.28,3.1,3.94,4.77,5.6,6.44,8.3,12],[70,128,142,166,242,322,308,289,286,291])

# ---------- Tienda del logo (trazada sobre el ícono, 512 px) ----------
tienda=bpy.data.objects.new('tienda',None); col.objects.link(tienda)
S=(2.35 if V else 2.0)/332
def px(x,y,prof=0): return np.array([(x-256)*S,prof,(258-y)*S])
def rrect(x0,y0,x1,y1,r,prof=0,m=8):
    o=[]
    for cx,cy,a0 in((x1-r,y0+r,-90),(x1-r,y1-r,0),(x0+r,y1-r,90),(x0+r,y0+r,180)):
        for a in np.linspace(a0,a0+90,m): o.append(px(cx+r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a)),prof))
    return o
G=4.6*S; VUELO=-.26
fest=[]; nf=11; an_=(422-90)/nf
for k in range(nf):
    cx=90+an_*(k+.5)
    for a in np.linspace(180,0,10): fest.append(px(cx+an_/2*math.cos(math.radians(a)),212+13*math.sin(math.radians(a)),VUELO))
trazos=[ # (puntos, cerrado, retardo)
 ([px(125,222,0),px(125,390),px(389,390),px(389,222)],0,0),
 (rrect(160,257,238,327,5),1,.18),
 ([px(274,390),px(274,257),px(356,257),px(356,390)],0,.26),
 (rrect(119,106,385,141,17,-.03),1,.42),
 ([px(136,141,-.03),px(90,212,VUELO)]+fest+[px(422,212,VUELO),px(368,141,-.03)],0,.55),
]
def denso(p,cerr):
    p=list(p)+([p[0]] if cerr else []); o=[]
    for a,b in zip(p,p[1:]):
        m=max(1,int(np.linalg.norm(b-a)/.03)); o+= [a+(b-a)*k/m for k in range(m)]
    return o+[p[-1]]
tubos=[(tubo('t%d'%k,denso(p,c),G,m_oro,tienda),r) for k,(p,c,r) in enumerate(trazos)]
# paredes negras con hueco de puerta y ventana
X=lambda x:(x-256)*S; Zp=lambda y:(258-y)*S
muros=bpy.data.objects.new('muros',None); col.objects.link(muros); muros.parent=tienda
for k,(a,b,c_,e) in enumerate([(125,160,150,390),(238,274,150,390),(356,389,150,390),(160,238,150,257),(160,238,327,390),(274,356,150,257)]):
    caja('m%d'%k,X(a),X(b),.0,.05,Zp(e),Zp(c_),m_muro,muros)
caja('lateral1',X(125)-.004,X(129),0,.9,Zp(390),Zp(150),m_muro,muros); caja('lateral2',X(385),X(389)+.004,0,.9,Zp(390),Zp(150),m_muro,muros)
toldo=malla('toldo',[px(136,136,-.02),px(368,136,-.02),px(420,216,VUELO+.01),px(92,216,VUELO+.01)],[(0,1,2,3)],m_toldo,muros)
caja('techo',X(122),X(382),-.02,.05,Zp(138),Zp(109),m_muro,muros)
fondo=caja('fondo',X(125),X(389),.88,.9,Zp(390),Zp(150),m_luz,muros)
caja('piso',X(125),X(389),.012,.88,Zp(390),Zp(387),m_luz,muros)
vid=caja('vid',X(160),X(238),.03,.045,Zp(327),Zp(257),m_vent,muros)
# estante con productos a contraluz
for k,(x_,w_,h_) in enumerate([(166,9,20),(178,7,13),(188,12,17),(203,8,24),(214,7,15),(224,10,20)]):
    caja('prod%d'%k,X(x_),X(x_+w_),.0,.02,Zp(296),Zp(296-h_),m_muro,muros); caja('prodb%d'%k,X(x_+3),X(x_+3+w_*.8),.0,.02,Zp(325),Zp(325-h_*.8),m_muro,muros)
caja('repisa',X(160),X(238),.0,.02,Zp(299),Zp(296),m_muro,muros)
puerta=bpy.data.objects.new('puerta',None); col.objects.link(puerta); puerta.parent=tienda; puerta.location=(X(279),0,0)
def dp(pts): return [p-np.array([X(279),0,0]) for p in pts]
hoja=caja('hoja',0,X(351)-X(279),.0,.03,Zp(388),Zp(261),m_muro,puerta)
tubos.append((tubo('pv',denso(dp(rrect(292,270,338,325,4,-.005)),1),G*.85,m_oro,puerta),.7))
vp=caja('vidrio',X(294)-X(279),X(336)-X(279),-.006,0,Zp(323),Zp(272),m_vent,puerta)
pomo=esfera('pomo',6*S,m_oro,puerta,3); pomo.location=(X(334)-X(279),-.02,Zp(344))
halo=bpy.data.lights.new('halo','POINT'); halo.color=(1,.95,.85); halo.shadow_soft_size=.15; ha=obj('halo',halo,None,tienda); ha.location=(X(315),-.25,Zp(330))

# ---------- Letras ----------
fu=bpy.data.fonts.load(AQUI+'/pj800.ttf')
from fontTools.ttLib import TTFont
ft=TTFont(AQUI+'/pj800.ttf'); cm=ft.getBestCmap(); em=ft['head'].unitsPerEm; caph=ft['OS/2'].sCapHeight or .7*em
tam=CAP/(caph/em)
def letra(ch,m):
    c=bpy.data.curves.new('L'+ch,'FONT'); c.body=ch; c.font=fu; c.size=tam; c.extrude=.09; c.bevel_depth=.014; c.bevel_resolution=3; c.resolution_u=16; c.offset=-.008
    o=obj('L'+ch,c,m); bpy.context.view_layer.update()
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
    xs=[v.co.x for v in me.vertices]; cx=(min(xs)+max(xs))/2
    me.transform(Matrix.Translation((-cx,-CAP/2,0))); me.transform(Matrix.Rotation(math.pi/2,4,'X'))
    return obj('L'+ch,me),cx
def degradado(m):
    # mismo degradado dorado de la web (--gold-grad), en diagonal
    nt=m.node_tree; g=nt.nodes.new('ShaderNodeNewGeometry'); d=nt.nodes.new('ShaderNodeVectorMath'); d.operation='DOT_PRODUCT'; d.inputs[1].default_value=(.42,0,-.30)
    a=nt.nodes.new('ShaderNodeMath'); a.operation='FRACT'; b=nt.nodes.new('ShaderNodeValToRGB'); e=b.color_ramp.elements
    lin=lambda h:tuple((int(h[i:i+2],16)/255)**2.2 for i in(0,2,4))+(1,)
    e[0].color=lin('A87E1E'); e[1].color=lin('A87E1E')
    for p,h in((.35,'E0B63A'),(.52,'FFE9A6'),(.72,'D6A836')): e.new(p).color=lin(h)
    nt.links.new(g.outputs['Position'],d.inputs[0]); nt.links.new(d.outputs['Value'],a.inputs[0]); nt.links.new(a.outputs[0],b.inputs[0])
    p=nt.nodes['Principled BSDF']; nt.links.new(b.outputs[0],p.inputs['Emission Color']); nt.links.new(b.outputs[0],p.inputs['Base Color']); p.inputs['Emission Strength'].default_value=.42
degradado(m_orol)
def palabra(t,m):
    x=0; o=[]
    for ch in t:
        l,cx=letra(ch,m); o.append((l,x+cx)); x+=ft['hmtx'][cm[ord(ch)]][0]/em*tam-.05*tam
    return o,x
L1,w1=palabra('FYP',m_blanco); L2,w2=palabra('CORP',m_orol); esp=.2*tam; WT=w1+esp+w2
ZC=ZL+CAP/2; YL=-1.6

# ---------- Estallido de perlas, onda y polvo ----------
perlas=[]
for k in range(110):
    o=esfera('perla%d'%k,rng.uniform(.018,.062),m_oro if k%4 else m_blanco,None,2)
    a=rng.uniform(0,2*math.pi); v=rng.uniform(1.6,5.2)
    perlas.append((o,np.array([math.cos(a)*v,rng.uniform(-3.4,1.2),math.sin(a)*v+1.5])))
onda=tubo('onda',[(math.cos(x),0,math.sin(x)) for x in np.linspace(0,2*math.pi,120,endpoint=False)],.012,m_cab,None,True)
polvo=[]
for k in range(90):
    o=esfera('polvo%d'%k,rng.uniform(.006,.016),m_polvo,None,1)
    polvo.append((o,np.array([rng.uniform(-.62,.62)*ANCHO,rng.uniform(-3.5,3),rng.uniform(-4.5,4.5) if V else rng.uniform(-3.2,3.2)]),rng.uniform(0,6.3),rng.uniform(.05,.16)))

# ---------- Luces: paneles que solo ven los reflejos ----------
def panel(nombre,loc,sx,sy,fuerza,color=(1,1,1),mira=(0,-1,0)):
    m=mat(nombre,(0,0,0),0,1,fuerza,color); o=malla(nombre,[(-sx,-sy,0),(sx,-sy,0),(sx,sy,0),(-sx,sy,0)],[(0,1,2,3)],m)
    o.location=loc; o.rotation_euler=(Vector(mira)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; o.visible_shadow=False
    return o,m
panel('arriba',(0,-4,7),5,1.6,5,(1,.95,.86))
panel('izq',(-8,-6,1.5),.9,4,7,(1,.93,.82)); panel('der',(8,-5,0),.7,4,5,(1,.82,.55))
panel('frente',(-1.5,-19,3.5),6,3.2,.95,(1,.9,.72)); panel('frente2',(3,-19,-3.5),5,2,.35,(1,.75,.4))
panel('abajo',(0,-6,-6),5,.8,1.6,(1,.7,.35))
barrido,_=panel('barrido',(-9,-7,0),.45,5,16,(1,.97,.9))
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; nt=wd.node_tree; bg=nt.nodes['Background']
lp=nt.nodes.new('ShaderNodeLightPath'); mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'
mx.inputs['A'].default_value=(.035,.028,.02,1); mx.inputs['B'].default_value=(0,0,0,1)
nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs['Factor']); nt.links.new(mx.outputs['Result'],bg.inputs['Color'])

for m in (m_punto,m_arco,m_cab,m_peru,m_polvo,m_oro,m_orol,m_blanco,m_negro): m.cycles.emission_sampling='NONE'
# ---------- Cámara ----------
cam=bpy.data.cameras.new('cam'); co=obj('cam',cam); sc.camera=co; cam.sensor_fit='HORIZONTAL'; cam.sensor_width=36; cam.clip_start=.01
DIST=15.; cam.lens=36*DIST/ANCHO
sc.render.resolution_x,sc.render.resolution_y=RES; sc.render.resolution_percentage=ESC
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03
cy.use_denoising=True; cy.denoising_prefilter='FAST'; cy.denoising_quality='BALANCED'; cy.use_light_tree=False; cy.max_bounces=4; cy.diffuse_bounces=1; cy.glossy_bounces=3; cy.transmission_bounces=0; cy.sample_clamp_indirect=4; cy.caustics_reflective=False
sc.render.use_persistent_data=True; sc.view_settings.view_transform='Standard'
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.compression=15

BOCA=Vector((0,-1.75,ZG+(.05 if V else 0)))   # sitio final de la tienda
def ver(o,x): o.hide_render=not x
def pose(t):
    # mundo
    c=float(CEN(t)); lat0=4 if t<6 else 4-10*paso(t,6,7.4)
    M=Matrix.Rotation(math.radians(lat0),4,'X')@Matrix.Rotation(-math.radians(c),4,'Z')
    esc=1+.24*sale(t,T_TIENDA+.1,T_TIENDA+1.4)+.035*math.exp(-max(0,t-T_TIENDA)*4)*(t>=T_TIENDA)
    mundo.matrix_world=Matrix.Translation((0,.6+.6*paso(t,T_TIENDA,T_TIENDA+.9)+(1.3 if V else 0)*paso(t,T_PUERTA-.5,T_PUERTA),ZG))@M@Matrix.Scale(esc,4)
    e=np.clip((t-.05-ret)/1.15,0,1); e=1-(1-e)**3
    if t<2:
        q=P*R*e[:,None]+ori*(1-e[:,None]); g=(1-e)*4
        cg,sg=np.cos(g),np.sin(g); q=np.stack([q[:,0]*cg-q[:,1]*sg,q[:,0]*sg+q[:,1]*cg,q[:,2]],1)
    else: q=P*R
    puntos.data.vertices.foreach_set('co',(q[:,None,:]+disco).reshape(-1).astype('f4')); puntos.data.update()
    ns=paso(t,.5,1.3); nucleo.scale=(max(ns,.001),)*3; ver(nucleo,ns>.01)
    emi(m_punto,1.7*paso(t,0,.5)*(1-.62*paso(t,T_TIENDA,T_TIENDA+1)))
    emi(m_arco,3.2*(1-.75*paso(t,T_TIENDA,T_TIENDA+1)))
    llegada=0
    for o,h,s,q_,t0 in arcos:
        x=cl((t-t0)/.72); x=x*x*(3-2*x)
        ver(o,x>.004); o.data.bevel_factor_end=max(x,.005); o.data.bevel_factor_start=min(.995,paso(t,T_TIENDA-.3,T_TIENDA+.3))
        if t>T_TIENDA+.3: ver(o,False)
        ver(h,0<x<1); h.location=q_[min(69,int(x*69))]
        k=rebote(t,t0,t0+.3); ver(s,t>t0 and t<T_TIENDA+.6); s.scale=(max(.01,k*(1-.5*paso(t,t0+.5,t0+1.1))),)*3
        llegada=max(llegada,math.exp(-max(0,t-t0-.68)*5)*(t>t0+.68))
    ver(pin,T_FRASES+.6<t<T_TIENDA+1); pin.scale=(1+1.1*llegada,)*3
    for k,a in enumerate(anillo_g):
        f=((t*1.2+k*.5)%1); ver(a,T_FRASES+.6<t<T_TIENDA+.4); a.scale=(.04+.26*f,)*3
    # tienda: nace en Perú y se dibuja en oro
    ver_t=t>=T_TIENDA-.05
    for o in [x[0] for x in tubos]+list(muros.children)+[hoja,pomo,ha,vp]: ver(o,ver_t)
    if ver_t:
        a=sale(t,T_TIENDA-.05,T_TIENDA+.75)
        pw=mundo.matrix_world@Vector(PERU*R)
        tienda.location=pw.lerp(BOCA,a)
        s=max(.02,rebote(t,T_TIENDA-.05,T_TIENDA+.8)); tienda.scale=(s,)*3
        giro=-1.5*(1-sale(t,T_TIENDA-.05,T_TIENDA+1.5))+.05*math.sin((t-T_TIENDA)*1.1)*(1-paso(t,T_PUERTA-.4,T_PUERTA+.2))
        tienda.rotation_euler=(0,0,giro)
        for o,r in tubos:
            x=paso(t,T_TIENDA+.05+r*.9,T_TIENDA+.75+r*.9); o.data.bevel_factor_end=max(x,.002); ver(o,x>.004)
        pz=rebote(t,T_TIENDA+1.35,T_TIENDA+1.6); ver(pomo,pz>.01); pomo.scale=(max(pz,.01),)*3
        enc=paso(t,T_CORP-.05,T_CORP+.12); emi(m_vent,enc*(1.5+.9*math.exp(-max(0,t-T_CORP)*3)))
        ab=paso(t,T_PUERTA-.35,T_PUERTA+.5); puerta.rotation_euler=(0,0,-1.85*ab)
        lz=paso(t,T_PUERTA-.4,T_PUERTA+.3); emi(m_luz,.0+5*lz); halo.energy=45*lz
    # letras
    un=sale(t,T_CORP-.32,T_CORP+.28)
    x0=-w1/2*(1-un)+(-WT/2)*un
    for k,(o,x) in enumerate(L1):
        ti=n(.5)+k*B/2; a=sale(t,ti-.1,ti+.55); r=rebote(t,ti-.1,ti+.55); ver(o,t>ti-.1)
        o.location=(x0+x,YL-7*(1-a),ZC+.35*(1-a)); o.rotation_euler=(1.1*(1-r),0,-2.6*(1-r)); g=math.exp(-abs(t-T_CORP)*7)*.07; o.scale=(1+g,)*3
    for k,(o,x) in enumerate(L2):
        ti=T_CORP-.12+k*.075; a=sale(t,ti-.12,ti+.42); r=rebote(t,ti-.12,ti+.5); ver(o,t>ti-.12)
        o.location=(x0+w1+esp+x+2.2*(1-a),YL-5*(1-a),ZC); o.rotation_euler=(0,0,3.1*(1-r))
    # estallido
    tb=t-T_CORP
    for o,v in perlas:
        ver(o,0<tb<1.9)
        if 0<tb<1.9:
            fr=(1-math.exp(-1.9*tb))/1.9; p=np.array(BOCA)+np.array([0,-.2,0])+v*fr+np.array([0,0,-1.5*tb*tb]); o.location=p; o.scale=(cl((1.9-tb)/.6),)*3
    ver(onda,0<tb<.8); onda.location=(0,-1.2,ZG); ro=.4+6.5*sale(t,T_CORP,T_CORP+1); onda.scale=(ro,)*3; onda.data.bevel_depth=.016*(1-cl(tb/.8))/ro+1e-5
    fp=paso(t,.1,1)*(1-paso(t,T_PUERTA,T_PUERTA+.5))
    for o,p,f,v in polvo:
        o.location=p+np.array([.25*math.sin(t*.7+f),0,v*t]); o.scale=(max(.001,fp*(.75+.25*math.sin(t*3+f))),)*3
    # barrido de luz sobre las letras
    xb=-9+18*paso(t,T_CORP+.35,T_CORP+1.5); 
    if t<T_CORP: xb=-9+18*paso(t,1.2,2.4)
    barrido.location=(xb,-7,0); barrido.rotation_euler=(Vector((0,-1,-1))-Vector((xb,-7,0))).to_track_quat('-Z','Y').to_euler()
    # cámara: respira y al final entra por la puerta
    ang=.10*math.sin(t*.55-.6)*(1-paso(t,T_PUERTA-.7,T_PUERTA+.1)); dist=DIST*(1-.13*(1-sale(t,0,2.2)))-.25*paso(t,2.5,9.5)
    base=Vector((math.sin(ang)*dist,YL-math.cos(ang)*dist,.0)); mira=Vector((0,YL,0))
    x_=max(0,(t-T_PUERTA)/.9); d=1-.022**(x_**1.45)
    pu=Vector((X(315),BOCA.y,BOCA.z+Zp(325)))
    cxz=paso(t,T_PUERTA-.1,T_PUERTA+.72)
    pos=base.lerp(Vector((pu.x,pu.y+.45,pu.z)),d); pos.x=base.x+(pu.x-base.x)*max(d,cxz*.9); pos.z=base.z+(pu.z-base.z)*max(d,cxz*.9)
    obje=mira.lerp(Vector((pu.x,pu.y+1.5,pu.z)),cxz)
    co.location=pos; co.rotation_euler=(obje-pos).to_track_quat('-Z','Y').to_euler()

os.makedirs(OUT,exist_ok=True)
import time
for f in range(F0,F1,PASO):
    fn=f'{OUT}/{f:04d}.png'
    if os.path.exists(fn) and ESC==100: continue
    t0=time.time(); pose(f/FPS); sc.render.filepath=fn; bpy.ops.render.render(write_still=True); print('CUADRO',f,round(time.time()-t0,1),flush=True)
