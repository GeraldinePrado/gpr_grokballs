#!/usr/bin/env python3
"""GrokBalls hackathon video v2 (short cut, about 1:40).
Structure: 3 s wordmark intro -> Mathieu's hardware footage (about 48 s) -> Robin's software demo slot (about 45 s).
No other title cards. Reuses the card helpers from build_video_v1.py.

ROBIN'S DEMO (default: his PRIORITY take from the rbn_grokballs repo, highlight edit; his audio is kept).
Drop in a new recording or retime the cuts with one command:
    SOFTWARE_VIDEO=/path/to/robin_demo.mp4 SOFTWARE_CUTS="0.5-23.4,30-46.2,51.2-62.5,96.4-106.2,143.55-152.3" python3 build_video_v2.py
Uncut fallback (full take):  SOFTWARE_MODE=full OUTNAME=GrokBalls_Video_v2_full python3 build_video_v2.py
Output: video/GrokBalls_Video_v2.mp4 (+ poster). Edit the SEGMENTS lists in build() to reorder or retime.
"""
import os, subprocess, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_video_v1 as v1
from PIL import Image, ImageDraw

ROOT, OUT = v1.ROOT, v1.OUT
WORK = OUT + "/work/v2"; os.makedirs(WORK, exist_ok=True)
W, H, FPS = v1.W, v1.H, v1.FPS
M = v1.M
FILM = v1.FILM
ROBIN_DEFAULT = ROOT + "/teammate/rbn_grokballs/demo/GrokBalls_demo_PRIORITY.mp4"
SOFTWARE_VIDEO = os.environ.get("SOFTWARE_VIDEO", ROBIN_DEFAULT)
SOFTWARE_MODE = os.environ.get("SOFTWARE_MODE", "highlight")
OUTNAME = os.environ.get("OUTNAME", "GrokBalls_Video_v2")
# highlight cuts from Robin's PRIORITY take (start-end seconds, all on silences between sentences):
# 0.5-23.4 intro, posture nudge, cheer | 30-46.2 delegate a task | 51.2-62.5 voice question and answer | 96.4-106.2 answer shown | 143.55-152.3 recap and close
DEFAULT_CUTS = "0.5-23.4,30-46.2,51.2-62.5,96.4-106.2,143.55-152.3"
XF = 0.3
SOFTWARE_SECONDS = float(os.environ.get("SOFTWARE_SECONDS", "45"))
SOFTWARE_START = float(os.environ.get("SOFTWARE_START", "0"))
CAP = "Hardware design by Mathieu · prototype in progress"

A_ENC = ["-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2"]
V_ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(FPS)]
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(" ".join(cmd)); print(r.stderr[-2000:]); sys.exit(1)
def fades(d): return f"fade=t=in:st=0:d=0.3,fade=t=out:st={d-0.3:.2f}:d=0.3"
SIL = lambda d: ["-f", "lavfi", "-t", f"{d}", "-i", "anullsrc=r=48000:cl=stereo"]

def card_intro():
    im = v1.new(v1.CLOUD); v1.blobs(im, [(300, 260, 300, v1.LILAC, 90), (1650, 820, 340, v1.SKY, 90), (1500, 200, 220, v1.CORAL, 55)])
    v1.wordmark(im, 1500, (W // 2, H // 2))
    return im
def save(im, n):
    p = f"{WORK}/{n}.png"; im.save(p); return p

def seg_still(name, img, dur, zoom=(1.0, 1.0), caption=None):
    out = f"{WORK}/{name}.mp4"; n = int(dur * FPS); z0, z1 = zoom
    zp = f"scale=3840:-1,zoompan=z='{z0}+({z1}-{z0})*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS}"
    cmd = ["ffmpeg", "-y", "-v", "error", "-loop", "1", "-t", str(dur), "-i", img]
    if caption:
        cmd += ["-loop", "1", "-t", str(dur), "-i", caption] + SIL(dur)
        fc = f"[0:v]{zp}[a];[a][1:v]overlay=0:0[b];[b]{fades(dur)}[v]"; amap = "2:a"
    else:
        cmd += SIL(dur); fc = f"[0:v]{zp},{fades(dur)}[v]"; amap = "1:a"
    run(cmd + ["-filter_complex", fc, "-map", "[v]", "-map", amap, "-t", str(dur)] + V_ENC + A_ENC + [out])
    return out

def has_audio(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=codec_type", "-of", "csv=p=0", p], capture_output=True, text=True)
    return "audio" in r.stdout

def seg_clip(name, path, ss, dur, caption=None, fit=False, keep_audio=False):
    out = f"{WORK}/{name}.mp4"
    scale = (f"scale={W}:{H}:force_original_aspect_ratio=decrease:flags=lanczos,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=0xF7F6F2,setsar=1,fps={FPS}" if fit
             else f"scale={W}:{H}:flags=lanczos,setsar=1,fps={FPS}")
    cmd = ["ffmpeg", "-y", "-v", "error", "-ss", str(ss), "-t", str(dur), "-i", path]
    n = 1
    if caption: cmd += ["-loop", "1", "-t", str(dur), "-i", caption]; n = 2
    aud = keep_audio and has_audio(path)
    if not aud: cmd += SIL(dur)
    vchain = f"[0:v]{scale}[a]" + (f";[a][1:v]overlay=0:0[b];[b]{fades(dur)}[v]" if caption else f";[a]{fades(dur)}[v]")
    amap = "0:a" if aud else f"{n}:a"
    if aud: vchain += f";[0:a]afade=t=in:st=0:d=0.3,afade=t=out:st={dur-0.3:.2f}:d=0.3,aresample=48000[aa]"; amap = "[aa]"
    run(cmd + ["-filter_complex", vchain, "-map", "[v]", "-map", amap, "-t", str(dur)] + V_ENC + A_ENC + [out])
    return out

def webp_to_clip(name, path, dur):
    fd = f"{WORK}/{name}_frames"; os.makedirs(fd, exist_ok=True)
    im = Image.open(path); n = im.n_frames; ds = []
    for i in range(n):
        im.seek(i); im.convert("RGB").save(f"{fd}/f{i:03d}.png"); ds.append(im.info.get("duration", 66) or 66)
    fps = 1000.0 / (sum(ds) / len(ds))
    loop = f"{WORK}/{name}_loop.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-framerate", f"{fps:.3f}", "-i", f"{fd}/f%03d.png", "-vf", f"scale={W}:{H}:flags=lanczos,fps={FPS}"] + V_ENC + ["-an", loop])
    out = f"{WORK}/{name}.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-stream_loop", "-1", "-i", loop] + SIL(dur) + ["-i", CAPFILE, "-filter_complex", f"[0:v][2:v]overlay=0:0,{fades(dur)}[v]", "-map", "[v]", "-map", "1:a", "-t", str(dur)] + V_ENC + A_ENC + [out])
    return out

