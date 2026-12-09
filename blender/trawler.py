"""The "Overfit": a small fishing boat with outriggers and a net pile. Forward is +z."""

import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import PARTS, add, bisect_y, box, cone, hull_section, loft, paint, reset, tube  # noqa: E402
from export import export_parts  # noqa: E402

import bmesh  # noqa: E402

reset()
Z0, Z1 = -2.8, 3.1


def beam(z):
    t = (z - Z0) / (Z1 - Z0)
    if t < 0.55:
        return 1.05 + 0.22 * math.sin(t / 0.55 * math.pi / 2)
    return 1.27 * math.sqrt(max(0.0, 1 - ((t - 0.55) / 0.45) ** 2.2))


def sheer(z):
    t = (z - Z0) / (Z1 - Z0)
    return 0.95 + 0.45 * max(0.0, t - 0.4) ** 1.7 / 0.6 ** 1.7


def keel(z):
    t = (z - Z0) / (Z1 - Z0)
    return -0.42 + 0.8 * max(0.0, t - 0.7) ** 1.6 / 0.3 ** 1.6


zs = [Z0 + (Z1 - Z0) * i / 14 for i in range(15)]
bm = loft([hull_section(max(0.02, beam(z)), sheer(z), keel(z), z, crown=0.04) for z in zs])
bisect_y(bm, [0.22, 0.32, 0.7, 0.8])


def hull_rule(c, n):
    if n.y > 0.6 and c.y > 0.75:
        return "woodDark"
    if c.y < 0.22:
        return "red"
    if c.y < 0.32 or 0.7 < c.y < 0.8:
        return "cream"
    return "yellow"


paint(bm, hull_rule)

# forward cabin with a navy roof and windows
box("cream", (0, 1.45, 1.05), (1.55, 1.05, 1.5), bevel=0.04)
box("window", (0, 1.62, 1.81), (1.2, 0.38, 0.04))
for s in (-1, 1):
    box("window", (s * 0.79, 1.62, 1.05), (0.04, 0.34, 1.0))
box("navy", (0, 2.03, 1.05), (1.75, 0.12, 1.75), bevel=0.02)
# mast and outrigger booms with lines down to the water
tube("woodDark", (0, 2.0, 0.2), (0, 4.6, 0.2), r=0.06)
for s in (-1, 1):
    tube("metal", (0, 2.4, 0.2), (s * 3.2, 3.6, 0.0), r=0.04, seg=5)
    tube("dark", (s * 3.2, 3.6, 0.0), (s * 3.25, 0.1, -0.3), r=0.012, seg=3)
    cone("red", (s * 3.25, -0.05, -0.3), 0.3, 0.16, 0.12, seg=7)
box("lantern", (0, 4.65, 0.2), (0.12, 0.12, 0.12))
# the net pile, fish crates and a few floats on the aft deck
net = bmesh.new()
bmesh.ops.create_icosphere(net, subdivisions=1, radius=0.75)
bmesh.ops.scale(net, vec=(1.1, 0.42, 0.9), verts=net.verts)
bmesh.ops.translate(net, vec=(0, 1.08, -1.4), verts=net.verts)
add("dark", net)
for i, (x, z) in enumerate(((0.55, -0.4), (-0.55, -0.45))):
    box("wood", (x, 1.15, z), (0.55, 0.36, 0.5), bevel=0.02)
for x, z, m in ((0.3, -2.0, "red"), (-0.35, -1.9, "cream"), (0.0, -2.3, "red")):
    f = bmesh.new()
    bmesh.ops.create_icosphere(f, subdivisions=1, radius=0.17)
    bmesh.ops.translate(f, vec=(x, 1.25, z), verts=f.verts)
    add(m, f)

if __name__ == "__main__":
    export_parts(PARTS, sys.argv[sys.argv.index("--") + 1], length=[Z0, Z1], beam=1.3)
