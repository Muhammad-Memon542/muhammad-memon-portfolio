"""Low-poly sailboat for muhammadmemon.ca, modelled with Blender's Python API (bpy).

Geometry is built directly in three.js space (x = starboard, y = up, z = forward), so the
export needs no axis conversion. Every part is tagged with one of the site's shared
palette materials; export.py turns the result into a compact JS module.

Footprint matches the old boat: transom z = -1.9, stem z = 2.75, beam ~2.44, deck ~0.92,
mast at z = 0.45. The coachroof stays below y = 1.85 so the boom (y = 2.02) clears it.
"""

import math
import sys

import bpy  # noqa: I001  (bpy must load before bmesh)
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))
from export import export_parts  # noqa: E402

bpy.ops.wm.read_factory_settings(use_empty=True)
PARTS = []  # (material, bmesh)


def add(mat, bm):
    PARTS.append((mat, bm))


# ----------------------------------------------------------------- hull lines
Z_STERN, Z_BOW = -1.9, 2.75


def half_beam(z):
    if z <= 0.2:
        t = (0.2 - z) / 2.1
        return 0.97 + (1.22 - 0.97) * (1 - t * t)
    t = (z - 0.2) / (Z_BOW - 0.2)
    return 1.22 * math.sqrt(max(0.0, 1 - t ** 2.2))


def sheer(z):
    fwd = max(0.0, z) / Z_BOW
    aft = max(0.0, -0.6 - z) / 1.3
    return 0.92 + 0.26 * fwd ** 2 + 0.05 * aft ** 2


def keel(z):
    if z > 0.6:
        t = (z - 0.6) / (Z_BOW - 0.6)
        return -0.3 + 0.95 * t ** 1.8
    if z < -0.9:
        t = (-0.9 - z) / 1.0
        return -0.3 + 0.28 * t ** 2
    return -0.3


def section(z):
    """Closed loop for one station: starboard gunwale -> keel -> port gunwale -> deck crown."""
    b, s, k = max(half_beam(z), 0.015), sheer(z), keel(z)
    h = s - k
    side = [(1.0, 1.0), (0.985, 0.72), (0.93, 0.47), (0.78, 0.24), (0.5, 0.08), (0.2, 0.015)]
    stbd = [(b * u, k + h * v) for u, v in side]
    loop = stbd + [(0.0, k)] + [(-x, y) for x, y in reversed(stbd)]
    loop.append((0.0, s + 0.035 * min(1.0, b / 1.0)))  # deck crown
    return [(x, y, z) for x, y in loop]


def loft(stations):
    bm = bmesh.new()
    rings = [[bm.verts.new(p) for p in section(z)] for z in stations]
    n = len(rings[0])
    for a, b in zip(rings, rings[1:]):
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.faces.new(list(reversed(rings[0])))  # transom
    bm.faces.new(rings[-1])  # stem
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


stations = [Z_STERN + (Z_BOW - Z_STERN) * (i / 15) ** 0.92 for i in range(16)]
hull_bm = loft(stations)

# Blender object so we can use the exact boolean for the cockpit well.
def to_obj(bm, name):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob


hull = to_obj(hull_bm, "hull")
bpy.ops.mesh.primitive_cube_add(size=1)
cut = bpy.context.active_object
cut.scale = (0.98, 1.0, 0.8)
cut.location = (0.0, 0.62 + 0.5, -1.42)  # floor at y 0.62, spans z -1.82 .. -1.02
bpy.context.view_layer.objects.active = hull
mod = hull.modifiers.new("cockpit", "BOOLEAN")
mod.operation, mod.object, mod.solver = "DIFFERENCE", cut, "EXACT"
bpy.ops.object.modifier_apply(modifier="cockpit")
bpy.data.objects.remove(cut)

bm = bmesh.new()
bm.from_mesh(hull.data)
for y in (0.2, 0.3):  # antifouling / boot-stripe bands (above the mean waterline, so they show)
    geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
    bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0, y, 0), plane_no=(0, 1, 0))
bmesh.ops.triangulate(bm, faces=bm.faces)

hull_parts = {"navy": bmesh.new(), "red": bmesh.new(), "cream": bmesh.new(), "wood": bmesh.new(), "woodDark": bmesh.new()}


def copy_face(dst, f):
    dst.faces.new([dst.verts.new(v.co) for v in f.verts])


for f in bm.faces:
    c, n = f.calc_center_median(), f.normal
    in_pit = abs(c.x) < 0.5 and -1.83 < c.z < -1.01 and 0.6 < c.y < 0.99
    if in_pit:
        mat = "woodDark" if n.y > 0.7 else "cream"
    elif n.y > 0.55 and c.y > 0.7:
        mat = "wood"
    elif c.z < Z_STERN + 0.01 and abs(n.z) > 0.9:
        mat = "navy"  # transom
    elif c.y < 0.2:
        mat = "red"
    elif c.y < 0.3:
        mat = "cream"
    else:
        mat = "navy"
    copy_face(hull_parts[mat], f)
for mat, part in hull_parts.items():
    add(mat, part)


