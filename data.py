"""
แก้ข้อมูลทั้งเว็บได้ที่ไฟล์นี้ไฟล์เดียว
path ของรูป/วิดีโอ เริ่มจากโฟลเดอร์ public/  เช่น  public/works/a.jpg  ->  "/works/a.jpg"
"""
import re


def drive(url):
    """แปลงลิงก์รูปใน Google Drive ให้เว็บแสดงเป็นรูปได้"""
    m = re.search(r"/d/([\w-]+)|[?&]id=([\w-]+)", url)
    if not m:
        return url
    fid = m.group(1) or m.group(2)
    return f"https://drive.google.com/thumbnail?id={fid}&sz=w1600"


NAME = "Vitchaya Nawalertpreecha"
ROLE = "Graphic Designer"

# ---------- หน้าแรก ----------
SHOW_HELLO = False  # True = มีหน้า HELLO! คั่นก่อนหน้า About me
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
    "มีพื้นฐานในการใช้โปรแกรม Adobe Photoshop, Canva, Alight motion, Krita และโปรแกรมอื่นๆ ที่เกี่ยวข้องมาประยุกต์ใช้ร่วมกันเพื่อออกแบบสื่อข้อมูลให้เข้าใจและน่าสนใจ",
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
    "ai": {"name": "Adobe Illustrator", "icon": "fa-solid fa-pen-nib", "img": "", "show": False},
}

# ---------- บัตรห้อยคอ ----------
PHOTO = "/images/me.jpg"  # วางรูปของคุณชื่อนี้ใน public/images/
PHOTO_BACKUP = "https://drive.google.com/thumbnail?id=1sEkImJl--DtNmJxdGeEXOUQfNgdnDzeR&sz=w1000"
QR_URL = ""  # เว้นว่าง = QR พาไปที่เว็บนี้เอง

# ---------- พื้นหลัง ----------
BG_VIDEO = ""  # มีวิดีโอดาวตกของตัวเอง: ใส่ "/videos/bg.mp4"  (เว้นว่าง = ใช้ดาวตกที่วาดด้วยโค้ด)


# ---------- ผลงาน 1 ชิ้น (ใช้ทั้ง Graphic และ 2D Art) ----------
def _w(img, title, concept, apps, detail=""):
    """apps = โปรแกรมที่ใช้ (key จาก SKILLS เช่น "ps", "canva", "ai")"""
    return {"img": img, "title": title, "concept": concept, "apps": apps, "detail": detail}


# ---------- Graphic design (โฟลเดอร์ 5 หมวด) ----------
GRAPHIC_FOLDERS = [
    {"name": "Graphic Design", "works": [
        _w("/works/graphic-wide-1.svg", "ผลงาน 1", "เขียนคอนเซปต์ของงานตรงนี้", ["ps", "canva"]),
        _w("/works/graphic-wide-2.svg", "ผลงาน 2", "เขียนคอนเซปต์ของงานตรงนี้", ["ps"]),
    ]},
    {"name": "Signs & Promote", "works": [
        _w(drive("https://drive.google.com/file/d/1XrJWJHxpIIts75x4ButNoSKupvRdpj3b/view?usp=drivesdk"), "Digital Learning", "ผลงานจากการสอบไฟนอลปฏิบัติ ซึ่งได้รับโจทย์ให้ออกแบบโปสเตอร์เชิญชวนเรียรู้เกี่ยวกับ Digital lerning โดนการออกแบบจะต้องสอดคล้องเหมาะสมกับหัวข้อที่กำหนดดูทันสมัย ง่าย แลแะน่าดึงดูดทุกวัย", ["canva"]),
        _w(drive("https://drive.google.com/file/d/1_zDQmWayAxB3JWY3_diI_XdeGCdDyVRz/view?usp=drivesdk"), "Scoreboard FOOTBALL", "ได้รับมอบหมายให้ทำสกอบอลรอบชิงให้ดูอลังกาลพรีเมียม", ["Adobe Photoshop", "canva"]),
    ]},
    {"name": "Posters", "works": [
        _w("/works/graphic-tall-1.svg", "โปสเตอร์ 1", "เขียนคอนเซปต์ของงานตรงนี้", ["ps"]),
        _w("/works/graphic-tall-2.svg", "โปสเตอร์ 2", "เขียนคอนเซปต์ของงานตรงนี้", ["canva"]),
    ]},
    {"name": "My Shop", "works": [
        _w(drive("https://drive.google.com/file/d/108ytAVNsC7iOqjhtnu9x5GCXczL7t5gA/view?usp=drivesdk"), "My Poster promote", "เขียนคอนเซปต์ของงานตรงนี้", ["canva","Ibispaint X"]),
    ]},
    {"name": "Logo", "works": [
        _w(drive("https://drive.google.com/file/d/13W_uay7vyBqyz3ovWqYAVXPP-zSaLNnP/view?usp=drivesdk"), "Thantai and Tankun", "เป็นงานในชั้นเรียนที่อาจารย์มอบโจทย์ให้ออกแบบโลโก้แก้วน้ำด้วยตัวเองดิฉันจึงใช้เทคนิควาด 2D Art ผสมกับการตกแต่งกราฟฟิกแบบเรียบง่ายเพราะไม่ชอบอะไรที่ดูเยอะเกินไป และยังใช้ได้จริงในทุกสถานะการณ์", ["Ibispaint X", "Adobe Photoshop"]),
    ]},
     {"name": "Shirt", "works": [
        _w(drive("https://drive.google.com/file/d/1-lstl3pPdsggl_g5C6IQaB2WrQJrdEc_/view?usp=drivesdk"), "Takorai Games Sport", " ดิฉันได้รับมอยหมายให้ออกแบบเสื้อนักกีฬาตะโกรายเกมส์ของมหาวิทยาลัย โดยมีโจทย์กำหนดว่าต้องการให้สื่อความเป็นไทยผสมผสานกับวิทย์ยาศาสตร์ มีความโดดเด่นรู้ทันทีเมื่อเห็นว่านี่คือคณะวิทย์และเทคโนโลยี", ["Ibispaint X", "Canva"]),
        _w(drive("https://drive.google.com/file/d/1x9oNkoHydN4rViewZ0khrFU6Xy0xLBKs/view?usp=drivesdk"), "Takorai Games Staff", "ดิฉันยังได้รับมอบบหมายให้ออกแบบเสื้อของสตาฟตะโกรายเกมส์ของทางคณะวิท์และเทคโนโลยี โดยมีโจทย์ให้ธีมสีคล้ายนักกีฬาแต่ต้องมองแล้วยกออกทันทีว่าใครคือสตาฟใครคือนักกีฬา", ["canva","Ibispaint X"]),
    ]},
]


