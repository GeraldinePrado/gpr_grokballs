# GrokBalls

**Grok Bot, in the physical world.** GrokBalls is a cute desk companion that gives a Grok Bot a body. It watches your posture and sitting time, talks with you and nudges you like a friend. Built for the Grok Bot Hackathon, Chiang Mai, 12 Dec 2026.

Tagline: *Your desk buddy that has your back.*

## Current version

**Deck v14 is the current pitch deck.** It is the 3-slide recap (the v13 thank-you slide removed, its open source line, team and repo link moved to slide 1) that follows the hardware video by Mathieu and the software demo video by Robin, for a presentation under 2 minutes 30 seconds. Drive folder for v14 (Google Slides, PDF, PPTX and script): https://drive.google.com/drive/folders/1_P872e752gZraHaxOdOgp7X324BOPmTE

Previous version, deck v13: https://drive.google.com/drive/folders/1fkoDvJ0_556X-0DzA5bwT64Cq7oIpz33 It is a 4-slide recap that follows the hardware video by Mathieu and the software demo video by Robin, for a presentation under 2 minutes 30 seconds. Drive folder for v13 (Google Slides, PDF, PPTX and script): https://drive.google.com/drive/folders/1fkoDvJ0_556X-0DzA5bwT64Cq7oIpz33


Deck v10: https://drive.google.com/drive/folders/1sk9Iw53ApXYi5plDP0ShVUi5s67rLpcx

Deck v9: https://drive.google.com/drive/folders/1-oRUd1GUoSy1jwCQ3v_VQK2IinAG_ULE

Versions are numbered v1, v2, v3 and so on. Older versions stay in place so every step can be traced.

## How it works

1. GrokBalls, the physical desk companion, senses posture and sitting time and interacts with you.
2. The Node server is the hub that routes jobs and reads answers aloud.
3. The voice agent listens and speaks.
4. Grok Bot does the real work and sends the answer back.

The software is in Robin's repo: https://github.com/robinklaj1/rbn_grokballs

Webhook URLs and keys are never stored in this repo. Keep them in the device config or an environment variable.

## Repository layout

| Folder | Contents |
|---|---|
| [brand/logo](brand/logo) | v1 and v2 logo set: SVG and PNG, light and dark, stacked and horizontal, mascot states, "Powered by Grok Bot" lockups, palette |
| [brand/v1](brand/v1), [brand/v2](brand/v2) | Brand books v1 and v2 (PDF and Markdown) and the v1 and v2 deck templates |
| [brand/v3](brand/v3) | Brand book v3 (PDF), v3 logo pack (SVG, PNG and zip), Pebble and Peek concept renders |
| [brand/v03_kit](brand/v03_kit) | Official v03 brand kit: Pebble primary, Peek secondary, primary light and dark lockups, ink wordmark, official wordmark PNG, slide asset kit notes |
| [deck/v1](deck/v1) to [deck/v14](deck/v14) | Pitch deck by version: PPTX, PDF and the build script `build_deck_vN.js` (plus script data JSON where it exists) |
| [script](script) | 4-minute pitch scripts v3, v4, v5, v6, v7, v9, v10, v11, v12, v13 and v14 |
| [previews](previews) | Contact sheets, covers and slide previews per deck version, brand book covers, app UI screenshots, logo sheet v3, landing page v1 previews. Device render crops for v11 are in [brand/v03_kit/png/mathieu_v11](brand/v03_kit/png/mathieu_v11) |
| [hero](hero) | Hero v3 concepts A to D and the A2 alternate |
| [teammates](teammates) | Synced copies of the teammates' own repos: Robin's app and server, and Mathieu's hardware design. See [teammates/README.md](teammates/README.md). |
| [landing](landing) | Landing page v1 (self-contained HTML plus the v1 source and assets). The landing page was dropped after v1 and gets no further versions. |

## Deck versions

