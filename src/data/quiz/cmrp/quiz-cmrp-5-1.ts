import type { QuizBank } from '../types';

export const quizCmrp51: QuizBank = {
  id: 'quiz-cmrp-5-1',
  questions: [
    {
      scenario:
        'في مصنع أغذية، يطالب مشرف الإنتاج بإبلاغه فور انتهاء صيانة خط التعبئة دون أن يعطل العمل برأيه الفني قبل التنفيذ، بينما يشرف مشرف الصيانة على فريق التنفيذ ويمتلك مخطط الصيانة خبرة فنية مطلوبة قبل اعتماد خطوات العزل.',
      scenarioEn:
        'In a food plant, the production supervisor asks to be notified once packaging-line maintenance finishes without slowing execution with pre-job design opinions, while the maintenance supervisor directs the crew and the planner holds technical knowledge needed before isolation steps are finalized.',
      question:
        'وفقاً لمصفوفة RACI، ما هو التوزيع الصحيح لحرفي (C) و(I) في هذا السيناريو؟',
      questionEn:
        'According to the RACI matrix, what is the correct assignment for (C) and (I) in this scenario?',
      difficulty: 'سهل',
      options: [
        {
          text: 'المخطط مستشار (C) يُؤخذ رأيه باتجاهين قبل الاعتماد، ومشرف الإنتاج مبلَّغ (I) باتجاه واحد بعد الإنجاز.',
          textEn:
            'The planner is Consulted (C) with two-way input before approval, and the production supervisor is Informed (I) with one-way updates after completion.',
          isCorrect: true,
          explanation:
            'الفرق الجوهري في RACI هو اتجاه التواصل: (C) تواصل باتجاهين قبل القرار لإثراء الخطة، و(I) إشعار باتجاه واحد بعد وقوع الحدث أو اكتمال التنفيذ.',
          explanationEn:
            'The core distinction in RACI is communication direction: (C) is two-way input before a decision, while (I) is one-way notification after execution or progress.',
        },
        {
          text: 'المخطط مبلَّغ (I) ومشرف الإنتاج مستشار (C) ومنفّذ (R) معاً.',
          textEn:
            'The planner is Informed (I) and the production supervisor is both Consulted (C) and Responsible (R).',
          isCorrect: false,
          explanation:
            'هذا يعكس وصف السيناريو تماماً؛ المخطط يقدّم مدخلات فنية قبل التنفيذ (C) لا إشعاراً بعده.',
          explanationEn:
            'This reverses the scenario; the planner provides technical input before execution (C), not a post-job notice.',
        },
        {
          text: 'كلاهما مساءل (A) لضمان عدم إغفال أي ملاحظة.',
          textEn:
            'Both are Accountable (A) to make sure no observation is missed.',
          isCorrect: false,
          explanation:
            'تعيين أكثر من حرف (A) في سطر واحد ينتهك قاعدة المساءل الواحد ويخلق تضارب صلاحيات.',
          explanationEn:
            'Assigning more than one (A) in the same row violates the Single Accountable rule and creates authority conflict.',
        },
        {
          text: 'إعفاء الاثنين من المصفوفة ما داما لا يحملان المفاتيح بأنفسهما.',
          textEn:
            'Exempt both from the matrix since neither holds a wrench personally.',
          isCorrect: false,
          explanation:
            'مصفوفة RACI لا تقتصر على المنفّذين الميدانيين، بل تضبط الاستشارة والإبلاغ لمنع المفاجآت.',
          explanationEn:
            'RACI is not limited to wrench-turning roles; it governs consultation and notification to prevent surprises.',
        },
      ],
    },
    {
      scenario:
        'في إعداد مصفوفة RACI لعملية "اعتماد الجدول الأسبوعي للصيانة"، اقترحت لجنة الإدارة وضع صفة (Accountable - A) لكل من: مدير الإنتاج، ومدير الصيانة، ومدير الجودة، ومدير المشتريات معاً "لضمان التضامن المشترك".',
      scenarioEn:
        'While building the RACI matrix for "weekly maintenance schedule approval", the management committee proposed assigning (Accountable - A) to each of the production manager, maintenance manager, quality manager, and procurement manager together, "to ensure shared solidarity".',
      question:
        'وفقاً لقواعد مصفوفة RACI المعتمدة في معايير SMRP و PMI، ما هو الخطأ الإداري القاتل في هذا القرار؟',
      questionEn:
        'Per the RACI rules adopted in SMRP and PMI standards, what is the fatal governance error in this decision?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'انتهاك قاعدة "المساءل الواحد" (Single Accountable Rule)؛ لأن تعدد أصحاب (A) يضيّع المسؤولية ويولّد تبادل اللوم عند تعطل خط الإنتاج، والصحيح أن يكون المساءل الوحيد هو صاحب الأصل والتشغيل (مدير الإنتاج).',
          textEn:
            'Violating the Single Accountable Rule; multiple As evaporate ownership and trigger finger-pointing when production stops. The sole Accountable for schedule approval should be the asset owner (production manager).',
          isCorrect: true,
          explanation:
            'في مصفوفة RACI القاعدة صارمة: مساءل واحد فقط لكل مهمة. وجود أربعة مساءلين يعني ألا أحد مسؤول فعلياً عند وقوع خطأ. مدير الإنتاج يملك قرار تسليم المعدات، بينما الصيانة هي المنفّذ (R) والمشتريات والجودة مستشارون (C) أو مبلَّغون (I).',
          explanationEn:
            'RACI enforces one strict rule: exactly one Accountable per task. Four As mean nobody owns failure. The production manager authorizes asset release, while maintenance is Responsible (R) and procurement/quality are Consulted (C) or Informed (I).',
        },
        {
          text: 'كان يجب إضافة جميع مهندسي وفنيي المصنع في خانة المساءل (A).',
          textEn:
            'All plant engineers and technicians should have been added to the Accountable (A) column.',
          isCorrect: false,
          explanation:
            'إضافة المزيد من المساءلين تعمّق الفوضى الإدارية وتقضي على وضوح القرار.',
          explanationEn:
            'Adding more Accountables deepens administrative chaos and destroys decision clarity.',
        },
        {
          text: 'الخطأ الوحيد هو عدم إشراك المدير المالي كمساءل خامس معهم.',
          textEn:
            'The only error is not adding the finance manager as a fifth Accountable alongside them.',
          isCorrect: false,
          explanation:
            'عدد المساءلين لا يُحل بزيادته، بل بحصره في شخص واحد فقط.',
          explanationEn:
            'An accountability conflict is never solved by adding another Accountable; it requires narrowing to one.',
        },
        {
          text: 'لا حاجة لمصفوفة RACI لأن جداول الصيانة تُعتمد آلياً بدون قرار بشري.',
          textEn:
            'There is no need for a RACI matrix because maintenance schedules are approved automatically without human decisions.',
          isCorrect: false,
          explanation:
            'الجدول الأسبوعي التزام تشغيلي يتطلب حسم الأولويات وموافقة بشرية واضحة على تسليم الأصول.',
          explanationEn:
            'The weekly schedule is an operational commitment requiring human priority trade-offs and clear asset handover approval.',
        },
      ],
    },
    {
      scenario:
        'تشتكي إدارة مصنع للبتروكيماويات من ضعف التنسيق بين الصيانة والتشغيل، حيث يرفض المشغلون تنظيف المعدات أو تزييتها قائلين: "الصيانة ليست شغلنا"، بينما ترفض الصيانة التدخل السريع قائلة: "المشغلون يسيئون استخدام الآلات".',
      scenarioEn:
        'A petrochemical plant complains of poor coordination between maintenance and operations: operators refuse basic cleaning or lubrication saying "maintenance is not our job", while maintenance resists quick checks saying "operators abuse the machines".',
      question:
        'ما هو التحول الاستراتيجي الأهم الذي توصي به SMRP لنقل العلاقة من الصراع إلى الشراكة المثمرة؟',
      questionEn:
        'What is the most important strategic shift SMRP recommends to move this relationship from conflict to productive partnership?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'ترسيخ "ملكية الأصل المشتركة" (Shared Asset Ownership) وتطبيق الموثوقية بقيادة المشغل (ODR) وتوحيد مؤشرات الأداء (مثل OEE والسلامة) بين الإدارتين.',
          textEn:
            'Establishing Shared Asset Ownership, applying Operator Driven Reliability (ODR), and aligning KPIs (such as OEE and safety) across both departments.',
          isCorrect: true,
          explanation:
            'تفكيك جزر العزلة يتطلب توحيد القياس والمكافأة عبر مؤشرات مشتركة مثل OEE والسلامة، وتطبيق ODR ليكون المشغل خط الدفاع الأول عن الأصل بدلاً من طرف يتبادل اللوم.',
          explanationEn:
            'Breaking departmental silos requires shared targets such as OEE and safety, paired with ODR so operators act as the first line of defense for asset health.',
        },
        {
          text: 'فصل المشغلين وتعيين مهندسي صيانة لتشغيل المضخات بدلاً منهم.',
          textEn:
            'Dismiss operators and hire maintenance engineers to run the pumps instead.',
          isCorrect: false,
          explanation:
            'هذا الحل يدمّر كفاءة التكلفة والخبرة التشغيلية ولا يعالج ثقافة العزلة.',
          explanationEn:
            'This destroys cost efficiency and operational expertise without addressing silo culture.',
        },
        {
          text: 'فرض غرامات مالية على أي فني يتحدث مع مشغل الإنتاج في الميدان.',
          textEn:
            'Impose financial fines on any technician who speaks directly with an operator on the floor.',
          isCorrect: false,
          explanation:
            'قطع التواصل الميداني يضاعف الأعطال ويعمّق الصراع بين الفريقين.',
          explanationEn:
            'Blocking floor communication multiplies failures and hardens conflict between both teams.',
        },
        {
          text: 'إلغاء قسم الصيانة بالكامل ونقل جميع المعدات إلى ورش خارجية.',
          textEn:
            'Eliminate the internal maintenance department and move all equipment to external workshops.',
          isCorrect: false,
          explanation:
            'يوقف الإنتاج ويفقد المنشأة المعرفة الهندسية الداخلية الحرجة.',
          explanationEn:
            'This halts production and strips the plant of critical internal asset knowledge.',
        },
      ],
    },
    {
      scenario:
        'في مصنع تعدين واسع المساحة، يشرف مشرف صيانة ميكانيكية واحد على 20 فنياً موزعين على 3 مناطق متباعدة، ويعاني المصنع من تأخر إغلاق أوامر الشغل وتدني زمن المفتاح (Wrench Time) إلى 18%.',
      scenarioEn:
        'In a sprawling mining plant, one mechanical maintenance supervisor oversees 20 technicians spread across 3 distant zones. Work order closures lag and Wrench Time has dropped to 18%.',
      question:
        'وفقاً لإرشادات SMRP لمعدل الإشراف الميداني (Span of Control)، كيف يُقيَّم هذا الوضع؟',
      questionEn:
        'Per SMRP guidance on field Span of Control, how should this organizational setup be evaluated?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'نطاق إشراف متضخم جداً؛ أفضل الممارسات توصي بـ 6 إلى 8 فنيين للمشرف الواحد (وبحد أقصى عملي 10) لضمان المتابعة الميدانية للسلامة والجودة وإزالة العوائق.',
          textEn:
            'An overloaded span of control; best practice recommends 6 to 8 technicians per supervisor (practical ceiling of 10) to sustain field coaching on safety, quality, and blockers.',
          isCorrect: true,
          explanation:
            'العمل الميداني الحرج يحتاج حضوراً فعلياً للمشرف للتحقق من العزل وجودة التنفيذ. عند 20 فنياً متباعدين يتحول المشرف إلى موقّع أوراق وتنقطع خطوط المتابعة.',
          explanationEn:
            'Critical field maintenance requires active supervisor presence for LOTO and quality checks. At 20 dispersed technicians, supervision collapses into paperwork and oversight tethers snap.',
        },
        {
          text: 'نطاق مثالي يوفّر رواتب المشرفين دون أي أثر سلبي على السلامة.',
          textEn:
            'An ideal ratio that saves supervisor payroll with zero negative impact on safety.',
          isCorrect: false,
          explanation:
            'التوفير الظاهري في عدد المشرفين يولّد خسائر أضعافه في التوقفات والحوادث وإعادة العمل.',
          explanationEn:
            'Apparent payroll savings create far greater losses through downtime, incidents, and rework.',
        },
        {
          text: 'المعيار الصناعي العالمي هو 35 إلى 40 فنياً لكل مشرف ميداني.',
          textEn:
            'The global industrial benchmark is 35 to 40 technicians per field supervisor.',
          isCorrect: false,
          explanation:
            'هذا الرقم غير واقعي لبيئة الصيانة الميدانية الحرجة ويفوق السقف الصحي بأربعة أضعاف.',
          explanationEn:
            'That ratio is unrealistic for critical field maintenance and roughly four times the healthy ceiling.',
        },
        {
          text: 'الحل الأفضل هو إلغاء وظيفة المشرف الميداني والاكتفاء ببرنامج CMMS.',
          textEn:
            'The best solution is eliminating the field supervisor role and relying solely on CMMS.',
          isCorrect: false,
          explanation:
            'البرامج لا تستطيع التحقق من سلامة العزل الميداني أو جودة التركيب أو تحفيز الفريق.',
          explanationEn:
            'Software cannot verify physical isolation safety, workmanship quality, or coach a crew.',
        },
      ],
    },
    {
      scenario:
        'في مصفوفة RACI الخاصة بمهمة "إعداد حزمة العمل المخططة (Job Package Planning)"، يتولى مخطط الصيانة كتابة الخطوات وحجز القطع، بينما يحتاج للتأكد من جاهزية مهارات الفريق وتوفر أدوات الرفع الفعلية بالورشة قبل تسليم الخطة للجدولة.',
      scenarioEn:
        'In the RACI matrix for "job package planning", the maintenance planner writes job steps and reserves spares, but must confirm actual crew skills and rigging-tool availability before releasing the plan to scheduling.',
      question:
        'أي حرفين متكاملين في RACI يناسبان مخطط الصيانة ومشرف الصيانة الميداني على الترتيب في هذه المهمة؟',
      questionEn:
        'Which pair of complementary RACI letters fits the maintenance planner and field maintenance supervisor respectively for this task?',
      difficulty: 'صعب',
      options: [
        {
          text: 'المخطط منفّذ (R) لإعداد الحزمة، ومشرف الصيانة مستشار (C) لمراجعة الجدوى العملية وتوافر المهارات — أو مساءل (A) ومستشار عند اعتماد الإطلاق النهائي.',
          textEn:
            'The planner is Responsible (R) for building the package, and the maintenance supervisor is Consulted (C) on practical feasibility and crew skills (or Accountable (A) when owning final release).',
          isCorrect: true,
          explanation:
            'فصل الدورين يحمي المخطط من الانشغال بتنفيذ الميدان ويحمي المشرف من كتابة الخطط المكتبية، مع ضمان مراجعة فنية باتجاهين قبل تثبيت الجدول الأسبوعي.',
          explanationEn:
            'Separating roles keeps the planner focused on future work packages and the supervisor focused on field execution, while preserving two-way feasibility review before scheduling.',
        },
        {
          text: 'المخطط مبلَّغ فقط (I) والمشرف منفّذ (R) ومساءل (A) عن كتابة كل حزمة عمل.',
          textEn:
            'The planner is only Informed (I) while the supervisor is both Responsible (R) and Accountable (A) for writing every job package.',
          isCorrect: false,
          explanation:
            'هذا يعيد المشرف إلى العمل المكتبي ويفرّغ وظيفة المخطط من محتواها الحقيقي.',
          explanationEn:
            'This drags the supervisor back into desk paperwork and hollows out the planner role.',
        },
        {
          text: 'كلاهما يحمل حرف (A) وحده دون وجود أي حرف (R) في السطر.',
          textEn: 'Both carry (A) only with no (R) anywhere in the row.',
          isCorrect: false,
          explanation:
            'هذا يجمع بين خطأين قاتلين: تعدد المساءلين (2 A) وغياب المنفّذ (Zero R).',
          explanationEn:
            'This combines two fatal anti-patterns: multiple Accountables (2 A) and zero Responsible (Zero R).',
        },
        {
          text: 'المخطط مستشار (C) والفني الحرفي مساءل وحيد (A) عن جميع حزم العمل.',
          textEn:
            'The planner is Consulted (C) and the craft technician is sole Accountable (A) for all job packages.',
          isCorrect: false,
          explanation:
            'الفني الحرفي يُستشار (C) في التفاصيل العملية، لكنه لا يملك صلاحية مساءلة (A) على نظام التخطيط.',
          explanationEn:
            'Craft technicians may be Consulted (C) on practical details, but do not hold Accountable (A) authority over the planning process.',
        },
      ],
    },
    {
      scenario:
        'بعد تأسيس فريق تحليل أسباب جذرية (RCA) لعطل ضاغط متكرر في مصنع متعدد الخطوط، اتفق المديرون على جدول RACI يضم مدير المصنع (A)، ومهندسي التشغيل والموثوقية والسلامة (C)، والعمليات (I)، لكنه خلا تماماً من أي حرف (R). وبعد 6 أسابيع لم تُنفَّذ توصية واحدة.',
      scenarioEn:
        'After launching a Root Cause Analysis (RCA) team for a recurring compressor failure in a multi-line plant, managers signed a RACI chart assigning the plant manager (A), operations/reliability/safety engineers (C), and operations (I) — yet left out (R) completely. Six weeks later, zero actions were executed.',
      question:
        'ما التشخيص التنظيمي الأدق لسبب فشل هذه المبادرة وفق مبادئ RACI و SMRP؟',
      questionEn:
        'What is the most accurate governance diagnosis for why this initiative stalled per RACI and SMRP principles?',
      difficulty: 'صعب',
      options: [
        {
          text: 'وقوع خطأ "صفر منفّذ" (Zero R — Talkers Without Doers)؛ حيث تجمّع المساءل والمستشارون دون تكليف شخص محدد بحرف (R) لتنفيذ خطوات التحسين وإغلاقها فعلياً، مع حاجة المصنع لهيكل هجين يجمع فرق المناطق بمركز موثوقية موحد.',
          textEn:
            'The "Zero R" anti-pattern (talkers without doers): authority and advisors existed, yet nobody held (R) to execute and close recommendations. Pairing clear (R) ownership with a hybrid structure unites area action and central reliability.',
          isCorrect: true,
          explanation:
            'حتى مع وجود مساءل واحد سليم (A)، تفشل أي مهمة بلا منفّذ واحد على الأقل (R). القاعدة الذهبية الكاملة للحوكمة: (1 A + ≥1 R) لكل سطر.',
          explanationEn:
            'Even with a valid single (A), any task collapses without at least one Responsible (R) doer. The complete golden rule of RACI governance is (1 A + at least 1 R) per row.',
        },
        {
          text: 'وجود مدير المصنع كـ (A) واحد كان هو السبب، وكان يجب استبداله بأربعة مساءلين.',
          textEn:
            'Having the plant manager as a single (A) caused the stall; four Accountables should replace him.',
          isCorrect: false,
          explanation:
            'وجود مساءل واحد أمر صحيح؛ الخلل الحقيقي هو غياب المنفّذ (R).',
          explanationEn:
            'A single Accountable is healthy; the real defect is the complete absence of (R).',
        },
        {
          text: 'كثرة حرف (C) تفرض قانونياً إلغاء جميع اجتماعات تحليل الأعطال في المصنع.',
          textEn:
            'Having multiple (C) roles legally requires canceling all plant failure-analysis meetings.',
          isCorrect: false,
          explanation:
            'المستشارون مهمون لتحليل الأسباب الجذرية متعددة التخصصات، لكن لا بد من تعيين منفّذ (R) لتحويل التوصيات إلى عمل.',
          explanationEn:
            'Advisors are valuable in cross-functional RCA, provided an (R) is assigned to convert recommendations into action.',
        },
        {
          text: 'الهيكل اللامركزي المنعزل (Silos) كان سيعالج المشكلة تلقائياً بدون حاجة لحرف (R).',
          textEn:
            'Isolated decentralized silos would automatically solve the failure without any (R) role.',
          isCorrect: false,
          explanation:
            'العزلة بين الأقسام تفاقم ضياع المسؤولية، ولا يمكن لأي هيكل تعويض غياب المنفّذ.',
          explanationEn:
            'Departmental silos worsen dropped ownership, and no structure can substitute for missing execution.',
        },
      ],
    },
  ],
};
