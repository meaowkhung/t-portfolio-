"""
แก้ข้อมูลทั้งเว็บได้ที่ไฟล์นี้ไฟล์เดียว
path ของรูป/วิดีโอ เริ่มจากโฟลเดอร์ public/  เช่น  public/works/a.jpg  ->  "/works/a.jpg"
"""

NAME = "Vitchaya Nawalertpreecha"
ROLE = "Graphic Designer"

# ---------- หน้าแรก ----------
SOCIALS = [
    {"label": "LINE", "icon": "fa-brands fa-line", "url": "https://line.me/ti/p/~vitchaya.naw23", "tip": "ID: vitchaya.naw23", "copy": "vitchaya.naw23"},
    {"label": "TikTok", "icon": "fa-brands fa-tiktok", "url": "https://www.tiktok.com/@tharo_qoq?_r=1&_t=ZS-9C7V6AhXqiX", "tip": "@tharo_qoq"},
    {"label": "Instagram", "icon": "fa-brands fa-instagram", "url": "https://www.instagram.com/tharo0o0?fqnt=NG0yMmlyNzd4aTUz", "tip": "@tharo0o0"},
    {"label": "Facebook", "icon": "fa-brands fa-facebook-f", "url": "https://www.facebook.com/share/1K81ycrf5e/", "tip": "Facebook"},
    {"label": "Email", "icon": "fa-solid fa-envelope", "url": "mailto:Vitchaya2018@gmail.com", "tip": "Vitchaya2018@gmail.com"},
   {"label": "Tel.", "icon": "fa-solid fa-phone", "url": "tel:0660700586", "tip": "066-070-0586"},
]
# ---------- About me ----------
ABOUT = [
    "สวัสดีค่ะ ดิฉันเป็นนักศึกษาที่กำลังมองหาโอกาศในการฝึกและสะสมประสบการณ์ในการทำงานด้านกราฟฟิก การทำโมชันกราฟิก หรืองานเกี่ยวกับ 2DArt และ 2D Animetion และอื่นๆ ที่เกี่ยวข้อง",
    "มีพื้นฐานในการใช้โปรแกรม Adobe Photoshop, Canva, Alight motion, Krita และโปรแกรมอื่นๆ ที่เกี่ยวข้องมาประยุกต์ใช้ร่วมกันเพื่อออกแบบสื่อข้อมูลให้เข้าใจและน่าสนใจ"
    "มีความเต็มที่ ใส่ใจในทุกรายละอียดความถูกต้องของงานทุกงาน ปรับตัวได้ เรียนรู้เร็ว พร้อมเรียนรู้สิ่งใหม่ๆ และนำมาพัฒนาการออกแบบการทำงานให้ตอบโจทย์ต่อองค์กรและผู้ใช้",
]

# อยากใช้ไอคอนแอปจริง: วางไฟล์ไว้ใน public/icons/ แล้วใส่  "img": "/icons/photoshop.png"
SKILLS = {
    "ps": {"name": "Adobe Photoshop", "icon": "fa-solid fa-image", "img": ""},
    "canva": {"name": "Canva", "icon": "fa-solid fa-shapes", "img": ""},
    "capcut": {"name": "CapCut", "icon": "fa-solid fa-scissors", "img": ""},
    "graphic": {"name": "Graphic Design", "icon": "fa-solid fa-bezier-curve", "img": ""},
    "motion": {"name": "Motion Graphic", "icon": "fa-solid fa-wand-magic-sparkles", "img": ""},
    "anim": {"name": "2D Animation", "icon": "fa-solid fa-film", "img": ""},
    "art": {"name": "2D Art", "icon": "fa-solid fa-paintbrush", "img": ""},
}

# ---------- บัตรห้อยคอ ----------
PHOTO = "/images/me.jpg"  # วางรูปของคุณชื่อนี้ใน public/images/
PHOTO_BACKUP = "https://drive.google.com/thumbnail?id=1sEkImJl--DtNmJxdGeEXOUQfNgdnDzeR&sz=w1000"
QR_URL = ""  # เว้นว่าง = QR พาไปที่เว็บนี้เอง

# ---------- พื้นหลัง ----------
BG_VIDEO = ""  # มีวิดีโอดาวตกของตัวเอง: ใส่ "/videos/bg.mp4"  (เว้นว่าง = ใช้ดาวตกที่วาดด้วยโค้ด)


# ---------- Graphic design ----------
def _g(img, title, concept, apps):
    return {"img": img, "title": title, "concept": concept, "apps": apps}


