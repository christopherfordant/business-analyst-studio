"""Fidelity metrics between a reference illustration and a render (numpy + Pillow only).
An illustration and an interactive 3D scene never share exact geometry, so a pixel diff is
not meaningful; these metrics track progress toward the reference across iterations:
  ssim        structural similarity on 256-px greyscale (global layout and contrast structure)
  palette     hue/saturation histogram intersection, 0..1 (colour fidelity)
  colorful    Hasler-Süsstrunk colourfulness (vividness), compared as ratio to the reference
  detail      edge density (share of strong gradients), compared as ratio to the reference
  contrast    luminance standard deviation, compared as ratio to the reference
Usage: python -I tools/fidelity.py REF.png "x0,y0,x1,y1|-" RENDER.png "crop|-" [...more render/crop pairs]
"""
import json, sys
import numpy as np
from PIL import Image

W, H = 338, 200  # common analysis size (aspect of the 3D viewport)

def load(path, crop):
    im = Image.open(path).convert('RGB')
    if crop != '-':
        im = im.crop(tuple(int(v) for v in crop.split(',')))
    return np.asarray(im.resize((W, H), Image.LANCZOS), dtype=np.float64) / 255.0

def box(a, r=5):
    k = 2 * r + 1
    c = np.cumsum(np.cumsum(np.pad(a, ((r + 1, r), (r + 1, r)), mode='edge'), 0), 1)
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)

def ssim(a, b):
    try:  # reference implementation (Gaussian window, Wang et al. 2004)
        from skimage.metrics import structural_similarity
        return float(structural_similarity(a.mean(2), b.mean(2), data_range=1.0, gaussian_weights=True, sigma=1.5, use_sample_covariance=False))
    except ImportError:
        pass
    x, y = a.mean(2), b.mean(2)
    mx, my = box(x), box(y)
    vx, vy, cxy = box(x * x) - mx * mx, box(y * y) - my * my, box(x * y) - mx * my
    c1, c2 = .01 ** 2, .03 ** 2
    return float((((2 * mx * my + c1) * (2 * cxy + c2)) / ((mx * mx + my * my + c1) * (vx + vy + c2))).mean())

def hs_hist(a):
    hsv = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).convert('HSV'), dtype=np.float64)
    keep = hsv[..., 2] > 40  # ignore near-black background, compare the lit content
    h, _, _ = np.histogram2d(hsv[..., 0][keep], hsv[..., 1][keep], bins=(18, 4), range=((0, 256), (0, 256)))
    return h / max(1, h.sum())

def colorful(a):
    r, g, b = a[..., 0] * 255, a[..., 1] * 255, a[..., 2] * 255
    rg, yb = r - g, .5 * (r + g) - b
    return float(np.hypot(rg.std(), yb.std()) + .3 * np.hypot(rg.mean(), yb.mean()))

def detail(a):
    l = a.mean(2); gx, gy = np.gradient(l)
    return float((np.hypot(gx, gy) > .06).mean())

ref = load(sys.argv[1], sys.argv[2])
rows = []
for path, crop in zip(sys.argv[3::2], sys.argv[4::2]):
    img = load(path, crop)
    rows.append({'render': path.replace('\\', '/').split('/artifacts/')[-1],
                 'ssim': round(ssim(ref, img), 3),
                 'palette': round(float(np.minimum(hs_hist(ref), hs_hist(img)).sum()), 3),
                 'colorful_ratio': round(colorful(img) / colorful(ref), 2),
                 'detail_ratio': round(detail(img) / detail(ref), 2),
                 'contrast_ratio': round(float(img.mean(2).std() / ref.mean(2).std()), 2)})
print(json.dumps(rows, indent=1))