# ----------------------------------------------------------------- helpers
def box(mat, cx, cy, cz, sx, sy, sz, rot=None, bevel=0.0):
    bmb = bmesh.new()
    bmesh.ops.create_cube(bmb, size=1.0)
    bmesh.ops.scale(bmb, vec=(sx, sy, sz), verts=bmb.verts)
    if bevel:
        bmesh.ops.bevel(bmb, geom=bmb.edges[:], offset=bevel, segments=1, affect="EDGES")
    if rot:
        bmesh.ops.rotate(bmb, verts=bmb.verts, cent=(0, 0, 0), matrix=rot)
    bmesh.ops.translate(bmb, vec=(cx, cy, cz), verts=bmb.verts)
    add(mat, bmb)
    return bmb


def tube(mat, a, b, r=0.025, seg=5):
    a, b = Vector(a), Vector(b)
    bmt = bmesh.new()
    bmesh.ops.create_cone(bmt, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=(b - a).length)
    q = Vector((0, 0, 1)).rotation_difference((b - a).normalized())
    bmesh.ops.rotate(bmt, verts=bmt.verts, cent=(0, 0, 0), matrix=q.to_matrix())
    bmesh.ops.translate(bmt, vec=(a + b) / 2, verts=bmt.verts)
    add(mat, bmt)


# ----------------------------------------------------------------- coachroof cabin
def cabin():
    z0, z1 = -0.98, 0.62           # aft / front faces
    y0, y1 = 0.86, 1.6             # deck seat (buried) / roof edge
    w_aft, w_fwd, tumble = 0.66, 0.5, 0.86
    pts = []
    for z, w in ((z0, w_aft), (z1, w_fwd)):
        rake = 0.0 if z == z0 else -0.22  # raked front
        pts.append([(-w, y0, z), (w, y0, z), (w * tumble, y1, z + rake), (-w * tumble, y1, z + rake)])
    bmc = bmesh.new()
    a = [bmc.verts.new(p) for p in pts[0]]
    b = [bmc.verts.new(p) for p in pts[1]]
    bmc.faces.new(list(reversed(a)))
    bmc.faces.new(b)
    for i in range(4):
        j = (i + 1) % 4
        bmc.faces.new((a[i], a[j], b[j], b[i]))
    bmesh.ops.recalc_face_normals(bmc, faces=bmc.faces)
    bmesh.ops.bevel(bmc, geom=[e for e in bmc.edges if all(v.co.y > 1.2 for v in e.verts)], offset=0.05, segments=1, affect="EDGES")
    add("cream", bmc)
    # cambered roof slab, slightly overhanging
    roof = bmesh.new()
    zs = (z0 - 0.06, z1 - 0.22 + 0.08)
    prof = [(-0.62, 0.0), (-0.3, 0.05), (0.3, 0.05), (0.62, 0.0)]
    top, bot = [], []
    for z in zs:
        top.append([roof.verts.new((x, y1 + 0.07 + dy, z)) for x, dy in prof])
        bot.append([roof.verts.new((x, y1 + dy * 0.5, z)) for x, dy in prof])
    for k in range(3):
        roof.faces.new((top[0][k], top[0][k + 1], top[1][k + 1], top[1][k]))
        roof.faces.new((bot[0][k + 1], bot[0][k], bot[1][k], bot[1][k + 1]))
    for zi in (0, 1):
        ring = top[zi] + list(reversed(bot[zi]))
        roof.faces.new(ring if zi else list(reversed(ring)))
    for side in (0, 3):
        roof.faces.new((top[0][side], top[1][side], bot[1][side], bot[0][side]))
    bmesh.ops.recalc_face_normals(roof, faces=roof.faces)
    add("yellow", roof)
    # side windows (two per side) and a forward hatch
    for s in (-1, 1):
        for zc, ln in ((-0.52, 0.42), (0.08, 0.36)):
            wx = s * (w_aft + (w_fwd - w_aft) * (zc - z0) / (z1 - z0)) * 0.93 + s * 0.02
            box("window", wx, 1.27, zc, 0.03, 0.17, ln, rot=Matrix.Rotation(s * -0.16, 3, "Z"))
    box("window", 0.0, 1.3, z1 - 0.12, 0.62, 0.16, 0.03, rot=Matrix.Rotation(0.3, 3, "X"))
    box("woodDark", 0.0, y1 + 0.13, -0.35, 0.5, 0.05, 0.46, bevel=0.015)  # sliding hatch
    # companionway doors on the aft face, facing the chase camera
    box("woodDark", 0.0, 1.17, z0 - 0.015, 0.42, 0.52, 0.03)


cabin()

# ----------------------------------------------------------------- cockpit, rudder, tiller
for s in (-1, 1):
    box("wood", s * 0.36, 0.76, -1.42, 0.24, 0.06, 0.74)  # benches
box("navy", 0.0, 0.3, -2.06, 0.07, 0.95, 0.36, bevel=0.02)  # transom-hung rudder
tube("woodDark", (0, 1.0, -2.1), (0, 1.12, -1.22), r=0.035)  # tiller
box("woodDark", 0, 1.0, -2.08, 0.1, 0.12, 0.12)

