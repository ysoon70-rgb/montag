---
name: motion-choreography-bible
description: >-
  Core Arabic motion design choreography, timing, easing, scene flow, unified Hugeicons standard, zero-page-flip transitions, and real-screen-content rules. Load before storyboarding, animating, or generating any vertical 9:16 Arabic video or commercial.
---

# Motion Choreography Bible (قواعد الحركة السموذ والاتساق البصري)

Every video produced by this studio MUST obey these exact craft physics so it feels like a **single fluid human-edited commercial** — never a slideshow or AI-generated template.

---

## 1. Scene Architecture & Flow (ترتيب المشاهد والربط)
- **One Scene = One Idea (`مشهد واحد = فكرة وحدة`):** Never cram two points into one scene. Split into two crisp scenes.
- **Proven Narrative Arc:**
  1. **Hook (`0.0s–2.5s`):** Shocking number, relatable question, or visual pattern-interrupt.
  2. **Problem (`2–4s`):** The exact daily pain the viewer feels.
  3. **Solution / Story (`2–4` crisp scenes):** Show the shift, product, or craft step by step.
  4. **Proof (`2–3s`):** Real number, result, or undeniable visual contrast.
  5. **CTA (`2–4s`):** One clear action (hotline, website, or organic comment-bait question).
- **Scene Duration:** `2s–4s` in performance ads | `4s–8s` in storytelling reels. Longer = drop-off.
- **Persistent Match-Cut Bridge (`الربط بين المشاهد`):** Carry ONE anchor element from Scene A into Scene B (e.g. a Hugeicon scales smoothly via `MatchCutIconBridge` to become the next scene's subtle backdrop). The viewer feels ONE continuous film, not disconnected slides.
- **Fixed Arabic RTL Flow Direction (`اتجاه ثابت`):** Arabic reads **Right → Left**. Keep entrances flowing from Right (`+X`) and exits flowing Left (`-X`) consistently across the entire video.

---

## 2. Element Choreography & Unified Icons (الأيقونات والنصوص)
- **Strict Entrance Stagger (`2–4 frames` between layers):**
  1. `f = 0`: Background / Living Camera (`CameraDrift`)
  2. `f = 3`: Headline (`ArabicTextRise` — `ThmanyahSans` / `ThmanyahSerifDisplay`)
  3. `f = 6`: Icon (`IconOvershoot` — `0% -> 110% -> 100%`)
  4. `f = 9`: Small Subtext (`ArabicTextRise`)
- **Official Unified Studio Icon Library — Hugeicons (`@iconify-json/hugeicons` + `@iconify/react`):**
  - **NEVER mix icon packs!** Use **`Hugeicons`** (`+6,140` sleek geometric icons, also available as official Figma plugin *Hugeicons*) exclusively across every video so every icon shares the exact same refined modern stroke weight and corner geometry.
  - **Performance Tip for Remotion:** Never bundle the full 3.3 MB `icons.json` inside Webpack — extract only the 5–10 icons used in that video into a tiny `<20 KB` `icons_subset.json` and call `addCollection(subset)` for instant renders!
- **One Icon Per Point (`StaggeredPointRow`):** When showing 3 points, bring them in sequentially (`8f` stagger) with the exact same `IconOvershoot` (`0 -> 110% -> 100%`) + `ArabicTextRise` motion — ZERO boxes around bullet points!
- **Unified Fast Exit:** Exits are ALWAYS faster than entrances (`6–10 frames` vs `10–15 frames`), and **ALL scene elements exit together** via `useUnifiedExit()`.

---

## 3. Silky-Smooth Motion Physics (كيف تصير الحركة سموذ)
- **ZERO Linear Easing (`ممنوع الحركة الخطية`):**
  - Enter curve (`EASE_ENTER`): `Easing.bezier(0.22, 1, 0.36, 1)` (After Effects F9 + Graph Editor ease-out).
  - Exit curve (`EASE_EXIT`): `Easing.bezier(0.55, 0, 1, 0.45)` (snappy acceleration out).
  - Bridge curve (`EASE_BRIDGE`): `Easing.bezier(0.65, 0, 0.35, 1)`.
- **Timing Windows (`30fps` locked end-to-end — never mix frame rates):**
  - Enter: **`10–15 frames`** (`0.33s–0.50s`)
  - Exit: **`6–10 frames`** (`0.20s–0.33s`)
- **Weight & Overshoot (`الارتداد`):** Icons overshoot `0% -> 110% -> 100%`; headlines gently settle `-3px -> 0px` so every element feels physical weight.
- **Living Camera (`100% -> 105%`):** Every scene runs `CameraDrift` (`1.00 -> 1.05` zoom + subtle `noise2D` breathing) so no frame ever sits frozen.
- **Motion Blur:** Apply subtle directional blur (`4–6px -> 0px`) on fast launch frames & wipes to eliminate stroboscopic stepping.
- **Transition Discipline (ZERO Page-Flips / ZERO Curtain Wipes):** **NEVER** use page-flip transitions, sliding dark wipe curtains, or slideshow presets between scenes. Stick exclusively to **clean rhythmic cuts on voice beats**, **Match-Cut scale bridges (`MatchCutIconBridge`)**, or a whisper-fast `5–6f` cross-fade (`SeamlessSceneFade`).
- **Audio Beat Lock:** Land every scene cut and element pop right on the end of a spoken phrase or beat transient.

---

## 4. Real Contextual Screen Rule (قاعدة الشاشات الحقيقية في الصور واللقطات)
- **MANDATORY whenever generating or filming any image/video showing a phone, laptop, tablet, or monitor:**
  - The screen MUST show a **real, recognizable interface from the exact domain of the ad** (e.g. YouTube Studio / TikTok Ads Manager / Shopify Orders / CIB or Al Rajhi Bank transfer screen / WhatsApp Business chat / the client's actual website or app).
  - **NEVER** allow generic glowing green/blue AI fake charts, nonsense wireframe bars, or blank glowing screens!

---

## 5. Curated Open-Source Inspiration & Tools (GitHub & Figma)
- **Icons (Unified Standard):** [`hugeicons`](https://github.com/hugeicons/hugeicons-react) (`@iconify-json/hugeicons` + `@iconify/react` — official Figma plugin *Hugeicons*) + [`pqoqubbw/icons`](https://github.com/pqoqubbw/icons) (micro-animated SVG inspiration).
- **Motion & Editorial Layout Systems:** [`ibelick/motion-primitives`](https://github.com/ibelick/motion-primitives), [`av/remotion-bits`](https://github.com/av/remotion-bits), [`reactbits.dev`](https://reactbits.dev), [`gl-transitions/gl-transitions`](https://github.com/gl-transitions/gl-transitions).
- **Authentic Social Mockups (No CSS Boxes):** [`lucianodiisouza/open-mock`](https://github.com/lucianodiisouza/open-mock) (22 native chat/social formats) & [`francozanardi/pycaps`](https://github.com/francozanardi/pycaps) (CapCut-style word-by-word captions).
- **Drop-In Studio Engine:** Always import from `templates/MotionPrimitives.tsx` + `templates/ThmanyahFontStyles.tsx`.
