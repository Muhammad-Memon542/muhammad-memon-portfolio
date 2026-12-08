"""Beach Water landmark: a Toronto-style lifeguard stand, a striped umbrella and a little
results board (the three bars from the island's cover art). The red flag is added in
code so it can wave; its mast-top position is exported as meta.flag."""

import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import PARTS, box, cone, quad, reset, tube  # noqa: E402
from export import export_parts  # noqa: E402
from mathutils import Matrix  # noqa: E402

reset()

# sand apron
cone("sand", (0, 0, 0.4), 0.16, 4.9, 4.6, seg=12)

# ---- lifeguard stand: splayed legs, braces, deck, hut, hip roof, ramp
P = 3.4  # deck height
for sx in (-1, 1):
    for sz in (-1, 1):
        tube("wood", (sx * 1.35, 0, sz * 1.35), (sx * 0.95, P, sz * 0.95), r=0.13, seg=6)
for sx in (-1, 1):  # X braces on the sides
    tube("woodDark", (sx * 1.3, 0.3, -1.3), (sx * 1.0, P - 0.3, 1.0), r=0.06, seg=4)
    tube("woodDark", (sx * 1.3, 0.3, 1.3), (sx * 1.0, P - 0.3, -1.0), r=0.06, seg=4)
tube("woodDark", (-1.3, 0.3, -1.3), (1.0, P - 0.3, -1.0), r=0.06, seg=4)
box("wood", (0, P, 0), (2.9, 0.18, 2.9), bevel=0.03)
for sx in (-1, 1):  # deck railing
    tube("cream", (sx * 1.38, P, 1.38), (sx * 1.38, P + 0.75, 1.38), r=0.05, seg=5)
tube("cream", (-1.38, P + 0.75, 1.38), (1.38, P + 0.75, 1.38), r=0.04, seg=5)

H0, H1 = P + 0.09, P + 1.75
box("cream", (0, (H0 + H1) / 2, -0.35), (2.1, H1 - H0, 1.7))
box("red", (0, H0 + 0.35, -0.35), (2.14, 0.22, 1.74))  # lifeguard stripe
box("window", (0, H0 + 1.05, 0.505), (1.6, 0.5, 0.04))  # sea-facing window, glows at night
for sx in (-1, 1):
    box("window", (sx * 1.055, H0 + 1.05, -0.35), (0.04, 0.5, 1.1))

# hip roof with overhang
r0, w, d, top = H1, 1.45, 1.25, H1 + 0.85
c = (0, -0.35)
corners = [(-w, -d), (w, -d), (w, d), (-w, d)]
ridge = [(-0.45, 0.0), (0.45, 0.0)]
v = [(x + c[0], r0, z + c[1]) for x, z in corners]
rg = [(x + c[0], top, z + c[1]) for x, z in ridge]
quad("red", [rg[0], rg[1], v[1], v[0]])
quad("red", [rg[1], rg[0], v[3], v[2]])
quad("red", [rg[1], v[2], v[1]])
quad("red", [rg[0], v[0], v[3]])
quad("cream", [v[0], v[1], v[2], v[3]])  # soffit, facing down
tube("cream", rg[0], rg[1], r=0.06, seg=5)

# ramp down to the sand, with handrails
L0, L1 = (0, P - 0.05, 1.45), (0, 0.18, 4.6)
ang = math.atan2(L0[1] - L1[1], L1[2] - L0[2])
box("wood", ((L0[0] + L1[0]) / 2, (L0[1] + L1[1]) / 2, (L0[2] + L1[2]) / 2),
    (0.95, 0.1, math.hypot(L1[2] - L0[2], L0[1] - L1[1])), rot=Matrix.Rotation(ang, 3, "X"))
for sx in (-1, 1):
    tube("cream", (sx * 0.5, P + 0.6, 1.45), (sx * 0.5, 0.8, 4.55), r=0.04, seg=5)
    tube("cream", (sx * 0.5, 0.18, 4.55), (sx * 0.5, 0.8, 4.55), r=0.04, seg=5)

# flagpole beside the hut (the flag itself is animated in code)
FLAG = (1.75, P + 3.6, -1.25)
tube("metal", (1.75, P, -1.25), FLAG, r=0.05, seg=6)
cone("yellow", (FLAG[0], FLAG[1], FLAG[2]), 0.14, 0.09, 0.0, seg=6)

# ---- striped umbrella and towel
UB = (-3.0, 0.0, 1.9)
tube("cream", UB, (UB[0], 2.6, UB[2]), r=0.05, seg=5)
for k in range(8):
    a0, a1 = k * math.pi / 4, (k + 1) * math.pi / 4
    quad("red" if k % 2 else "cream", [
        (UB[0] + 1.25 * math.cos(a0), 2.15, UB[2] + 1.25 * math.sin(a0)),
        (UB[0], 2.75, UB[2]),
        (UB[0] + 1.25 * math.cos(a1), 2.15, UB[2] + 1.25 * math.sin(a1)),
    ])
    quad("red" if k % 2 else "cream", [
        (UB[0] + 1.25 * math.cos(a1), 2.15, UB[2] + 1.25 * math.sin(a1)),
        (UB[0], 2.75, UB[2]),
        (UB[0] + 1.25 * math.cos(a0), 2.15, UB[2] + 1.25 * math.sin(a0)),
    ])
box("yellow", (-2.6, 0.5, 2.6), (1.0, 0.03, 1.8), rot=Matrix.Rotation(0.35, 3, "Y"))

# ---- results board: rain in, E. coli up (the cover's three bars)
BX, BZ = 3.1, 2.2
for sx in (-1, 1):
    tube("woodDark", (BX + sx * 0.95, 0.15, BZ), (BX + sx * 0.95, 2.1, BZ), r=0.07, seg=5)
box("cream", (BX, 1.6, BZ), (2.3, 1.3, 0.1), bevel=0.02)
for i, (h, m) in enumerate(((0.35, "navy"), (0.6, "navy"), (0.95, "red"))):
    box(m, (BX - 0.65 + i * 0.65, 1.05 + h / 2, BZ + 0.07), (0.42, h, 0.05))

if __name__ == "__main__":
    out = sys.argv[sys.argv.index("--") + 1]
    export_parts(PARTS, out, flag=list(FLAG))
