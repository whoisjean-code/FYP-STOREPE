# Intro 3D de FYP CORP · uso: python3 escena.py h|v carpeta_salida inicio fin paso [escala%] [muestras]
# Solo el mundo del fondo: los productos llegan al Perú y se reparten por las regiones.
# El nombre FYP CORP con los videos adentro lo pone post.py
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
ANCHO=4.7 if V else 9.6            # ancho visible en el plano del nombre
ZG,R=(1.95,1.62) if V else (1.0,1.5)
Z_AP=1.1 if V else .2               # borde de arriba del nombre: de ahí para abajo el mundo se apaga
ZOOM,ZP=(2.6,2.35) if V else (2.35,1.42)  # acercamiento final y altura del Perú
YL=-1.9
B=.6235; n=lambda k:.2+B*k         # pulsos de la música
T_RUTAS,T_PERU,T_MARCA,T_LUZ=n(2),n(7),n(13),n(16)
rng=np.random.default_rng(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
col=sc.collection
cl=lambda x,a=0,b=1:max(a,min(b,x))
def paso(t,a,b): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
def sale(t,a,b): return 1-(1-cl((t-a)/(b-a)))**4
def mat(nombre,color,metal=0,rug=.3,emi=0,emic=None):
    m=bpy.data.materials.new(nombre); m.use_nodes=True
    p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=(*color,1); p.inputs['Metallic'].default_value=metal
    p.inputs['Roughness'].default_value=rug
    p.inputs['Emission Color'].default_value=(*(emic or color),1); p.inputs['Emission Strength'].default_value=emi
    m['p']=1
    return m
ORO=(.93,.58,.13)
m_nuc=mat('nucleo',(.003,.003,.004),0,.32); m_nuc.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.02
m_punto=mat('punto',(0,0,0),0,1,1.6,(1,.60,.16))
m_per=mat('puntoperu',(0,0,0),0,1,0,(1,.62,.20))
m_arco=mat('arco',(0,0,0),0,1,4,(1,.52,.12))
m_reg=mat('region',(0,0,0),0,1,4,(1,.72,.32))
m_cab=mat('cabeza',(0,0,0),0,1,14,(1,.86,.6))
m_pin=mat('pin',(0,0,0),0,1,8,(1,.85,.55))
m_polvo=mat('polvo',(0,0,0),0,1,2.2,(1,.68,.25))
# El mundo se apaga hacia abajo para que nada compita con el nombre
for m in (m_punto,m_per,m_arco,m_reg,m_cab):
    nt=m.node_tree; g=nt.nodes.new('ShaderNodeNewGeometry'); x=nt.nodes.new('ShaderNodeSeparateXYZ'); r=nt.nodes.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'
    r.inputs['From Min'].default_value=Z_AP-.5; r.inputs['From Max'].default_value=Z_AP+.45; r.inputs['To Min'].default_value=.05
    c=nt.nodes.new('ShaderNodeMath'); c.operation='MULTIPLY'; c.name='fuerza'
    nt.links.new(g.outputs['Position'],x.inputs[0]); nt.links.new(x.outputs['Z'],r.inputs['Value']); nt.links.new(r.outputs['Result'],c.inputs[0]); nt.links.new(c.outputs[0],nt.nodes['Principled BSDF'].inputs['Emission Strength'])
def emi(m,v):
    f=m.node_tree.nodes.get('fuerza')
    if f: f.inputs[1].default_value=v
    else: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=v
emi(m_cab,14); emi(m_reg,4)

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
# El Perú lleva puntos más finos y juntos: se ve al acercarse
borde=json.load(open(AQUI+'/peru.json')); E=40
ip=Image.new('L',(16*E,20*E)); ImageDraw.Draw(ip).polygon([((x+83)*E,(1-y)*E) for x,y in borde],fill=255); ip=np.asarray(ip)>0
def en_peru(la,lo):
    f=((1-la)*E).astype(int); c=((lo+83)*E).astype(int); d=(f>=0)&(f<20*E)&(c>=0)&(c<16*E)
    return d&ip[np.clip(f,0,20*E-1),np.clip(c,0,16*E-1)]
la0,lo0=lat[ok],lon[ok]; P=P[~en_peru(la0,lo0)]; K=len(P)
g1=[(-19+a*.62,-82+b*.62/math.cos(math.radians(10))+(a%2)*.31) for a in range(33) for b in range(24)]
g1=np.array(g1); g1=g1[en_peru(g1[:,0],g1[:,1])]; PP=np.array([ll(a,o) for a,o in g1])
up=np.array([0,0,1.]); an=np.arange(8)*math.pi/4
def discos(P,rad):
    u=np.cross(up,P); u/=np.linalg.norm(u,axis=1)[:,None]; w=np.cross(P,u)
    return (np.cos(an)[None,:,None]*u[:,None,:]+np.sin(an)[None,:,None]*w[:,None,:])*rad
def nube(nombre,P,d,m): return malla(nombre,(P[:,None,:]*R+d).reshape(-1,3),[tuple(range(k*8,k*8+8)) for k in range(len(P))],m,mundo)
disco=discos(P,.0135*R/1.42); puntos=nube('puntos',P,disco,m_punto)
nube('puntosperu',PP*1.001,discos(PP,.0066*R/1.42),m_per)
ori=rng.normal(size=(K,3)); ori/=np.linalg.norm(ori,axis=1)[:,None]; ori*=rng.uniform(1.6,4,(K,1))
ret=rng.uniform(0,.55,K)
SEDE=ll(-12.07,-75.2)   # Huancayo
PAISES=[('zh',24,121),('ko',37,127.5),('ja',36,138),('en',39,-98),('fr',47,2.5),('pt',-12,-50)]
CIUDADES=[(-12.05,-77.04),(-13.53,-71.97),(-8.11,-79.03),(-16.4,-71.54),(-5.19,-80.63),(-3.75,-73.25),(-8.38,-74.55),(-15.84,-70.02)]
def camino(a,b,alt,m=70):
    om=math.acos(float(np.clip(a@b,-1,1))); s=np.linspace(0,1,m)
    q=(np.sin((1-s)*om)[:,None]*a+np.sin(s*om)[:,None]*b)/math.sin(om)
    return q*(R*(1.004+alt*np.sin(np.pi*s)))[:,None]
arcos=[]
for k,(c,la,lo) in enumerate(PAISES):
    a=ll(la,lo); om=math.acos(float(a@SEDE)); q=camino(a,SEDE,.10+.13*om/math.pi*2)
    t0=T_RUTAS+k*B*.6
    o=tubo('arco'+c,q,.011,m_arco,mundo); h=esfera('cab'+c,.04,m_cab,mundo,2); s=esfera('pais'+c,.036,m_cab,mundo,2); s.location=a*R
    arcos.append((o,h,s,q,t0))
regiones=[]
for k,(la,lo) in enumerate(CIUDADES):
    a=ll(la,lo); q=camino(SEDE,a,.022,40); o=tubo('reg%d'%k,q,.0036,m_reg,mundo); s=esfera('ciu%d'%k,.016,m_cab,mundo,2); s.location=a*R*1.003
    regiones.append((o,s,T_PERU+.55+k*B/4))
pin=esfera('pin',.024,m_pin,mundo,2); pin.location=SEDE*R*1.004
anillo_g=[]
ax=np.cross(SEDE,up); ax/=np.linalg.norm(ax); ay=np.cross(SEDE,ax)
for k in range(2):
    a_=tubo('onda%d'%k,[ax*math.cos(x)+ay*math.sin(x) for x in np.linspace(0,2*math.pi,48,endpoint=False)],.014,m_pin,mundo,True); a_.location=SEDE*R*1.012
    anillo_g.append(a_)
# El globo gira en un solo sentido: de Asia al Perú
CEN=PchipInterpolator([0,.9,1.6,2.6,3.6,4.6,5.8,12],[95,118,140,190,250,284,284.6,284.6])

# ---------- Polvo ----------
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
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; nt=wd.node_tree; bg=nt.nodes['Background']
lp=nt.nodes.new('ShaderNodeLightPath'); mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'
mx.inputs['A'].default_value=(.035,.028,.02,1); mx.inputs['B'].default_value=(0,0,0,1)
nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs['Factor']); nt.links.new(mx.outputs['Result'],bg.inputs['Color'])

