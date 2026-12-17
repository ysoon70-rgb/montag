# Video Studio Pro — Universal AI Agent Operating Rules (Saudi & Egypt)

> Load this file automatically in **Claude Code, Cursor, Codex, Gemini CLI, ChatGPT, or Antigravity** before scripting, designing, coding, or rendering any vertical 9:16 Arabic video ad.

---

## 1. Visual Craft & Anti-AI Rules (MANDATORY — ZERO EXCEPTIONS)
1. **ZERO AI Boxes / ZERO Visual Clutter ("ممنوع المربعات"):**
   - NEVER wrap captions inside rectangular boxes, rounded cards, frosted pills, or fake borders.
   - NEVER place mobile UIs (WhatsApp, Bank App, TikTok, Facebook) inside small floating phone bezels or nested rectangular cards — make native app screens **100% full-screen edge-to-edge (`1080×1920`)** like a genuine smartphone screen recording.
2. **ZERO Tacky Text Formatting:**
   - NEVER use red/yellow mid-sentence text color-switching gimmicks.
   - NEVER put quotation marks (`""`, `«»`), 4-digit fake timers (`00:01`), page numbers (`1/5`), or explanatory labels underneath reactions.
   - Use pure crisp editorial white (`#FFFFFF`) or soft champagne (`#F3E5CC`) with the **official studio default Arabic font family: Thmanyah (`خط ثمانية`)** bundled in `fonts/thmanyah/` (`ThmanyahFontStyles.tsx`):
     - **`ThmanyahSans`** (`300/400/500/700/900`): Default for modern ads, B2B, UI screens, fast-cut TikTok/Reels, and captions.
     - **`ThmanyahSerifDisplay`** (`300/400/500/700/900`): Luxury cinema headlines (perfumes, storytelling, editorial reveals).
     - **`ThmanyahSerifText`** (`400/500/700/900`): Narrative subtitles and brand-story copy.
   - Always set `direction: 'rtl'`, optical focus-pull (`blur(10px -> 0px)`), and soft ambient drop shadow over a subtle gradient vignette.
3. **ZERO Human Faces on B-Roll / Product Commercials:**
   - Keep B-roll & product commercials strictly **hands-only, product-focused, or atmospheric**. (Human faces appear ONLY inside intentional comedy reaction clips.)
4. **100% Single-Product & Visual-Script Continuity:**
   - Never mix two different product bottles/caps/dishes across shots of the same commercial (e.g. a black-cap bottle in one clip and an emerald-cap bottle in another).
   - Every visual cut must literally match what the voiceover says (e.g. if VO says "two tiny pieces", the box must show ONLY 2 tiny pieces — never a pile of chicken; if VO is about perfume, NEVER open with street cars).
5. **Silky Frosted Glass Blur (Never Ugly Mosaic Blocks):**
   - When concealing a competitor logo or softening an opening frame, prefer full-frame silky frosted glass (`backdrop-filter: blur(20px)`) or clean natural blur over blocky pixel-mosaic squares.
6. **Real Contextual Screens on Phones & Laptops (NEVER Fake AI Charts):**
   - Whenever generating or shooting any image/video featuring a phone, laptop, tablet, or monitor, the screen MUST display a real, recognizable interface directly tied to the ad's topic (e.g. YouTube Studio, TikTok Ads Manager, Shopify Orders, CIB / Al Rajhi Bank app, WhatsApp Business, or the client's actual website) — NEVER generic glowing AI graphs or abstract lines.
7. **Motion Choreography Physics & Unified Icon Library (`skills/motion-choreography-bible/SKILL.md`):**
   - **One Scene = One Idea** (`2–4s` ads, `4–8s` stories), arc: `Hook -> Problem -> Solution/Story (2–4 scenes) -> Proof -> CTA`.
   - **Fixed Arabic RTL Flow:** Right → Left consistently; carry a **Match-Cut Bridge element** (`MatchCutIconBridge`) between key scenes so the video feels like ONE continuous piece.
   - **Strict Layer Stagger (`2–4f`):** Background (`f=0`) -> Title (`f=3`) -> Icon (`f=6`) -> Subtext (`f=9`).
   - **Unified Icon Standard:** Exclusively **`Hugeicons`** (`@iconify-json/hugeicons` + `@iconify/react` — official Figma plugin *Hugeicons*, `+6,140` refined geometric icons; NEVER mix icon packs! Always extract a tiny per-video JSON subset instead of bundling the full JSON). Icon enters `0% -> 110% -> 100%` overshoot (`IconOvershoot`); text enters slide-up + fade (`ArabicTextRise`); **all elements exit together faster (`6–10f`)**.
   - **ZERO Linear Easing & ZERO Page-Flip / Curtain Wipes:** Always use `EASE_ENTER` (`cubic-bezier(0.22, 1, 0.36, 1)`) over `10–15f`, `EASE_EXIT` over `6–10f`, constant `100% -> 105%` `CameraDrift`, motion blur on fast launches, locked `30fps` end-to-end. **NEVER use page-flip or dark wipe curtains** between scenes — use direct rhythmic cuts, `MatchCutIconBridge`, or `SeamlessSceneFade` (`5f`). Always reuse `templates/MotionPrimitives.tsx` + `templates/ThmanyahFontStyles.tsx`.

