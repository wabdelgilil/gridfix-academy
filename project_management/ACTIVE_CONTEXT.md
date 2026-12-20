# Active Operational Context & Radar

> **Current Sprint / Focus:** CMRP Course 100% Rendered (21/21 Complete YouTube Packages) & PMP 2026 Upgrade Live  
> **Last Reconciled:** 2026-12-20 (`a7c0aab` + CMRP 4.4–7.1 audio/render)  
> **Status:** All 21 CMRP episodes (`1.1–7.1`) have complete audio, 1080p Masterclass MP4, Short 9:16 MP4, Thumbnail, `.srt`, and upload guides in `deliverables/youtube/`. CFM `0.1–0.3` silent-ready.

---

## 1. Active Radar & Next Priorities

1. **Completed Initiative:** كورس محترف إدارة المشاريع (PMP) — 12 محطة و55 درساً وفق مخطط يوليو 2026 ودليل PMBOK الإصدار 8، بعد إعادة بناء عالجت ثغرات التدقيق المستقل.
   - الأوزان المعتمدة: الأفراد 33%، العمليات 41%، بيئة الأعمال 26% في `curriculum.ts` **و** ملفات المحطات؛ 26 مهمة موثّقة في `src/data/pmpEcoTasks.ts` وخريطة `project_management/EXAM_COVERAGE_PMP.md`.
   - 180 سؤالاً في 240 دقيقة (80 ثانية/سؤال)، بنمط محاكي واحد كامل وتوزيع 59/74/47 حسب المجال.
   - 55 درساً بمتوسط ~1,200 كلمة، ولكل درس مفهوم وسيناريو بأرقام محسوبة وأداة تعليمية وكويز 4 أسئلة (220 سؤالاً).
   - 880 شرحاً للإجابات بلا تكرار وبحد أدنى 20 حرفاً؛ إظهار شرح الإجابة الصحيحة بعد الخطأ، محاولة مدعومة بالتلميح، ومجموعتا حالة مشتركتان.
   - الذكاء الاصطناعي التوليدي والاستدامة/ESG وتحقيق الفوائد تُدرَّس كأدوات قرار لا ككلمات مفتاحية؛ القيود المتبقية موثّقة في `EXAM_COVERAGE_PMP.md` (لا صوت PMP، تغطية محدودة للحالات، بلا تحقق سيكومتري مستقل).
2. **Active Initiative — Production Loop Plan (خطة اللوب الإنتاجي للفيديوهات والصوت):**
   - **المرحلة الأولى (التجهيز الصامت المتوالي — Zero Quota):**
     1. إنشاء مكون تفاعلي للموقع (`src/components/islands/visuals/<course>/`) وتضمينه في ملف الدرس `.mdx` (النسختين العربية والإنجليزية).
     2. بناء مشاهد Remotion (`Ch01–Ch05` بالتناوب بين `EditorialSheet` و`ScadaFrame`، بالإضافة إلى `Masterclass` 16:9 و`Short` 9:16 و`Thumbnail` الأفقي والرأسي) وملف `DraftTimings.json`.
     3. تجهيز سكربت الصوت الموحد (`video-studio/scripts/generate-*-single-audio.mjs`) بدمج فوري مع `whisper.cpp` لتوليد التوقيتات وملف `.srt` ودليل نشر اليوتيوب (خالي من أقواس `<` و`>`).
     4. تسجيل التكوينات الأربعة في `video-studio/src/Root.tsx` واجتياز `npm run typecheck` و`npm run verify` والرفع على `master`.
   - **المرحلة الثانية (توليد الصوت والرندر بالتوازي — عند تجدد الكوتة):**
     - استغلال وقت الرندر في تشغيل سكربت توليد الصوت للحلقة التالية (`gemini-2.5-flash-preview-tts` بحد أقصى 10 طلبات يومياً للطبقة المجانية)، ثم تصدير حزمة اليوتيوب الكاملة في `deliverables/youtube/`.
   - **المرحلة الثالثة (الربط بالموقع بعد الرفع):**
     - فور نشر الحلقة على اليوتيوب، يُستبدل العرض التقديمي القديم وصوت القيادة في صفحة الدرس بمشغّل اليوتيوب المدمج مباشرة.
   - **الموقف الحالي للحلقات:**
     - **CMRP (21 / 21 درساً):** `1.1–4.3` منشورة ومربوطة على اليوتيوب؛ `4.4–7.1` (9 حلقات) اكتمل توليد الصوت ورندر حزم اليوتيوب بالكامل في `deliverables/youtube/cmrp-4-4` حتى `cmrp-7-1` وجاهزة للرفع.
     - **CFM (3 / 38 درساً):** `0.1–0.3` جاهزة بالكامل للصوت والرندر؛ والبقية (`1.1–12.1`) مجدولة عند الانتقال لكورس CFM.
3. **Deterministic Gate Status:**
   - `video-studio typecheck`: PASS (`tsc --noEmit`, 0 errors)
   - `astro check`: PASS (606 files, 0 errors, 0 warnings, 0 hints)
   - `npm run qa:ar`: PASS (Zero machine-translated non-words)
   - `npm run test`: PASS (37/37 tests pass across 14 suites)
   - `npm run format:check`: PASS (All files formatted cleanly)

---

## 2. Governance Artifacts in Place

- **Tier-0 Micro-Kernel:** [AGENTS.md](../AGENTS.md) (50 lines $\le$ 90 limit)
- **Tool Pointer:** [GEMINI.md](../GEMINI.md)
- **Living Specifications:** [SRS.md](../SRS.md), [README.md](../README.md), [CHANGELOG.md](../CHANGELOG.md)
- **Architecture & ADRs:** [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md), [docs/ANTI_PATTERNS.md](../docs/ANTI_PATTERNS.md), [docs/adrs/ADR-001](../docs/adrs/ADR-001-engineering-governance-and-architecture.md)
- **Domain Memory:** [docs/memory/INDEX.md](../docs/memory/INDEX.md) (`arabic_quality.md`, `pedagogy_and_figures.md`, `video_constitution.md`)
- **Technical Debt:** [TECH_DEBT_REGISTER.md](TECH_DEBT_REGISTER.md)
