# GrokBalls

**Grok Bot, in the physical world.** GrokBalls is a cute desk companion that gives a Grok Bot a body. It watches your posture and sitting time, talks with you and nudges you like a friend. Built for the Grok Bot Hackathon, Chiang Mai, 12 Dec 2026.

Tagline: *Your desk buddy that has your back.*

## How it works
1. Device sensors check posture and sitting time on the device.
2. The device sends a small webhook event: `sat_45`, `slouch_2` or `break_back`.
3. The GrokBalls Bot, a real Grok Bot, picks one short, kind line.
4. The ball replies with voice, face and LED.

The webhook URL and its key are never stored in this repo. Keep the key in the device config or an environment variable.

## Brand
Logo, palette, brand books and the pitch deck template live in [brand/](brand/README.md).
