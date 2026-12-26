# Active Operational Context & Radar

> **Current Sprint / Focus:** PMP Templates Studio (12 Fillable Forms) Live on `/pmp/templates/`  
> **Last Reconciled:** 2026-12-22 (`cd6eba4` + 4 specialized 2026/Agile templates)  
> **Status:** PMP 55/55 interactive visual boards, 2026 exam formats, and all **12** PMP Templates (`/pmp/templates/`) are complete and verified. CMRP 21/21 YouTube episodes synced.

---

## 1. Active Radar & Next Priorities

1. **Completed Initiative (`PMP Templates Studio — 12 Forms`):**
   - **Route & Entry:** `/pmp/templates/` (`src/pages/pmp/templates.astro`) linked directly from `/pmp/` (`src/pages/[course]/index.astro`).
   - **12 Fillable Templates (`src/components/islands/tools/pmp/templates/`):**
     1. Project Charter
     2. Stakeholder Register & Engagement Matrix
     3. WBS & RACI Matrix (with single-Accountable `A` highlight)
     4. Interactive Gantt Chart (with live timeline bars)
     5. Project Management Plan
     6. Risk & EMV Register (auto-calculates EMV & net exposure)
     7. Change Request / CCB Log
     8. Project Closure & Lessons Learned
     9. Team Charter & Ground Rules (People)
     10. Product Backlog & Sprint Plan (Agile/Hybrid + Story Points velocity)
     11. Business Case & Benefits Realization Plan (Business Env)
     12. Vendor & ESG Evaluation Matrix (weighted 40/35/25 score)
   - **Next Phase:** Phase 2 — PMP YouTube video production.

2. **Completed Initiative (`master 90817af`):** كورس محترف إدارة المشاريع (PMP) — 12 محطة و55 درساً وفق مخطط يوليو 2026 ودليل PMBOK الإصدار 8.
   - الأوزان المعتمدة: الأفراد 33%، العمليات 41%، بيئة الأعمال 26% في `curriculum.ts` وملفات المحطات؛ 26 مهمة موثّقة في `src/data/pmpEcoTasks.ts` وخريطة `project_management/EXAM_COVERAGE_PMP.md`.
   - 180 سؤالاً في 240 دقيقة (80 ثانية/سؤال)، بنمط محاكي واحد كامل وتوزيع 59/74/47 حسب المجال، مع **30 سؤالاً مستقلاً** في `mock-pmp-standalone.ts` ودعم أنماط **2026 (`Multi-Select` + `Matching`)** في `GenericExamRunner.tsx`، و**976 شرحاً** موثقاً.
   - **55/55 درساً** مغطاة بلوحات بصرية تفاعلية مخصصة (`src/components/islands/visuals/pmp/` — 10 لوحات تفاعلية) بالإضافة إلى الأداة التطبيقية وكويز السيناريوهات.

3. **Completed Initiative (`master 5c6e7a7`):** CMRP 21/21 YouTube episodes rendered, published, and linked on the website (`lesson-cmrp-*.mdx`). CFM `0.1–0.3` silent-ready.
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
     - **PMP (55 / 55 درساً جاهزة في Remotion Studio):** اكتمل بناء جميع المحطات `0` إلى `11` (`55 / 55` درساً) بأسلوب القصص الكرتونية (`CartoonStudio`) والرسوم البيانية الحية مع حفظ نصوص الشرح الطبيعي والأمثلة الرقمية في `video-studio/src/data/pmpScriptsRegistry.json` جاهزة للتسجيل الصوتي (Zero Quota spent)، واعتماد **`PMP 1.1` (`Pmp11Masterclass`)** كمرجع قياسي مكتمل بالصوت والمزامنة عبر Whisper (`docs/memory/video_constitution.md`).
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
