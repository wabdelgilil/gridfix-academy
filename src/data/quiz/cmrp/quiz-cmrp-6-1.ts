import type { QuizBank } from '../types';

export const quizCmrp61: QuizBank = {
  id: 'quiz-cmrp-6-1',
  questions: [
    {
      scenario:
        'في مراجعة الميزانية السنوية، أبلغ المدير المالي (CFO) مدير الصيانة بقرار خفض ميزانية الصيانة بنسبة 25% فوراً لتوفير النقدية، قائلاً: «قسم الصيانة مجرد مركز تكلفة يستنزف أرباح الشركة».',
      scenarioEn:
        'During the annual budget review, the CFO announced an immediate 25% cut to maintenance funding to conserve cash, arguing that maintenance is merely a cost center draining corporate profit.',
      question:
        'بصفتك مهندس اعتمادية معتمد (CMRP)، كيف تصيغ الدفاع الاستراتيجي عن الميزانية وفقاً لفلسفة SMRP ومعيار ISO 55000؟',
      questionEn:
        'As a CMRP, how should you frame the strategic budget defense in line with SMRP principles and ISO 55000?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'الموافقة الفورية على الخفض وتقليص الزيوت والتدريب لتجنب الخلاف مع الإدارة المالية.',
          textEn:
            'Accept the cut immediately and slash lubrication and technician training to avoid friction with Finance.',
          isCorrect: false,
          explanation:
            'الخفض العشوائي في المهام الاستباقية يرفع الأعطال الطارئة لاحقاً ويضاعف الإنفاق الإجمالي.',
          explanationEn:
            'Cutting proactive tasks triggers cascading failures and drives emergency spend far higher later.',
        },
        {
          text: 'ربط الميزانية بالقيمة المالية والمخاطر: توضيح أن الصيانة الاستباقية تحمي إتاحة الإنتاج والإيرادات، وأن الخفض بنسبة 25% سيزيد التوقفات غير المخططة ويكبّد الشركة خسائر تفوق الوفر الشكلي.',
          textEn:
            'Link funding directly to financial value and risk exposure: demonstrate how proactive work protects production availability and revenue, and quantify how a 25% cut elevates unplanned downtime losses far above the apparent saving.',
          isCorrect: true,
          explanation:
            'تؤكد الركيزة الأولى في CMRP ومعيار ISO 55000 تحويل الصيانة من مركز تكلفة (Cost Center) إلى محرك قيمة (Value Driver) عبر ترجمة القرارات الهندسية إلى عائد ومخاطر بلغة المدير المالي.',
          explanationEn:
            'CMRP Pillar 1 and ISO 55000 center on moving maintenance from a cost center to a value driver by translating reliability decisions into revenue protection, risk, and return on capital.',
        },
        {
          text: 'الرد بأن الصيانة شأن هندسي بحت لا يحق للإدارة المالية مناقشة بنوده.',
          textEn:
            'Respond that maintenance is purely technical and Finance lacks authority to review its line items.',
          isCorrect: false,
          explanation:
            'عزل الصيانة عن لغة المال يعزّز صورتها كمركز تكلفة غامض ويسهّل استهداف ميزانيتها.',
          explanationEn:
            'Isolating maintenance from business language reinforces the perception of an opaque cost center.',
        },
        {
          text: 'طلب اعتماد برمجيات متقدمة جديدة دون تقديم دراسة جدوى أو عائد استثمار.',
          textEn:
            'Request funding for new software tools without presenting a business case or return on investment.',
          isCorrect: false,
          explanation:
            'أي طلب استثماري يفتقر لتبرير مالي واضح يضعف مصداقية قسم الصيانة أمام المجلس.',
          explanationEn:
            'Unjustified technology requests weaken maintenance credibility during executive capital reviews.',
        },
      ],
    },
    {
      scenario:
        'طرحت شركة أدوية مناقصة لخط تعبئة عمره الافتراضي 10 سنوات: عرض (أ) بسعر شراء 500,000 دولار وصيانة سنوية 120,000 دولار. عرض (ب) بسعر شراء 800,000 دولار وصيانة سنوية 30,000 دولار.',
      scenarioEn:
        'A pharmaceutical plant tendered a packaging line with a 10-year service life. Supplier A quoted $500,000 upfront plus $120,000/yr in maintenance. Supplier B quoted $800,000 upfront plus $30,000/yr in maintenance.',
      question:
        'بناءً على تحليل تكلفة دورة الحياة (LCC)، أي عرض يحقق أعلى قيمة مالية وما مقدار الوفر الصافي؟',
      questionEn:
        'Based on Life Cycle Cost (LCC) analysis, which option yields greater financial value and by how much?',
      difficulty: 'سهل',
      options: [
        {
          text: 'العرض (ب)؛ إذ تبلغ دورة حياته 1,100,000 دولار مقابل 1,700,000 دولار للعرض (أ)، محققاً وفراً صافياً قدره 600,000 دولار.',
          textEn:
            'Option B; its total LCC is $1,100,000 versus $1,700,000 for Option A, delivering a net saving of $600,000.',
          isCorrect: true,
          explanation:
            'المعادلة: LCC(A) = 500,000 + (10 × 120,000) = 1,700,000 دولار. LCC(B) = 800,000 + (10 × 30,000) = 1,100,000 دولار. الفارق 600,000 دولار لصالح الخيار (ب) ونقطة التعادل عند السنة 3.33.',
          explanationEn:
            'LCC(A) = $500,000 + (10 × $120,000) = $1,700,000. LCC(B) = $800,000 + (10 × $30,000) = $1,100,000. Option B saves $600,000 net and breaks even at year 3.33.',
        },
        {
          text: 'العرض (أ)؛ لأن المشتريات يجب أن تفضّل دوماً السعر الأولي الأقل لتوفير 300,000 دولار فوراً.',
          textEn:
            'Option A; procurement should always choose the lowest bid price to preserve $300,000 upfront.',
          isCorrect: false,
          explanation:
            'هذا هو فخ السعر الأرخص؛ التوفير الأولي يتلاشى بعد 3.3 سنوات فقط ويبدأ النزيف التشغيلي.',
          explanationEn:
            'This is the lowest-bid trap; the upfront saving disappears in 3.3 years and turns into chronic operating drain.',
        },
        {
          text: 'العرضان متساويان تماماً لأن التكاليف السنوية تقع ضمن الميزانية التشغيلية المنفصلة.',
          textEn:
            'Both bids are equal because annual maintenance falls inside a separate operating budget.',
          isCorrect: false,
          explanation:
            'الفصل المحاسبي بين CapEx وOpEx لا يغيّر من إجمالي النقد الذي تدفعه الشركة عبر عمر الأصل.',
          explanationEn:
            'Splitting budgets between CapEx and OpEx never reduces the total cash the enterprise pays.',
        },
        {
          text: 'لا يمكن المفاضلة لأن عمر الخطين متساوٍ ولا يوجد اختلاف في الطاقة الإنتاجية.',
          textEn:
            'Comparison is impossible when service life and nameplate throughput are identical.',
          isCorrect: false,
          explanation:
            'تساوي العمر والإنتاجية يجعل المقارنة عبر LCC أكثر وضوحاً وحسماً بالمال.',
          explanationEn:
            'Identical service life and capacity actually make LCC comparison direct and decisive.',
        },
      ],
    },
    {
      scenario:
        'تبلغ القيمة الاستبدالية التقديرية (ERV) لمصنع بتروكيماويات 500 مليون دولار. بنهاية السنة المالية، بلغت نفقات الصيانة الكلية (عمالة ومواد ومقاولين) 40 مليون دولار.',
      scenarioEn:
        'A petrochemical facility has an Estimated Replacement Value (ERV) of $500 million. Annual total maintenance expenditure (labor, materials, and contractors) reached $40 million.',
      question:
        'وفق معيار SMRP Metric 5.1.1، كم تبلغ نسبة تكلفة الصيانة إلى ERV وكيف يُصنَّف هذا الأداء؟',
      questionEn:
        'According to SMRP Metric 5.1.1, what is the Maintenance Cost as a % of ERV, and how is this performance classified?',
      difficulty: 'سهل',
      options: [
        {
          text: 'النسبة 8.0%؛ وهي نسبة مرتفعة جداً تعكس بيئة تفاعلية وهدر مالي كبير مقارنة بالمعدل العالمي (2% إلى 3%).',
          textEn:
            '8.0%; a severely elevated ratio indicating reactive firefighting and waste versus the 2%–3% world-class benchmark.',
          isCorrect: true,
          explanation:
            '(40M ÷ 500M) × 100 = 8.0%. المعدل العالمي للريادة في SMRP يتراوح بين 2% و3% من ERV؛ لذا فإن 8% تعني إنفاقاً يبلغ نحو ثلاثة أضعاف المستوى العالمي.',
          explanationEn:
            '($40M / $500M) × 100 = 8.0%. SMRP top-quartile benchmark is 2%–3% of ERV, placing 8% at roughly three times world-class spend.',
        },
        {
          text: 'النسبة 12.5%؛ وهي مؤشر صحي يثبت حرص المصنع على إبقاء أصوله بأفضل حالة.',
          textEn:
            '12.5%; a healthy ratio proving management invests generously in asset care.',
          isCorrect: false,
          explanation:
            'الناتج الحسابي غير صحيح (تم عكس البسط والمقام)، كما أن ارتفاع النسبة لا يعني كفاءة الصيانة.',
          explanationEn:
            'The ratio is inverted mathematically, and higher maintenance spend does not signify asset health.',
        },
        {
          text: 'النسبة 0.8%؛ وهي أفضل قيمة مسجلة عالمياً.',
          textEn: '0.8%; an industry-leading record benchmark.',
          isCorrect: false,
          explanation:
            'خطأ في موضع الفاصلة العشرية؛ القيمة الصحيحة 8.0% وليست 0.8%.',
          explanationEn:
            'Decimal placement error; $40M / $500M equals 8.0%, not 0.8%.',
        },
        {
          text: 'المؤشر غير صالح لأن SMRP لا تعتمد ERV كمرجع للمقارنة بين المصانع.',
          textEn:
            'The metric is invalid because SMRP does not recognize ERV for cross-plant benchmarking.',
          isCorrect: false,
          explanation:
            'نسبة تكلفة الصيانة إلى RAV/ERV من الركائز الأساسية في دليل مقاييس SMRP.',
          explanationEn:
            'Maintenance Cost as a % of RAV/ERV is one of the cornerstone benchmarks in the SMRP Metrics Guide.',
        },
      ],
    },
    {
      scenario:
        'في مصنع أغذية مشابه تبلغ قيمته الاستبدالية (ERV) 200 مليون دولار، تفاخر مدير الموقع بأن تكلفة الصيانة السنوية انخفضت إلى 1.8 مليون دولار فقط (0.9% من ERV)، بينما ارتفعت شكاوى التآكل وتأجلت عمرتان رئيسيتان.',
      scenarioEn:
        'At a comparable food plant with a $200 million ERV, the site manager boasted that annual maintenance spend dropped to $1.8 million (0.9% of ERV), even as corrosion findings climbed and two major overhauls were deferred.',
      question:
        'ما التشخيص الهندسي الأدق لقراءة مؤشر 0.9% من ERV في هذه الحالة؟',
      questionEn:
        'What is the most accurate reliability diagnosis of this 0.9% of ERV reading?',
      difficulty: 'صعب',
      options: [
        {
          text: 'أداء استثنائي يتفوق على المستوى العالمي (2%–3%) ويجب تثبيت الميزانية عند هذا المستوى.',
          textEn:
            'Exceptional performance beating world-class (2%–3%); lock funding permanently at this level.',
          isCorrect: false,
          explanation:
            'الهبوط دون 1.5% مع تراكم التأجيلات ليس ريادة بل استنزاف لرأس المال المادي.',
          explanationEn:
            'Falling below 1.5% alongside growing backlogs signals capital consumption rather than excellence.',
        },
        {
          text: 'فخ تأجيل الصيانة (Deferred Maintenance): خفض الإنفاق بشكل مصطنع بتجويع الأصول سيؤدي لاحقاً إلى أعطال جسيمة وتكلفة استعادة مضاعفة.',
          textEn:
            'Deferred-maintenance trap: artificially suppressing spend by starving assets accelerates degradation and triggers much costlier catch-up failures later.',
          isCorrect: true,
          explanation:
            'مؤشر % من ERV يعمل كـ«نطاق أمثل» لا كسباق نحو الصفر. النزول تحت 1.5% مع ارتفاع المتأخرات يكشف تآكل حالة الأصول وتأجيل التكلفة لسنوات قادمة بأسعار أعلى.',
          explanationEn:
            'Maintenance % of ERV is a healthy operating band, not a race to zero. Spending below 1.5% while deferring overhauls liquidates asset health for short-term earnings.',
        },
        {
          text: 'دليل على أن القيمة الاستبدالية ERV محسوبة بأقل من قيمتها الحقيقية.',
          textEn: 'Proof that the plant ERV has been underestimated.',
          isCorrect: false,
          explanation:
            'انخفاض النسبة يعني بسطاً صغيراً أو مقاماً مضخماً؛ تضخيم ERV هو ما يخفض النسبة وليس العكس.',
          explanationEn:
            'Underestimating the denominator (ERV) would artificially raise the percentage, not lower it.',
        },
        {
          text: 'إشارة لضرورة التحول الكامل إلى التشغيل حتى العطل (RTF) لكل الأصول الحرجة.',
          textEn:
            'A signal to switch all critical assets immediately to run-to-failure (RTF).',
          isCorrect: false,
          explanation:
            'تطبيق RTF على الأصول الحرجة يرفع مخاطر السلامة والتوقف الكلي الكارثي.',
          explanationEn:
            'Applying deliberate RTF to critical equipment elevates safety and catastrophic outage risk.',
        },
      ],
    },
    {
      scenario:
        'أثناء إعداد وثيقة SAMP لمجمع صناعي، اكتشفت لجنة المراجعة وجود أهداف مجلس إدارة واضحة للنمو ورسوم أوامر شغل يومية دقيقة في الورشة، لكن لا توجد سياسة أصول أو خطة SAMP تربط بينهما.',
      scenarioEn:
        'During an ISO 55000 audit of an industrial complex, reviewers found clear boardroom growth objectives and detailed daily shop-floor work orders, but no documented asset policy or SAMP linking them.',
      question:
        'ما الخلل الجوهري وفق معيار ISO 55000 وما الأثر المباشر المتوقع؟',
      questionEn:
        'What core ISO 55000 gap exists, and what is its direct operational consequence?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'لا يوجد خلل ما دامت أوامر الشغل اليومية مكتوبة بوضوح للفنيين.',
          textEn:
            'No gap exists as long as daily work orders are clearly written for technicians.',
          isCorrect: false,
          explanation:
            'جودة تنفيذ أمر شغل لا تضمن أنه يخدم الأصول الأعلى حرجية أو أهداف الشركة.',
          explanationEn:
            'Executing work orders neatly does not guarantee effort targets the highest-value business priorities.',
        },
        {
          text: 'انقطاع «خط الرؤية» (Line of Sight): تتصرف الفرق في جزر منعزلة فتُنفَّذ مهام وميزانيات لا تساند الأولويات الاستراتيجية للمؤسسة.',
          textEn:
            'A broken Line of Sight: departments operate in silos, funding and executing tasks that do not advance corporate strategic objectives.',
          isCorrect: true,
          explanation:
            'يطلب معيار ISO 55000 سلسلة اتساق متصلة تبدأ من أهداف المؤسسة ← سياسة الأصول ← SAMP ← خطط إدارة الأصول (AMPs) ← أوامر الشغل اليومية.',
          explanationEn:
            'ISO 55000 mandates an unbroken chain from organizational goals → asset policy → SAMP → AMPs → daily work execution.',
        },
        {
          text: 'مجرد نقص شكلي في توقيعات الموارد البشرية ولا يؤثر على الإنفاق.',
          textEn:
            'A minor HR sign-off formality with no financial consequence.',
          isCorrect: false,
          explanation:
            'انفصال الخطة الاستراتيجية عن التنفيذ هو سبب رئيسي لتوجيه الموارد نحو أصول غير حرجة.',
          explanationEn:
            'Disconnection between strategy and execution routinely diverts scarce labor and spares to low-impact assets.',
        },
        {
          text: 'المشكلة تُحلّ بشراء نظام CMMS جديد دون صياغة وثيقة SAMP.',
          textEn:
            'Installing a newer CMMS resolves the gap without authoring a SAMP.',
          isCorrect: false,
          explanation:
            'البرمجية أداة تنفيذية ولا تصنع استراتيجية أو أولويات استثمارية بذاتها.',
          explanationEn:
            'Software executes decisions; it cannot invent corporate strategy or capital alignment on its own.',
        },
      ],
    },
    {
      scenario:
        'كتب مشرف الصيانة هدفاً سنوياً لفريقه: «نسعى جاهدين لتحسين أداء قسم الصيانة وإرضاء إدارة الإنتاج بأقصى طاقتنا». رفضه مدير الاعتمادية وطلب إعادة صياغته.',
      scenarioEn:
        'A maintenance supervisor submitted an annual goal: "We strive to improve department performance and satisfy production as much as possible." The reliability manager rejected it for revision.',
      question: 'أي صياغة بديلة تحقق جميع معايير SMART الخمسة بدقة هندسية؟',
      questionEn:
        'Which rewritten objective fully satisfies all five SMART criteria?',
      difficulty: 'متوسط',
      options: [
        {
          text: '«تقليص الأعطال في كامل المصنع بصورة كبيرة وسريعة هذا العام».',
          textEn:
            '"Dramatically reduce equipment breakdowns across the entire plant soon."',
          isCorrect: false,
          explanation:
            'عبارة فضفاضة بلا أصل محدد وبلا رقم قياسي وبلا تاريخ إغلاق واضح.',
          explanationEn:
            'Still vague: lacks a specific asset scope, numerical baseline/target, and firm deadline.',
        },
        {
          text: '«خفض نسبة التوقف غير المخطط لخط التعبئة 1 من 6% إلى أقل من 2.5% بنهاية الربع الرابع من عام 2026».',
          textEn:
            '"Reduce unplanned downtime on Packaging Line 1 from 6% to below 2.5% by the end of Q4 2026."',
          isCorrect: true,
          explanation:
            'تحقق جميع العناصر: محدد (خط التعبئة 1)، قابل للقياس (من 6% إلى 2.5%)، واقعي ومرتبط بإنتاجية المصنع، ومؤقت بزمن واضح (نهاية الربع الرابع 2026).',
          explanationEn:
            'Satisfies every ring: Specific (Line 1), Measurable (6% to <2.5%), Achievable & Relevant (throughput protection), and Time-bound (Q4 2026).',
        },
        {
          text: '«الوصول إلى صفر أعطال نهائياً في جميع معدات المصنع خلال أسبوعين».',
          textEn:
            '"Achieve zero failures permanently across every plant asset within two weeks."',
          isCorrect: false,
          explanation:
            'الهدف يفتقر لعنصر الواقعية والقابلية للتحقيق (Achievable) مما يحبط الفريق ويفقده الثقة.',
          explanationEn:
            'Fails the Achievable criterion, eroding team credibility and operational trust.',
        },
        {
          text: '«رفع عدد أوامر الشغل المكتوبة على خط التعبئة 1 بنسبة 200%».',
          textEn:
            '"Increase total written work orders on Packaging Line 1 by 200%."',
          isCorrect: false,
          explanation:
            'قياس كثرة الأوراق لا يرتبط بقيمة حقيقية أو خفض التوقف (يضعف عنصر الصلة Relevant).',
          explanationEn:
            'Counting paperwork fails the Relevant criterion because it does not guarantee improved uptime.',
        },
      ],
    },
  ],
};
