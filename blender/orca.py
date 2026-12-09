"""An orca, about 8 units nose to flukes. Forward is +z; the back breaks the surface at
y ~ 1 when the body centre sits at the waterline. Markings are painted by position:
black ("dark"), white belly / chin / eye patch ("cream") and grey saddle ("stone")."""

import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import PARTS, add, loft, paint, reset  # noqa: E402
from export import export_parts  # noqa: E402

import bmesh  # noqa: E402

reset()

# (z, half-width, half-height, centre y): a torpedo, laterally squeezed at the tail stock
KEY = [(-3.85, 0.1, 0.28, 0.02), (-3.0, 0.27, 0.48, 0.04), (-2.0, 0.56, 0.76, 0.05), (-0.8, 0.86, 0.98, 0.05),
       (0.4, 0.96, 1.0, 0.0), (1.6, 0.9, 0.9, -0.05), (2.6, 0.7, 0.64, -0.12), (3.3, 0.44, 0.4, -0.2),
       (3.85, 0.1, 0.1, -0.24)]


def profile(z):
    for (za, *a), (zb, *b) in zip(KEY, KEY[1:]):
        if za <= z <= zb:
            t = (z - za) / (zb - za)
            t = t * t * (3 - 2 * t)
            return [p + (q - p) * t for p, q in zip(a, b)]
    return KEY[-1][1:]


N = 16
rings = []
for i in range(25):
    z = KEY[0][0] + (KEY[-1][0] - KEY[0][0]) * i / 24
    rx, ry, cy = profile(z)
    rings.append([(rx * math.cos(2 * math.pi * k / N), cy + ry * math.sin(2 * math.pi * k / N), z) for k in range(N)])
body = loft(rings)


def markings(c, n):
    x, y, z = c.x, c.y, c.z
    _, ry, cy = profile(z)
    rel = (y - cy) / max(ry, 1e-3)  # -1 belly .. +1 back
    if 1.55 < z < 2.6 and 0.05 < rel < 0.6 and abs(x) > 0.35:
        return "cream"  # eye patch
    if z > 2.3 and rel < -0.15:
        return "cream"  # white chin
    if -2.4 < z < 2.4 and rel < -0.45:
        return "cream"  # belly
    if -1.7 < z < -0.5 and rel > 0.72:
        return "stone"  # saddle patch behind the fin
    return "dark"


paint(body, markings)


def fin(pts, thick, mat):
    """A thin, tapered fin from a planar outline (in the x = 0 plane), given thickness."""
    bm = bmesh.new()
    a = [bm.verts.new((-thick, y, z)) for y, z in pts]
    b = [bm.verts.new((thick, y, z)) for y, z in pts]
    bm.faces.new(list(reversed(a)))
    bm.faces.new(b)
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((a[i], a[j], b[j], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add(mat, bm)


# tall dorsal fin, raked back
fin([(0.85, 0.75), (0.95, -0.55), (2.75, -0.85), (2.6, -0.55)], 0.09, "dark")

# pectoral flippers: broad paddles angled down and out
for s in (-1, 1):
    bm = bmesh.new()
    root = [(s * 0.7, -0.5, 1.75), (s * 0.7, -0.6, 1.05)]
    tip = [(s * 1.75, -1.05, 1.15), (s * 1.6, -1.0, 0.75)]
    vs = [bm.verts.new(p) for p in (root[0], tip[0], tip[1], root[1])]
    vs2 = [bm.verts.new((p.co.x, p.co.y + 0.09, p.co.z)) for p in vs]
    bm.faces.new(vs)
    bm.faces.new(list(reversed(vs2)))
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((vs[i], vs2[i], vs2[j], vs[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add("dark", bm)

# horizontal tail flukes with a notch
for s in (-1, 1):
    bm = bmesh.new()
    pts = [(0.0, -3.7), (s * 1.45, -4.55), (s * 1.05, -4.75), (s * 0.12, -4.45)]
    top = [bm.verts.new((x, 0.07, z)) for x, z in pts]
    bot = [bm.verts.new((x, -0.05, z)) for x, z in pts]
    bm.faces.new(top)
    bm.faces.new(list(reversed(bot)))
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((top[i], bot[i], bot[j], top[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add("dark", bm)

if __name__ == "__main__":
    export_parts(PARTS, sys.argv[sys.argv.index("--") + 1], length=[-4.75, 3.85])
