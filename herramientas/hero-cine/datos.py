"""Letras de "FYP CORP" (Plus Jakarta Sans 800) como trazos para el logo 3D -> src/letras.json"""
import json, os
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
aqui = os.path.dirname(os.path.abspath(__file__))
f = TTFont(os.path.join(aqui, "../intro-3d/pj800.ttf"))
gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm
sal = {}
for c in "FYPCOR":
    pen = DecomposingRecordingPen(gs); gs[cmap[ord(c)]].draw(pen)
    cmds = []
    for op, pts in pen.value:
        if op == "qCurveTo":  # puntos implícitos de TrueType
            off, fin = list(pts[:-1]), pts[-1]
            for i, p in enumerate(off):
                q = fin if i == len(off) - 1 else ((p[0] + off[i+1][0]) / 2, (p[1] + off[i+1][1]) / 2)
                cmds.append(["Q", *[round(v / upm, 4) for v in (*p, *q)]])
        elif op in ("moveTo", "lineTo"): cmds.append([op[0].upper(), *[round(v / upm, 4) for v in pts[0]]])
        elif op == "curveTo": cmds.append(["C", *[round(v / upm, 4) for p in pts for v in p]])
    sal[c] = {"a": round(gs[cmap[ord(c)]].width / upm, 4), "d": cmds}
json.dump(sal, open(os.path.join(aqui, "src/letras.json"), "w"), separators=(",", ":"))
