import type { QuizBank } from '../types';

export const quizCmrp53: QuizBank = {
  id: 'quiz-cmrp-5-3',
  questions: [
    {
      scenario:
        'عُيِّنت مديراً جديداً للاعتمادية في مصنع أسمدة يعاني من أعطال مزمنة وثقافة إطفاء حرائق متجذرة منذ 15 عاماً. يعتبر الفريق التدخلات الليلية عملاً بطولياً يستحق المكافأة الإضافية، ويسخر من جداول التفتيش والتخطيط.',
      scenarioEn:
        'You were appointed reliability manager at a fertilizer plant with chronic failures and a 15-year firefighting culture. The team treats midnight callouts as heroic work worthy of overtime pay and mocks inspection schedules.',
      question:
        'وفقاً لنموذج جون كوتر (John Kotter)، ما الخطوة الأولى الإلزامية قبل فرض أي أدوات أو أنظمة جديدة؟',
      questionEn:
        'Per John Kotter’s model, what is the mandatory first step before enforcing any new tools or systems?',
      difficulty: 'سهل',
      options: [
        {
          text: 'شراء نظام CMMS حديث وإلزام الجميع بإدخال البيانات تحت طائلة الخصومات.',
          textEn:
            'Purchase a modern CMMS and force data entry under threat of pay deductions.',
          isCorrect: false,
          explanation:
            'الفرض الإجباري قبل التهيئة الثقافية هو السبب الأول لفشل مشاريع CMMS وتحولها لبيانات شكلية.',
          explanationEn:
            'Forcing technology before cultural readiness is the leading cause of failed CMMS rollouts.',
        },
        {
          text: 'خلق إحساس حقيقي بالإلحاح عبر عرض خسائر التوقف الموثقة ومخاطر البقاء على الوضع الراهن.',
          textEn:
            'Create a compelling sense of urgency using verified downtime loss data and risks of inaction.',
          isCorrect: true,
          explanation:
            'الخطوة الأولى في كوتر هي دائماً كسر الاطمئنان الكاذب (Complacency) بالأرقام والحقائق الصادمة قبل أي خطة تقنية.',
          explanationEn:
            'Kotter’s first step is always breaking complacency with objective facts before launching technical programs.',
        },
        {
          text: 'تطبيق تحليل RCM على جميع معدات المصنع في شهر واحد.',
          textEn:
            'Roll out full RCM analysis across every plant asset in a single month.',
          isCorrect: false,
          explanation:
            'الشمولية المفاجئة تستنزف الفريق وتولّد إرهاقاً تنظيمياً يفقد المبادرة مصداقيتها.',
          explanationEn:
            'Trying to boil the ocean exhausts the team and triggers initiative fatigue.',
        },
        {
          text: 'استبدال المشرفين القدامى بمهندسين جدد بالكامل.',
          textEn: 'Replace all veteran supervisors with recent graduates.',
          isCorrect: false,
          explanation:
            'هذا الإجراء يضيّع المعرفة الضمنية النادرة ويؤجج مقاومة داخلية شرسة.',
          explanationEn:
            'Removing veterans erases tribal knowledge and sparks fierce internal resistance.',
        },
      ],
    },
    {
      scenario:
        'أثناء إطلاق برنامج الموثوقية بقيادة المشغل (ODR)، اعترض رئيس عمال التشغيل قائلاً: «نحن هنا لتشغيل الخط وضخ الأطنان فقط؛ الصيانة والتفتيش وظيفة الورشة لا عملنا».',
      scenarioEn:
        'While launching Operator Driven Reliability (ODR), an operations lead objected: “We are here to run the line and hit tonnage; inspecting equipment is the workshop’s job, not ours.”',
      question:
        'ما الأسلوب القيادي الأنسب لتبديد هذا الاعتراض وبناء شراكة حقيقية؟',
      questionEn:
        'Which leadership approach best addresses this objection and builds genuine partnership?',
      difficulty: 'سهل',
      options: [
        {
          text: 'إلغاء برنامج ODR فوراً لتجنّب الخلاف مع فريق التشغيل.',
          textEn:
            'Cancel the ODR program immediately to avoid friction with Operations.',
          isCorrect: false,
          explanation:
            'التراجع يبقي المصنع سجين ثقافة الصوامع المعزولة وتكرار الأعطال المفاجئة.',
          explanationEn:
            'Retreating locks the plant inside silos and recurring unexpected breakdowns.',
        },
        {
          text: 'استخدام تشبيه صاحب السيارة مع ضوابط بصرية بسيطة: لا يُطلب من المشغل تفكيك الماكينة، بل مراقبة الزيت والحرارة والأصوات الغريبة مبكراً لحماية خطه وسلامته.',
          textEn:
            'Use the car-owner analogy with simple visual controls: operators do not overhaul machines, they monitor oil, heat, and unusual sounds early to protect safety and uptime.',
          isCorrect: true,
          explanation:
            'فلسفة ODR تجعل المشغل حارساً أولياً للأصل بالحواس الخمس، لا فنياً بديلاً للورشة.',
          explanationEn:
            'ODR turns operators into first-line guardians using their senses, not replacement mechanics.',
        },
        {
          text: 'نقل مسؤولية الإصلاحات الميكانيكية رسمياً إلى المشغلين لتقليص عدد الفنيين.',
          textEn:
            'Formally transfer mechanical repairs to operators to reduce technician headcount.',
          isCorrect: false,
          explanation:
            'تجاوز حدود مهارات المشغلين يؤدي لأعطال جسيمة ومخاطر سلامة مرتفعة.',
          explanationEn:
            'Pushing repairs outside operator competency creates severe reliability and safety hazards.',
        },
        {
          text: 'تعيين مراقبين من الصيانة لتسجيل مخالفات المشغلين يومياً.',
          textEn:
            'Assign maintenance inspectors to write daily citations against operators.',
          isCorrect: false,
          explanation:
            'الرقابة العقابية تدمر الثقة وتشجع على إخفاء العيوب بدل الإبلاغ عنها.',
          explanationEn:
            'Policing kills trust and drives defects underground instead of surfacing them early.',
        },
      ],
    },
    {
      scenario:
        'فني خبير لديه 25 عاماً من العطاء يرفض استخدام التابلت لإغلاق أوامر الشغل، ويكتب ملاحظات مختصرة على ورق ثم يطلب من فني أصغر إدخالها بدلاً منه.',
      scenarioEn:
        'A veteran technician with 25 years of service refuses to close work orders on the new tablet, jotting short notes on paper and asking a junior technician to type them in.',
      question:
        'وفق نموذج ADKAR لإدارة التغيير الفردي، ما التشخيص الأدق والعلاج المناسب؟',
      questionEn:
        'Using the ADKAR model for individual change, what is the most accurate diagnosis and remedy?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'فجوة في المعرفة أو القدرة (Knowledge/Ability) وخوف من الإحراج أمام الأصغر؛ والعلاج تدريب فردي هادئ يحفظ الكرامة مع واجهة مبسطة.',
          textEn:
            'A Knowledge or Ability gap masked by fear of embarrassment; coach privately with patience and simplify the workflow.',
          isCorrect: true,
          explanation:
            'كبار الفنيين غالباً لا يتمردون على النظام، بل يحمون هيبتهم المهنية أمام التكنولوجيا الجديدة.',
          explanationEn:
            'Senior technicians rarely rebel against improvement; they protect professional dignity when facing new tech.',
        },
        {
          text: 'ضعف الوعي (Awareness) فقط، ويكفي إرساله لمحاضرة نظرية جماعية طويلة.',
          textEn:
            'Only low Awareness; send him back to another large classroom lecture.',
          isCorrect: false,
          explanation:
            'المحاضرات الجماعية لا تعالج رهبة التطبيق العملي وقد تزيد الإحراج.',
          explanationEn:
            'Group lectures fail to solve hands-on skill anxiety and can worsen embarrassment.',
        },
        {
          text: 'غياب التعزيز (Reinforcement)، والحل خصم جزء من راتبه لكل ورقة غير مدخلة.',
          textEn:
            'Missing Reinforcement; deduct pay for every unlogged work order.',
          isCorrect: false,
          explanation:
            'العقاب يدفع الكفاءات النادرة للمغادرة أو إدخال بيانات غير حقيقية.',
          explanationEn:
            'Punishment drives rare expertise away or triggers fabricated closure entries.',
        },
        {
          text: 'إحالته للتقاعد المبكر لعدم جدوى تدريب الجيل القديم.',
          textEn:
            'Push him into early retirement because senior staff cannot learn.',
          isCorrect: false,
          explanation:
            'مغالطة إدارية مكلفة تفرّط في أثمن خبرة ميدانية داخل المصنع.',
          explanationEn:
            'A costly fallacy that throws away the plant’s most valuable diagnostic experience.',
        },
      ],
    },
    {
      scenario:
        'بعد شهر واحد فقط من إطلاق مشروع تحول موثوقية، طالب مدير المصنع بخفض فوري قدره 20% في ميزانية الصيانة وهدد بإلغاء البرنامج لعدم ظهور وفر كلي بعد.',
      scenarioEn:
        'Only one month into a reliability transformation, the plant manager demanded an immediate 20% budget cut and threatened to cancel the program because total savings had not appeared yet.',
      question:
        'ما المبدأ القيادي الذي يفسّر هذه الفجوة وكيف تحمي استمرار المبادرة؟',
      questionEn:
        'Which leadership principle explains this gap, and how do you protect the initiative?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'المدير محق؛ أي مشروع اعتمادية ناجح يخفض التكلفة الكلية فوراً خلال 30 يوماً.',
          textEn:
            'The manager is right; successful reliability programs cut total budget within 30 days.',
          isCorrect: false,
          explanation:
            'في البداية قد ترتفع النفقات مؤقتاً لتنظيف المتأخرات وإصلاح العيوب المتراكمة وتدريب الفريق.',
          explanationEn:
            'Early stages often show higher spend due to backlog cleanup, defect elimination, and training.',
        },
        {
          text: 'منحنى التحول المالي (J-Curve) والمكاسب السريعة (Quick Wins): اشرح الهبوط المؤقت وقدّم نصراً موثقاً خلال 60–90 يوماً على أصل حرج لشراء صبر الإدارة.',
          textEn:
            'The J-Curve and Quick Wins: explain the temporary dip and deliver a verified 60–90 day win on a critical asset to buy executive patience.',
          isCorrect: true,
          explanation:
            'المكاسب السريعة المحددة هي الجسر الذي يعبر بالمنظمة فوق وادي اليأس حتى تنضج الوفورات السنوية.',
          explanationEn:
            'Targeted Quick Wins bridge the Valley of Despair until macro financial returns mature.',
        },
        {
          text: 'إيقاف الصيانة الوقائية مؤقتاً لتخفيض الفواتير الشهرية وإرضاء الإدارة.',
          textEn:
            'Pause preventive maintenance temporarily to lower monthly bills and satisfy management.',
          isCorrect: false,
          explanation:
            'الصيانة المؤجلة تضاعف الأعطال اللاحقة وتدمر قيمة الأصول.',
          explanationEn:
            'Deferred maintenance compounds latent defects and drives severe future losses.',
        },
        {
          text: 'عرض أرقام وفر تقديرية غير موثقة لكسب الوقت.',
          textEn: 'Present unverified estimated savings just to buy time.',
          isCorrect: false,
          explanation:
            'تضليل الإدارة يهدم المصداقية المهنية فور مراجعة الحسابات الفعلية.',
          explanationEn:
            'Inflating numbers destroys credibility the moment finance audits actual spend.',
        },
      ],
    },
    {
      scenario:
        'يلغي مدير الإنتاج نوافذ الصيانة المجدولة باستمرار قائلاً: «مكافأتي السنوية مربوطة بالأطنان المنتجة يومياً فقط، ولا أستطيع تحمل توقف الخط اليوم».',
      scenarioEn:
        'The production manager repeatedly cancels scheduled maintenance windows, stating: “My annual bonus is tied purely to daily tonnage, so I cannot afford a planned stop today.”',
      question: 'ما الجذر التنظيمي لهذه الأزمة وما الحل المعتمد في حوكمة SMRP؟',
      questionEn:
        'What is the structural root cause of this conflict, and what is the SMRP-aligned solution?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تضارب مؤشرات الأداء والحوافز؛ والحل توحيد المؤشرات مثل OEE والتكلفة لكل طن سليم بين الإنتاج والصيانة.',
          textEn:
            'Misaligned KPIs and incentives; align both departments around shared metrics such as OEE and cost per good ton.',
          isCorrect: true,
          explanation:
            'عندما يُكافأ كل قسم على هدف يناقض الآخر، يصبح الصراع حتمياً؛ توحيد الحوافز يحوّل الفريقين لشريكين في هدف واحد.',
          explanationEn:
            'Conflicting scorecards guarantee conflict; shared outcome metrics align both teams toward asset value.',
        },
        {
          text: 'ضعف شخصية مدير الصيانة وحاجته لأسلوب أكثر حدة في النقاش.',
          textEn:
            'A weak personality in Maintenance; appoint a more aggressive manager.',
          isCorrect: false,
          explanation:
            'الأشخاص يتصرفون وفق ما يُحاسبون عليه؛ تغيير الأسلوب لا يصلح نظام الحوافز.',
          explanationEn:
            'People respond to how they are measured; louder arguments cannot fix broken incentives.',
        },
        {
          text: 'تشغيل المعدات حتى الانهيار الكامل لتفادي التوقف المخطط.',
          textEn:
            'Run equipment to failure so no planned downtime ever occurs.',
          isCorrect: false,
          explanation:
            'التوقف غير المخطط أعلى تكلفة بـ 3 إلى 10 أضعاف من التوقف المجدول.',
          explanationEn:
            'Unplanned downtime costs far more and disrupts delivery far worse than scheduled windows.',
        },
        {
          text: 'فصل تقارير الصيانة نهائياً عن اجتماعات الإنتاج اليومية.',
          textEn: 'Remove maintenance updates from daily production meetings.',
          isCorrect: false,
          explanation:
            'زيادة العزلة تعمق ثقافة الصوامع وتضاعف سوء الفهم التشغيلي.',
          explanationEn:
            'Separating the teams deepens silos and accelerates operational blind spots.',
        },
      ],
    },
    {
      scenario:
        'نجحت مبادرة اعتمادية في خفض الأعطال على الخط الأول خلال 6 أشهر، لكن فور انتقال المدير الراعي إلى فرع آخر عادت الورش للعمل التفاعلي وإهمال إغلاق أوامر الشغل خلال أسابيع.',
      scenarioEn:
        'A reliability initiative cut failures on Line 1 for 6 months, yet within weeks of the sponsoring manager transferring away, the shop relapsed into reactive work and skipped work-order closures.',
      question:
        'أي خطوة من نموذج كوتر لم تكتمل بما يكفي فحدث هذا الانتكاس السريع؟',
      questionEn:
        'Which Kotter step was left incomplete, allowing this rapid relapse?',
      difficulty: 'صعب',
      options: [
        {
          text: 'الخطوة 1: خلق الإحساس بالإلحاح فقط.',
          textEn: 'Step 1: Creating a sense of urgency only.',
          isCorrect: false,
          explanation:
            'الإلحاح كان كافياً لبدء النجاح ستة أشهر، لكن المشكلة في عدم استدامته مؤسسياً بعد رحيل الراعي.',
          explanationEn:
            'Urgency was enough to start the win for six months; sustainability failed after the sponsor left.',
        },
        {
          text: 'الخطوة 6: تحقيق المكاسب السريعة.',
          textEn: 'Step 6: Generating short-term wins.',
          isCorrect: false,
          explanation:
            'تحقق المكسب السريع بالفعل على الخط الأول، لكنه لم يُدمج في نظام الترقية والحوكمة.',
          explanationEn:
            'Short-term wins were achieved on Line 1, yet never embedded into governance systems.',
        },
        {
          text: 'الخطوة 8: تثبيت الثقافة الجديدة في السياسات والترقيات والمكافآت حتى لا ترتبط بشخص واحد.',
          textEn:
            'Step 8: Anchoring the change in policies, rewards, and promotions so it does not depend on one person.',
          isCorrect: true,
          explanation:
            'إن لم تُترجم السلوكيات الجديدة إلى معايير توظيف وترقية وتقييم أداء رسمية، فإنها تختفي برحيل القائد الذي أطلقها.',
          explanationEn:
            'Without formal ties to hiring, reviews, and rewards, new habits evaporate once their champion departs.',
        },
        {
          text: 'الخطوة 3: اختيار شعار تسويقي جديد.',
          textEn: 'Step 3: Picking a catchier slogan.',
          isCorrect: false,
          explanation:
            'الشعار وحده لا يحمي الثقافة من التآكل بعد تغير القيادة.',
          explanationEn:
            'Slogans alone cannot prevent cultural drift during leadership transitions.',
        },
      ],
    },
  ],
};