def robin_highlight(path, cuts, name="s_highlight"):
    """Cut sentences-aligned chunks from Robin's recording and join with short crossfades (video xfade + audio acrossfade). Speech is never sped up."""
    out = f"{WORK}/{name}.mp4"
    cmd = ["ffmpeg", "-y", "-v", "error"]
    for a, b in cuts: cmd += ["-ss", str(a), "-t", str(b - a), "-i", path]
    n = len(cuts); fc = []
    sc = f"scale={W}:{H}:force_original_aspect_ratio=decrease:flags=lanczos,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=0xF7F6F2,setsar=1,fps={FPS},format=yuv420p"
    for i in range(n): fc.append(f"[{i}:v]{sc}[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}]")
    cur_v, cur_a, acc = "v0", "a0", cuts[0][1] - cuts[0][0]
    for i in range(1, n):
        off = acc - XF
        fc.append(f"[{cur_v}][v{i}]xfade=transition=fade:duration={XF}:offset={off:.3f}[x{i}]")
        fc.append(f"[{cur_a}][a{i}]acrossfade=d={XF}:c1=tri:c2=tri[ax{i}]")
        cur_v, cur_a = f"x{i}", f"ax{i}"; acc += (cuts[i][1] - cuts[i][0]) - XF
    fc.append(f"[{cur_v}]fade=t=in:st=0:d=0.3,fade=t=out:st={acc-0.3:.3f}:d=0.3[vf];[{cur_a}]afade=t=in:st=0:d=0.3,afade=t=out:st={acc-0.3:.3f}:d=0.3[af]")
    run(cmd + ["-filter_complex", ";".join(fc), "-map", "[vf]", "-map", "[af]"] + V_ENC + A_ENC + [out])
    return out

def build():
    global CAPFILE
    CAPFILE = v1.caption_overlay(CAP)
    R = lambda n: Image.open(M + "/renders/" + n).convert("RGB")
    def rend(i, n, d, z): return seg_still(f"h{i}", save(R(n), f"r{i}"), d, z, CAPFILE)
    # ---- SEGMENTS (order = final order): intro, Mathieu's hardware (about 40 s), Robin's software ----
    intro = [seg_still("00_intro", save(card_intro(), "intro"), 3.0, (1.0, 1.04))]
    hardware = [
        rend(1, "grokball-02-front-3q.png", 3.0, (1.0, 1.08)),
        rend(2, "grokball-06-screen-detail.png", 3.0, (1.08, 1.0)),
        seg_clip("h3_film", FILM, 0, 24.0, CAPFILE),            # Mathieu's film: PCB boards, exploded view, assembly
        webp_to_clip("h4_turn", M + "/renders/grokball-anim-turn.webp", 4.0),
        rend(6, "grokball-04-rear-3q.png", 3.0, (1.06, 1.0)),
        webp_to_clip("h8_eyes", M + "/renders/grokball-anim-eyes.webp", 3.0),
    ]
    if SOFTWARE_VIDEO and os.path.exists(SOFTWARE_VIDEO):
        if SOFTWARE_MODE == "full":
            dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", SOFTWARE_VIDEO], capture_output=True, text=True).stdout)
            software = [seg_clip("s_full", SOFTWARE_VIDEO, 0, dur - 0.05, None, fit=True, keep_audio=True)]
        else:
            cuts = [tuple(float(x) for x in c.split("-")) for c in os.environ.get("SOFTWARE_CUTS", DEFAULT_CUTS).split(",")]
            software = [robin_highlight(SOFTWARE_VIDEO, cuts)]
    else:
        # placeholder slot (about 45 s) used only when no recording is available
        software = [seg_still("s0_slot", save(v1.card_soft_intro(), "slot"), 5.0)]
        for k in ["Notice", "Nudge", "Cheer", "Delegate"]:
            software.append(seg_still("s_" + k.lower(), save(v1.card_beat(k), "beat_" + k), 10.0, (1.0, 1.03)))
    segs = intro + hardware + software
    lst = f"{WORK}/list_{OUTNAME}.txt"
    open(lst, "w").write("".join(f"file '{s}'\n" for s in segs))
    final = f"{OUT}/{OUTNAME}.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", final])
    run(["ffmpeg", "-y", "-v", "error", "-ss", "1.5", "-i", final, "-frames:v", "1", "-q:v", "2", f"{OUT}/{OUTNAME}_poster.jpg"])
    print("built", final)

if __name__ == "__main__":
    build()
