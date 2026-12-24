"""Piezas 3D de la ruleta del panel (aro con perlas, centro, sorbete y figuras) -> plataforma/public/panel/ruleta/*.webp
Uso: pip install bpy pillow && python3 escena.py [--prueba] [aro-mercado centro-dorado regalo ...]   (sin nombres, todas)
Medidas: 1 unidad = 100 del dibujo SVG de components/admin/ruleta/Disco.tsx; si cambian allá, cambian aquí."""
import bpy, math, os, sys, tempfile
from mathutils import Vector
from PIL import Image

PRUEBA = "--prueba" in sys.argv
pedidas = [a for a in sys.argv[1:] if not a.startswith("-")]
SALIDA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../plataforma/public/panel/ruleta")
os.makedirs(SALIDA, exist_ok=True)
# Los mismos colores de TEMAS en lib/ruleta.ts; "canal" es el fondo donde van las perlas
TEMAS = {
    "mercado": dict(canal="#2a1250", centro="#ffb400", perlas=["#ff7b00", "#2fc44a", "#1f9bff", "#ff2a5f"]),
    "dorado": dict(canal="#101016", centro="#e8b931", perlas=["#e8b931", "#fff1c2", "#b98512"]),
    "fiesta": dict(canal="#07394d", centro="#ffd03a", perlas=["#ff5d8f", "#ffd84d", "#4fe0c0", "#ffffff"]),
    "navidad": dict(canal="#0a3324", centro="#ffc94a", perlas=["#e23a45", "#fff6dc", "#ffd56b"]),
    # Para las temáticas de la IA: verde puro = perlas, centro y franjas; azul puro = canal. PiezaTenida.tsx los cambia por los colores de cada una
    "neutro": dict(canal="#0000ff", centro="#00ff00", perlas=["#00ff00"]),
}
PERLAS = 36

def rgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)

def material(nombre, color, metal=0., rug=.25, barniz=0., sub=0.):
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = rgb(color)
    p.inputs["Metallic"].default_value = metal
    p.inputs["Roughness"].default_value = rug
    p.inputs["Coat Weight"].default_value = barniz
    p.inputs["Coat Roughness"].default_value = .05
    if sub: p.inputs["Subsurface Weight"].default_value = sub; p.inputs["Subsurface Radius"].default_value = (.1, .06, .05)
    return m
oro = lambda: material("oro", "#f3b83a", 1, .2)

def nueva(ancho, alto, escala, muestras):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"; s.cycles.samples = 24 if PRUEBA else muestras; s.cycles.use_denoising = True
    s.render.film_transparent = True; s.view_settings.view_transform = "Standard"
    k = .5 if PRUEBA else 1
    s.render.resolution_x, s.render.resolution_y = int(ancho * k), int(alto * k)
    s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGBA"
    w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (1, .95, .88, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .65
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); s.collection.objects.link(cam); s.camera = cam
    cam.data.type = "ORTHO"; cam.data.ortho_scale = escala; cam.location = (0, 0, 30)
    return s, cam

