"""F-SKY density (decision 2026-12-02, ChatGPT q16-D2): share of lit, coloured pixels (V > 60 and S > 70 on 0..255) inside the
single skyline box, same rule for REF-3D-17 and the render. Usage: python -I tools/skyline-density.py REF "box" RENDER "x0,y0,x1,y1 (0..1)"
REF box = the contract's 670 x 311 px of the crop (position not recorded originally: 235,209,905,520 rebuilt from the tower extents).
"""
import sys
import numpy as np
from PIL import Image
def density(path, box, rel):
    im = Image.open(path).convert('RGB'); b = [float(v) for v in box.split(',')]
    if rel: b = [b[0] * im.width, b[1] * im.height, b[2] * im.width, b[3] * im.height]
    a = np.asarray(im.crop([round(v) for v in b]).convert('HSV')).astype(int)
    return float(((a[..., 2] > 60) & (a[..., 1] > 70)).mean())
r, d = density(sys.argv[1], sys.argv[2], False), density(sys.argv[3], sys.argv[4], True)
print(f'REF {r:.3f} render {d:.3f} ratio {d / r:.2f}')
