# معيار الإنتاج الذهبي لفيديوهات CMRP (Video Engine v3 — Full Course Standard)

> **إلزامي لكل وكيل منفّذ (`cmrp-video-v3-builder`):** اقرأ هذا الدليل كاملاً **وقارنه بملفات العينة المرجعية `video-studio/src/lessons/cmrp-4-2-v3/`** قبل كتابة أي سطر كود. أي مخرج يخالف هذه القواعد سيُرفَض في بوابة التدقيق البصري المستقلة (`Visual QA Gate`) التي ينفّذها مدير المشروع.

## 1. حدود الصلاحيات وحماية النسخ القديمة (Strict Isolation)

1. **ممنوع تعديل `video-studio/src/Root.tsx`:** مدير المشروع وحده يسجّل الحلقات بعد اجتياز التدقيق البصري، لمنع تعارض التعديلات بين الوكلاء المتوازين.
2. **ممنوع لمس النسخة القديمة:** مجلد `video-studio/src/lessons/cmrp-X-Y/` وملفات `cmrpXYMasterTimings.json` تبقى كما هي 100% للمقارنة جنباً إلى جنب في Remotion Studio.
3. **الملفات المسموح بإنشائها فقط لكل درس `X.Y`:**
   - `video-studio/src/data/cmrpXYV3Script.json` (ملف الحوار الكامل المتوافق مع `VoiceTut-TTS` المحلي + كلمات ارتكاز Whisper).
   - `video-studio/src/data/cmrpXYV3DraftTimings.json` (التوقيتات المبدئية الدقيقة بـ `fps: 30` وضربات `subBeats`).
   - `video-studio/src/lessons/cmrp-X-Y-v3/copy.ts` (قاموس النصوص ثنائي اللغة `Localized = { ar, en }` لتأسيس البنية الإنجليزية).
   - `video-studio/src/lessons/cmrp-X-Y-v3/Ch01*.tsx` حتى `Ch07SummaryOutro.tsx` (7 فصول).
   - `video-studio/src/lessons/cmrp-X-Y-v3/CmrpXYV3Masterclass.tsx` (الماستر كلاس الكامل 16:9).
   - `video-studio/src/lessons/cmrp-X-Y-v3/ShortCmrpXYV3.tsx` (الفيديو القصير 9:16 — 45 ثانية / `1350` فريم).
   - `video-studio/src/lessons/cmrp-X-Y-v3/ThumbnailCmrpXYV3.tsx` (الصورة المصغرة 16:9 — `1280×720`).

## 2. عمق الكورس الكامل ومصدر الحقيقة الواحد (Zero Skimping & Zero Content Drift)

- **مصدر الحقيقة الوحيد:** اقرأ بالكامل ملف الدرس المطوّر `src/content/lessons/cmrp/lesson-cmrp-X-Y.mdx` + ملف العرض `src/data/visual-decks/cmrp/lesson-cmrp-X-Y.json` + ملف الكويز `src/data/quiz/cmrp/quiz-cmrp-X-Y.ts` + مكونات الرسوم الخمسة المستوردة في الدرس داخل `src/components/islands/visuals/cmrp/`.
- **كورس حقيقي بلا اختصار:** مدة الحلقة **10 إلى 13 دقيقة** (`18,000 – 23,400` فريم @ `30fps`) وعدد كلمات الحوار العربي في `narrationAr` بين **`1,350` و`1,750` كلمة** (+ `95–125` كلمة في `shortScriptAr`).
- **الأسلوب الصوتي في `cmrpXYV3Script.json`:**
  - مهندس استشاري مصري خبير وودود يشرح بوضوح وطبيعية بشرية (ممنوع جمل الذكاء الاصطناعي النمطية وممنوع الحشو).
  - **شرط الصوت المحلي (`VoiceTut-TTS`):** كل كلمة إنجليزية أو رمز داخل `narrationAr` يُكتب بنطقه العربي الطبيعي المنطوق (مثل: «سي إم آر بي»، «آر سي إم»، «إف إم إي إيه»، «أو إي إي»، «رايم») بحيث يعطي الفحص عبر `video-studio/scripts/egyptian-tts-normalizer.mjs` نتيجة **`latinLeft: false`** على كل الفصول السبعة والـ Short!
  - ممنوع الأرقام المتعارضة مع الدرس `.mdx`: استخدم نفس رموز المعدات والأرقام والحالات المصنعية المحلولة في الدرس حرفياً.

## 3. المعمارية البصرية السباعية ومكتبة `video-studio/src/v3/`

استورد دائماً من `../../v3/` (`EditorialSheetV3`, `ScadaFrameV3`, `SvgBiText`, `t`, `BRAND_COPY`, `CameraRig`, `ShutterReveal`, `ProgressHairline`, `ExamChallengeFrame`, `StampSlam`, `beatSpring`, `beatProgress`, `resolveBeat`) ومن `../../design/CartoonStudio` (`CartoonCharacter`, `CartoonSpeechBubble`).

