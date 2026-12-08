"""Turn (material, bmesh) parts into a compact JS module for the site.

Each material becomes one base64 string of little-endian int16 triangle positions in
millimetres (x, y, z per vertex, three vertices per triangle). The site decodes it into a
non-indexed BufferGeometry per material: one draw call per colour, flat-shaded.
"""

import base64
import json
import struct

import bpy  # noqa: F401  (loads Blender's modules)
import bmesh

SCALE = 1000  # 1 mm resolution; models stay within +/- 32 m


def triangles(bm):
    bm = bm.copy()
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    out = []
    for f in bm.faces:
        if f.calc_area() < 1e-7:
            continue
        for v in f.verts:
            out.extend(round(c * SCALE) for c in v.co)
    bm.free()
    return out


def export_parts(parts, path, **extra):
    by_mat = {}
    for mat, bm in parts:
        by_mat.setdefault(mat, []).extend(triangles(bm))
    enc = {}
    tris = 0
    for mat, vals in sorted(by_mat.items()):
        assert all(-32768 <= v < 32768 for v in vals), mat
        enc[mat] = base64.b64encode(struct.pack(f"<{len(vals)}h", *vals)).decode()
        tris += len(vals) // 9
    xs = [v for vals in by_mat.values() for v in vals[0::3]]
    ys = [v for vals in by_mat.values() for v in vals[1::3]]
    zs = [v for vals in by_mat.values() for v in vals[2::3]]
    bounds = [[min(a) / SCALE, max(a) / SCALE] for a in (xs, ys, zs)]
    with open(path, "w") as fh:
        json.dump({"scale": SCALE, "parts": enc, "triangles": tris, "bounds": bounds, **extra}, fh)
    print(f"exported {tris} triangles in {len(enc)} materials -> {path}; bounds {bounds}")
