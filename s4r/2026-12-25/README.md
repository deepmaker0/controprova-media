# Sh4ner / S4R: 20 win reels from the Dec 18-23 lives

Vertical 1080x1920, one file per reel for Instagram, YouTube Shorts and X. Files `s4r_12DD_NN_slug_vertical.mp4`, where NN is the publishing order. Covers in `covers/` (9:16, numbers 31-50, same order).

Texts (IG caption, X text, YT title and description), video path and cover path of every reel: `../queue/queue.json`, entries with `prio` 20-39.

## How to publish (Deep, Dec 24)
1. Wait for Deep's "vai".
2. Schedule directly on the socials from Chrome (Deepmaker profile): Instagram web (Meta Business Suite if the web version cannot schedule), YouTube Studio, X. No TikTok. One test reel per social first.
3. Rhythm: 3 reels a day on IG + X (10:30, 14:30, 19:00 Europe/Rome, same reel on both), 1 Short a day on YouTube (10:35).
4. Order: lowest `prio` first, so the older ready reels go out before these. The posts already in Buffer stay there.
5. Always set the cover from `covers/`.
6. After each scheduled post set `ig_done` / `x_done` / `yt_done` to true and push.

Texts: hashtag is exactly #BCGame, never write the casino name as plain text.