# ---------- Motion Graphic / 2D Animation ----------
# src ใส่ได้ 3 แบบ: "/videos/ชื่อ.mp4" , ลิงก์ YouTube , ลิงก์ Google Drive (ตั้งแชร์เป็นทุกคนที่มีลิงก์)
def _v(title, short, detail, src="", apps=None):
    return {"title": title, "short": short, "detail": detail, "src": src, "apps": apps or []}


MOTION = [
    _v("นางฟ้าจำแลง", "Concept: แอนิเมชันสั้นเล่ารักแรกพบวัยเรียนของสายฝนและแทนไท", "เป็นเพลงไทยเพลงแรกที่ดิฉันชอบฟัง และกำลังเป็นเทรนคอนเทนต์ในช่วงนั้น ซึ่งมีเนื้อหาเกี่ยวกับความรู้สึกของคนธรรมดาที่ไปหลงรักผู้หญิงที่สวยสง่า ดูสูงค่าราวกับนางฟ้าลงมาจำแลงกายอยู่ในโลกมนุษย์ ทำให้ดิฉันได้แรงบันดาลใจในการนำมาทำเป็นแอนิเมชันสั้นเล่าเรื่องราวถึงรักแรกพบในช่วงวัยเรียนของสายฝนและแทนไท ในเวอร์ชันสลับเพศ ว่าจะมีความน่ารักและความซึนมากแค่ไหน", "https://drive.google.com/file/d/18iBYzJoGbpGPQGkhY0UNL3D68oyCYGkW/view?usp=drivesdk",["Alight Motion", "Capcut","Ibispaint X"]),
] + [_v(f"Name {i}", "Concept", "Concept:") for i in range(1, 4)]

ANIMATION = [
    _v("Bring Eye", "Concept: ฝึกแอนิเมชันกระพริบตา", "ทดลองศึกษาการทำแอนิเมชันแบบกระพริบตาแบบเฟรมบายเฟรมสั้นๆ เบื้องต้นด้วยตัวเองและจากโซเชียล", "https://drive.google.com/file/d/1PHDST5AkY-KTNutR6DxEuLvM0jOR0v6R/view?usp=drivesdk"),
] + [_v(f"Name {i}", "Concept", "Concept:") for i in range(1, 4)]

# ---------- 2D Art ----------
ART_TABS = {
    "sketch": "Line Art",
    "line": "2D Character Design",
    "color": "Coloring",
    "cg": "Full CG",
    "cms": "CMS",
}

ARTS = {}

ARTS["line"] = [
    _w(drive("https://drive.google.com/file/d/1gUuhoI20Zx0oK2p2fexkE4xl0kp-WsOP/view?usp=drivesdk"), "Anatomy", "เป็นภาพที่ดิฉันได้ฝึกวาดสตัดดี้อนาโตมี่แบบเร็วๆ", ["Ibispaint X"]),
    _w("/works/art-line-2.svg", "ลายเส้น 2", "คอนเซปต์สั้น", ["ps"], "รายละเอียดเต็ม"),
]