### هيكل الفصول السبعة الإلزامي (تنوع بصري كامل — Anti-Card-Fatigue):
1. **`Ch01` (الخطّاف القصصي — `EditorialSheetV3` + `CartoonStudio`):** تشبيه الحياة اليومية من بداية الدرس في مشهد كرتوني حي ثم الانتقال للمعضلة المصنعية بالأرقام.
2. **`Ch02` (المحور الهندسي الأول — `EditorialSheetV3`):** استعارة بصرية حية (مسار تدفق، ميزان، طبقات مقطوعة، أو رسم هندسي تفاعلي متحرك مع `subBeats`).
3. **`Ch03` (المعادلة أو المصفوفة الجوهرية — `EditorialSheetV3`):** تفكيك المعادلة/المصفوفة + مثال مصنعي محلول + كشف فخ مفاهيمي بصري.
4. **`Ch04` (التطبيق العملي / القواعد الميدانية — `EditorialSheetV3`):** لوحة تخطيط / آلة / شجرة قرار / محاكاة حركة حية بانتقالات حقيقية بين الحالات.
5. **`Ch05` (مختبر الأرقام والحالة المصنعية — `ScadaFrameV3` الداكن مع `ShutterReveal`):** دراسة الحالة الحسابية المحلولة خطوة بخطوة على غرفة التحكم المطفية `#111317` مع عدادات ومؤشرات ومخططات حية.
6. **`Ch06` (تحدي امتحان CMRP الحي — `ExamChallengeFrame` مع `ShutterReveal`):** سؤال سيناريو حقيقي من `quiz-cmrp-X-Y.ts` بعدّاد `3..2..1` (مع `tick.wav` و`chime.wav` في الـ Masterclass) + معادلة الحل في سطر واحد + 3 فخاخ امتحانية سريعة بالأسفل.
7. **`Ch07SummaryOutro` (الخلاصة والجسر — `EditorialSheetV3`):** 5 ركائز مرقمة بأيقونات نظيفة + الجسر للدرس التالي + دعوة لتجربة الأداة التفاعلية والكويز على **`academy.gridfix.net`** حصراً.

## 4. قواعد الـ SVG والاتجاه العربي (أخطاء ممنوع تكرارها مطلقاً!)

1. **ضع `style={{ width: '100%', height: '100%', direction: 'ltr' }}` على كل `<svg>`.**
2. **استخدم `SvgBiText` (من `../../v3/i18n`) لكل نص عربي داخل SVG:**
   - يضبط `SvgBiText` تلقائياً انعكاس `textAnchor` في Chromium؛ لذا استخدم دائماً المحاذاة الهندسية الطبيعية: `textAnchor="end"` للالتصاق بالحافة اليمنى، `textAnchor="start"` لليسرى، و`textAnchor="middle"` للتوسيط.
   - ممنوع وضع `<text style={{ direction: 'rtl' }} textAnchor="end">` يدوياً خارج `SvgBiText`!
3. **ممنوع `<` أو `>` قبل الأرقام في أي نص عربي:** اكتب «أقل من» أو «أكثر من» أو «تفوق» (لأن علامة `<` تنعكس في العربية).
4. **صفر إيموجي:** ممنوع استخدام أي إيموجي في النصوص أو الرسوم أو العناوين (استخدم أشكال SVG متجهة نظيفة فقط).
5. **مساحات أمان ومنع التداخل:**
   - امنح كل عنوان وبطاقة وختم `StampSlam` مساحة تنفس واضحة في جميع مراحل الأنيميشن (`subBeats`).
   - لا تترك الشاشة جامدة لأكثر من 5–7 ثوانٍ؛ استخدم `CameraRig` + `subBeats` (4–6 ضربات في كل فصل) لإبقاء الحركة حيّة ومتزامنة مع الحوار.
   - في `ExamChallengeFrame`: اجعل `solutionEquation` قصيرة بما يكفي لسطر واحد أنيق.
6. **ثنائية اللغة (i18n) من اليوم الأول:**
   - كل مكون فصل والـ Masterclass والـ Short والـ Thumbnail يقبل `lang?: VideoLang` (الافتراضي `'ar'`)، والنصوص الرئيسية في `copy.ts` بصيغة `{ ar: '...', en: '...' }`.
7. **كود نظيف بلا تحذيرات:** صفر `unused imports` أو متغيرات غير مستخدمة (`tsc --noEmit` و`astro check` بدون أي أخطاء أو تلميحات في ملفاتك).

## 5. بوابة التسليم للوكيل المنفّذ (قبل إبلاغ مدير المشروع)

قبل إنهاء مهمتك، شغّل وتأكد من نجاح الثلاثة جميعاً:
1. `Push-Location video-studio; npm run typecheck; Pop-Location` ← `exit 0`.
2. `npm run qa:ar` ← `✔ جودة العربية سليمة`.
3. فحص `egyptian-tts-normalizer.mjs` على `cmrpXYV3Script.json` ← التأكد من `latinLeft: false` في كل فصل وفي `shortScriptAr`، وأن مجموع الكلمات في نطاق `1,350–1,750` كلمة.
4. سلّم لمدير المشروع قائمة بالملفات المنشأة، عدد الكلمات، المدة التقديرية، وقائمة الفريمات الموصى بها للتدقيق البصري (لقطة لكل فصل + Short + Thumbnail).
