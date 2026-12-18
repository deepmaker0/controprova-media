# Sh4ner Buffer refill queue

`queue.json` = reels waiting to be published, in `prio` order (lowest first). Each entry: `url` (raw.githubusercontent video), `ig`, `x`, `yt_title`, `yt` texts, and `ig_done` / `x_done` / `yt_done` flags.

## Refill rules (Deep, Dec 2026)
- Buffer org `6acc9667b69ae34bb5fea62c`. Channels: Instagram `6b0f24b58541f09ecb0ee035`, X `6b0f254c8541f09ecb0ee536`, YouTube `6b0f25068541f09ecb0ee2d3`.
- Buffer free plan: **max 10 scheduled posts in total**. Never go above 10. Drafts and error posts: leave them alone.
- **Instagram + X together: 3 reels per day**, slots 10:30, 14:30, 19:00 Europe/Rome (dueAt with +01:00). The IG post and the X post of a reel share the same slot (2 scheduled posts).
- **YouTube: max 1 per day**, slot 10:35 Europe/Rome.
- New posts go into the first free slot after the latest already-scheduled post of that channel (and after now). If the queue runs past December, it simply continues into January.
- Order: lowest `prio` first, among entries whose flag is still false (IG/X and YT are scheduled independently, each in prio order).
- Video: `upload_asset` with the entry `url`, then `create_post` with the asset id (video `thumbnailOffset` 900), schedulingType automatic, mode customScheduled.
  - IG: text `ig`, metadata.instagram {type: reel, shouldShareToFeed: true}.
  - X: text `x`.
  - YT: text `yt`, metadata.youtube {type: short, title: `yt_title`, categoryId: "20"}.
- After each successful post set the matching flag true, then commit and push `queue.json` (author Claude <noreply@anthropic.com>).
- Never edit, delete or reschedule posts that are already in Buffer. If a create fails, stop and report it.
- Brand text rule: never write BC.GAME / BCGame / bc game as text; hashtag is exactly #BCGame (already in the texts, don't rewrite them).