def luz(pos, tam, fuerza, color=(1, 1, 1), a=(0, 0, 0)):
    d = bpy.data.lights.new("l", "AREA"); d.size = tam; d.energy = fuerza; d.color = color
    o = bpy.data.objects.new("l", d); bpy.context.scene.collection.objects.link(o)
    o.location = pos; o.rotation_euler = (Vector(a) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()

def pieza(mat, suave=True):
    o = bpy.context.object; o.data.materials.append(mat)
    if suave: bpy.ops.object.shade_smooth()
    return o

def torno(perfil, mat, n=256):
    """Gira un perfil (radio, altura) alrededor del eje Z"""
    v, f, m = [], [], len(perfil)
    for i in range(n):
        a = 2 * math.pi * i / n
        v += [(r * math.cos(a), r * math.sin(a), z) for r, z in perfil]
    for i in range(n):
        for j in range(m - 1):
            f.append((i * m + j, ((i + 1) % n) * m + j, ((i + 1) % n) * m + j + 1, i * m + j + 1))
    me = bpy.data.meshes.new("t"); me.from_pydata(v, [], f); me.update()
    o = bpy.data.objects.new("t", me); bpy.context.scene.collection.objects.link(o)
    me.materials.append(mat)
    for p in me.polygons: p.use_smooth = True
    return o

def labio(r0, r1, z, alto, n=14):
    """Moldura redondeada entre dos radios"""
    return [((r0 + r1) / 2 - (r1 - r0) / 2 * math.cos(math.pi * i / n), z + alto * math.sin(math.pi * i / n)) for i in range(n + 1)]

def bisel(o, ancho=.06, pasos=4):
    b = o.modifiers.new("b", "BEVEL"); b.width = ancho; b.segments = pasos; b.limit_method = "ANGLE"
    return o

def caja(pos, dim, mat, ancho=.06, giro=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos, rotation=giro); o = bpy.context.object
    o.scale = dim; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bisel(o, ancho); return pieza(mat)

def tubo(puntos, radio, mat, cerrado=False, plano=0.):
    c = bpy.data.curves.new("c", "CURVE"); c.dimensions = "3D"; c.resolution_u = 24; c.bevel_depth = radio; c.bevel_resolution = 8; c.use_fill_caps = True
    if plano: c.extrude = plano
    s = c.splines.new("BEZIER"); s.bezier_points.add(len(puntos) - 1); s.use_cyclic_u = cerrado
    for p, q in zip(s.bezier_points, puntos): p.co = q; p.handle_left_type = p.handle_right_type = "AUTO"
    o = bpy.data.objects.new("c", c); bpy.context.scene.collection.objects.link(o); c.materials.append(mat); return o

def placa(puntos, grosor, mat, ancho=.08, z=0.):
    n = len(puntos)
    me = bpy.data.meshes.new("p")
    me.from_pydata([(x, y, z) for x, y in puntos] + [(x, y, z + grosor) for x, y in puntos], [],
                   [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)])
    o = bpy.data.objects.new("p", me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat); bisel(o, ancho, 5); return o

def luces_planas():
    # Luz principal arriba a la izquierda, igual que la sombra que dibuja Disco.tsx
    luz((-7, 9, 11), 6, 1200, (1, .97, .9)); luz((9, -5, 9), 7, 420, (.75, .85, 1)); luz((0, 0, 22), 12, 450)

def aro(t):
    nueva(1500, 1500, 10, 90); luces_planas()
    o = oro()
    torno([(4.44, 0), (4.44, .02), (4.88, .02), (4.88, 0)], material("canal", t["canal"], .1, .3, .6))
    torno(labio(4.30, 4.45, 0, .12), o); torno(labio(4.86, 4.98, 0, .12), o)
    mats = [material(f"p{i}", c, 0, .16, 1, .12) for i, c in enumerate(t["perlas"])]
    for i in range(PERLAS):
        a = math.pi / 2 - 2 * math.pi * i / PERLAS; x, y = 4.655 * math.cos(a), 4.655 * math.sin(a)
        bpy.ops.mesh.primitive_torus_add(major_radius=.19, minor_radius=.022, major_segments=40, location=(x, y, .04)); pieza(o)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.18, segments=40, ring_count=24, location=(x, y, .12)); pieza(mats[i % len(mats)])

def centro(t):
    nueva(560, 560, 2.8, 90); luz((-4, 5, 6), 3.5, 330, (1, .97, .9)); luz((4, -3, 5), 4, 90, (.8, .88, 1)); luz((0, 0, 12), 7, 170)
    torno(labio(1.04, 1.34, 0, .17), oro())
    torno(labio(.99, 1.07, .02, .1), material("filo", "#6b3f0c", 1, .35))
    # Tapa casi plana para que la palabra se lea; solo el borde es curvo
    torno([(0, .2)] + [(1.02 * i / 24, .02 + .18 * (1 - (i / 24) ** 6) ** .5) for i in range(1, 25)], material("tapa", t["centro"], 0, .3, .7))

