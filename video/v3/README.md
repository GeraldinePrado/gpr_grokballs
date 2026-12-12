# GrokBalls hackathon video v3

- GrokBalls_Video_v3.mp4: 1:30.8, 1920x1080, 30 fps, H.264 + AAC. 3 s wordmark intro, Mathieu's final hardware film grokball-hardware.mp4 (20 s, 1280x720, no audio track, padded to 16:9), Robin's PRIORITY demo highlight (67.7 s, his audio kept).
- GrokBalls_Video_v3_full.mp4: 2:55.3. Same intro and hardware film, then Robin's full PRIORITY take, uncut.
- source/grokball-hardware.mp4: Mathieu's final film (his commit 7951046, LFS sha256 verified).
- Robin's cuts (seconds in GrokBalls_demo_PRIORITY.mp4, commit e8b27c9): 0.5-23.4, 30-46.2, 51.2-62.5, 96.4-106.2, 143.55-152.3

Rebuild: python3 build_video_v3.py (highlight). Uncut: SOFTWARE_MODE=full OUTNAME=GrokBalls_Video_v3_full python3 build_video_v3.py. build_video_v1.py is a helper module.
