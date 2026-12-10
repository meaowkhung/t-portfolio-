"""สร้างภาพตัวอย่าง (placeholder) — ลบทิ้งได้เมื่อใส่ผลงานจริงแล้ว"""
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "works"


def make(name, w, h, label, seed):
    r = random.Random(seed)
    hue = r.choice([(300, 250), (325, 270), (280, 220), (335, 300)])
    blobs = "".join(
        f'<circle cx="{r.randint(0, w)}" cy="{r.randint(0, h)}" r="{r.randint(w//10, w//3)}" '
        f'fill="hsl({r.randint(220, 335)},90%,62%)" opacity=".22"/>'
        for _ in range(6)
    )
    stars = "".join(
        f'<circle cx="{r.randint(0, w)}" cy="{r.randint(0, h)}" r="{r.choice([1,1,2,3])}" fill="#fff" opacity=".7"/>'
        for _ in range(35)
    )
    (OUT / name).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">'
        f'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
        f'<stop stop-color="hsl({hue[0]},75%,28%)"/><stop offset="1" stop-color="hsl({hue[1]},70%,16%)"/>'
        f'</linearGradient></defs><rect width="{w}" height="{h}" fill="url(#g)"/>{blobs}{stars}'
        f'<text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="{w//13}" '
        f'font-weight="700" text-anchor="middle">{label}</text>'
        f'<text x="50%" y="{h//2 + w//10}" fill="#fff" opacity=".7" font-family="sans-serif" '
        f'font-size="{w//28}" text-anchor="middle">SAMPLE - replace with your work</text></svg>',
        encoding="utf-8",
    )


for i in range(1, 7):
    make(f"graphic-wide-{i}.svg", 800, 480, f"GRAPHIC {i}", i)
    make(f"graphic-tall-{i}.svg", 480, 680, f"POSTER {i}", 20 + i)
for k, key in enumerate(["rough", "line", "color", "anime", "cg"]):
    for i in range(1, 5):
        make(f"art-{key}-{i}.svg", 800, 1000, f"{key.upper()} {i}", 100 + k * 10 + i)
