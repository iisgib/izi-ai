# Code-built Blender previs of the terrace shot (primitives only), rendered with the Workbench engine.
import bpy, bmesh, math, sys
from mathutils import Vector, Quaternion

OUT = sys.argv[sys.argv.index('--') + 1]
FRAMES = sys.argv[sys.argv.index('--') + 2] if len(sys.argv) > sys.argv.index('--') + 2 else 'all'
RES = float(sys.argv[sys.argv.index('--') + 3]) if len(sys.argv) > sys.argv.index('--') + 3 else 1.0
FPS = 30
TOTAL = 298

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'BLENDER_WORKBENCH'
sc.render.resolution_x = int(1280 * RES); sc.render.resolution_y = int(960 * RES)
sc.render.image_settings.file_format = 'PNG'
sc.render.fps = FPS
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'None'
sc.view_settings.exposure = 0.75
sc.view_settings.gamma = 1.0
d = sc.display
d.render_aa = '8'
d.shading.light = 'STUDIO'
d.shading.color_type = 'MATERIAL'
d.shading.show_shadows = True
d.shading.shadow_intensity = 0.4
d.shading.show_cavity = False
d.shading.show_object_outline = False
d.shading.studio_light = 'studio.sl'
d.light_direction = (0.45, -0.55, 0.7)
world = bpy.data.worlds.new('W'); sc.world = world
world.color = (0.012, 0.012, 0.014)

mats = {}
def mat(name, rgb):
    if name not in mats:
        m = bpy.data.materials.new(name); m.diffuse_color = (*rgb, 1); mats[name] = m
    return mats[name]
def hexc(h):
    h = h.lstrip('#'); return tuple(pow(int(h[i:i+2], 16) / 255, 2.2) for i in (0, 2, 4))

RED = mat('red', hexc('#e0504a')); OCHRE = mat('ochre', hexc('#c9a24a')); BLUE = mat('blue', hexc('#2f4fd6'))
SEA = mat('sea', hexc('#3a63e0')); WHITE = mat('white', hexc('#e8e8e8')); STONE = mat('stone', hexc('#bdbdbd'))
BLACK = mat('black', hexc('#1c1c1e')); GLASSM = mat('glass', hexc('#9fd0ff')); PASTA = mat('pasta', hexc('#f0c75e'))
BOT1 = mat('bot1', hexc('#3fae6a')); BROWN = mat('brown', hexc('#7a5230')); SAUCE = mat('sauce', hexc('#d9542f'))
CHK1 = mat('chk1', hexc('#9a9aa0')); CHK2 = mat('chk2', hexc('#e6e6ea'))

def shade(o, m):
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
def box(name, loc, size, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot); o = bpy.context.object; o.name = name
    o.scale = (size[0] / 2, size[1] / 2, size[2] / 2); o.data.materials.append(m); return o
def cyl(name, loc, r, h, m, rot=(0, 0, 0), smooth=True):
    bpy.ops.mesh.primitive_cylinder_add(location=loc, radius=r, depth=h, vertices=32, rotation=rot); o = bpy.context.object; o.name = name
    if smooth: shade(o, m)
    else: o.data.materials.append(m)
    return o