GRAPHIC_WIDE = [
    _g(f"/works/graphic-wide-{i}.svg", f"ผลงานแนวนอน {i}", "เขียนคอนเซปต์ของงานตรงนี้", "Photoshop, Canva")
    for i in range(1, 7)
]
GRAPHIC_TALL = [
    _g(f"/works/graphic-tall-{i}.svg", f"โปสเตอร์ {i}", "เขียนคอนเซปต์ของงานตรงนี้", "Photoshop")
    for i in range(1, 7)
]


# ---------- Motion Graphic / 2D Animation ----------
# src ใส่ได้ 3 แบบ: "/videos/ชื่อ.mp4" , ลิงก์ YouTube , ลิงก์ Google Drive (ตั้งแชร์เป็นทุกคนที่มีลิงก์)
def _v(title, short, detail, src=""):
    return {"title": title, "short": short, "detail": detail, "src": src}


MOTION = [
    _v("นางฟ้าจำแลง","Concept: แอนิเมชันสั้นเล่ารักแรกพบวัยเรียนของสายฝนและแทนไท","เป็นเพลงไทยเพลงแรกที่ดิฉันชอบฟัง และกำลังเป็นเทรนคอนเทนต์ในช่วงนั้น ซึ่งมีเนื้อหาเกี่ยวกับความรู้สึกของคนธรรมดาที่ไปหลงรักผู้หญิงที่สวยสง่า ดูสูงค่าราวกับนางฟ้าลงมาจำแลงกายอยู่ในโลกมนุษย์ ทำให้ดิฉันได้แรงบันดาลใจในการนำมาทำเป็นแอนิเมชันสั้นเล่าเรื่องราวถึงรักแรกพบในช่วงวัยเรียนของสายฝนและแทนไท ในเวอร์ชันสลับเพศ ว่าจะมีความน่ารักและความซึนมากแค่ไหน","https://drive.google.com/file/d/18iBYzJoGbpGPQGkhY0UNL3D68oyCYGkW/view?usp=drivesdk",),
] + [_v(f"Name {i}", "Concept", "Concept:") for i in range(1, 4)]

ANIMATION = [
    _v("Bring Eye","Concept: ฝึกแอนิเมชันกระพริบตา","ทดลองศึกษาการทำแอนิเมชันแบบกระพริบตาแบบเฟรมบายเฟรมสั้นๆ เบื้องต้นด้วยตัวเองและจากโซเชียล","https://drive.google.com/file/d/1PHDST5AkY-KTNutR6DxEuLvM0jOR0v6R/view?usp=drivesdk"),
] + [_v(f"Name {i}", "Concept", "Concept:") for i in range(1, 4)]

# ---------- 2D Art ----------
ART_TABS = {
    "sketch": "Sketch",
    "line": "Line Art",
    "color": "Coloring",
    "cg": "Full CG",
    "cms": "CMS",
}

ARTS = {}

# ===== Sketch (ร่าง) =====
ARTS["sketch"] = [
    {"img": "/works/art-rough-1.svg", "title": "ภาพร่าง 1", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
    {"img": "/works/art-rough-2.svg", "title": "ภาพร่าง 2", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
]

# ===== Line Art (เส้นเปล่า) =====
ARTS["line"] = [
    {"img": "/works/art-line-1.svg", "title": "ลายเส้น 1", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
    {"img": "/works/art-line-2.svg", "title": "ลายเส้น 2", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
]

# ===== Coloring (ลงสี) =====
ARTS["color"] = [
    {"img": "/works/art-color-1.svg", "title": "ลงสี 1", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
    {"img": "/works/art-color-2.svg", "title": "ลงสี 2", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
]

# ===== Full CG (ฟูลซีจี) =====
ARTS["cg"] = [
    {"img": "/works/art-cg-1.svg", "title": "ฟูลซีจี 1", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
    {"img": "/works/art-cg-2.svg", "title": "ฟูลซีจี 2", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
]

# ===== CMS =====
ARTS["cms"] = [
    {"img": "https://drive.google.com/file/d/1gFO6395FxH3vmdsH9TvDVqOPITOIYaza/view?usp=drivesdk", "title": "CMS Cibi OC canon", "apps": ["ps"]},
    {"img": "https://drive.google.com/file/d/10A0HFJLyOsYazbdzQ1mZYs018XIBhz1k/view?usp=drivesdk", "title": "CMS Chibi OC Cat and Little girl", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
    {"img": "/works/art-anime-2.svg", "title": "CMS 3", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
    {"img": "/works/art-anime-2.svg", "title": "CMS 4", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
    {"img": "/works/art-anime-2.svg", "title": "CMS 5", "concept": "คอนเซปต์สั้น", "detail": "รายละเอียดเต็ม", "apps": ["ps"]},
]
