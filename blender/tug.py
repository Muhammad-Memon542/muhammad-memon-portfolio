"""The "Bootstrap": a little red harbour tug. Forward is +z, waterline y = 0."""

import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import PARTS, add, bisect_y, box, cone, hull_section, loft, paint, reset, tube  # noqa: E402
from export import export_parts  # noqa: E402

import bmesh  # noqa: E402
from mathutils import Matrix  # noqa: E402

reset()
Z0, Z1 = -3.3, 3.6


def beam(z):
    t = (z - Z0) / (Z1 - Z0)
    aft = 1.25 + 0.2 * math.sin(min(1.0, t / 0.35) * math.pi / 2)
    return aft if t < 0.6 else 1.45 * math.sqrt(max(0.0, 1 - ((t - 0.6) / 0.4) ** 2.4))


def sheer(z):
    t = (z - Z0) / (Z1 - Z0)
    return 1.05 + 0.55 * max(0.0, t - 0.45) ** 1.6 / 0.55 ** 1.6


def keel(z):
    t = (z - Z0) / (Z1 - Z0)
    return -0.5 + (0.9 * max(0.0, t - 0.75) ** 1.5 / 0.25 ** 1.5) + (0.25 * max(0.0, 0.12 - t) / 0.12)


zs = [Z0 + (Z1 - Z0) * i / 14 for i in range(15)]
bm = loft([hull_section(max(0.02, beam(z)), sheer(z), keel(z), z, crown=0.05) for z in zs])
bisect_y(bm, [0.28])


def hull_rule(c, n):
    if n.y > 0.6 and c.y > 0.8:
        return "wood"
    return "dark" if c.y < 0.28 else "red"


paint(bm, hull_rule)

# rubbing fenders along the sheer, and a fat bow pad
for s in (-1, 1):
    for za, zb in zip(zs[1:-3], zs[2:-2]):
        tube("dark", (s * (beam(za) + 0.06), sheer(za) - 0.12, za), (s * (beam(zb) + 0.06), sheer(zb) - 0.12, zb), r=0.13, seg=5)
box("dark", (0, sheer(Z1 - 0.2) - 0.25, Z1 - 0.05), (0.7, 0.55, 0.35), bevel=0.08)
# tyres hanging over the sides
for s in (-1, 1):
    for z in (-2.2, -0.9, 0.4):
        t = bmesh.new()
        bmesh.ops.create_cone(t, cap_ends=True, segments=8, radius1=0.26, radius2=0.26, depth=0.14)
        bmesh.ops.rotate(t, verts=t.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "Y"))
        bmesh.ops.translate(t, vec=(s * (beam(z) + 0.12), sheer(z) - 0.45, z), verts=t.verts)
        add("dark", t)

# wheelhouse: lower house, window band, roof
box("cream", (0, 1.65, 0.5), (1.7, 1.0, 2.2), bevel=0.05)
box("window", (0, 2.45, 0.75), (1.5, 0.45, 1.5))
box("cream", (0, 2.43, 0.75), (1.56, 0.12, 1.56))  # sill
box("red", (0, 2.76, 0.75), (1.8, 0.12, 1.8), bevel=0.03)
for s in (-1, 1):  # window mullions
    box("cream", (s * 0.4, 2.45, 1.505), (0.06, 0.45, 0.03))
# funnel, mast, lights
cone("yellow", (0, 1.25, -0.95), 1.55, 0.34, 0.3, seg=10)
cone("dark", (0, 2.8, -0.95), 0.25, 0.31, 0.31, seg=10)
tube("metal", (0, 2.8, 1.0), (0, 4.2, 1.0), r=0.05)
tube("metal", (-0.45, 3.8, 1.0), (0.45, 3.8, 1.0), r=0.03)
box("lantern", (0, 4.25, 1.0), (0.14, 0.14, 0.14))
# towing bitt and hook aft
cone("metal", (0, 1.05, -2.4), 0.35, 0.16, 0.14, seg=8)
box("metal", (0, 1.42, -2.4), (0.5, 0.08, 0.1))

if __name__ == "__main__":
    export_parts(PARTS, sys.argv[sys.argv.index("--") + 1], length=[Z0, Z1], beam=1.5)