def sph(name, loc, r, m, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(location=loc, radius=r, segments=32, ring_count=16); o = bpy.context.object; o.name = name
    o.scale = scale; shade(o, m); return o

def set_cyl(o, a, b):
    a, b = Vector(a), Vector(b); v = b - a; L = max(v.length, 1e-5)
    o.location = (a + b) / 2; o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(v.normalized())
    o.scale = (1, 1, L)  # depth-1 cylinder
def capsule(name, r, m):
    c = cyl(name, (0, 0, 0), r, 1.0, m); s1 = sph(name + 's1', (0, 0, 0), r, m); s2 = sph(name + 's2', (0, 0, 0), r, m)
    return (c, s1, s2)
def set_caps(c, a, b):
    set_cyl(c[0], a, b); c[1].location = a; c[2].location = b
def elbow(S, H, u, f, pole):
    S, H = Vector(S), Vector(H); v = H - S; dist = min(v.length, u + f - 1e-3); dirn = v.normalized()
    a = (u * u - f * f + dist * dist) / (2 * dist); h = math.sqrt(max(u * u - a * a, 1e-6))
    p = Vector(pole); p = (p - dirn * p.dot(dirn)).normalized()
    return S + dirn * a + p * h

# ---------- environment ----------
bm = bmesh.new(); N = 24; SZ = 1.0
for i in range(-N, N):
    for j in range(-N, N):
        v = [bm.verts.new((i * SZ, j * SZ, 0)), bm.verts.new(((i + 1) * SZ, j * SZ, 0)), bm.verts.new(((i + 1) * SZ, (j + 1) * SZ, 0)), bm.verts.new((i * SZ, (j + 1) * SZ, 0))]
        f = bm.faces.new(v); f.material_index = (i + j) % 2
me = bpy.data.meshes.new('floor'); bm.to_mesh(me); bm.free()
floor = bpy.data.objects.new('floor', me); bpy.context.collection.objects.link(floor)
me.materials.append(CHK1); me.materials.append(CHK2)
# terrace slab edge + sea
sea = box('sea', (0, 60, -0.25), (240, 110, 0.1), SEA)
slab = box('slab', (0, 3.6, -0.05), (24, 0.4, 0.1), STONE)
# balustrade: rail + posts
box('rail', (0, 3.5, 1.02), (14, 0.22, 0.12), STONE); box('base', (0, 3.5, 0.12), (14, 0.28, 0.24), STONE)
for i in range(-26, 27):
    cyl('post%d' % i, (i * 0.27, 3.5, 0.58), 0.07, 0.8, STONE)
# door frame (near camera at start)
box('door', (-1.75, -4.0, 1.15), (0.14, 0.14, 2.3), BROWN)
box('doorTop', (-0.7, -4.0, 2.3), (2.2, 0.14, 0.14), BROWN)
# table
TB = (0.0, 1.25, 0)
box('top', (0, 1.25, 0.74), (1.35, 0.9, 0.04), OCHRE)
box('cloth', (0, 1.25, 0.52), (1.38, 0.93, 0.44), OCHRE)
for sx in (-1, 1):
    for sy in (-1, 1): box('leg', (sx * 0.62, 1.25 + sy * 0.4, 0.2), (0.05, 0.05, 0.4), BROWN)
# chairs
for x in (-1.6, 1.6):
    box('chairSeat', (x, 1.3, 0.45), (0.5, 0.5, 0.08), BLUE); box('chairBack', (x, 1.58, 0.8), (0.5, 0.08, 0.7), BLUE)
# objects on table
plate = cyl('plate', (0.28, 1.0, 0.775), 0.15, 0.018, WHITE)
for k in range(22):
    a = k * 2.4; rr = 0.015 + 0.07 * ((k * 37) % 10) / 10
    cyl('pasta%d' % k, (0.28 + math.cos(a) * rr, 1.0 + math.sin(a) * rr, 0.795 + 0.012 * (k % 3)), 0.011, 0.045, PASTA, rot=(math.pi / 2 * (k % 2), 0.3 * k, a))
for k in range(5): sph('sauce%d' % k, (0.28 + math.cos(k * 1.3) * 0.045, 1.0 + math.sin(k * 1.3) * 0.045, 0.815), 0.016, SAUCE)
cyl('bottle1', (0.58, 1.45, 0.88), 0.045, 0.28, GLASSM); cyl('bottle2', (0.68, 1.5, 0.87), 0.035, 0.26, BOT1)
box('case', (-0.42, 1.0, 0.77), (0.16, 0.1, 0.03), BLACK)
box('shades', (0.02, 0.85, 0.77), (0.14, 0.05, 0.012), BLACK)
tg = cyl('tableGlassBowl', (-0.2, 0.95, 0.88), 0.04, 0.09, GLASSM); tg2 = cyl('tableGlassStem', (-0.2, 0.95, 0.80), 0.006, 0.08, GLASSM); tg3 = cyl('tableGlassFoot', (-0.2, 0.95, 0.76), 0.04, 0.006, GLASSM)

# ---------- the man (mannequin) ----------
pel = sph('pelvis', (0, 2.1, 0.55), 0.17, RED, (1.15, 0.9, 0.8))
torso = sph('torso', (0, 2.12, 0.95), 0.2, RED, (1.05, 0.75, 1.45))
neck = cyl('neck', (0, 2.12, 1.31), 0.05, 0.12, RED)
head = sph('head', (0, 2.1, 1.44), 0.105, RED, (0.92, 1.0, 1.2))
shR = sph('shR', (-0.25, 2.1, 1.2), 0.065, RED); shL = sph('shL', (0.25, 2.1, 1.2), 0.065, RED)
upR = capsule('upR', 0.045, RED); foR = capsule('foR', 0.04, RED); upL = capsule('upL', 0.045, RED); foL = capsule('foL', 0.04, RED)
thR = capsule('thR', 0.075, RED); thL = capsule('thL', 0.075, RED); shinR = capsule('shinR', 0.05, RED); shinL = capsule('shinL', 0.05, RED)
sun = box('sunglasses', (0, 1.995, 1.47), (0.15, 0.025, 0.035), BLACK)
handG = cyl('heldGlass', (0, 0, 0), 0.032, 0.14, GLASSM)
# fork + hand for the pasta close-up
fork = box('fork', (0, 0, 0), (0.012, 0.15, 0.004), STONE); forkHead = box('forkHead', (0, 0, 0), (0.05, 0.05, 0.004), STONE)
fhand = capsule('fhand', 0.022, RED); fhand2 = capsule('fhand2', 0.022, RED)

cam_d = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cam_d); bpy.context.collection.objects.link(cam); sc.camera = cam

