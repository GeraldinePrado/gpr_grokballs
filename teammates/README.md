# Teammates' projects (synced copies)

These folders are synced copies of the teammates' own repos, copied without their .git folders so the whole GrokBalls project lives in one place. The teammates' repos stay the source of truth.

| Folder | Teammate | Source repo | Source commit | Synced at |
|---|---|---|---|---|
| [robin_rbn_grokballs](robin_rbn_grokballs) | Robin, Frontend / Data | https://github.com/robinklaj1/rbn_grokballs | 4fe3738 (committed 12 Dec 2026, 2:00 PM Bangkok) | 12 Dec 2026, 2:52 PM Bangkok |
| [mathieu_hardware](mathieu_hardware) | Mathieu, Software and Hardware Dev | https://github.com/MatioRIGARD/grok_hackathon_2026_12_12 | 7951046 (committed 12 Dec 2026, 3:19 PM Bangkok) | 12 Dec 2026, 3:30 PM Bangkok |

## Changes made to the copies

- robin_rbn_grokballs/.env.example was left out because it holds the Grok Bot webhook URL. Its key fields were empty.
- In robin_rbn_grokballs/server.js the hardcoded default webhook URL was replaced with the placeholder 'YOUR_WEBHOOK_URL'. Set WEBHOOK_URL in the environment to run it.
- No API keys or webhook keys were found in either repo. Keys are read from environment variables.

## Notes

- Mathieu's repo uses Git LFS for CAD, image, video and zip files. Here those files are stored as normal files, and all of them are under 50 MB.
- Update at 2:57 PM Bangkok: Mathieu's commit ef8307e adds renders/grokball-01-front.png, grokball-02-front-3q.png, grokball-03-side.png and grokball-04-rear-3q.png. These are stored with Git LFS in his repo, so the real image files were downloaded and checked against their LFS checksums before copying.
- demo/work/s150.png and demo/work/s450.png are tracked in Mathieu's repo even though his .gitignore lists demo/work/, so they were force-added here to keep the copy complete.
- Update at 3:22 PM Bangkok: mathieu_hardware refreshed to his commit a7d181f. It adds renders/grokball-05-top.png, grokball-06-screen-detail.png, two animated WebPs, the demo videos in demo/out-final and demo/video/public/assets/hardware, and the Remotion source for the 20 s hardware showcase. All LFS files were downloaded and checked against their LFS sha256 before copying. Nothing over 95 MB was skipped (no file is that large). A secret scan found nothing.
- His English hardware film (grokball-en.mp4, commit c2f34bf) was removed from his main branch in 58ce247, so it is not in this copy. It lives in his git history, and the GrokBalls video v1 in video/v1 used it.
- Update: mathieu_hardware refreshed to his commit 7951046, which exports the final 20 s hardware film demo/out-final/grokball-hardware.mp4 and adds a download player. LFS files were downloaded and checked against their LFS sha256. Robin copy is still at e8b27c9, his latest.
