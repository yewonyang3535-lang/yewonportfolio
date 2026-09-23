import os
from PIL import Image

src_dir = os.path.join(os.getcwd(), '필라테스 모빌리티')
out_dir = os.path.join(os.getcwd(), 'optimized', 'pilates-mobility')
os.makedirs(out_dir, exist_ok=True)

files = sorted([f for f in os.listdir(src_dir) if f.lower().endswith(('.png', '.jpg', '.jpeg'))])
print(f"Found {len(files)} files to convert.")

for fname in files:
    name, ext = os.path.splitext(fname)
    try:
        val = int(name)
        out_name = f"pilates_{val:02d}.webp"
    except ValueError:
        out_name = f"pilates_{name}.webp"

    in_path = os.path.join(src_dir, fname)
    out_path = os.path.join(out_dir, out_name)

    with Image.open(in_path) as img:
        if img.width > 2400:
            ratio = 2400 / float(img.width)
            new_h = int(float(img.height) * ratio)
            img = img.resize((2400, new_h), Image.Resampling.LANCZOS)
        if img.mode in ("RGBA", "P"):
            bg = Image.new("RGB", img.size, (255, 255, 255))
            if img.mode == "RGBA":
                bg.paste(img, mask=img.split()[3])
            else:
                bg.paste(img)
            img = bg
        img.save(out_path, "WEBP", quality=85, method=6)
    print(f"Optimized: {fname} -> {out_name}")
