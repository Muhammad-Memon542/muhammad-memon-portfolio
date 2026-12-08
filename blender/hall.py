"""ReportBack landmark: a low-poly nod to Toronto City Hall. Two curved towers of
different heights cup a saucer-shaped council chamber on a podium; the towers' inner
faces use the site's window material, so they light up at night."""

import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import PARTS, add, box, cone, reset, tube  # noqa: E402
from export import export_parts  # noqa: E402

import bmesh  # noqa: E402

reset()

# podium and plaza
box("stone", (0, 0.45, 0.4), (9.4, 0.9, 6.0), bevel=0.06)
box("rock2", (0, 0.06, 4.3), (6.4, 0.12, 2.6))
box("navy", (0, 0.14, 4.3), (4.2, 0.04, 1.5))  # reflecting pool
for x in (-1.5, 0.0, 1.5):  # the square's arches over the pool
    for s in (-1, 1):
        tube("cream", (x + s * 0.55, 0.12, 4.3), (x + s * 0.55, 1.5, 4.3), r=0.07, seg=5)
    tube("cream", (x - 0.62, 1.5, 4.3), (x + 0.62, 1.5, 4.3), r=0.08, seg=5)


def tower(side, height, r_in=3.2, r_out=4.05, span=2.05, seg=10):
    """A curved slab: annulus sector centred on +x or -x, concave face toward the middle."""
    base = math.pi if side < 0 else 0.0
    a0, a1 = base - span / 2, base + span / 2
    y0 = 0.9
    outer = bmesh.new()
    inner = bmesh.new()
    ring_o, ring_i = [], []
    for k in range(seg + 1):
        a = a0 + (a1 - a0) * k / seg
        ring_o.append((math.cos(a) * r_out, math.sin(a) * r_out))
        ring_i.append((math.cos(a) * r_in, math.sin(a) * r_in))
    # convex back + roof + ends (cream concrete)
    vb = [[outer.verts.new((x, y, z)) for x, z in ring_o] for y in (y0, height)]
    vi = [[outer.verts.new((x, y, z)) for x, z in ring_i] for y in (y0, height)]
    for k in range(seg):
        outer.faces.new((vb[0][k], vb[0][k + 1], vb[1][k + 1], vb[1][k]))
        outer.faces.new((vb[1][k], vb[1][k + 1], vi[1][k + 1], vi[1][k]))  # roof
    for k in (0, seg):
        outer.faces.new((vb[0][k], vb[1][k], vi[1][k], vi[0][k]))
    bmesh.ops.recalc_face_normals(outer, faces=outer.faces)
    # make normals point away from the tower's own centre line (recalc can't on an open shell)
    for f in outer.faces:
        f.normal_update()
        c = f.calc_center_median()
        mid_r = (r_in + r_out) / 2
        radial = (c.x ** 2 + c.z ** 2) ** 0.5
        out = (c.x / radial * (1 if radial >= mid_r - 1e-3 else -1), 0, c.z / radial * (1 if radial >= mid_r - 1e-3 else -1))
        if f.normal.y < 0.5 and (f.normal.x * out[0] + f.normal.z * out[2]) < 0:
            f.normal_flip()
    add("cream", outer)
    # concave inner face: a curtain of windows
    wi = [[inner.verts.new((x, y, z)) for x, z in ring_i] for y in (y0 + 0.3, height - 0.25)]
    for k in range(seg):
        f = inner.faces.new((wi[0][k + 1], wi[0][k], wi[1][k], wi[1][k + 1]))
        f.normal_update()
        c = f.calc_center_median()
        if f.normal.x * c.x + f.normal.z * c.z > 0:
            f.normal_flip()
    add("window", inner)
    # vertical mullions and floor bands on the glass, so it reads as a building
    for k in range(seg + 1):
        x, z = ring_i[k]
        tube("cream", (x * 0.985, y0, z * 0.985), (x * 0.985, height, z * 0.985), r=0.05, seg=4)
    y = y0 + 1.2
    while y < height - 0.3:
        for k in range(seg):
            (xa, za), (xb, zb) = ring_i[k], ring_i[k + 1]
            tube("cream", (xa * 0.985, y, za * 0.985), (xb * 0.985, y, zb * 0.985), r=0.035, seg=4)
        y += 1.2


tower(-1, 10.5)
tower(+1, 8.4)

# the saucer: a squashed, faceted dome on a stem
cone("stone", (0, 0.9, 0), 1.3, 0.55, 0.45, seg=10)
saucer = bmesh.new()
bmesh.ops.create_uvsphere(saucer, u_segments=14, v_segments=6, radius=2.0)
bmesh.ops.scale(saucer, vec=(1.0, 0.36, 1.0), verts=saucer.verts)
bmesh.ops.translate(saucer, vec=(0, 2.55, 0), verts=saucer.verts)
add("cream", saucer)
box("metal", (0, 3.25, 0), (0.5, 0.18, 0.5))

# flagpoles on the podium edge
for x in (-3.4, 3.4):
    tube("metal", (x, 0.9, 2.95), (x, 4.4, 2.95), r=0.045, seg=5)
    box("red", (x + 0.36, 4.1, 2.95), (0.7, 0.42, 0.03))

if __name__ == "__main__":
    out = sys.argv[sys.argv.index("--") + 1]
    export_parts(PARTS, out)
