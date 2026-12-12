#!/usr/bin/env python3
"""GrokBalls hackathon video v1 build script.
Run: python3 build_video_v1.py   (needs ffmpeg + PIL)
Swap Robin's real demo: set SOFTWARE_VIDEO to his recording path (env var or edit below);
the 4 placeholder beats (Notice / Nudge / Cheer / Delegate) are then replaced by the clip
with a slim caption bar. Segment order is the SEGMENTS list at the bottom.
"""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = "/workspace/18_grokballs_hackaton"
OUT = ROOT + "/video"
WORK = OUT + "/work/v1"
os.makedirs(WORK, exist_ok=True)
W, H, FPS = 1920, 1080, 30

INK, CLOUD, LIME, CORAL, SKY, LILAC = "#101114", "#F7F6F2", "#C8F542", "#FF6B4A", "#5CC8FF", "#A99BFF"
M = ROOT + "/teammate/grok_hackathon_mathieu"
FILM = OUT + "/work/grokball-en.mp4"            # Mathieu's English hardware film (commit c2f34bf)
RENDERS = M + "/renders/"
SHOTS = ROOT + "/previews/"
WORDMARK = ROOT + "/brand_v03_kit/grokballs-wordmark-official.png"
SOFTWARE_VIDEO = os.environ.get("SOFTWARE_VIDEO", "")  # Robin's recording, when it lands
CAPTION_DEVICE = "Hardware design by Mathieu · prototype in progress"

FR = "/workspace/18_grokballs_hackaton/landing/work/fredoka700.ttf"
FRV = "/usr/share/fonts/truetype/sand-box/google/Fredoka/Fredoka-VariableFont_wdth,wght.ttf"
DM = "/workspace/18_grokballs_hackaton/landing/work/dmsans-var.ttf"
MONO = "/usr/share/fonts/truetype/sand-box/google/IBM Plex Mono/IBMPlexMono-Medium.ttf"

def fredoka(size, weight=700):
    if weight == 700: return ImageFont.truetype(FR, size)
    f = ImageFont.truetype(FRV, size)
    try: f.set_variation_by_axes([weight, 100])
    except Exception: pass
    return f
def dmsans(size, weight=500):
    f = ImageFont.truetype(DM, size)
    try:
        axes = f.get_variation_axes()
        f.set_variation_by_axes([14 if a.get("name") in (b"Optical size", "Optical size", b"Optical Size") else weight for a in axes])
    except Exception: pass
    return f
def mono(size): return ImageFont.truetype(MONO, size)

def new(bg): return Image.new("RGB", (W, H), bg)
def text_w(d, t, f): return d.textlength(t, font=f)
def wrap(d, t, f, maxw):
    lines, cur = [], ""
    for w in t.split():
        if text_w(d, (cur + " " + w).strip(), f) <= maxw: cur = (cur + " " + w).strip()
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines
def draw_wrapped(d, xy, t, f, fill, maxw, lh):
    x, y = xy
    for ln in wrap(d, t, f, maxw):
        d.text((x, y), ln, font=f, fill=fill); y += lh
    return y
def chip(img, xy, label, fill, fg=INK, font=None, pad=(26, 12)):
    d = ImageDraw.Draw(img); font = font or mono(26)
    w = text_w(d, label, font) + pad[0] * 2; h = font.size + pad[1] * 2
    d.rounded_rectangle([xy[0], xy[1], xy[0] + w, xy[1] + h], radius=h // 2, fill=fill)
    d.text((xy[0] + pad[0], xy[1] + pad[1] - 3), label, font=font, fill=fg)
    return w, h
def blobs(img, items):
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    for (cx, cy, r, col, a) in items:
        c = tuple(int(col[i:i + 2], 16) for i in (1, 3, 5)) + (a,)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=c)
    ov = ov.filter(ImageFilter.GaussianBlur(70))
    img.paste(ov, (0, 0), ov)
