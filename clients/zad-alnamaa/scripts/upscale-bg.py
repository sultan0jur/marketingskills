# Upscales generated backgrounds to 1080x1350 with light sharpening. Usage: python3 upscale-bg.py <dir>
import sys, glob
from PIL import Image, ImageFilter, ImageEnhance
for f in glob.glob(sys.argv[1] + '/*.jpg'):
    im = Image.open(f).convert('RGB')
    if im.size == (1080, 1350): continue
    im = im.resize((1080, 1350), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 70, 2))
    im = ImageEnhance.Color(im).enhance(1.08)
    im.save(f, quality=93); print('up', f)