# ----------------------------------------------------------------- deck hardware
def gunwale(z):
    return half_beam(z) - 0.06, sheer(z)


# toe rails along the sheer (wood strips)
zs = [Z_STERN + 0.05 + (Z_BOW - 0.25 - Z_STERN) * i / 11 for i in range(12)]
for s in (-1, 1):
    for za, zb in zip(zs, zs[1:]):
        (xa, ya), (xb, yb) = gunwale(za), gunwale(zb)
        tube("woodDark", (s * xa, ya + 0.03, za), (s * xb, yb + 0.03, zb), r=0.035, seg=4)

# cove stripe: a thin cream line just under the sheer, the classic yacht detail
for s in (-1, 1):
    for za, zb in zip(zs, zs[1:]):
        pa = (s * (half_beam(za) + 0.004), sheer(za) - 0.11, za)
        pb = (s * (half_beam(zb) + 0.004), sheer(zb) - 0.11, zb)
        tube("cream", pa, pb, r=0.022, seg=4)

# stanchions + one lifeline each side, bow pulpit
posts = [-1.7, -0.9, -0.1, 0.7, 1.5]
for s in (-1, 1):
    tops = []
    for z in posts:
        x, y = gunwale(z)
        x -= 0.04
        tube("metal", (s * x, y, z), (s * x * 0.98, y + 0.5, z), r=0.022)
        tops.append((s * x * 0.98, y + 0.5, z))
    for a, b in zip(tops, tops[1:]):
        tube("metal", a, b, r=0.014, seg=4)
    xb, yb = gunwale(2.25)
    tube("metal", (s * xb, yb, 2.25), (s * xb * 0.9, yb + 0.48, 2.2), r=0.022)
    tube("metal", (s * xb * 0.9, yb + 0.48, 2.2), (0.0, sheer(2.55) + 0.45, 2.55), r=0.02)
    tube("metal", tops[-1], (s * xb * 0.9, yb + 0.48, 2.2), r=0.014, seg=4)

# bowsprit / anchor roller
box("woodDark", 0.0, sheer(2.6) + 0.04, 2.82, 0.16, 0.07, 0.5)
box("metal", 0.0, sheer(2.6) - 0.02, 3.02, 0.1, 0.1, 0.12)

# life ring on the pushpit, red and white quarters
ring_c, R, r = Vector((0.62, 1.3, -1.86)), 0.2, 0.055
for q in range(8):
    seg_bm = bmesh.new()
    bmesh.ops.create_cone(seg_bm, cap_ends=False, segments=5, radius1=r, radius2=r, depth=2 * math.pi * R / 8 + 0.01)
    a = (q + 0.5) * math.pi / 4
    m = Matrix.Rotation(a, 3, "Z") @ Matrix.Rotation(math.pi / 2, 3, "X")
    bmesh.ops.rotate(seg_bm, verts=seg_bm.verts, cent=(0, 0, 0), matrix=m)
    bmesh.ops.translate(seg_bm, vec=(math.cos(a) * R, math.sin(a) * R, 0), verts=seg_bm.verts)
    bmesh.ops.rotate(seg_bm, verts=seg_bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "Y"))
    bmesh.ops.translate(seg_bm, vec=ring_c, verts=seg_bm.verts)
    add("red" if q % 2 == 0 else "cream", seg_bm)
# pushpit rail the ring hangs on
for s in (-1, 1):
    x, y = gunwale(-1.85)
    tube("metal", (s * x, y, -1.85), (s * x, y + 0.48, -1.85), r=0.022)
tube("metal", (-gunwale(-1.85)[0], gunwale(-1.85)[1] + 0.48, -1.85), (gunwale(-1.85)[0], gunwale(-1.85)[1] + 0.48, -1.85), r=0.018)

# stern and bow lanterns: the site's shared lantern material glows as night falls
gx, gy = gunwale(-1.85)
box("lantern", 0.0, gy + 0.56, -1.85, 0.12, 0.12, 0.12)
box("woodDark", 0.0, gy + 0.64, -1.85, 0.16, 0.03, 0.16)
box("lantern", 0.0, sheer(2.55) + 0.52, 2.55, 0.1, 0.1, 0.1)

# mast step + winches
box("metal", 0.0, 1.71, 0.45, 0.2, 0.05, 0.2)
for s in (-1, 1):
    bmw = bmesh.new()
    bmesh.ops.create_cone(bmw, cap_ends=True, segments=7, radius1=0.08, radius2=0.065, depth=0.12)
    bmesh.ops.rotate(bmw, verts=bmw.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(-math.pi / 2, 3, "X"))
    bmesh.ops.translate(bmw, vec=(s * 0.72, 1.0, -1.15), verts=bmw.verts)
    add("metal", bmw)

if __name__ == "__main__":
    out = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "/home/claude/blender/boat.json"
    export_parts(PARTS, out, deck_probe={z: sheer(z) for z in (0.6, 2.35)})