| Version | Slides | What changed |
|---|---|---|
| v1 | 9 | Initial pitch deck template with the v1 brand. |
| v2 | 9 | Grok Bot alignment: "Grok Bot, in the physical world" story, webhook flow (sat_45, slouch_2, break_back), how-it-works slide. |
| v3 | 10 | First 4-minute hackathon pitch: 10 slides, footer "GrokBalls v3", Notice / Nudge / Cheer story, hardware, software and demo slides left as team placeholders. Script v3. |
| v4 | 10 | Filled from Robin's repo: camera and pose model posture score, see / nudge / talk / delegate flow, laptop prototype, software flow (browser page, Node server, voice agent, Grok Bot) with a safety net if the webhook is silent. Script v4. |
| v5 | 10 | Software and hardware slides refined against the repo. Script v5. |
| v6 | 10 | Brand v3 look: Fredoka and DM Sans type, Pebble concept renders. Script v6. |
| v7 | 11 | 11 slides with a new app features slide. Official v03 kit: Pebble as main character, Peek as sidekick, Notice / Nudge / Cheer brought back. Software flow shown as the four steps GrokBalls, Node server, voice agent, Grok Bot. Middle dot footers. Script v7. |
| v8 | 11 | Content and visuals updated from Robin's newer pushes, using the official wordmark. Footers still read "GrokBalls v7". No separate script v8. |
| v9 | 11 | Same content as v8 (no new repo pushes since 2:00 PM Bangkok); footers corrected to "GrokBalls v9". PDF, PPTX and Google Slides all come from the same build. Script v9. |
| v10 | 11 | Team roles added: Mathieu, Software and Hardware Dev; Robin, Frontend / Data; Geraldine, UI Designer / Product Design. Slide 5 is now Mathieu's hardware design: an ESP32-S3 sphere (115 mm) with an OV2640 camera, 4 MEMS microphones, a round 1.75 inch AMOLED face, a Hall sensor, a stepper head pan, an 8 LED ring and a 1600 mAh battery, marked design only, not built; today's demo still runs on a laptop. Slide 9 image fixed to the Pebble expressions render, and slide 10 packaging image fixed to the concept render with the official wordmark. Footers say "GrokBalls v10". Script v10. |
| v11 | 11 | Mathieu's real device renders (his renders/ folder) replace the Pebble placeholder images. GrokBalls is shown as one product: Mathieu's device running Robin's software. The break reminder is a user setting of 60 min or 2 hrs (slides 4 and 7). Today's live demo is Robin's app on a laptop; the device prototype is in progress. Footers say "GrokBalls v11". Script v11. |
| v12 | 11 | Open source idea added: the project is open source and can be used to teach children electronics and programming (slides 3, 10 and 11). Slide 8 has a slot for Robin's recorded demo video of the software, coming soon, with app screenshots as the fallback. Slide 9 has a real proof point: in Robin's app, a posture score below 75 for 3 seconds triggers a nudge. The closing slide links the repo github.com/GeraldinePrado/gpr_grokballs. Footers say "GrokBalls v12". Script v12. |
| v13 | 4 | Short recap deck for the new run order: hardware video by Mathieu, software demo video by Robin, then 4 recap slides, total under 2 minutes 30 seconds. Slide 1 what GrokBalls is, slide 2 two 16:9 video placeholder slots (Video 1 Hardware by Mathieu, Video 2 Software demo by Robin), slide 3 the four-step flow GrokBalls device, Node server, Voice agent, Grok Bot, with the sitting limit as your choice, 60 min or 2 hrs, slide 4 open source and built to teach kids electronics and coding, the team and the repo link. Hardware and software detail lives in the videos. Footers say "GrokBalls v13". Script v13, about 95 words. |
| **v14 (current)** | 3 | Same as v13 without the thank-you slide. Slide 1 adds the line "This project is open source and can be used to teach electronics and programming to children." and a small footer with the team (Mathieu, Software and Hardware Dev; Robin, Frontend / Data; Geraldine, UI Designer / Product Design) and github.com/GeraldinePrado/gpr_grokballs. Slides 2 and 3 unchanged. Footers say "GrokBalls v14". Script v14, about 35 seconds. |

Still open in v14: the two videos for the slide 2 slots (Mathieu's hardware video, Robin's software demo video).

## Brand versions

- **v1:** initial logo, palette, brand book and 9-slide pitch template.
- **v2:** aligned with Grok Bot branding, "Powered by Grok Bot" lockup and co-branding rules.
- **v3:** Pebble and Peek concept renders, v3 logo pack, brand book v3.
- **v03 kit:** official kit from the team with the Pebble and Peek look, the official wordmark and slide asset rules.

## Palette

| Name | Hex |
|---|---|
| Ink | #101114 |
| Cloud | #F7F6F2 |
| Spark Lime | #C8F542 |
| Nudge Coral | #FF6B4A |
| Sky Sip | #5CC8FF |
| Dusk Lilac | #A99BFF |

## Typography

| Use | Font |
|---|---|
| Wordmark | Fredoka Bold 700, customised |
| Headlines | Fredoka SemiBold 600 |
| Body and interface | DM Sans 400 to 700 |
| Agent status and telemetry | IBM Plex Mono 400 to 500 |

## Co-branding

Use the plain text "Powered by Grok Bot" with the supplied lockups. Do not redraw or imitate the Grok, xAI or SpaceXSI logos or the Grok Bot characters. Use an official logo only if the organizers supply one.