def shadowed(img, panel, xy, radius=36):
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([xy[0], xy[1] + 18, xy[0] + panel.width, xy[1] + panel.height + 18], radius=radius, fill=(16, 17, 20, 70))
    sh = sh.filter(ImageFilter.GaussianBlur(26)); img.paste(sh, (0, 0), sh)
    m = Image.new("L", panel.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, panel.width, panel.height], radius=radius, fill=255)
    img.paste(panel, xy, m)
    ImageDraw.Draw(img).rounded_rectangle([xy[0], xy[1], xy[0] + panel.width, xy[1] + panel.height], radius=radius, outline=INK, width=4)
def wordmark(img, width, center):
    wm = Image.open(WORDMARK).convert("RGBA"); wm = wm.resize((width, int(wm.height * width / wm.width)), Image.LANCZOS)
    img.paste(wm, (center[0] - wm.width // 2, center[1] - wm.height // 2), wm)
    return wm.height

# ---------- cards ----------
def card_hook():
    im = new(CLOUD); blobs(im, [(300, 260, 300, LILAC, 90), (1650, 820, 340, SKY, 90), (1500, 200, 220, CORAL, 55)])
    wordmark(im, 1400, (W // 2, 470))
    d = ImageDraw.Draw(im)
    t = "A desk companion that notices, nudges and cheers"; f = dmsans(42, 600)
    d.text(((W - text_w(d, t, f)) // 2, 800), t, font=f, fill=INK)
    t2 = "HACKATHON · CHIANG MAI · 12 DEC 2026"; f2 = mono(28)
    d.text(((W - text_w(d, t2, f2)) // 2, 900), t2, font=f2, fill="#5a5c63")
    return im

def badge(im, label="ROBIN'S SOFTWARE DEMO: COMING"):
    d = ImageDraw.Draw(im); f = mono(26)
    w = text_w(d, label, f) + 100
    x = W - 70 - w
    d.rounded_rectangle([x, 56, x + w, 116], radius=30, fill=INK)
    d.ellipse([x + 26, 76, x + 46, 96], fill=CORAL)
    d.text((x + 64, 71), label, font=f, fill=CLOUD)

def card_soft_intro():
    im = new(INK); blobs(im, [(400, 300, 300, LILAC, 60), (1600, 800, 320, SKY, 50)])
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([360, 150, 1560, 825], radius=44, outline=LIME, width=6)
    for i in range(0, 1200, 40):  # dashed look
        pass
    d.text((W // 2, 360), "Robin's software demo", font=fredoka(104), fill=CLOUD, anchor="mm")
    d.text((W // 2, 490), "coming", font=fredoka(104), fill=LIME, anchor="mm")
    d.text((W // 2, 640), "Laptop app: posture score, nudges, voice agent, Grok Bot tasks", font=dmsans(36, 500), fill="#C9CAD0", anchor="mm")
    d.text((W // 2, 720), "SLOT FOR ROBIN'S RECORDING · SWAPPABLE IN build_video_v1.py", font=mono(24), fill=SKY, anchor="mm")
    chip(im, (W // 2 - 250, 900), "The software · what you will see", LILAC)
    return im

def card_beat(kind):
    col = {"Notice": SKY, "Nudge": CORAL, "Cheer": LIME, "Delegate": LILAC}[kind]
    copy = {
        "Notice": ("Notice", "The webcam reads your posture and tracks how long you have been sitting.", "01 · LISTENING"),
        "Nudge": ("Nudge", "Slouching or sitting too long? A friendly voice and a coral face say so. Limit: 60 min or 2 hrs, your setting.", "02 · NUDGE"),
        "Cheer": ("Cheer", "You move, it celebrates and resets your sitting timer.", "03 · CHEER"),
        "Delegate": ("Delegate", "Ask out loud. The voice agent hands the task to Grok Bot, and it shows up in your task list.", "04 · DELEGATE"),
    }[kind]
    im = new(CLOUD); blobs(im, [(200, 900, 280, col, 80)])
    d = ImageDraw.Draw(im)
    chip(im, (110, 200), copy[2], col)
    d.text((110, 300), copy[0], font=fredoka(150), fill=INK)
    draw_wrapped(d, (110, 500), copy[1], dmsans(40, 500), "#2a2b30", 640, 58)
    badge(im)
    box = (800, 170, 1840, 960)  # right area
    if kind == "Delegate":
        panel = Image.new("RGB", (1040, 700), "#EFEAFF"); pd = ImageDraw.Draw(panel)
        pd.rounded_rectangle([40, 40, 700, 180], radius=40, fill=CLOUD, outline=INK, width=3)
        pd.text((70, 66), "Hey GrokBalls, can you send", font=dmsans(36, 600), fill=INK)
        pd.text((70, 112), "the invoice reminder?", font=dmsans(36, 600), fill=INK)
        pd.text((40, 195), "YOU · VOICE", font=mono(22), fill="#5a5c63")
        pd.rounded_rectangle([340, 260, 1000, 380], radius=40, fill=LIME, outline=INK, width=3)
        pd.text((370, 288), "On it. Handing this to Grok Bot.", font=dmsans(34, 600), fill=INK)
        pd.text((340, 395), "VOICE AGENT", font=mono(22), fill="#5a5c63")
        pd.rounded_rectangle([40, 470, 1000, 650], radius=30, fill=CLOUD, outline=INK, width=3)
        pd.text((72, 495), "TASKS", font=mono(24), fill="#5a5c63")
        pd.ellipse([72, 550, 102, 580], fill=LILAC, outline=INK, width=3)
        pd.text((120, 545), "Send the invoice reminder", font=dmsans(38, 700), fill=INK)
        pd.text((120, 595), "Delegated to Grok Bot · in progress", font=mono(22), fill="#5a5c63")
        shadowed(im, panel, (800, 190)); 
        d.text((800 + 520, 910), "ILLUSTRATION OF THE FLOW", font=mono(20), fill="#5a5c63", anchor="mm")
        return im
    src = Image.open(SHOTS + ("app-ui-cheer.png" if kind == "Cheer" else "app-ui-alert.png")).convert("RGB")
    if kind == "Notice":
        crop = src
        dd = ImageDraw.Draw(crop); dd.rounded_rectangle([22, 300, 470, 790], radius=24, outline=SKY, width=10)
    else:
        crop = src.crop((470, 100, 1210, 820))
    scale = min(1000 / crop.width, 730 / crop.height)
    panel = crop.resize((int(crop.width * scale), int(crop.height * scale)), Image.LANCZOS)
    x = 800 + (1040 - panel.width) // 2; y = 170 + (790 - panel.height) // 2 + 20
    shadowed(im, panel, (x, y), 30)
    d.text((x + panel.width // 2, y + panel.height + 40), "SCREENSHOT OF ROBIN'S APP · LIVE RECORDING COMING", font=mono(20), fill="#5a5c63", anchor="mm")
    return im

def card_flow():
    im = new(CLOUD); blobs(im, [(1700, 150, 260, LIME, 90), (150, 950, 260, LILAC, 70)])
    d = ImageDraw.Draw(im)
    d.text((110, 90), "How it works", font=fredoka(110, 600), fill=INK)
    d.text((110, 230), "FOUR STEPS FROM YOUR DESK TO DONE", font=mono(28), fill="#5a5c63")
    steps = [("1", "GrokBalls", "The desk companion: camera, mics, round face", LIME),
             ("2", "Node server", "Carries events and voice between the pieces", SKY),
             ("3", "Voice agent", "Listens, talks back, understands the ask", LILAC),
             ("4", "Grok Bot", "Takes the task off your plate", CORAL)]
    bw, gap, x0, y0 = 370, 80, 110, 360
    for i, (n, t, s, col) in enumerate(steps):
        x = x0 + i * (bw + gap)
        d.rounded_rectangle([x, y0 + 10, x + bw, y0 + 580 + 10], radius=40, fill=INK)
        d.rounded_rectangle([x, y0, x + bw, y0 + 580], radius=40, fill=col, outline=INK, width=5)
        d.ellipse([x + 36, y0 + 40, x + 116, y0 + 120], fill=INK)
        d.text((x + 76, y0 + 80), n, font=fredoka(52), fill=CLOUD, anchor="mm")
        d.text((x + 36, y0 + 170), t, font=fredoka(58), fill=INK)
        draw_wrapped(d, (x + 36, y0 + 270), s, dmsans(32, 500), INK, bw - 72, 46)
        if i < 3:
            ax = x + bw + 12
            d.polygon([(ax, y0 + 270), (ax + 56, y0 + 290), (ax, y0 + 310)], fill=INK)
    d.text((110, 1000), "Notice · Nudge · Cheer · Delegate", font=mono(30), fill=INK)
    return im

def card_oss():
    im = new(INK); blobs(im, [(1650, 250, 330, LIME, 70), (250, 850, 300, SKY, 55), (900, 1000, 200, LILAC, 55)])
    d = ImageDraw.Draw(im)
    chip(im, (110, 170), "OPEN SOURCE", LIME, font=mono(32), pad=(34, 16))
    d.text((110, 300), "Built to teach kids", font=fredoka(140), fill=CLOUD)
    d.text((110, 450), "electronics and coding", font=fredoka(140), fill=LIME)
    draw_wrapped(d, (110, 680), "Open the shell, read the code, make your own desk buddy. GrokBalls is a hands-on way to learn how hardware and software meet.", dmsans(42, 500), "#D5D6DB", 1250, 62)
    x = 110
    for lab, col in [("Electronics", SKY), ("Programming", CORAL), ("Making", LILAC)]:
        w, _ = chip(im, (x, 900), lab, col, font=mono(30)); x += w + 24
    return im

def card_close():
    im = new(CLOUD); blobs(im, [(200, 200, 260, LILAC, 80), (1750, 900, 300, SKY, 80), (1700, 150, 200, LIME, 90)])
    d = ImageDraw.Draw(im)
    wordmark(im, 1000, (W // 2, 250))
    team = [("Mathieu", "Software and hardware dev", LIME), ("Robin", "Frontend / Data", SKY), ("Geraldine", "UI designer / Product design", LILAC)]
    bw, gap = 520, 50; x0 = (W - (3 * bw + 2 * gap)) // 2
    for i, (n, r, col) in enumerate(team):
        x = x0 + i * (bw + gap); y = 470
        d.rounded_rectangle([x, y + 8, x + bw, y + 248], radius=36, fill=INK)
        d.rounded_rectangle([x, y, x + bw, y + 240], radius=36, fill=col, outline=INK, width=4)
        d.text((x + 40, y + 50), n, font=fredoka(64), fill=INK)
        d.text((x + 40, y + 150), r, font=dmsans(32, 600), fill=INK)
    d.text((W // 2, 820), "github.com/GeraldinePrado/gpr_grokballs", font=mono(40), fill=INK, anchor="mm")
    d.text((W // 2, 920), "Built for the Grok Bot hackathon, Chiang Mai", font=dmsans(40, 600), fill="#2a2b30", anchor="mm")
    return im

def caption_overlay(text):
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    f = dmsans(40, 600); w = text_w(d, text, f) + 80
    d.rounded_rectangle([90, 900, 90 + w, 900 + 88], radius=44, fill=(16, 17, 20, 225))
    d.ellipse([90 + 28, 900 + 34, 90 + 48, 900 + 54], fill=LIME)
    d.text((90 + 66, 900 + 18), text, font=f, fill=CLOUD)
    p = WORK + "/cap_device.png"; ov.save(p); return p

def save(im, name):
    p = f"{WORK}/{name}.png"; im.save(p); return p

# ---------- ffmpeg helpers ----------
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(" ".join(cmd)); print(r.stderr[-2000:]); sys.exit(1)
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(FPS), "-an", "-movflags", "+faststart"]
def fades(dur, vf): return f"{vf},fade=t=in:st=0:d=0.3,fade=t=out:st={dur-0.3:.2f}:d=0.3"

def seg_still(name, img, dur, zoom=(1.0, 1.0), caption=None):
    out = f"{WORK}/{name}.mp4"; n = int(dur * FPS)
    z0, z1 = zoom
    z = f"{z0}+({z1}-{z0})*on/{n}"
    zp = f"scale=3840:-1,zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS}"
    inputs = ["-loop", "1", "-t", str(dur), "-i", img]
    if caption:
        fc = f"[0:v]{zp}[a];[a][1:v]overlay=0:0,{fades(dur,'format=yuv420p')[:-0] if False else ''}"
        fc = f"[0:v]{zp}[a];[a][1:v]overlay=0:0[b];[b]{fades(dur,'null')}"
        run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-loop", "1", "-t", str(dur), "-i", caption, "-filter_complex", fc, "-t", str(dur)] + ENC + [out])
    else:
        run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-vf", fades(dur, zp), "-t", str(dur)] + ENC + [out])
    return out

def seg_clip(name, path, ss, to, caption=None):
    out = f"{WORK}/{name}.mp4"; dur = to - ss
    base = f"[0:v]scale={W}:{H}:flags=lanczos,setsar=1,fps={FPS}[a]"
    if caption:
        fc = f"{base};[a][1:v]overlay=0:0[b];[b]{fades(dur,'null')}"
        run(["ffmpeg", "-y", "-v", "error", "-ss", str(ss), "-t", str(dur), "-i", path, "-loop", "1", "-t", str(dur), "-i", caption, "-filter_complex", fc, "-t", str(dur)] + ENC + [out])
    else:
        fc = f"{base};[a]{fades(dur,'null')}"
        run(["ffmpeg", "-y", "-v", "error", "-ss", str(ss), "-t", str(dur), "-i", path, "-filter_complex", fc, "-t", str(dur)] + ENC + [out])
    return out

def build():
    cap = caption_overlay(CAPTION_DEVICE)
    R = lambda n: Image.open(RENDERS + n).convert("RGB")
    segs = []
    # SEGMENT LIST (order = final order). Edit durations / swap clips here.
    segs.append(seg_still("01_hook", save(card_hook(), "hook"), 4.0, (1.0, 1.05)))
    segs.append(seg_clip("02a_device_film", FILM, 6.0, 24.0, cap))
    for i, (n, z) in enumerate([("grokball-02-front-3q.png", (1.0, 1.08)), ("grokball-06-screen-detail.png", (1.08, 1.0)), ("grokball-04-rear-3q.png", (1.0, 1.08))]):
        segs.append(seg_still(f"02b_render{i}", save(R(n), f"render{i}"), 2.5, z, cap))
    if SOFTWARE_VIDEO and os.path.exists(SOFTWARE_VIDEO):
        segs.append(seg_clip("03_software_real", SOFTWARE_VIDEO, 0, float(os.environ.get("SOFTWARE_SECONDS", "25")), None))
    else:
        segs.append(seg_still("03a_soft_intro", save(card_soft_intro(), "soft_intro"), 3.5))
        for k in ["Notice", "Nudge", "Cheer", "Delegate"]:
            segs.append(seg_still("03_" + k.lower(), save(card_beat(k), "beat_" + k), 5.5, (1.0, 1.03)))
    segs.append(seg_still("04_flow", save(card_flow(), "flow"), 8.0, (1.0, 1.03)))
    segs.append(seg_still("05_oss", save(card_oss(), "oss"), 6.0, (1.0, 1.04)))
    segs.append(seg_still("06_close", save(card_close(), "close"), 8.0, (1.0, 1.03)))
    lst = WORK + "/list.txt"
    open(lst, "w").write("".join(f"file '{s}'\n" for s in segs))
    final = OUT + "/GrokBalls_Video_v1.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", final])
    run(["ffmpeg", "-y", "-v", "error", "-ss", "2", "-i", final, "-frames:v", "1", "-q:v", "2", OUT + "/GrokBalls_Video_v1_poster.jpg"])
    print("built", final)

if __name__ == "__main__":
    build()
