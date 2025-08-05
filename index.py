# pip install "qrcode[pil]" pillow

import qrcode
from qrcode.constants import ERROR_CORRECT_L, ERROR_CORRECT_M, ERROR_CORRECT_Q, ERROR_CORRECT_H
from PIL import Image

# ---- ปรับค่าแค่นี้พอ ----
URL    = "https://drive.google.com/file/d/1fOKivWlgN6fS-GS1Kh0RmBMFXN9yQ58I/view?usp=sharing"  # ลิงก์หรือข้อความ
OUT    = "WorkFlow.png"                        # ชื่อไฟล์ผลลัพธ์
SIZE   = 512                                         # ขนาดรูป (px)  เช่น 256, 512, 1024
EC     = "M"                                         # ระดับกันพัง: L/M/Q/H (H ทนสุด)
BORDER = 2                                           # ความหนาขอบ (modules)
FG     = "black"                                     # สีตัว QR
BG     = "white"                                     # สีพื้นหลัง
# ------------------------

EC_MAP = {"L": ERROR_CORRECT_L, "M": ERROR_CORRECT_M, "Q": ERROR_CORRECT_Q, "H": ERROR_CORRECT_H}

def make_qr(data, out=OUT, size=SIZE, ec=EC, border=BORDER, fg=FG, bg=BG):
    qr = qrcode.QRCode(
        version=None,                          # ให้คำนวณขนาดอัตโนมัติ
        error_correction=EC_MAP.get(ec, ERROR_CORRECT_M),
        box_size=10,                           # สเกลภายใน (เดี๋ยวค่อย resize อีกที)
        border=border,
    )
    qr.add_data(data)
    qr.make(fit=True)

    img = qr.make_image(fill_color=fg, back_color=bg).convert("RGB")
    # Resize คงความคมชัดของเส้น
    img = img.resize((size, size), Image.Resampling.NEAREST)
    img.save(out)
    print(f"Saved: {out}  ({size}x{size}px, EC={ec}, border={border})")

if __name__ == "__main__":
    make_qr(URL, OUT, SIZE, EC, BORDER, FG, BG)