def lerp(a, b, t): return a + (b - a) * t
def lerpv(a, b, t): return tuple(lerp(x, y, t) for x, y in zip(a, b))
def ease(t): t = max(0, min(1, t)); return t * t * (3 - 2 * t)
def look(c, loc, target, lens):
    cam_d.lens = lens; c.location = loc
    c.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

def update(t):
    # camera + shot-specific poses
    shotA, shotB, shotC = t < 4.8, 4.8 <= t < 5.8333, 5.8333 <= t < 8.3333
    tg.hide_render = tg2.hide_render = tg3.hide_render = not (t >= 8.3333)
    handG.hide_render = (t >= 5.8333)
    sun.hide_render = not (t >= 8.3333)
    for o in (fork, forkHead): o.hide_render = not shotC
    for c in (fhand, fhand2):
        for p in c: p.hide_render = not shotC
    # man poses
    S_R = Vector((-0.25, 2.1, 1.2)); S_L = Vector((0.25, 2.1, 1.2))
    lean = 0
    if t < 4.8:
        k = ease(t / 4.8)
        handR = Vector(lerpv((-0.22, 1.5, 0.86), (-0.1, 1.72, 1.1), min(1, t / 2.6)))
        if t > 2.6: handR = Vector(lerpv((-0.1, 1.72, 1.1), (0.0, 1.98, 1.37), ease((t - 2.6) / 1.5)))
        handL = Vector((0.27, 1.78, 0.66))
        tilt = 0.0 if t < 3.8 else ease((t - 3.8) / 1.0) * 0.5
        cam_loc = lerpv((-0.3, -5.2, 1.22), (0.05, -0.9, 1.2), ease(t / 4.8)); cam_tg = lerpv((0.0, 2.1, 1.08), (0.0, 2.1, 1.18), k); lens = 40
    elif shotB:
        u = (t - 4.8) / 1.0333
        handR = Vector((0.0, 1.98, 1.37 + 0.03 * u)); handL = Vector((0.27, 1.78, 0.66)); tilt = 0.5 + 0.35 * u
        cam_loc = lerpv((-0.1, 1.42, 1.5), (-0.07, 1.38, 1.5), u); cam_tg = (0.0, 2.1, 1.42); lens = 50
    elif shotC:
        u = (t - 5.8333) / 2.5
        handR = Vector((-0.1, 1.55, 0.9)); handL = Vector((0.27, 1.78, 0.66)); tilt = 0
        cam_loc = lerpv((0.2, 0.66, 1.2), (0.3, 0.72, 1.22), u); cam_tg = (0.28, 1.0, 0.78); lens = 45
    else:
        u = (t - 8.3333) / 1.6
        handR = Vector((-0.22, 1.72, 0.7)); handL = Vector(lerpv((0.3, 1.8, 0.9), (0.1, 1.92, 1.38), ease(u * 1.6))); tilt = 0
        lean = 0.12
        cam_loc = lerpv((0.12, 0.0, 1.22), (0.1, 0.1, 1.22), u); cam_tg = (0.05, 2.0, 1.14); lens = 40
    look(cam, cam_loc, cam_tg, lens)
    # arms
    eR = elbow(S_R, handR, 0.3, 0.28, (-0.6, -0.1, -0.8)); eL = elbow(S_L, handL, 0.3, 0.28, (0.9, 0.0, -0.35))
    set_caps(upR, S_R, eR); set_caps(foR, eR, handR); set_caps(upL, S_L, eL); set_caps(foL, eL, handL)
    # held glass
    handG.location = handR + Vector((0, 0.0, 0.07)); handG.rotation_euler = (-tilt * 1.1, 0, 0)
    # legs
    set_caps(thR, (-0.12, 2.05, 0.55), (-0.14, 1.62, 0.55)); set_caps(thL, (0.12, 2.05, 0.55), (0.14, 1.62, 0.55))
    set_caps(shinR, (-0.14, 1.62, 0.55), (-0.14, 1.68, 0.05)); set_caps(shinL, (0.14, 1.62, 0.55), (0.14, 1.68, 0.05))
    # fork + hand during shot C
    if shotC:
        u = (t - 5.8333) / 2.5
        sw = math.sin(u * math.pi * 3)
        tip = Vector((0.28 + 0.03 * sw, 0.96 + 0.02 * u, 0.82 + 0.02 * abs(sw)))
        fork.location = tip + Vector((-0.02, -0.07, 0.07)); fork.rotation_euler = (math.radians(35), 0, math.radians(-8))
        forkHead.location = tip; forkHead.rotation_euler = (math.radians(35), 0, 0)
        set_caps(fhand, tip + Vector((-0.02, -0.15, 0.14)), tip + Vector((-0.04, -0.35, 0.32)))
        set_caps(fhand2, tip + Vector((0.2, -0.1, 0.2)), tip + Vector((0.35, -0.3, 0.35)))

frames = range(TOTAL) if FRAMES == 'all' else [int(x) for x in FRAMES.split(',')]
for f in frames:
    update(f / FPS)
    sc.render.filepath = '%s/f_%04d.png' % (OUT, f)
    bpy.ops.render.render(write_still=True)
print('done')