def flecha(t):
    nueva(360, 720, 4, 90); luz((-3, 4, 6), 3, 260, (1, .97, .9)); luz((4, -2, 5), 4, 90, (.8, .88, 1)); luz((0, 0, 10), 5, 110)
    # Sorbete con franjas en espiral y punta cortada en cono
    m = material("sorbete", "#ffffff", 0, .18, 1); nt = m.node_tree; p = nt.nodes["Principled BSDF"]
    geo = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(geo.outputs["Object"], sep.inputs[0])
    def op(tipo, a, b=None):
        n = nt.nodes.new("ShaderNodeMath"); n.operation = tipo
        for i, e in enumerate((a, b)):
            if e is None: continue
            if isinstance(e, (int, float)): n.inputs[i].default_value = e
            else: nt.links.new(e, n.inputs[i])
        return n.outputs[0]
    ang = op("DIVIDE", op("ARCTAN2", sep.outputs[1], sep.outputs[0]), 2 * math.pi)
    franja = op("GREATER_THAN", op("FRACT", op("ADD", op("MULTIPLY", sep.outputs[2], 1.25), ang)), .5)
    mez = nt.nodes.new("ShaderNodeMix"); mez.data_type = "RGBA"; nt.links.new(franja, mez.inputs[0])
    mez.inputs[6].default_value = (1, 1, 1, 1); mez.inputs[7].default_value = rgb(t["perlas"][0]); nt.links.new(mez.outputs[2], p.inputs["Base Color"])
    cuerpo = torno([(0, 1.5), (.42, 1.5), (.46, 1.44), (.46, -.85), (.44, -.98), (.05, -1.86), (0, -1.88)], m, 96)
    cuerpo.rotation_euler = (-math.pi / 2, 0, 0); cuerpo.location = (0, 0, .5)
    # Collar dorado: el eje donde se dobla
    o = oro()
    collar = torno([(.46 + .15 * math.sin(math.pi * i / 16), -.22 * math.cos(math.pi * i / 16)) for i in range(17)], o, 96); collar.location = (0, 1.28, .5)
    collar.rotation_euler = (math.pi / 2, 0, 0)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.3, segments=48, ring_count=24, location=(0, 1.28, 1.02)); e = pieza(material("eje", t["perlas"][-1], 0, .15, 1)); e.scale.z = .6
    bpy.ops.mesh.primitive_torus_add(major_radius=.32, minor_radius=.055, location=(0, 1.28, 1.04)); pieza(o)

def vista(escala, desde=(-3.2, -7.5, 5.2), mira=(0, 0, 0)):
    s, cam = nueva(420, 420, escala, 110)
    cam.location = Vector(mira) + Vector(desde) * 2; cam.rotation_euler = (-Vector(desde)).to_track_quat("-Z", "Y").to_euler()
    luz((-5, -5, 8), 4, 700, (1, .97, .92), mira); luz((6, -4, 3), 4, 240, (.8, .88, 1), mira); luz((0, 6, 6), 4, 380, (1, .9, .8), mira)

def regalo(_):
    vista(3.75, mira=(0, 0, 1.12))
    rojo, o = material("rojo", "#e0182d", 0, .3, .6), material("cinta", "#ffc02e", .35, .25, .7)
    caja((0, 0, .75), (1.9, 1.9, 1.5), rojo, .07); caja((0, 0, 1.62), (2.1, 2.1, .42), rojo, .07)
    caja((0, 0, .75), (.44, 1.95, 1.52), o, .02); caja((0, 0, .75), (1.95, .44, 1.52), o, .02)
    caja((0, 0, 1.62), (.44, 2.15, .47), o, .03); caja((0, 0, 1.62), (2.15, .44, .47), o, .03)
    for s in (-1, 1):
        tubo([(0, 0, 1.9), (s * .55, -.1, 2.55), (s * .98, -.1, 2.3), (s * .55, 0, 1.95)], .1, o, True, .13)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.24, location=(0, -.08, 2.02)); pieza(o)

def otra(_):
    s, cam = nueva(420, 420, 3.5, 110); cam.location = (0, -7, 20); cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    luz((-5, 5, 8), 4, 650); luz((5, -4, 6), 4, 260, (.7, .85, 1))
    m = material("flechas", "#2ec4f0", 0, .22, .9)
    for k in (0, 1):
        pts = []; ini, fin = math.radians(200 + 180 * k), math.radians(62 + 180 * k)
        ext = [(1.4 * math.cos(ini + (fin - ini) * i / 40), 1.4 * math.sin(ini + (fin - ini) * i / 40)) for i in range(41)]
        inn = [(.88 * math.cos(fin + (ini - fin) * i / 40), .88 * math.sin(fin + (ini - fin) * i / 40)) for i in range(41)]
        pu = lambda r, g: (r * math.cos(math.radians(g + 180 * k)), r * math.sin(math.radians(g + 180 * k)))
        placa((ext + [pu(1.72, 62), pu(1.2, 24), pu(.56, 62)] + inn)[::-1], .42, m, .1)

