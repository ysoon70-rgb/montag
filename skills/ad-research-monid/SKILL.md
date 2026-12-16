---
name: ad-research-monid
description: >-
  Competitor ad and viral video research for Saudi and Gulf markets using Monid MCP. Use before scripting or designing motion ads to pull top-performing TikTok videos, hooks, durations, and TikTok Creative Center Top Ads at zero or minimal cost.
---

# Ad Research via Monid (Free-First Playbook)

Always ground ad hooks, pacing, and creative angles in live Saudi/Gulf TikTok data before writing scripts or storyboards.

## 1. Always Start With the Free Tier (`$0.00`)
Use `monid_run` with `provider: "sft"`, `endpoint: "/free/tiktok/search"`, and `maxCost: 0`:
- Run 2–3 focused Arabic queries for the target industry (e.g., `"موشن جرافيك عيادة اسنان"`, `"اعلان عيادة تجميل الرياض"`, `"اعلان مطعم موشن جرافيك"`).
- Set `sortBy: "most-liked"` and `limit: 15`.
- Extract from results: `url`, `author.handle`, `views`, `likes`, `shares`, `comments`, `durationSeconds`, and opening hook text.

## 2. Optional Paid Escalation (Ask First If Needed)
Only when the user wants official paid-ad benchmarks from TikTok Creative Center:
- Call `monid_inspect` first, then `monid_run` on `provider: "everyinfra"`, `endpoint: "/tiktok/top_ads"` with `country: "SA"`, `time_window: "30d"` (~`$0.0008` per call).
- For stock photo fallback via Monid, use `provider: "anyapi"`, `endpoint: "/unsplash.search_photos"` with `orientation: "portrait"`, tight `limit` (4–5), and explicit `maxCost: 0.015`.

## 3. Research Deliverable Format
Always summarize findings concisely in Arabic with:
1. Top 5–8 real links with views, likes, shares, and duration.
2. Winning hook patterns (first 2 seconds).
3. Optimal duration and scene-cut rhythm for Remotion.
4. Three concrete ad angles tailored to the user's brand (`20Click` or `Alsirdab`).
