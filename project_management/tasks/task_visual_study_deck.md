# خطة معمارية وتطوير خاصية "شرائح المذاكرة البصرية الصامتة" (Visual Focus Deck)
# Architectural & Implementation Plan for Silent Visual Study Decks

> **حالة الخطة:** `[/] قيد التنفيذ (In Progress)`  
> **المرجع والمسار في المستودع:** `project_management/tasks/task_visual_study_deck.md`  
> **الهدف:** توفير وضع دراسة بصري صامت ومركّز لكل درس، يتيح للطالب استيعاب المفاهيم الهندسية المعقدة عبر 6 إلى 8 شرائح بصرية متتابعة تبني الفكرة تدريجياً بحركات ورسوم بيانية وانفوجرافيك دون صوت وبدون إجهاده في اختبارات أو أسئلة.

---

## 1. خلفية المعمارية والمشكلة الحالية

1. **المشكلة:** الدروس الحالية في المنصة مكتوبة كسرد نصي طويل ومقالات غنية ومستفيضة. هذا النمط ممتاز للـ SEO والتعمق، لكنه يرهق الطالب الذي يريد مراجعة سريعة وصامتة (في بيئة العمل أو المواصلات) دون قراءة نصوص طويلة ودون تشغيل صوت (Podcast/CarPlayer).
2. **الحل:** بناء مكوّن عرض بصري تفاعلي `VisualDeck.tsx` يقرأ بيانات بصرية مهيكلة لكل درس من `src/data/visual-decks/[course]/[lessonId].json`، وتوفير زر تبديل سلس في أعلى الدرس:
   ```text
   [ 📄 قراءة المقال ]  |  [ 🎯 شرائح بصرية (Visual Deck) ]  |  [ 🎧 استماع ]
   ```
3. **الفلسفة البصرية:** **تغذية فكرية بصرية بحتة (Visual Thinking)**، خالية تماماً من أسئلة الكويز أو الفلاش كاردز (المنصة تحتوي بالفعل على محاكي وكويزات مستقلة).

---

## 2. الهيكل والمواقع في المستودع (Repository File Tree)

```text
D:\Programming\gridfix-academy/
├── project_management/
│   ├── MASTER_PLAN.md                                # تسجيل المبادرة في الرادار
│   └── tasks/
│       ├── task_visual_study_deck.md                # هذه الخطة (المصدر الأساسي)
│       └── visual_deck_agent_prompt.md              # برومبت الوكيل المنفذ
├── src/
│   ├── data/
│   │   ├── visualDeck.ts                            # تعريف الواجهات والأنماط البصرية (TypeScript Types)
│   │   └── visual-decks/                            # مجلد بيانات الشرائح لكل الكورسات
│   │       ├── cmrp/
│   │       │   └── lesson-cmrp-1-1.json             # ملف شرائح الدرس الأول
│   │       ├── cfm/
│   │       └── pmp/
│   ├── components/
│   │   └── islands/
│   │       └── deck/
│   │           └── VisualDeck.tsx                   # جزيرة العرض البصري التفاعلية (React 19)
│   └── layouts/
│       └── LessonLayout.astro                       # دمج زر التبديل وعرض الـ Deck
```

---

## 3. مواصفات مخطط بيانات الشريحة (Data Schema Specification)

الملف المسؤول عن الأنواع: `src/data/visualDeck.ts`

### الأنماط البصرية الخمسة المعتمدة (Slide Visual Archetypes):
1. `progressive-build`: بناء تراكمي لعناصر النظام أو المخطط الهندسي خطوة بخطوة.
2. `morph-contrast`: مقارنة بصرية حية بين الممارسة الخاطئة والممارسة المعتمدة.
3. `spotlight-focus`: تركيز بصري وزووم وإضاءة على نقطة حرجة في المفهوم.
4. `living-flow`: مسار تدفقي إجرائي يتبع خطوات عملية الصيانة أو المشروع.
5. `metric-pulse`: إبراز رقم قياسي أو مؤشر إحصائي صادم (مثل 89% عشوائي مقابل 11% مرتبط بالعمر).

### شكل الـ JSON المطلوب لكل درس:
```json
{
  "lessonId": "lesson-cmrp-1-1",
  "course": "cmrp",
  "deckTitle": "أنماط الأعطال ونظرية التقادم — رحلة بصرية",
  "deckTitleEn": "Failure Patterns & The Six Curves — Visual Deck",
  "slides": [
    {
      "id": "slide-1",
      "type": "morph-contrast",
      "badge": "المعضلة الهندسية",
      "badgeEn": "The Dilemma",
      "title": "وهم حوض الاستحمام مقابل الحقيقة الإحصائية",
      "takeaway": "تفكيك المعدات السليمة في مواعيد زمنية ثابتة يرفع احتمالية الأعطال بدلاً من خفضها!",
      "bilingualTerm": { "ar": "الصيانة بالزمن", "en": "Time-Based Maintenance" },
      "contrastPayload": {
        "bad": {
          "title": "الاعتقاد التقليدي (حوض الاستحمام)",
          "subtitle": "كلما كبرت المعدة زاد احتمال عطلها",
          "color": "rose"
        },
        "good": {
          "title": "حقيقة نولان وهيب (1978)",
          "subtitle": "الاحتمال الشرطي يحكمه 6 أنماط سلوكية",
          "color": "emerald"
        }
      }
    }
  ]
}
```

---

## 4. قائمة المهام وخطوات التنفيذ (Action Checklist)

### المرحلة 1: التأسيس والبنية التحتية
- [x] إنشاء ملف الخطة `project_management/tasks/task_visual_study_deck.md`.
- [ ] إنشاء واجهات البيانات `src/data/visualDeck.ts`.
- [ ] إنشاء المجلد المخصص لبيانات الشرائح: `src/data/visual-decks/cmrp/`.
- [ ] إنتاج ملف الشرائح البصرية لدرس CMRP الأول: `src/data/visual-decks/cmrp/lesson-cmrp-1-1.json`.
- [ ] إنشاء وتحديث برومبت الوكيل الرسمي في: `project_management/tasks/visual_deck_agent_prompt.md`.
- [ ] تحديث `project_management/MASTER_PLAN.md` لإدراج المهمة كنشاط نشط.

### المرحلة 2: برمجة مكوّن العرض البصري (VisualDeck.tsx)
- [ ] إنشاء جزيرة React في `src/components/islands/deck/VisualDeck.tsx`:
  - شريط علوي مقسم (Segmented Progress Bar).
  - دعم التنقل بلوحة المفاتيح (Space, ArrowLeft, ArrowRight).
  - دعم السحب باللمس على الجوال (Touch Swipe).
  - وضع ملء الشاشة (Full-Screen Focus Mode).
  - وضع التشغيل البصري الهادئ التلقائي (Autoplay).
- [ ] دمج المكون في `src/layouts/LessonLayout.astro` مع مفتاح تبديل الأوضاع.

### المرحلة 3: بوابات الجودة والتحقق (Definition of Done)
- [ ] نجاح فحص TypeScript وAstro: `npm run check`.
- [ ] نجاح فحص سلامة اللغة العربية: `npm run qa:ar`.
- [ ] نجاح الاختبارات الآلية والبناء: `npm run test` و `npm run build`.
