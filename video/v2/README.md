# GrokBalls hackathon video v2

- GrokBalls_Video_v2.mp4: 1:50.7, 1920x1080, 30 fps, H.264 + AAC. 3 s wordmark intro, Mathieu's hardware footage (40 s, no audio), Robin's PRIORITY demo as a highlight edit (67.7 s, his audio kept, 0.3 s crossfades, speech never sped up).
- GrokBalls_Video_v2_full.mp4: 3:15. Same intro and hardware, then Robin's full PRIORITY take, uncut (2:32). Fallback.
- Robin's cuts (seconds in GrokBalls_demo_PRIORITY.mp4, repo robinklaj1/rbn_grokballs commit e8b27c9): 0.5-23.4, 30-46.2, 51.2-62.5, 96.4-106.2, 143.55-152.3

Rebuild or swap Robin's recording (needs ffmpeg + PIL; paths inside the script point at the box):
    SOFTWARE_VIDEO=/path/to/robin_demo.mp4 SOFTWARE_CUTS="0.5-23.4,30-46.2,51.2-62.5,96.4-106.2,143.55-152.3" python3 build_video_v2.py
Uncut: SOFTWARE_MODE=full OUTNAME=GrokBalls_Video_v2_full python3 build_video_v2.py
build_video_v1.py is a helper module imported by v2.