ARTS["2d caracther design"] = [
    _w(drive("https://drive.google.com/file/d/1v1rIeXDIfbRJEk0ypJDVa3y3wT54yxYX/view?usp=drivesdk"),"Krisonraajasri", "แทนไท เป็นชายหนุ่มที่ได้คอนเซปในการสร้างมาจาก ไกรสรราชสีห์ สัตว์จากตำนานป่าหิมพานต์ของไทย ดดยนำมาตีความให้อยู่ในลุกของชายหนุ่มวัยมหาลัยที่ใช้ชีวิตธรรมดาดูเป็นมิตรแต่ยังมีส่วนที่คงความเป็นไกรสรราชสีห์อยู่", ["Ibispaint X"]),
    _w(drive("https://drive.google.com/file/d/1FQPeflkchy9gHL5cQrhehp2Q6mukkNGA/view?usp=drivesdk"), "The God Of Truth", "อาเซน แฝดน้องที่ได้รับแรงบรรดาลใจในการสร้ามาจากเทพแห่งสัจจะ โดยการดีไซน์ให้มีลูกตาหลากหลายตตามตัวเพื่อแฝงความไว้ว่าไม่ว่าจะหลบซ่อนยังไงก็หนีไม่พ้นจากเขาอยู่ดี", ["Ibispaint X"]),
    _w(drive("https://drive.google.com/file/d/1V1L7Zz3V1H7toD7ndnMp95LSLpqh9sVH/view?usp=drivesdk"), "The Lord Of Chaos", "อาวิน แฝดพี่ที่ได้รับแรงบันดาลใจมาจากเจ้าแห่งความโกลาหล ซึ่งเดิมเคยเป็นแฝดพี่ของอาเซนและเป็นถึงเทพแห่งความเป็นระเบียบ แต่ด้วยความริษยาแฝดน้องที่มีแต่คนเอ็นดูและชามากกว่า จึงได้รวมหัวกับพวกปีศาจปั่นหัวล่อลวงให้พวกเทพหันมาสู้กัน จนสุดท้ายอาเซนได้รู้เข้าจึงต้องตัดใจแะขับไล่ผู้เป็นพี่ไปเพื่อปกป้องสมดุลบนแดนสวรรค์เอาไว้ก่อนจะแย่ไปยิ่งกว่านี้", ["Ibispaint X"]),
]

ARTS["color"] = [
    _w(drive("https://drive.google.com/file/d/1QZfRV32-NJj-axXaxfTr5ZmJXbnhRI0f/view?usp=drivesdk"), "My Character In My Style", "เป็นการตีความด้วยการวาดคาแรคเตอร์ของตัวเองออกมาในรูปแบบสไตล์ลายเส้นและการของตัวเอง โดยดิฉันเป็นคนร่าเริง ชอบวาดรูป ชอบเกี่ยวโทนอวกาศโทนเย็น เสื้อผ้าพริ้วๆ สีชมพู สีน้ำเงิน และม่วง จึงตีความวาดตัวเองออกมาคล้ายกับเทพธิดาแห่งการรังสรรค์ที่กำลังสร้างตัวละครในห้วงจักรวาลแห่งโลกจินตาการของตนเอง", ["Ibispaint X"]),
    _w(drive("https://drive.google.com/file/d/1yuYFXOcCiHgTRC5vfKGSBsFk55MiQidY/view?usp=drivesdk"), "Asen", "คิดไม่ออก", ["Ibispaint X"]),
    _w(drive("https://drive.google.com/file/d/1oda5nRKt-XGl05czrKMiD84yFwwGwrB9/view?usp=drivesdk"), "If the sun still shines above, even the dark sae will see the light one day.", "เป็นภาพที่ได้แรงบันดาใจมาจากตัวดิฉันที่ในตอนนั้นค่อนข้างมีปัญหาเข้ามารอบด้านจนรู้สึกเศร้า ดิ่ง และรู้สึกมืดแปดด้านจนไม่รู้จะแก้ไขยังไง แต่แล้วในวันที่แย่ที่สุดก็ยังมีคนเข้ามาคอยช่วยปลอบ ให้การช่วยเหลือจนผ่านเรื่องแย่ๆ เหล่านั้นมาได้", ["Ibispaint X"]),
]

ARTS["cg"] = [
    _w(drive("https://drive.google.com/file/d/1jpPYfEzgud_eXoRrfTBO1aYXjhY4UKAp/view?usp=drivesdk"), "In the Afternon", "ช่วงเวลาช่วงพักเที่ยงหลังเรียนภาคเช้าเสร็จ", ["Ibis paint X"]),
    _w(drive("https://drive.google.com/file/d/17nQfj0W-1gHl8hMCynQZe8_05N-xlxFv/view?usp=drivesdk"), "The God of Truth", "ได้คอนเซปมาจากการภาพจำของศาลที่เรารู้จักการมาตีความใหม่ว่าหากมาอยู่ในรูปแบบของบนสวรรค์จะมีห้าตาเช่นไร", ["Ibis paint X"]),
]

ARTS["cms"] = [
    _w(drive("https://drive.google.com/file/d/1bNQZt7LeGwGouVpndvh3FvIGu2QBcFMP/view?usp=drivesdk"), "Chibi Full OC Canon", "คอนเซปต์", ["ps", "canva"], "รายละเอียดเต็ม"),
    _w(drive("https://drive.google.com/file/d/10A0HFJLyOsYazbdzQ1mZYs018XIBhz1k/view?usp=drivesdk"), "Chibi OC Cat and girl", "คอนเซปต์", ["ps", "canva"], "รายละเอียดเต็ม"),
]
