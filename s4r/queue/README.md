# Sh4ner publishing (from Dec 25 2026: native schedulers, NOT Buffer)

Buffer is no longer used to publish: never refill it. All 32 entries of `queue.json` are scheduled (flags true). Plans: `ig_x_plan.json` (Instagram + X), `yt_plan.json` (YouTube), links and titles in `links_scheduled.json`.
- YouTube Studio: max 3 a day (10:35, 14:30, 19:00), cover included. Helper: `yt_helper.js`.
- Instagram: Meta Business Suite reels composer, "Share to: sh4ne_r", cover included, 3 a day (10:30, 14:30, 19:00). Helper: `ig_helper.js`.
- X: studio.x.com library, same slots as Instagram.
- file_upload takes max 3.8 MB per call: encode to about 25 MB (7 parts of 3.7 MB) and rebuild the file in the page.
- **Always verify on the real lists at the end** (X: https://x.com/compose/post/unsent/scheduled, Meta: scheduled posts, YouTube: Content). On Dec 25 four X posts looked done but were not in the list.
- Published links go into Deep's shared Excel: see the project doc `claude/sh4ner-link-excel-aggiornamento.md`.

---
(Old Buffer rules, kept for reference only)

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

## Notes from Dec 25 afternoon (specials)
- Meta and X block fetch from GitHub: add a file input to the page, upload the parts (3.7 MB each) into it and join them there. For Instagram keep them in a second business.facebook.com tab that answers the BroadcastChannel `s4r` messages of `ig_helper.js`. YouTube can fetch the GitHub files directly.
- X: studio.x.com library > Post icon > text > Schedule > day, time, Save > Done.
