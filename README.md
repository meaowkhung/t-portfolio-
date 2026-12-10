# Portfolio (Python + Flask)

## เปิดดูในเครื่อง
    pip install -r requirements.txt
    python app.py
แล้วเปิด http://localhost:5000

## ใส่ของจริง (แก้ที่ data.py)
- รูปบนบัตร: บันทึกรูปเป็น public/images/me.jpg
- งานกราฟิก / 2D Art: ใส่ไฟล์ใน public/works/ แล้วแก้ path ใน data.py
- วิดีโอ: ใส่ลิงก์ YouTube / Google Drive หรือไฟล์ .mp4 ใน public/videos/
- ข้อความแนะนำตัว ชื่อ และตำแหน่ง: ตัวแปร ABOUT, NAME, ROLE
- ไอคอนแอปจริง: ใส่ไฟล์ใน public/icons/ แล้วใส่ path ที่ช่อง img

Vercel จำกัดขนาดไฟล์ที่อัปโหลด วิดีโอไฟล์ใหญ่แนะนำใช้ลิงก์ YouTube

## ขึ้นเว็บด้วย Vercel
1. สมัคร https://github.com แล้วสร้าง repository ใหม่
2. กด "uploading an existing file" แล้วลากไฟล์ "ข้างใน" โฟลเดอร์ portfolio ขึ้นไปทั้งหมด
   (app.py ต้องอยู่ชั้นนอกสุดของ repository) ถ้าลากทีละเยอะไม่ได้ ให้แบ่งเป็นหลายรอบ
3. สมัคร https://vercel.com ด้วยบัญชี GitHub
4. Add New > Project > เลือก repository > Deploy (ไม่ต้องตั้งค่าอะไรเพิ่ม)
5. ได้ลิงก์ .vercel.app มาใช้ได้เลย แก้ไฟล์ใน GitHub เมื่อไร Vercel อัปเดตให้เอง