def etiqueta(_):
    s, cam = nueva(420, 420, 3.6, 110); cam.location = (-2, -7, 20); cam.rotation_euler = (-cam.location).to_track_quat("-Z", "Y").to_euler()
    luz((-5, 5, 8), 4, 650); luz((5, -4, 6), 4, 260, (.8, .88, 1))
    g = math.radians(35); r = lambda x, y: (x * math.cos(g) - y * math.sin(g), x * math.sin(g) + y * math.cos(g))
    placa([r(-1.5, 0), r(-.85, -.85), r(1.45, -.85), r(1.45, .85), r(-.85, .85)], .3, material("papel", "#e11d48", 0, .3, .7), .1)
    x, y = r(-.88, 0)
    bpy.ops.mesh.primitive_torus_add(major_radius=.2, minor_radius=.07, location=(x, y, .33)); pieza(oro())
    bpy.ops.mesh.primitive_cylinder_add(radius=.18, depth=.02, location=(x, y, .32)); pieza(material("hueco", "#3a0713", 0, .6))
    f = bpy.data.curves.new("f", "FONT"); f.body = "S/"; f.size = 1.25; f.extrude = .05; f.bevel_depth = .02; f.align_x = "CENTER"; f.align_y = "CENTER"
    f.font = bpy.data.fonts.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../intro-3d/pj800.ttf"))
    o = bpy.data.objects.new("f", f); s.collection.objects.link(o); x, y = r(.42, 0); o.location = (x, y, .33); o.rotation_euler.z = g; f.materials.append(material("letra", "#ffffff", 0, .3, .5))

def trebol(_):
    s, cam = nueva(420, 420, 3.7, 110); cam.location = (0, -7, 20); cam.rotation_euler = (-cam.location).to_track_quat("-Z", "Y").to_euler()
    luz((-5, 5, 8), 4, 600); luz((5, -4, 6), 4, 240, (.9, 1, .8))
    m = material("hoja", "#27b84a", 0, .3, .7)
    for k in range(4):
        g = math.radians(90 * k); pts = []
        for i in range(48):
            a = 2 * math.pi * i / 48; x = 16 * math.sin(a) ** 3; y = 13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)
            x, y = x * .044, (y + 17) * .044 + .06; pts.append((x * math.cos(g) - y * math.sin(g), x * math.sin(g) + y * math.cos(g) + .22))
        placa(pts[::-1], .3, m, .11)
    tubo([(0, .2, .1), (.12, -.7, .1), (.45, -1.45, .1)], .09, material("tallo", "#1a8f38", 0, .35, .5))

def arbol(_):
    vista(3.9, (-1.5, -8, 3.2), (0, 0, 1.55))
    verde, o = material("pino", "#17924a", 0, .35, .5), oro()
    torno([(0, 0), (.26, 0), (.26, .5)], material("tronco", "#7a4420", 0, .6), 48)
    for r, z, h in ((1.25, .4, 1.15), (1, 1.1, 1), (.72, 1.75, .95)):
        torno([(0, z + .06), (r - .1, z), (r, z + .06), (r - .03, z + .15), (.06, z + h), (0, z + h + .02)], verde, 64)
    bolas = [material(f"b{i}", c, 0, .15, 1) for i, c in enumerate(("#ff2a5f", "#ffc93c", "#1f9bff", "#ffffff"))]
    for j, (r, z) in enumerate(((1.12, .52), (.88, 1.2), (.62, 1.86))):
        for i in range(9):
            a = 2 * math.pi * i / 9 + j * .35
            bpy.ops.mesh.primitive_uv_sphere_add(radius=.13, location=(r * math.cos(a), r * math.sin(a), z)); pieza(bolas[(i + j) % 4])
    e = placa([((.42 if i % 2 == 0 else .18) * math.sin(math.pi * i / 5), (.42 if i % 2 == 0 else .18) * math.cos(math.pi * i / 5)) for i in range(10)][::-1], .14, o, .03)
    e.rotation_euler = (math.radians(80), 0, math.radians(-8)); e.location = (0, .05, 2.95)

TODAS = {f"{f.__name__}-{k}": (f, t) for f in (aro, centro, flecha) for k, t in TEMAS.items()}
TODAS.update({f.__name__: (f, None) for f in (regalo, otra, etiqueta, trebol, arbol)})
for n in pedidas or TODAS:
    f, t = TODAS[n]; f(t)
    png = os.path.join(tempfile.gettempdir(), f"ruleta-{n}.png")
    bpy.context.scene.render.filepath = png; bpy.ops.render.render(write_still=True)
    Image.open(png).save(os.path.join(tempfile.gettempdir() if PRUEBA else SALIDA, f"{n}.webp"), quality=95 if n.endswith("neutro") else 86, alpha_quality=95, method=6)
    print("LISTA", n, flush=True)
