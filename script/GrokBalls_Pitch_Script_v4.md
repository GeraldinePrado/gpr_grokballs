# GrokBalls pitch script v4 (4 minutes)

Total: 554 words. Updated with the real software from Robin's repo. Placeholders in [BRACKETS] are for the team to fill.

## Slide 1: Cover (0:00 to 0:20, 47 words)

Hi everyone, we are [TEAM NAME]. Grok Bot is an AI teammate with its own computer. It works for us online, around the clock. Today we want to show you what happens when we give it a body. Meet GrokBalls, your desk buddy that has your back.

## Slide 2: Problem and solution (0:20 to 0:47, 62 words)

Here is the thing. Grok Bot lives online, finishing jobs while we sleep. But the people it helps sit at a desk for hours. Same posture, eyes on a screen, breaks skipped. And a phone alarm lives on the very screen we are stuck on, so we swipe it away. Our best teammate had no way to tap us on the shoulder.

## Slide 3: Meet GrokBalls (0:47 to 1:15, 63 words)

So we gave Grok Bot a body. GrokBalls is a small, friendly robot on your desk. It does three things. It watches how you sit, through a camera. It nudges you out loud with a short, kind line when you slouch. And it listens, so you can ask for help and it hands the job to Grok Bot. Not an alarm. A friend.

## Slide 4: How it works (1:15 to 1:40, 58 words)

Here is how it works. See, nudge, talk, delegate. A camera and a pose model read your shoulders and ears and give a posture score. If it stays low for three seconds, the ring turns red and the robot speaks. Hold the space bar to talk to it. And real jobs go to Grok Bot, which answers back.

## Slide 5: Hardware (placeholders remain) (1:40 to 2:06, 60 words)

Today our prototype runs on a laptop. The webcam is the eyes, the screen is the face, and the speaker is the voice. [HARDWARE TEAMMATE] built the hardware side. [TEAM TO FILL: name the sensors, what they measure, the board, and how it connects.] The idea is simple: sense on the device, and only wake the Bot when it matters.

## Slide 6: Software flow (2:06 to 2:36, 71 words)

On the software side, our teammate Robin built the flow, and one command starts it. The page reads your posture right in the browser. A voice agent can check it, show a card, or hand a task to Grok Bot. A chief bot picks a research bot or a drafting bot, and the answer comes back in the robot's voice. If the webhook fails, the server asks the xAI API directly.

## Slide 7: Live demo (placeholders remain) (2:36 to 3:06, 68 words)

Let us show you. [START DEMO] I sit up straight and press calibrate. Now I slouch. After three seconds the ring turns red, and GrokBalls tells me to sit up. The score recovers. Now I hold space and ask for a real job. It goes to Grok Bot, a card appears, and the robot reads the answer. If the live demo misbehaves, we have a recorded clip ready.

## Slide 8: Why a body (3:06 to 3:33, 62 words)

Why give a Bot a body? Because software gets ignored. A phone alert is a one-way ping on the screen you are stuck on. GrokBalls sits in your line of sight, has a face that is easy to like, and behind that face is a real Grok Bot you can talk back to. It is not another notification. It is a presence.

## Slide 9: Where it goes next (3:33 to 3:51, 42 words)

Where does this go? Our roadmap already lists food ordering, errands, meeting notes, phone distraction alerts and eye breaks. More jobs, more care, and one buddy on every desk. Healthy habits, delivered by a friend that never gets tired of reminding us.

## Slide 10: Close (3:51 to 4:00, 21 words)

GrokBalls. Grok Bot, in the physical world. Your desk buddy that has your back. Thank you, we would love your questions.

## Notes

- Pitches are strictly 4 minutes per the event page. Cut slide 9 first if you run long.
- Backup: if the live demo fails, play the pre-recorded clip.
- Facts come from github.com/robinklaj1/rbn_grokballs: posture score under 75 for 3 seconds triggers a nudge, at most one per 30 seconds; Calibrate has a 3 second countdown.

