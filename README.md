# Arabic Video Studio Pro Kit (مهارات المونتاج والإعلانات + مكتبات الرياكشنات)

مجموعة كاملة ومفتوحة للاستخدام مع **أي موديل ذكاء اصطناعي** (Claude Code / Cursor / Codex / Gemini CLI / Antigravity / ChatGPT) لإنتاج إعلانات وفيديوهات عمودية (`9:16` — TikTok / Reels / Shorts) للسوق **السعودي** و**المصري** بأسلوب بشري حقيقي خالي تماماً من «مربعات وحركات الـ AI».

---

## هيكل المستودع (Repository Structure)

```text
├── AGENTS.md                           # القوانين التشغيلية الذهبية (تُقرأ تلقائياً من أغلب الوكلاء)
├── CLAUDE.md                           # نقطة دخول تلقائية لـ Claude Code / Claude Projects
├── .cursorrules                        # نقطة دخول تلقائية لـ Cursor
├── skills/
│   ├── motion-choreography-bible/SKILL.md # دستور الحركة السموذ (Ease + ارتداد + Stagger + أيقونات Hugeicons الموحدة + بدون تقليب صفحات + شاشات حقيقية)
│   ├── remotion-motion-pro/SKILL.md    # هندسة الموشن السينمائي (صفر مربعات + Film Burn + Light Leaks + Kling AI)
│   ├── human-arabic-scripting/SKILL.md # كتابة الهوكات والسكربتات البشرية (سعودي + مصري + 20 ستايل)
│   ├── ffmpeg-mastering/SKILL.md       # ماستر صوتي -14 LUFS (بدون موسيقى) + فحص بصري 2fps
│   ├── egypt-market-production-kit/    # دليل السوق المصري الكامل (أصوات ElevenLabs + 19 رياكشن موضح + بي رول)
│   ├── ad-research-monid/SKILL.md      # بحث الإعلانات والمنافسين عبر Monid (الباقة المجانية أولاً)
│   └── brand-kit-20click/SKILL.md      # الهوية الرسمية لـ 20 نقرة
├── agents/
│   ├── creative-director.md            # برومبت المخرج الإبداعي (تقطيع المشاهد والهوك)
│   ├── motion-engineer.md              # برومبت مهندس الموشن (Remotion + FFmpeg)
│   └── video-qa-reviewer.md            # برومبت مراجع الجودة البصرية قبل التسليم
├── libraries/
│   ├── Saudi_Reactions_Library.xlsx            # ملف إكسل الرياكشنات السعودية الأصلي
│   ├── Egypt_Reactions_Library.xlsx            # ملف إكسل الرياكشنات المصرية الأصلي
│   ├── Saudi_Reactions_Audit_Complete.csv      # فحص وتصنيف كامل للرياكشنات السعودية
│   ├── Saudi_Reactions_Audit_Complete.md       # ملخص نصي كامل للرياكشنات السعودية
│   ├── Egypt_Reactions_Clarified.csv           # توضيح الـ 19 رياكشن الغامضة + أفضل 35 رياكشن مصري
│   ├── Egypt_Identity_Script_Voices.csv        # أصوات ElevenLabs المصرية المعتمدة ودليل اللهجة
│   ├── Egypt_BRoll_Inventory.csv               # فهرس مكتبة البي رول المصرية (بدون وجوه)
│   └── Production_Room_20Styles_References.csv # مراجع الـ 20 ستايل تسويقي من تيك توك وإنستقرام
└── fonts/
    └── thmanyah/                       # خط ثمانية الرسمي المعتمد (Sans + Serif Display + Serif Text بـ woff2 و otf)
└── templates/
    ├── MotionPrimitives.tsx            # محرك الحركة الموحد (CameraDrift + IconOvershoot + ArabicTextRise + MatchCutBridge + SeamlessSceneFade)
    ├── ThmanyahFontStyles.tsx          # مكوّن تحميل خط ثمانية الجاهز مباشرة في Remotion
    ├── TabooCinemaComposition.tsx      # قالب العطور السينمائي (Kling AI + Focus-Pull + Film Burn + صفر مربعات)
    ├── PaymobComposition.tsx           # قالب الشركات B2B (واتساب أصلي + دفع + بنك CIB ملء الشاشة)
    ├── EgyptStoryComposition.tsx       # قالب الستوري تيلينق بالرياكشنات بأصواتها الحقيقية + إعلان فيسبوك/تيك توك
    └── BazookaComposition.tsx          # قالب المقارنة السريعة للمطاعم باللقطات الحقيقية + الزجاج المصنفر
```

---

## طريقة الاستخدام مع أي موديل ذكاء اصطناعي

1. **Claude Code / Cursor / Codex / Antigravity:**
   اعمل `git clone` للمستودع وافتحه كـ Workspace — الوكيل سيقرأ `AGENTS.md` / `CLAUDE.md` / `.cursorrules` تلقائياً.
2. **ChatGPT / Claude Web Projects:**
   ارفع `AGENTS.md` + ملفات `skills/*/SKILL.md` + ملفات الإكسل/CSV من `libraries/` داخل Project Knowledge، ثم اطلب مباشرة:
   > «اشتغل حسب قواعد `AGENTS.md` ومهارات `skills/` لبناء إعلان عمودي 9:16 لبراند [الاسم] بستايل [الستايل].»

---

## الحزم البرمجية الموصى بها لـ Remotion
```bash
npm install remotion @remotion/cli @remotion/noise @remotion/transitions @remotion/light-leaks @remotion/motion-blur @remotion/captions @iconify/react @iconify-json/hugeicons gl-transitions
```
