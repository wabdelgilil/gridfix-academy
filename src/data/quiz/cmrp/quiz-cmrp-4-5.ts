import type { QuizBank } from '../types';

export const quizCmrp45: QuizBank = {
  id: 'quiz-cmrp-4-5',
  questions: [
    {
      scenario:
        'أجرت إدارة مصنع بتروكيماويات دراسة عينات عمل (Work Sampling Study) لقياس زمن العمل الفعلي المباشر (Wrench Time) لفنيي الصيانة. أظهرت النتائج أن الفني يقضي ساعتين ونصف فقط (2.5 ساعة) من وردية الـ 8 ساعات ويده فعلاً على العدة والمعدة (نسبة 31%).',
      scenarioEn:
        'A petrochemical plant conducted a Work Sampling Study to measure direct hands-on-tools time (Wrench Time) for maintenance technicians. Results showed technicians spend only 2.5 hours of an 8-hour shift actively turning wrenches (31%).',
      question:
        'وفقاً لمراجع SMRP ودوك بالمر، كيف يُفسَّر هذا الرقم وما هو المستهدف العالمي لـ Wrench Time؟',
      questionEn:
        'Per SMRP references and Doc Palmer, how is this figure interpreted and what is the world-class Wrench Time target?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'نسبة 31% هي المستوى المعتاد في المصانع غير المخططة (25%–35%)؛ والمستهدف العالمي (World-Class) هو 55%–65% عبر إزالة المعوقات بالتخطيط وحزم العمل.',
          textEn:
            '31% is typical in unplanned reactive plants (25%–35%); the world-class target is 55%–65%, achieved by removing obstacles through planning and kitted job packages.',
          isCorrect: true,
          explanation:
            'يوضح دوك بالمر أن ثلثي يوم الفني في المصانع العادية يضيع في التنقل والبحث عن القطع وانتظار التصاريح. رفع زمن المفتاح من 30% إلى 60% يضاعف إنتاجية الفريق دون إجهاد بدني إضافي.',
          explanationEn:
            'Doc Palmer emphasizes that two-thirds of a technician shift in typical plants is lost to travel, parts hunting, and permit waits. Raising wrench time from 30% to 60% doubles crew output without extra physical strain.',
        },
        {
          text: 'المستهدف العالمي هو 100% ويجب إلغاء كل اجتماعات السلامة والانتقال.',
          textEn:
            'The world-class target is 100%, achieved by eliminating safety meetings and travel.',
          isCorrect: false,
          explanation:
            'تحقيق 100% مستحيل عملياً وخطير على السلامة؛ إذ تبقى هناك أوقات انتقال واجتماعات سلامة واستراحات نظامية.',
          explanationEn:
            'Reaching 100% is operationally impossible and unsafe because legitimate travel, safety briefings, and breaks are necessary.',
        },
        {
          text: 'نسبة 31% ممتازة وأعلى بكثير من المعدلات العالمية.',
          textEn: '31% is excellent and far above world-class benchmarks.',
          isCorrect: false,
          explanation:
            'نسبة 31% تعني أن نحو 69% من وقت الوردية لا يُستثمر في العمل المباشر على المعدة.',
          explanationEn:
            '31% means nearly 69% of the shift is spent away from hands-on equipment work.',
        },
        {
          text: 'الحل الوحيد لرفع النسبة هو زيادة سرعة مشي الفنيين وتخفيض وقت الراحة.',
          textEn:
            'The only fix is making technicians walk faster and cutting their breaks.',
          isCorrect: false,
          explanation:
            'زمن المفتاح يقيس كفاءة التنظيم والإدارة لا سرعة خطوات الفني؛ العلاج هو التخطيط والتجهيز المسبق للقطع والتصاريح.',
          explanationEn:
            'Wrench time measures management and planning support, not how fast technicians walk; pre-kitting parts and staging permits is the real fix.',
        },
      ],
    },
    {
      scenario:
        'معدة حرجة لها مهمة صيانة وقائية شهرية كل 30 يوماً (PM Interval = 30 days). أنجز الفني المهمة في اليوم الـ 35 من موعد استحقاقها.',
      scenarioEn:
        'A critical asset has a monthly preventive maintenance task every 30 days (PM Interval = 30 days). A technician completed the task on day 35.',
      question:
        'وفق قاعدة 10% للالتزام بالصيانة الوقائية (10% PM Rule) المعتمدة في SMRP، ما حالة هذا الأمر في نظام CMMS؟',
      questionEn:
        'Under the SMRP 10% PM Compliance Rule, how is this work order classified in the CMMS?',
      difficulty: 'سهل',
      options: [
        {
          text: 'غير ملتزم (Non-Compliant)؛ لأن نافذة السماح لمهمة الـ 30 يوماً هي ±3 أيام فقط (من اليوم 27 إلى اليوم 33).',
          textEn:
            'Non-Compliant; because the grace window for a 30-day PM is only ±3 days (Day 27 through Day 33).',
          isCorrect: true,
          explanation:
            'نافذة السماح = 10% × التردد. لمهمة 30 يوماً: 30 × 0.10 = ±3 أيام، أي من اليوم 27 إلى اليوم 33. التنفيذ في اليوم 35 يخرج الأمر من نطاق الالتزام فوراً.',
          explanationEn:
            'Grace window = 10% × interval. For 30 days: 30 × 0.10 = ±3 days, so Day 27–33. Completing on Day 35 is outside spec and recorded as non-compliant.',
        },
        {
          text: 'ملتزم (Compliant) لأن التأخير لا يتجاوز أسبوعاً.',
          textEn: 'Compliant because the delay is less than one week.',
          isCorrect: false,
          explanation:
            'قاعدة SMRP تعتمد 10% من التردد وليس أسبوعاً ثابتاً للجميع؛ لمهمة 30 يوماً الحد الأقصى للتأخير 3 أيام فقط.',
          explanationEn:
            'SMRP uses 10% of the task interval rather than a flat one-week grace period; for 30 days, only ±3 days is allowed.',
        },
        {
          text: 'ملتزم طالما أن المعدة لم تتعطل خلال فترة التأخير.',
          textEn:
            'Compliant as long as the asset did not fail during the delay.',
          isCorrect: false,
          explanation:
            'الالتزام الوقائي يُقاس بالزمن المحدد للخطة لا بغياب العطل اللحظي.',
          explanationEn:
            'PM compliance is measured against the scheduled window, not whether a failure happened to occur.',
        },
        {
          text: 'قاعدة 10% لا تُطبَّق إلا على العمرات السنوية (365 يوماً).',
          textEn: 'The 10% rule applies only to annual 365-day overhauls.',
          isCorrect: false,
          explanation:
            'القاعدة تُطبَّق على جميع الترددات الدورية (أسبوعي، شهري، ربع سنوي، سنوي).',
          explanationEn:
            'The rule applies across all recurring PM intervals: weekly, monthly, quarterly, and annual.',
        },
      ],
    },
    {
      scenario:
        'ارتفعت نسبة العمل الإضافي (Overtime) في قسم الصيانة إلى 24% من إجمالي الساعات الشهرية على مدى 4 أشهر متتالية، مع تزايد إعادة العمل (Rework) وشكاوى الإرهاق.',
      scenarioEn:
        'Maintenance overtime rose to 24% of total monthly hours for 4 consecutive months, alongside rising rework and crew fatigue complaints.',
      question:
        'ما الدلالة الإدارية الصحيحة لهذا الرقم، وما النطاق الصحي الموصى به في SMRP؟',
      questionEn:
        'What is the correct managerial diagnosis of this figure, and what is the healthy SMRP range?',
      difficulty: 'سهل',
      options: [
        {
          text: 'مؤشر واضح على سيادة الطوارئ وضعف التخطيط والجدولة مع مخاطر سلامة وتكلفة؛ والنطاق الصحي 5%–10% (والمثالي العالمي ≤ 5%).',
          textEn:
            'A clear symptom of reactive firefighting, weak planning, and rising safety/cost risk; the healthy limit is 5%–10% (world-class ≤ 5%).',
          isCorrect: true,
          explanation:
            'تجاوز العمل الإضافي المستمر حاجز 10%–15% يعني استنزاف الميزانية بمضاعفات الأجور (1.5× إلى 2.0×) وارتفاع احتمالات الأخطاء والحوادث بسبب الإرهاق.',
          explanationEn:
            'Chronic overtime above 10%–15% drains budgets with 1.5×–2.0× wage multipliers and drives fatigue-induced errors and safety incidents.',
        },
        {
          text: 'دليل على ولاء الفريق وتفانيه، ويُنصح برفعه إلى 35%.',
          textEn: 'Proof of team dedication; management should push it to 35%.',
          isCorrect: false,
          explanation:
            'الاعتماد المزمن على الإضافي علامة خلل إداري وليس دليلاً على التفاني.',
          explanationEn:
            'Chronic overtime reliance signals systemic planning failure, not healthy dedication.',
        },
        {
          text: 'النطاق العالمي للعمل الإضافي في SMRP هو 20%–30%.',
          textEn: 'The SMRP world-class overtime range is 20%–30%.',
          isCorrect: false,
          explanation:
            'بل 20%–30% تمثل حالة طوارئ وإرهاق حاد؛ المستهدف الصحي أقل من أو يساوي 10% (وعالمياً ≤ 5%).',
          explanationEn:
            '20%–30% represents severe firefighting crisis; healthy overtime is ≤ 10% (world-class ≤ 5%).',
        },
        {
          text: 'المشكلة مالية بحتة ولا علاقة لها بالموثوقية أو السلامة.',
          textEn:
            'It is purely a payroll issue with zero impact on reliability or safety.',
          isCorrect: false,
          explanation:
            'الإرهاق الناتج عن الإضافي يرفع الأخطاء البشرية وإعادة العمل وحوادث السلامة مباشرة.',
          explanationEn:
            'Fatigue from excessive overtime directly elevates human error, rework, and safety incidents.',
        },
      ],
    },
    {
      scenario:
        'في نهاية أسبوع الجدولة، أظهر نظام CMMS أن المخطط قدّر ساعات أعمال الأسبوع بـ 500 ساعة، بينما سجّلت الساعات الفعلية بعد الإغلاق 850 ساعة (انحراف +70%).',
      scenarioEn:
        'At week-end, the CMMS showed the planner estimated 500 labor hours for completed work orders, while actual recorded hours reached 850 (+70% variance).',
      question:
        'ما التصرف الهندسي الصحيح تجاه هذا الانحراف في التخطيط (Planning Variance)؟',
      questionEn:
        'What is the proper engineering response to this Planning Variance?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'استخدامه كأداة تعلّم لتحليل أسباب الفجوة (نطاق عمل غير واضح، تأخر قطع، أو بيانات غير دقيقة) وتحديث خطط العمل المعيارية في CMMS.',
          textEn:
            'Treat it as a continuous-learning feedback loop: analyze root causes (scope creep, parts delays, poor estimates) and update standard job-plan hours in the CMMS.',
          isCorrect: true,
          explanation:
            'انحراف التخطيط ليس وسيلة عقاب للمخطط، بل مؤشر لتحسين جودة التقديرات والخطط القياسية عبر التغذية الراجعة الفعلية.',
          explanationEn:
            'Planning variance is not a punitive tool; it feeds real field data back into CMMS standard job plans to sharpen future schedule accuracy.',
        },
        {
          text: 'تعديل الساعات الفعلية يدوياً في النظام لتطابق 500 ساعة.',
          textEn:
            'Manually overwrite actual hours in the CMMS to match 500 hours.',
          isCorrect: false,
          explanation:
            'تزوير البيانات يدمر مصداقية السجلات ويمنع أي تحسين مستقبلي للجدولة.',
          explanationEn:
            'Altering actuals corrupts historical truth and hides real bottlenecks from future schedules.',
        },
        {
          text: 'معاقبة المخطط فوراً وإلغاء وظيفة التخطيط.',
          textEn:
            'Punish the planner immediately and eliminate the planning role.',
          isCorrect: false,
          explanation:
            'العقاب يدفع الفريق لإخفاء البيانات؛ والتخطيط هو العمود الفقري لرفع زمن المفتاح.',
          explanationEn:
            'Punishment drives data hiding; planning is essential for maximizing wrench time.',
        },
        {
          text: 'تجاهل الفجوة لأن التقدير رقم شكلي غير مؤثر.',
          textEn: 'Ignore the variance because estimates are only formalities.',
          isCorrect: false,
          explanation:
            'التقدير الخاطئ يُسقط الالتزام بالجدول الأسبوعي (Schedule Compliance) فوراً.',
          explanationEn:
            'Inaccurate estimates directly break weekly Schedule Compliance.',
        },
      ],
    },
    {
      scenario:
        'أظهر تدقيق نظام CMMS وجود 210 أوامر شغل مفتوحة في التراكم (Backlog) مضى عليها أكثر من 180 يوماً دون أي تحديث أو جدولة، ما رفع حجم التراكم الكلي ظاهرياً إلى 14 أسبوعاً.',
      scenarioEn:
        'A CMMS audit uncovered 210 open work orders sitting untouched in the Backlog for over 180 days, inflating total reported backlog to 14 weeks.',
      question:
        'ما الإجراء الصحيح لإدارة تقادم أوامر الشغل (Work Order Aging) وإعادة ضبط التراكم الصحي؟',
      questionEn:
        'What is the proper action for managing Work Order Aging and restoring a healthy backlog?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تنقية ومراجعة التراكم دورياً (Backlog Scrubbing): فحص كل أمر تجاوز 90 يوماً، وإلغاء المنتهي/المكرر، وإعادة ترتيب الأولويات للحفاظ على تراكم جاهز بين 2 إلى 4 أسابيع.',
          textEn:
            'Run periodic Backlog Scrubbing: review every order over 90 days old, cancel obsolete/duplicate tickets, and re-prioritize to hold ready backlog at 2–4 weeks.',
          isCorrect: true,
          explanation:
            'تراكم الأوامر المتعفنة (>90 يوماً) يشوّه مؤشر التراكم ويخفي الأولويات الحقيقية. المصنع المنضبط يحافظ على Ready Backlog بين أسبوعين و4 أسابيع.',
          explanationEn:
            'Stale orders (>90 days) distort backlog metrics and bury urgent work. World-class plants keep Ready Backlog strictly between 2 and 4 weeks.',
        },
        {
          text: 'حذف كافة أوامر الشغل المفتوحة في النظام بغض النظر عن عمرها.',
          textEn:
            'Bulk-delete every open work order in the system regardless of age.',
          isCorrect: false,
          explanation:
            'الحذف العشوائي يطيح بمهام سلامة وموثوقية حقيقية ويدمر السجل التاريخي.',
          explanationEn:
            'Blind deletion wipes out legitimate safety and reliability jobs along with stale tickets.',
        },
        {
          text: 'ترك الأوامر كما هي لأن ارتفاع التراكم يبرر توظيف عدد أكبر.',
          textEn:
            'Leave them untouched because inflated backlog helps justify extra headcount.',
          isCorrect: false,
          explanation:
            'تضخيم التراكم بأوامر ميتة تضليل إداري يقود لقرارات موارد خاطئة.',
          explanationEn:
            'Inflating backlog with dead tickets misleads staffing decisions and erodes credibility.',
        },
        {
          text: 'توقيف خط الإنتاج فوراً لتنفيذ كل الـ 210 أوامر في عطلة نهاية أسبوع واحدة.',
          textEn:
            'Shut down production immediately to execute all 210 orders in one weekend.',
          isCorrect: false,
          explanation:
            'تنفيذ أوامر غير مُراجعة أو غير مخططة يبدد الموارد وقد ينفّذ مهام لم تعد مطلوبة أصلاً.',
          explanationEn:
            'Executing unreviewed, unplanned tickets wastes resources on jobs that may no longer be needed.',
        },
      ],
    },
    {
      scenario:
        'في اجتماع المراجعة الشهرية للركن الخامس (Pillar 5)، تفاخر مدير منطقة بأن الالتزام بالصيانة الوقائية (PM Compliance) وصل إلى 98%، لكن عند التدقيق ظهرت المؤشرات الأخرى كالتالي: الالتزام بالجدول 52%، والعمل الإضافي 21%، والصيانة التفاعلية 44%.',
      scenarioEn:
        'In a monthly Pillar 5 review, an area manager proudly reported 98% PM Compliance — yet the audit revealed Schedule Compliance at 52%, Overtime at 21%, and Reactive Work at 44%.',
      question:
        'ما الاستنتاج التحليلي الأدق لخبير CMRP أمام هذه التوليفة من المؤشرات؟',
      questionEn:
        'What is the most accurate CMRP diagnostic conclusion from this combination of indicators?',
      difficulty: 'صعب',
      options: [
        {
          text: 'المنطقة تعاني من «أثر النفق» واللعب بالمؤشرات أو تنفيذ وقائيات سطحية؛ إذ لا يُحكم على صحة المصنع بمؤشر واحد بل بتناغم المؤشرات الأربعة معاً في النطاق الأخضر.',
          textEn:
            'The area shows tunnel-vision optimization or superficial "check-the-box" PMs; plant health requires all four Pillar 5 KPIs in the green zone simultaneously.',
          isCorrect: true,
          explanation:
            'ارتفاع PM Compliance وحده مع انهيار Schedule Compliance (52%) وارتفاع التفاعلية (44%) والإضافي (21%) دليل قاطع على وجود خلل بنيوي: إما أن الـ PMs تُغلق شكلياً دون جودة، أو تُنفّذ على حساب تدمير الجدول الأسبوعي بساعات إضافية باهظة.',
          explanationEn:
            'High PM Compliance alongside 52% Schedule Compliance, 44% reactive work, and 21% overtime proves systemic imbalance — either PMs are pencil-whipped or executed at the cost of breaking the weekly schedule via expensive overtime.',
        },
        {
          text: 'الأداء ممتاز لأن PM Compliance هو المؤشر الوحيد الذي يهم الإدارة العليا.',
          textEn:
            'Performance is excellent because PM Compliance is the only metric that matters.',
          isCorrect: false,
          explanation:
            'الاعتماد على مؤشر منفرد يعمي الإدارة عن فوضى الطوارئ والتكلفة الباهظة.',
          explanationEn:
            'Relying on a single KPI blinds management to firefighting chaos and runaway costs.',
        },
        {
          text: 'يجب إلغاء مؤشري Schedule Compliance و Reactive % لأنهما يسببان الإرباك.',
          textEn:
            'Drop Schedule Compliance and Reactive % because they create confusion.',
          isCorrect: false,
          explanation:
            'إلغاء المؤشرات المتوازنة يخفي الحقيقة ولا يعالج جذور العطل الإداري.',
          explanationEn:
            'Removing balancing metrics hides reality instead of solving root operational defects.',
        },
        {
          text: 'تُعدّ نسبة 44% صيانة تفاعلية ممتازة ما دامت الماكينات تعمل في النهاية.',
          textEn:
            '44% reactive work is ideal as long as machines eventually restart.',
          isCorrect: false,
          explanation:
            'المستهدف العالمي للصيانة التفاعلية في SMRP أقل من أو يساوي 10%؛ نسبة 44% استنزاف حاد للميزانية.',
          explanationEn:
            'The SMRP world-class target for reactive work is ≤ 10%; 44% severely drains maintenance budgets.',
        },
      ],
    },
  ],
};