---

## 2. Audio & Sound Design Rules
1. **ZERO Background Music by Default** (unless the user explicitly requests music).
2. **ZERO Fake Synthesized Page-Flip / Pink-Noise Whoosh SFX** (they sound cheap and robotic).
3. **Pure Broadcast-Mastered Voiceover (`-14 LUFS`, `TP -1.5 dB`, `48 kHz AAC 192k`)** with `highpass=f=80` and gentle vocal compression (`ratio=2.2`).
4. **Real Reaction Audio Rule:** Whenever including Egyptian or Saudi comedy reaction clips, **KEEP THEIR ORIGINAL FUNNY AUDIO** and pause the VO cleanly during each `1.8s–3.0s` reaction beat so voices never clash.
5. **Voice Gender & Dialect Match:**
   - Match voice gender & vibe to the product (e.g. soft classy Egyptian female voice like `Asmaa` for luxury perfume; lively warm Egyptian male voice like `Mohamed Refaey` for B2B, food, and comedy storytelling).
   - Strictly separate **Cairo Egyptian** vs **Saudi Gulf** dialects (zero cross-dialect leakage, zero MSA/AI clichés).
   - Strict ElevenLabs spend discipline: **`generations_count: 1`** per take; always listen to generated audio before rendering to catch duplicate phrases or hallucinated tails.

---

## 3. Technical Execution & Low-RAM Rendering Rules (Windows / D: Drive)
1. **D: Drive Only:** Keep all projects, media, and caches on `D:\` (`TEMP=D:\DevTools\cache\tmp`, `TMP=D:\DevTools\cache\tmp`, `NPM_CONFIG_CACHE=D:\DevTools\cache\npm`, `XDG_CACHE_HOME=D:\DevTools\cache`). Use `npm.cmd` and `npx.cmd` in PowerShell.
2. **OOM-Proof Remotion Rendering:**
   - Always render `<OffthreadVideo>` projects with:
     `--concurrency=1 --image-format=jpeg --jpeg-quality=94 --offthreadvideo-cache-size-in-bytes=67108864`
   - Prefer single-mounted `<Sequence>` + lightweight CSS optical `FilmBurnSweep` / `noise2D` `CinemaAmberLeak` over double-mounted WebGL `<TransitionSeries>` canvases on low-RAM machines.
   - For heavy videos, render in clean 120–200 frame chunks and stitch losslessly via FFmpeg concat.
3. **Mandatory Full-Video Visual QA:**
   - Before delivering ANY video, extract a **2fps full-video contact sheet** via FFmpeg and visually inspect EVERY frame for RTL alignment, safe zones (`top >= 140px`, `bottom >= 260px`, `left/right >= 64px`), zero blank frames, zero faces on B-roll, and zero overlap.
   - Final H.264 encode: `yuv420p`, `-color_range tv`, `-movflags +faststart`, `-maxrate 2200k–2400k`. Delete all `*_raw.mp4` and temp folders once QA passes.
4. **No Unapproved Publishing or Pushing:** Never publish to social media or push to GitHub without explicit user confirmation.

---

## 4. Repository Map (Read These Skills & Libraries)
- **Skills:** `skills/motion-choreography-bible/SKILL.md`, `skills/remotion-motion-pro/SKILL.md`, `skills/human-arabic-scripting/SKILL.md`, `skills/ffmpeg-mastering/SKILL.md`, `skills/egypt-market-production-kit/SKILL.md`, `skills/ad-research-monid/SKILL.md`, `skills/brand-kit-20click/SKILL.md`
- **Specialist Roles:** `agents/creative-director.md`, `agents/motion-engineer.md`, `agents/video-qa-reviewer.md`
- **Excel & Audited Libraries:** `libraries/Saudi_Reactions_Library.xlsx`, `libraries/Egypt_Reactions_Library.xlsx`, `libraries/Saudi_Reactions_Audit_Complete.csv`, `libraries/Egypt_Reactions_Clarified.csv`, `libraries/Production_Room_20Styles_References.csv`
- **Reference Remotion Templates:** `templates/TabooCinemaComposition.tsx`, `templates/PaymobComposition.tsx`, `templates/EgyptStoryComposition.tsx`, `templates/BazookaComposition.tsx`
