"""Small bmesh helpers shared by the island landmark models (see build.py)."""

import math

import bpy  # noqa: F401  (loads Blender's modules before bmesh)
import bmesh
from mathutils import Matrix, Vector

PARTS = []  # (material, bmesh)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    PARTS.clear()


def add(mat, bm):
    PARTS.append((mat, bm))
    return bm


def box(mat, c, size, rot=None, bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=1, affect="EDGES")
    if rot is not None:
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=rot)
    bmesh.ops.translate(bm, vec=c, verts=bm.verts)
    return add(mat, bm)


def tube(mat, a, b, r=0.05, seg=6, r2=None):
    a, b = Vector(a), Vector(b)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=(b - a).length)
    q = Vector((0, 0, 1)).rotation_difference((b - a).normalized())
    bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=q.to_matrix())
    bmesh.ops.translate(bm, vec=(a + b) / 2, verts=bm.verts)
    return add(mat, bm)


def cone(mat, base, height, r1, r2, seg=8, cap=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=cap, segments=seg, radius1=r1, radius2=r2, depth=height)
    bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(-math.pi / 2, 3, "X"))
    bmesh.ops.translate(bm, vec=Vector(base) + Vector((0, height / 2, 0)), verts=bm.verts)
    return add(mat, bm)


def polygon_prism(mat, outline, y0, y1):
    """Extrude a closed (x, z) outline from y0 to y1."""
    bm = bmesh.new()
    lo = [bm.verts.new((x, y0, z)) for x, z in outline]
    hi = [bm.verts.new((x, y1, z)) for x, z in outline]
    bm.faces.new(list(reversed(lo)))
    bm.faces.new(hi)
    n = len(outline)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((lo[i], lo[j], hi[j], hi[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add(mat, bm)


def quad(mat, pts):
    bm = bmesh.new()
    bm.faces.new([bm.verts.new(p) for p in pts])
    return add(mat, bm)


# ------------------------------------------------------------------ hulls and lofts
def hull_section(b, s, k, z, crown=0.035, shape=None):
    """Closed loop for one hull station: starboard sheer -> keel -> port sheer -> deck crown.

    b: half-beam at the sheer, s: sheer height, k: keel height. `shape` is a list of
    (u, v) pairs from sheer (1, 1) down to near the keel, as fractions of b and s - k.
    """
    b = max(b, 0.015)
    h = s - k
    shape = shape or [(1.0, 1.0), (0.985, 0.72), (0.93, 0.47), (0.78, 0.24), (0.5, 0.08), (0.2, 0.015)]
    stbd = [(b * u, k + h * v) for u, v in shape]
    loop = stbd + [(0.0, k)] + [(-x, y) for x, y in reversed(stbd)]
    loop.append((0.0, s + crown * min(1.0, b)))
    return [(x, y, z) for x, y in loop]


def loft(rings):
    """Skin a list of equal-length closed rings (ordered along +z) into a closed solid."""
    bm = bmesh.new()
    vs = [[bm.verts.new(p) for p in ring] for ring in rings]
    n = len(vs[0])
    for a, b in zip(vs, vs[1:]):
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.faces.new(list(reversed(vs[0])))
    bm.faces.new(vs[-1])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def bisect_y(bm, ys):
    for y in ys:
        geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
        bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0, y, 0), plane_no=(0, 1, 0))
    return bm


def paint(bm, rule):
    """Split a mesh into palette parts: rule(centre, normal) -> material name."""
    buckets = {}
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    for f in bm.faces:
        f.normal_update()
        mat = rule(f.calc_center_median(), f.normal)
        dst = buckets.setdefault(mat, bmesh.new())
        dst.faces.new([dst.verts.new(v.co) for v in f.verts])
    for mat, part in buckets.items():
        add(mat, part)