for m in (m_punto,m_per,m_arco,m_reg,m_cab,m_pin,m_polvo): m.cycles.emission_sampling='NONE'
# ---------- Cámara ----------
cam=bpy.data.cameras.new('cam'); co=obj('cam',cam); sc.camera=co; cam.sensor_fit='HORIZONTAL'; cam.sensor_width=36; cam.clip_start=.01
DIST=15.; cam.lens=36*DIST/ANCHO
sc.render.resolution_x,sc.render.resolution_y=RES; sc.render.resolution_percentage=ESC
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03
cy.use_denoising=True; cy.denoising_prefilter='FAST'; cy.denoising_quality='BALANCED'; cy.use_light_tree=False; cy.max_bounces=4; cy.diffuse_bounces=1; cy.glossy_bounces=3; cy.transmission_bounces=0; cy.sample_clamp_indirect=4; cy.caustics_reflective=False
sc.render.use_persistent_data=True; sc.view_settings.view_transform='Standard'
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.compression=15


def ver(o,x): o.hide_render=not x
def pose(t):
    # mundo: gira, y luego se acerca hasta dejar al Perú sobre el nombre
    c=float(CEN(t)); z=paso(t,T_PERU-.35,T_PERU+1.5); lat0=6-18*paso(t,T_RUTAS+1.2,T_PERU+.6)
    esc=1+(ZOOM-1)*z+.05*max(0,t-T_PERU-1)*z
    Mr=Matrix.Rotation(math.radians(lat0),4,'X')@Matrix.Rotation(-math.radians(c),4,'Z')
    centro=Vector((0,.7,ZG)); cerca=Vector((0,-1.05,ZP))-(Mr@Vector(ll(-9.6,-75.4)*R))*esc
    mundo.matrix_world=Matrix.Translation(centro.lerp(cerca,z))@Mr@Matrix.Scale(esc,4)
    e=np.clip((t-.02-ret)/1.15,0,1); e=1-(1-e)**3
    if t<2:
        q=P*R*e[:,None]+ori*(1-e[:,None]); g=(1-e)*1.6
        cg,sg=np.cos(g),np.sin(g); q=np.stack([q[:,0]*cg-q[:,1]*sg,q[:,0]*sg+q[:,1]*cg,q[:,2]],1)
    else: q=P*R
    puntos.data.vertices.foreach_set('co',(q[:,None,:]+disco).reshape(-1).astype('f4')); puntos.data.update()
    ns=paso(t,.3,1.1); nucleo.scale=(max(ns,.001),)*3; ver(nucleo,ns>.01)
    fin=paso(t,T_MARCA-.4,T_MARCA+.4)      # el mundo baja la voz cuando queda la marca
    emi(m_punto,1.7*paso(t,0,.5)*(1-.72*z)*(1-.45*fin)); emi(m_per,(.9*paso(t,.6,1.2)+.75*z)*(1-.4*fin))
    ap=paso(t,T_PERU-.25,T_PERU+.45); emi(m_arco,1.5); llegada=0
    for o,h,s,q_,t0 in arcos:
        x=paso(t,t0,t0+.95)
        ver(o,x>.004 and ap<1); o.data.bevel_factor_end=max(x,.005); o.data.bevel_factor_start=min(.995,ap)
        ver(h,0<x<1); h.location=q_[min(69,int(x*69))]
        k=paso(t,t0-.1,t0+.25)*(1-.4*paso(t,t0+.5,t0+1.1))*(1-ap); ver(s,k>.02); s.scale=(max(.01,k),)*3
        llegada=max(llegada,math.exp(-max(0,t-t0-.9)*4)*(t>t0+.9))
    ver(pin,t>T_RUTAS+.6); pin.scale=((1+.5*llegada)*(1.7-1.0*z)*paso(t,T_RUTAS+.6,T_RUTAS+1),)*3 if t>T_RUTAS+.6 else (.01,)*3
    for k,a in enumerate(anillo_g):
        f=((t*.8+k*.5)%1); on=T_RUTAS+1<t<T_LUZ; ver(a,on); a.scale=((.03+.22*f)/(1+.9*z),)*3; a.data.bevel_depth=.05*(1-f)
    for o,s,t0 in regiones:
        x=paso(t,t0,t0+.6); ver(o,x>.01); o.data.bevel_factor_end=max(x,.01)
        k=paso(t,t0+.45,t0+.75); ver(s,k>.02); s.scale=(max(k,.01),)*3
    emi(m_reg,2.6*(1-.35*fin))
    fp=paso(t,.1,1)
    for o,p,f,v in polvo:
        o.location=p+np.array([.25*math.sin(t*.7+f),0,v*t]); o.scale=(max(.001,fp*(.75+.25*math.sin(t*3+f))),)*3
    # cámara: un vaivén mínimo
    ang=.075*math.sin(t*.5-1.1)*(1-paso(t,T_MARCA-1,T_MARCA+.4)); base=Vector((math.sin(ang)*DIST,YL-math.cos(ang)*DIST,0))
    co.location=base; co.rotation_euler=(Vector((0,YL,0))-base).to_track_quat('-Z','Y').to_euler()

os.makedirs(OUT,exist_ok=True)
import time
for f in range(F0,F1,PASO):
    fn=f'{OUT}/{f:04d}.png'
    if os.path.exists(fn) and ESC==100: continue
    t0=time.time(); pose(f/FPS); sc.render.filepath=fn; bpy.ops.render.render(write_still=True); print('CUADRO',f,round(time.time()-t0,1),flush=True)
