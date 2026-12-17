---
name: remotion-motion-pro
description: >-
  Agency-grade vertical (9:16) motion design in Remotion for TikTok, Instagram Reels, and YouTube Shorts. Zero AI-box clutter, optical focus-pull typography, Kling AI image-to-video integration, edge-to-edge native app UIs, golden Film-Burn & Light-Leak optics, and OOM-safe low-RAM rendering.
---

# Remotion Motion Pro — Zero-AI-Box Cinema Edition (`1080×1920`, `30fps`)

Build vertical commercials and reels that look **100% human-edited (Premiere Pro / CapCut / After Effects / Dior cinema level)** — never like coded AI web cards.

---

## 1. Non-Negotiable Visual Anti-Patterns (NEVER DO THESE)
1. **NO Floating Boxes / Cards / Pill Borders ("ممنوع المربعات"):**
   - Never wrap captions in dark boxes, colored pills, or bordered cards.
   - Never float a fake phone bezel box in the middle of a dark screen — when showing WhatsApp, TikTok, Facebook, or a Banking App, make it **100% edge-to-edge full-screen (`1080×1920`)** like an authentic iOS screen recording.
2. **NO Tacky Mid-Sentence Color Switching:** Never flash random words in harsh red or neon yellow inside white text. Keep pure crisp `#FFFFFF` (or subtle champagne `#F3E5CC` for luxury) with clean typographic hierarchy (size + weight).
3. **NO Quotation Marks (`""`, `«»`), NO 4-Digit Timers (`00:01`), NO Page Numbers (`1/5`), NO Captions Under Reactions.**
4. **NO Human Faces on B-Roll / Product Commercials:** Hands-only, product close-ups, or clean atmosphere only.
5. **NO Mismatched Products:** Every shot in a perfume/food commercial must show the **exact same bottle/meal** — never mix different caps, colors, or dishes (e.g. no burger in a Mosahab ad, no street cars opening a perfume ad).
6. **NO Ugly Pixel-Mosaic Squares:** Use silky full-slide frosted glass (`backdropFilter: 'blur(22px)'`, `rgba(14,14,18,0.34)`) to soften backgrounds cleanly.

---

## 2. The Pro GitHub Cinema Motion Stack
Recommended packages installed in the shared studio `node_modules`:
- `@remotion/noise` (`noise2D`): Organic 35mm handheld camera micro-drift & breathing (never robotic `Math.sin()`!).
- `@remotion/transitions` (`TransitionSeries`, `fade`) + custom lightweight CSS **`FilmBurnSweep`** & **`CinemaAmberLeak`** (`mixBlendMode: 'screen'`): Real golden 35mm cinema light leaks & optical film-burn transitions at zero WebGL VRAM risk.
- **Optical Focus-Pull Typography (`CinemaTitle`):** Pull titles into crisp focus (`blur(10px -> 0px)` + gentle `20px` rise + smooth cubic easing) directly over a subtle gradient vignette.
- **Kling 2.5 Turbo AI Image-to-Video (`1440×1440` -> `720×1280`):** Animate the exact official product photo (e.g. a luxury perfume bottle) with golden sunlight refraction & delicate mist while preserving 100% label & shape fidelity — far superior to sliding a flat 2D cutout PNG.
- **Real Open-Source Companions from GitHub:**
  - `av/remotion-bits` & `lifeprompt-team/remotion-scenes` (reusable pro motion blocks)
  - `gl-transitions/gl-transitions` (optical GLSL transitions)
  - `lucianodiisouza/open-mock` (authentic native social/chat mockups)
  - `francozanardi/pycaps` (word-by-word CapCut-style kinetic captions)

---

## 3. Proven Commercial Templates Included (`templates/`)
1. **Luxury Perfume / Product Cinema (`TabooCinemaComposition.tsx`):** Single matching bottle + Kling AI animated hero + `FilmBurnSweep` + `CinemaAmberLeak` + `noise2D` drift + Focus-Pull typography + ZERO boxes.
2. **B2B / SaaS / Fintech POV (`PaymobComposition.tsx`):** Edge-to-edge full-screen native WhatsApp (authentic `#0B141A` SVG doodle wallpaper, `#005C4B` green bubbles, blue read ticks) -> minimalist borderless Checkout -> edge-to-edge native Egyptian Bank App (`CIB Egypt` live balance roll-up) -> borderless hotline outro.
3. **Viral Storytelling + Comedy Reactions (`EgyptStoryComposition.tsx`):** 100% real moving HD B-roll inside edge-to-edge native Facebook/TikTok ad feeds + 3 full-frame 9:16 comedy reactions **WITH THEIR REAL ORIGINAL AUDIO** cleanly sequenced with VO pauses + dedicated comment-bait closing screen.
4. **Fast-Cut Food Comparison (`BazookaComposition.tsx`):** Frosted-glass blurred opener -> accurate visual contrast (only 2 tiny pieces in empty box) -> live 50/50 split screen -> fast `1.1s–2.0s` real-footage montage.

---

## 4. Pacing, Safe Zones & RTL Precision
- **Fast Cut Rhythm:** `1.2s–2.3s` per visual beat; `18s–26s` ideal commercial length (`30s–33s` for multi-reaction storytelling).
- **TikTok / Reels Safe Zones (`1080×1920`):** `top >= 140px`, `bottom >= 290px`, `left/right >= 64px`, lower-right button clearance `>= 130px`.
- **Official Default Arabic Typeface — Thmanyah (`خط ثمانية`):** Always bundle `fonts/thmanyah/*/woff2/*.woff2` (local master: `D:\Production_Studio\00_Fonts\Thmanyah\`) and import `ThmanyahFontStyles.tsx`:
  - `ThmanyahSans` (`700/900` headlines, `400/500` UI & sublines) for modern ads, B2B, food, and TikTok/Reels.
  - `ThmanyahSerifDisplay` (`700/900`) for luxury cinema commercials (perfumes, fashion, storytelling).
  - `ThmanyahSerifText` (`400/700`) for refined editorial copy.
- Always set `direction: 'rtl'` explicitly on every Arabic container.

---

## 5. OOM-Proof Rendering & Mastering (Low-RAM Windows / D: Drive)
- Set `TEMP`, `TMP`, `NPM_CONFIG_CACHE`, `XDG_CACHE_HOME` to `D:\DevTools\cache\...`.
- Pre-transcode all HEVC/H.265 TikTok clips to H.264 `yuv420p` `30fps` `720×1280` before feeding into `<OffthreadVideo>`.
- Always render with:
  ```powershell
  npx.cmd remotion render $bundle CompositionId $out --concurrency=1 --image-format=jpeg --jpeg-quality=94 --offthreadvideo-cache-size-in-bytes=67108864 --codec=h264 --crf=18 --pixel-format=yuv420p
  ```
- For compositions with many `<OffthreadVideo>` clips, render in 120–180 frame chunks and stitch losslessly via FFmpeg `-f concat -c copy`, then mux with pure `-14 LUFS` mastered VO (`-pix_fmt yuv420p -color_range tv -movflags +faststart -maxrate 2200k–2400k`).
- Always extract a **2fps full-video contact sheet** and visually inspect EVERY frame before delivery.
