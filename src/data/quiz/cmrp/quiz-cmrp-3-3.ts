import type { QuizBank } from '../types';

export const quizCmrp33: QuizBank = {
  id: 'quiz-cmrp-3-3',
  questions: [
    {
      scenario:
        'تعرضت مضخة مياه تبريد رئيسية (P-204) لكسر مفاجئ في العمود الدوار (Shaft Shear). كشف الفحص الميكانيكي الأولي أن العمود تعرض لإجهاد التواء حاد ناتج عن قفل المحمل وعدم محاذاة العمودين (Misalignment). قام الفني باستبدال العمود وتشغيل المضخة فوراً دون أي إجراء إضافي.',
      scenarioEn:
        'A main cooling-water pump (P-204) suffered a sudden shaft shear. Initial mechanical inspection revealed severe torsional stress caused by a seized bearing and shaft misalignment. The technician replaced the shaft and restarted the pump immediately with no further action.',
      question:
        'وفقاً لمبادئ تحليل الأسباب الجذرية (RCA) في معايير SMRP ومرجعية Okes، في أي مستوى توقف هذا الإجراء ولماذا يُعد تحليلاً فاشلاً؟',
      questionEn:
        'Per SMRP Root Cause Analysis (RCA) principles and Okes methodology, at which level did this action stop, and why is it considered a failed investigation?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'توقف عند مستوى «السبب المادي الفيزيائي (Physical Cause)» فقط دون البحث عن السبب الإجرائي والكامن المؤسسي (Latent Cause)؛ وسيتكرر الكسر حتماً لأن الفنيين لا يملكون إجراء عمل قياسياً (SOP) أو أداة محاذاة بالليزر.',
          textEn:
            'It stopped at the Physical Cause level only, without uncovering the procedural and Latent Organizational Cause; the fracture will recur because technicians lack a written SOP or laser alignment tool.',
          isCorrect: true,
          explanation:
            'التحقيق الناجح لا يكتفي بمعرفة «ماذا انكسر» (السبب المادي)، بل يواصل النزول إلى السبب الكامن المؤسسي الذي سمح بوقوع الخلل. معرفة وجود عدم محاذاة لا تمنع تكرار العطل ما لم نعالج غياب الأداة أو الإجراء المكتوب أو التدريب.',
          explanationEn:
            'A successful RCA never stops at "what broke" (physical cause). It drills down to the latent organizational gap that permitted the error. Recognizing misalignment prevents nothing unless you fix missing tooling, SOPs, or training.',
        },
        {
          text: 'إجراء ناجح ومكتمل لأن استبدال القطعة المكسورة أعاد المضخة للعمل فوراً وقلّل التوقف الحالي.',
          textEn:
            'A complete, successful action because replacing the broken part restored the pump immediately and minimized current downtime.',
          isCorrect: false,
          explanation:
            'استعادة التشغيل واجب الصيانة التصحيحية، لكنه لا يمثل تحقيقاً جذرياً. الاكتفاء بتغيير القطعة يعالج الأعراض فقط ويضمن عودة العطل في غضون أسابيع.',
          explanationEn:
            'Restoring operation is corrective maintenance, not root cause analysis. Simply swapping hardware treats surface symptoms and invites repeat failure within weeks.',
        },
        {
          text: 'توقف عند السبب البشري ويجب توقيع جزاء مالي فوري على الفني لردع بقية الوردية.',
          textEn:
            'It stopped at the human cause, and the technician should receive an immediate financial penalty to deter the rest of the shift.',
          isCorrect: false,
          explanation:
            'ثقافة اللوم والعقاب تخالف منهجية SMRP وتؤدي لإخفاء الأدلة والأعطال الوشيكة بدلاً من كشف الخلل النظامي ومعالجته.',
          explanationEn:
            'Blame and punishment violate SMRP best practices. They drive failure reporting underground instead of exposing and correcting systemic weaknesses.',
        },
        {
          text: 'يجب استبدال العمود الفولاذي بمادة أكثر مرونة لامتصاص أي عدم محاذاة مستقبلي.',
          textEn:
            'The steel shaft should be replaced with a more flexible material to absorb future misalignment.',
          isCorrect: false,
          explanation:
            'تغيير مادة العمود للتحايل على خطأ المحاذاة لا يعالج السبب الميكانيكي، بل قد يضعف مقاومة العمود للعزم ويزيد خطر الكسر.',
          explanationEn:
            'Altering shaft metallurgy to tolerate misalignment ignores the mechanical defect and risks lowering torsional capacity, increasing fracture risk.',
        },
      ],
    },
    {
      scenario:
        'عند تطبيق تقنية الأسئلة الخمسة (5-Whys) للتحقيق في تسرب كيميائي من صمام، وصل الفريق للسلسلة التالية:\n1. لماذا تسرب؟ تمزقت الحشوة.\n2. لماذا تمزقت؟ لم تُربط المسامير بعزم كافٍ.\n3. لماذا لم تُربط بعزم كافٍ؟ استخدم الفني مفتاح ربط عادياً.\n4. لماذا لم يستخدم مفتاح العزم (Torque Wrench)؟ لعدم توفره في الورشة.\n5. لماذا لم يتوفر؟ لعدم وجود سياسة شراء لأدوات الصيانة الدقيقة.',
      scenarioEn:
        'Applying the 5-Whys technique to a chemical valve leak, the team documented:\n1. Why did it leak? The gasket tore.\n2. Why did it tear? Bolts lacked proper torque.\n3. Why? The technician used a standard open wrench.\n4. Why not a torque wrench? None was available in the workshop.\n5. Why was it unavailable? No purchasing policy exists for precision maintenance tools.',
      question:
        'ما التصنيف الهندسي الصحيح لمخرج السؤال الخامس (5) وفق أدبيات الاعتمادية؟',
      questionEn:
        'What is the correct engineering classification of the outcome at Why #5 in reliability literature?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'سبب كامن مؤسسي (Latent / Organizational Root Cause) في نظام المشتريات وتوفير الأدوات، ومعالجته تحمي كل صمامات المصنع.',
          textEn:
            'A Latent / Organizational Root Cause in the procurement and tooling policy; resolving it protects every valve across the plant.',
          isCorrect: true,
          explanation:
            'السؤال الخامس كشف الخلل النظامي الحقيقي القابل للتصحيح الدائم. اعتماد سياسة شراء ومعايرة لمفاتيح العزم يزيل هذا السبب من كل الصمامات والفلانشات في المنشأة.',
          explanationEn:
            'Why #5 exposes a modifiable management-system deficiency. Establishing a precision-tooling purchasing and calibration policy eliminates the exposure across every flange and valve in the facility.',
        },
        {
          text: 'سبب مادي فيزيائي يخص مقاومة الفولاذ الذي صُنع منه جسم الصمام.',
          textEn:
            'A physical cause concerning the yield strength of the valve body steel.',
          isCorrect: false,
          explanation:
            'غياب سياسة شراء أدوات دقيقة خلل تنظيمي إداري، وليس خاصية مادية في معدن الصمام.',
          explanationEn:
            'Lack of a tooling procurement policy is an organizational gap, not a metallurgical defect in the valve body.',
        },
        {
          text: 'خطأ بيئي (Milieu) ناتج عن تقلبات درجات الحرارة والرطوبة حول الصمام.',
          textEn:
            'An environmental (Milieu) cause driven by ambient temperature and humidity swings.',
          isCorrect: false,
          explanation:
            'لا علاقة للظروف البيئية بعدم توفر مفتاح العزم داخل ورشة الصيانة.',
          explanationEn:
            'Ambient weather has no direct link to the absence of calibrated torque wrenches in the maintenance shop.',
        },
        {
          text: 'تحليل مبالغ فيه وكان يجب التوقف عند السؤال الأول واستبدال الحشوة فقط.',
          textEn:
            'Over-analysis; the team should have stopped at Why #1 and simply replaced the gasket.',
          isCorrect: false,
          explanation:
            'التوقف عند الحشوة الممزقة يعني إعادة تركيب حشوة جديدة بنفس المفتاح العادي وتكرار التسرب الكيميائي فوراً.',
          explanationEn:
            'Stopping at the torn gasket guarantees the new gasket is installed with the same open wrench and leaks again.',
        },
      ],
    },
    {
      scenario:
        'في جلسة عصف ذهني لرسم مخطط عظمة السمكة (Ishikawa / Fishbone) لتحليل عطل متكرر لمكبس هيدروليكي، قرر مهندس الموثوقية استخدام التصنيف القياسي (6Ms) لضمان عدم إغفال أي محور.',
      scenarioEn:
        'During a brainstorming session building an Ishikawa (Fishbone) diagram for a recurring hydraulic press failure, the reliability engineer chose the standard 6Ms taxonomy to avoid blind spots.',
      question:
        'أي مجموعة تمثل العناصر الستة المعتمدة لفئات الـ 6Ms في الصناعة؟',
      questionEn:
        'Which list represents the six standard industrial categories of the 6Ms fishbone diagram?',
      difficulty: 'سهل',
      options: [
        {
          text: 'الآلة (Machine)، الإنسان (Man)، المادة (Material)، الطريقة (Method)، القياس (Measurement)، والبيئة المحيطة (Milieu / Mother Nature).',
          textEn:
            'Machine, Man (People), Material, Method, Measurement, and Milieu (Mother Nature / Environment).',
          isCorrect: true,
          explanation:
            'هذه الفئات الست القياسية لمخطط إيشيكاوا الصناعي: المعدات ومكوناتها، مهارات وتدريب الأفراد، جودة الخامات والزيوت وقطع الغيار، الإجراءات المكتوبة، دقة أجهزة القياس والمعايرة، والظروف البيئية المحيطة.',
          explanationEn:
            'Those are the classic six industrial Ishikawa bones covering equipment, people/skills, materials/lubricants, written methods/SOPs, instrumentation/calibration, and operating environment.',
        },
        {
          text: 'الآلة، الميزانية، التسويق، المشتريات، المخازن، والمبيعات.',
          textEn:
            'Machine, budget, marketing, procurement, warehouse, and sales.',
          isCorrect: false,
          explanation:
            'هذه أقسام تجارية وإدارية وليست فئات التحليل السببي القياسية في مخطط إيشيكاوا الصناعي.',
          explanationEn:
            'Those are commercial departments rather than the standard industrial cause categories of an Ishikawa diagram.',
        },
        {
          text: 'المحركات، المضخات، التروس، السيور، الصمامات، والفلاتر.',
          textEn: 'Motors, pumps, gears, belts, valves, and filters.',
          isCorrect: false,
          explanation:
            'كل هذه مكونات ميكانيكية تقع داخل فئة واحدة فقط هي فئة الآلة (Machine).',
          explanationEn:
            'All six are physical mechanical components belonging inside a single category: Machine.',
        },
        {
          text: 'التخطيط، الجدولة، التنفيذ، المراجعة، الفوترة، والأرشفة.',
          textEn:
            'Planning, scheduling, execution, review, invoicing, and archiving.',
          isCorrect: false,
          explanation:
            'هذه مراحل إدارية ضمن دورة أمر الشغل أو العمل الإداري وليست فئات الـ 6Ms لتوليد أسباب الأعطال.',
          explanationEn:
            'Those describe workflow stages rather than the 6Ms causal brainstorming framework.',
        },
      ],
    },
    {
      scenario:
        'لاحظ مدير الموثوقية أن فريقه يفتح تحقيقات RCA رسمية لأكثر من 40 عطلاً أسبوعياً شاملة أعطالاً صغيرة تكلفتها أقل من 500 دولار، مما أصاب المهندسين بالإرهاق وأنتج تقارير سطحية مكررة.',
      scenarioEn:
        'A reliability manager noticed the team opens formal RCA investigations for over 40 events weekly—including minor repairs under $500—causing engineer burnout and shallow boilerplate reports.',
      question:
        'ما الممارسة الفضلى المعتمدة في SMRP لمعالجة هذا الشلل التحليلي (Analysis Paralysis)؟',
      questionEn: 'What SMRP best practice eliminates this analysis paralysis?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تحديد معايير إطلاق واضحة ومتدرجة (Trigger Criteria): أي حادث سلامة/بيئة، أو خسارة فوق حد مالي محدد، أو توقف طويل، أو تكرار نفس العطل 3 مرات على أصل حرج فئة A.',
          textEn:
            'Define tiered Trigger Criteria: any safety/environmental event, cost or downtime above a set threshold, or 3+ repeat failures on a Tier A asset.',
          isCorrect: true,
          explanation:
            'توزيع جهد التحقيق بناءً على المخاطر والتكلفة (متدرج: تسجيل فقط / 5-Whys سريع / RCA رسمي) يركّز طاقة المهندسين على «القلة الحيوية» التي تستنزف الميزانية وتهدد السلامة.',
          explanationEn:
            'Tiered triggers (log only / quick 5-Whys / formal RCA team) focus scarce engineering bandwidth on the vital few events driving risk, downtime, and cost.',
        },
        {
          text: 'إلغاء برنامج RCA نهائياً والاعتماد فقط على الصيانة الوقائية بالزمن لجميع المعدات.',
          textEn:
            'Cancel the RCA program entirely and rely solely on calendar-based PM for all assets.',
          isCorrect: false,
          explanation:
            'إلغاء التحقيق الجذري يبقي الأعطال المزمنة بلا علاج ويضاعف خسائر المصنع على المدى المتوسط.',
          explanationEn:
            'Eliminating RCA leaves chronic defects unaddressed and steadily escalates plant losses.',
        },
        {
          text: 'زيادة عدد المهندسين إلى ثلاثة أضعاف لاستمرار التحقيق الرسمي في كل لمبة ومسمار مكسور.',
          textEn:
            'Triple the engineering headcount to keep running formal RCAs on every bulb and broken bolt.',
          isCorrect: false,
          explanation:
            'تضخيم الموارد للتحقيق في أعطال لا تستحق استثماراً تحليلياً يدمّر العائد على الاستثمار (ROI) لبرنامج الموثوقية.',
          explanationEn:
            'Scaling headcount to analyze trivial failures destroys the ROI of the reliability program.',
        },
        {
          text: 'تأجيل جميع التحقيقات حتى نهاية السنة المالية ومراجعتها دفعة واحدة.',
          textEn:
            'Defer all investigations until fiscal year-end and review them in a single batch.',
          isCorrect: false,
          explanation:
            'تأجيل التحقيق يمحو الأدلة الفيزيائية والذكريات الدقيقة ويجعل الأعطال تتكرر طوال العام دون تدخل.',
          explanationEn:
            'Delaying investigations destroys physical evidence and lets repeat failures bleed profit all year.',
        },
      ],
    },
    {
      scenario:
        'أنهى فريق التحقيق تقرير RCA لانسداد وتلف مبرد هيدروجين حرج، ثم وقّع مدير الصيانة التقرير وأرشفه في مجلد إلكتروني دون تحديث بطاقات CMMS أو إجراءات التشغيل أو إخطار بقية خطوط الإنتاج.',
      scenarioEn:
        'An investigation team finalized the RCA report for a critical hydrogen cooler failure. The maintenance manager signed the PDF and archived it without updating CMMS job plans, SOPs, or notifying sister production lines.',
      question:
        'لماذا يُعد هذا التحقيق غير مغلق فعلياً وفق دورة PDCA ومعايير SMRP؟',
      questionEn:
        'Why is this investigation NOT truly closed under PDCA and SMRP standards?',
      difficulty: 'سهل',
      options: [
        {
          text: 'لأن الإغلاق الحقيقي هو «المأسسة (Institutionalization)»: تحديث خطط CMMS وSOPs ومواصفات قطع الغيار وتدريب الفرق وتعميم الدرس على كل المعدات المماثلة مع تحقق لاحق بالبيانات.',
          textEn:
            'Because true closure requires Institutionalization: updating CMMS plans, SOPs, spares specs, and training across all sister assets with follow-up KPI verification.',
          isCorrect: true,
          explanation:
            'التقرير الموقع في الدرج لا يغيّر شيئاً في أرض المصنع. قيمة RCA تظهر فقط حين يُدمج الحل في أنظمة العمل اليومية وتُتابع نتائجه بعد فترة (Check) لإثبات توقف التكرار.',
          explanationEn:
            'A signed PDF in a folder changes zero shop-floor behavior. RCA value materializes only when fixes are embedded into living systems and verified with post-fix data (Check).',
        },
        {
          text: 'لأن التقرير لم يُطبع ورقياً ويُعلّق في مكتب مدير المصنع فقط.',
          textEn:
            'Only because the report was not printed and hung on the plant manager wall.',
          isCorrect: false,
          explanation:
            'الطباعة الورقية شكلية تماماً؛ الأثر الفعلي يتحقق بتعديل إجراءات العمل وخطط الصيانة وتدريب الفنيين.',
          explanationEn:
            'Printing a paper copy is cosmetic; real impact requires modifying living procedures, CMMS plans, and training.',
        },
        {
          text: 'لأن الفريق لم يرسل نسخة من التقرير إلى المنافسين لمقارنة النتائج.',
          textEn:
            'Because the team failed to send a copy of the report to competitors for benchmarking.',
          isCorrect: false,
          explanation:
            'تفاصيل الأعطال الداخلية سر تشغيلي يخص المنشأة وفروعها، ولا يُشارك مع المنافسين.',
          explanationEn:
            'Internal failure forensics belong to the facility and sister sites, not competitors.',
        },
        {
          text: 'التحقيق يُعد مغلقاً بالكامل ما دام مدير الصيانة وقّع عليه وراجعه.',
          textEn:
            'The investigation is fully closed as soon as the maintenance manager signs off on it.',
          isCorrect: false,
          explanation:
            'توقيع المدير خطوة اعتماد للخطة وليس بديلاً عن تنفيذها والتحقق من اختفاء العطل في الميدان.',
          explanationEn:
            'Manager sign-off authorizes the plan; it never substitutes for executing changes and confirming elimination in the field.',
        },
      ],
    },
    {
      scenario:
        'في اجتماع مراجعة نتائج RCA لحادث تسرب زيت من صندوق تروس، قدّم قائد الفريق ثلاث ملاحظات:\n- أ: «أعتقد أن المشغّل رفع الحمل فوق الطبيعي» (دون بيانات SCADA).\n- ب: «تحليل الزيت أثبت وجود جسيمات نحاس وماء بنسبة 0.45%».\n- ج: «التوصية النهائية: تنبيه المشغّلين بتوخي الحذر مستقبلاً».',
      scenarioEn:
        'In an RCA review for a gearbox oil leak, the team lead presented three items:\n- A: "I think the operator pushed load past limit" (no SCADA trend).\n- B: "Oil lab report confirms copper wear particles and 0.45% water."\n- C: "Final recommendation: remind operators to be more careful."',
      question:
        'وفق قواعد التحقيق المبني على الأدلة (Latino / Okes)، أي تقييم صحيح للملاحظات الثلاث؟',
      questionEn:
        'Under evidence-based RCA discipline (Latino / Okes), which evaluation of items A, B, and C is correct?',
      difficulty: 'صعب',
      options: [
        {
          text: 'الملاحظة (ب) وحدها دليل فيزيائي مقبول، بينما (أ) تخمين غير موثق يُستبعد حتى يُتحقق منه ببيانات SCADA، و(ج) توصية ضعيفة مرفوضة لأنها تتوقف عند اللوم البشري دون إصلاح نظامي.',
          textEn:
            'Only item (B) is valid physical evidence. Item (A) is an unverified assumption pending SCADA data, and item (C) is rejected because "be careful" stops at human blame without systemic change.',
          isCorrect: true,
          explanation:
            'جوهر التحقيق الاحترافي هو فصل الحقائق المثبتة (أدلة المختبر والقياسات) عن الفرضيات الشخصية. كما أن توصيات «توخي الحذر» لا تصمد أمام تغيير الورديات أو الضغط التشغيلي؛ يجب أن تغيّر التصميم أو الإجراء أو الحماية الهندسية.',
          explanationEn:
            'Professional RCA strictly separates verified facts (lab data, logged trends) from opinions. "Be careful" fails under shift turnover and stress; effective actions modify hardware, SOPs, or engineering controls.',
        },
        {
          text: 'الملاحظة (أ) و(ج) كافيتان لإغلاق التحقيق فوراً دون انتظار تقارير المختبر (ب).',
          textEn:
            'Items (A) and (C) are enough to close the RCA immediately without waiting for lab evidence (B).',
          isCorrect: false,
          explanation:
            'الاعتماد على الآراء والتنبيهات الشفهية يبني التحقيق على رمل ويضمن تكرار العطل وتدمير مصداقية فريق الموثوقية.',
          explanationEn:
            'Closing an RCA on guesses and verbal reminders builds solutions on sand, ensuring repeat failure and eroding credibility.',
        },
        {
          text: 'كل الملاحظات الثلاث متساوية في القوة لأنها صدرت عن قائد فريق الصيانة.',
          textEn:
            'All three items carry equal weight because they came from the maintenance team lead.',
          isCorrect: false,
          explanation:
            'الأقدمية أو المنصب لا يحوّلان التخمين إلى دليل هندسي؛ الحقيقة الفيزيائية المثبتة وحدها تقود التحقيق.',
          explanationEn:
            'Seniority never turns an opinion into engineering evidence; only verified data directs the investigation.',
        },
        {
          text: 'الملاحظة (ب) غير مفيدة لأن نتائج مختبر الزيت لا ترتبط بالميكانيكا.',
          textEn:
            'Item (B) is irrelevant because oil lab results have nothing to do with mechanical wear.',
          isCorrect: false,
          explanation:
            'تحليل الزيت (Tribology) من أقوى الأدلة الفيزيائية على تلوث الماء وتآكل المحامل والجلب النحاسية داخل صندوق التروس.',
          explanationEn:
            'Oil analysis is among the strongest physical evidence tools for detecting water ingress and bronze/bearing wear inside a gearbox.',
        },
      ],
    },
  ],
};
