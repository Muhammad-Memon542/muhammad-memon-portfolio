"""The "Central Limit": a double-ended island ferry. Forward is +z, waterline y = 0."""

import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import PARTS, bisect_y, box, cone, hull_section, loft, paint, reset, tube  # noqa: E402
from export import export_parts  # noqa: E402

reset()
L = 6.2  # half-length; the hull is the same at both ends


def beam(z):
    t = abs(z) / L
    return 2.35 * math.sqrt(max(0.0, 1 - t ** 3.2))


def sheer(z):
    return 1.15 + 0.18 * (abs(z) / L) ** 2


zs = [-L + 2 * L * i / 18 for i in range(19)]
shape = [(1.0, 1.0), (0.995, 0.7), (0.96, 0.42), (0.82, 0.18), (0.5, 0.05), (0.2, 0.01)]
bm = loft([hull_section(max(0.03, beam(z)), sheer(z), -0.55 + 0.35 * (abs(z) / L) ** 4, z, crown=0.04, shape=shape) for z in zs])
bisect_y(bm, [0.2, 0.32, 0.82])


def hull_rule(c, n):
    if n.y > 0.6 and c.y > 1.0:
        return "wood"
    if c.y < 0.2:
        return "red"
    if c.y < 0.32:
        return "cream"
    if c.y > 0.82:
        return "cream"  # white topsides band under the rail
    return "navy"


paint(bm, hull_rule)

# main deck saloon with a long window band, then the open upper deck
box("cream", (0, 1.85, 0), (3.9, 1.3, 8.6), bevel=0.06)
for s in (-1, 1):
    box("window", (s * 1.955, 1.95, 0), (0.04, 0.5, 7.6))
    for z in [-3.3 + 1.1 * i for i in range(7)]:
        box("cream", (s * 1.97, 1.95, z), (0.03, 0.5, 0.08))
box("window", (0, 1.95, 4.31), (3.2, 0.5, 0.04))
box("window", (0, 1.95, -4.31), (3.2, 0.5, 0.04))
box("wood", (0, 2.55, 0), (4.3, 0.1, 9.4))  # upper deck
# railings round the upper deck
for s in (-1, 1):
    tube("metal", (s * 2.1, 3.15, -4.6), (s * 2.1, 3.15, 4.6), r=0.035, seg=4)
    for z in [-4.6 + 1.15 * i for i in range(9)]:
        tube("metal", (s * 2.1, 2.6, z), (s * 2.1, 3.15, z), r=0.03, seg=4)
for z in (-4.6, 4.6):
    tube("metal", (-2.1, 3.15, z), (2.1, 3.15, z), r=0.035, seg=4)
# benches for the day trippers
for z in (-3.6, -2.6, 2.6, 3.6):
    box("wood", (0, 2.78, z), (2.6, 0.12, 0.42))
# twin wheelhouses (it is double-ended), and a red funnel in the middle
for z in (-1.35, 1.35):
    box("cream", (0, 3.05, z), (1.8, 0.95, 1.1), bevel=0.04)
    box("window", (0, 3.25, z + (0.56 if z > 0 else -0.56)), (1.5, 0.35, 0.04))
    box("navy", (0, 3.58, z), (2.0, 0.1, 1.3))
cone("red", (0, 2.6, 0), 1.75, 0.42, 0.38, seg=10)
cone("dark", (0, 4.35, 0), 0.25, 0.39, 0.39, seg=10)
# flag mast and lanterns
tube("metal", (0, 3.6, 2.2), (0, 5.0, 2.2), r=0.04)
box("lantern", (0, 5.05, 2.2), (0.14, 0.14, 0.14))
box("lantern", (0, 3.0, 4.7), (0.12, 0.12, 0.12))
box("lantern", (0, 3.0, -4.7), (0.12, 0.12, 0.12))

if __name__ == "__main__":
    export_parts(PARTS, sys.argv[sys.argv.index("--") + 1], length=[-L, L], beam=2.4)
