import type { QuizBank } from '../types';

export const quizCmrp41: QuizBank = {
  id: 'quiz-cmrp-4-1',
  questions: [
    {
      scenario:
        'في مراجعة لإدارة الصيانة بمصنع بتروكيماويات، لاحظ مدير الموثوقية أن الفنيين ينفذون إصلاحات ميكانيكية يومية على طلمبات خط الإنتاج دون فتح أوامر شغل فردية في نظام CMMS، ويسجلون جميع الساعات نهاية الشهر على أمر شغل عام واحد باسم «صيانة عامة للورشة».',
      scenarioEn:
        'During a maintenance audit at a petrochemical plant, the reliability manager discovers that technicians execute daily mechanical repairs on process pumps without opening asset-specific work orders in the CMMS, charging all hours at month-end to a single blanket ticket titled "General Workshop Maintenance."',
      question:
        'وفقاً لمبادئ إدارة الأعمال (Work Management) ومرجع Terry Wireman، ما هي الخسارة الاستراتيجية الأخطر المترتبة على هذه الممارسة؟',
      questionEn:
        'Per SMRP Work Management principles and Terry Wireman’s CMMS guidelines, what is the most serious strategic loss caused by this practice?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'فقدان السجل التاريخي لكل أصل (Asset History) واستحالة تتبع تكلفة المعدة الحقيقية أو حساب MTBF وMTTR وتحليل الأعطال المتكررة.',
          textEn:
            'Loss of each asset’s technical history, making it impossible to track true equipment cost, calculate MTBF/MTTR, or identify recurring bad actors.',
          isCorrect: true,
          explanation:
            'نظام CMMS هو ذاكرة المصنع الهندسية والمالية. استخدام أمر شغل عام يدفن تكاليف القطع وساعات العمالة وتكرار الأعطال في حساب أعمى، فيفقد مهندس الموثوقية أي قدرة على حساب MTBF أو تبرير استبدال معدة مزمنة.',
          explanationEn:
            'The CMMS is the plant’s engineering and financial memory. Charging repairs to a blanket ticket buries parts, labor hours, and failure frequencies in one blind bucket, preventing accurate MTBF calculations and bad-actor elimination.',
        },
        {
          text: 'انخفاض سرعة دوران محركات المصنع تلقائياً نتيجة غياب التخطيط.',
          textEn:
            'An automatic drop in motor rotational speed due to lack of planning.',
          isCorrect: false,
          explanation:
            'نظام CMMS لا يغيّر سرعة المحركات فيزيائياً؛ الخسارة الحقيقية هي ضياع بيانات الموثوقية والتكلفة.',
          explanationEn:
            'A CMMS does not physically alter motor speed; the real loss is destroyed reliability and cost visibility.',
        },
        {
          text: 'ارتفاع فواتير الإنترنت في الورشة بسبب إغلاق التذاكر يدوياً.',
          textEn:
            'Higher workshop internet bills caused by manual ticket closures.',
          isCorrect: false,
          explanation:
            'أثر تشغيلي غير ذي صلة؛ المشكلة الأساسية هي تشويه بيانات الأصول وغياب قابلية التدقيق.',
          explanationEn:
            'Irrelevant operational cost; the core defect is corrupted asset history and lost auditability.',
        },
        {
          text: 'لا توجد خسارة حقيقية لأن المهم أن تعود المعدات للعمل في أسرع وقت.',
          textEn:
            'There is no real loss as long as equipment returns to service quickly.',
          isCorrect: false,
          explanation:
            'هذه العقلية التفاعلية تناقض القاعدة الذهبية لإدارة الأعمال: الصيانة غير المسجلة لم تحدث في سجلات المصنع.',
          explanationEn:
            'This reactive mindset violates the golden rule of Work Management: unrecorded maintenance never happened in the asset record.',
        },
      ],
    },
    {
      scenario:
        'يستقبل نظام CMMS في خط التعبئة نحو 40 طلب عمل (Work Request) يومياً، وكثير منها طلبات مكررة لنفس العطل أو تعديلات تجميلية غير عاجلة. يحاول المخطط إعداد خطط تفصيلية لكل طلب فور وصوله.',
      scenarioEn:
        'The CMMS on a packaging line receives roughly 40 Work Requests daily, many of which are duplicates for the same defect or cosmetic wishes. The Planner attempts to build detailed job packages for every incoming request immediately.',
      question:
        'ما هي المرحلة المفقودة في دورة حياة أمر الشغل التي تحمي المخطط وتضبط تدفق العمل قبل التخطيط؟',
      questionEn:
        'Which missing stage of the work order lifecycle protects the Planner and controls intake before detailed planning begins?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'مرحلة التصفية وحراسة البوابة (Screening & Gatekeeping) عبر مراجعة يومية مشتركة بين الصيانة والتشغيل لدمج المكرر ورفض غير المجدي.',
          textEn:
            'Screening and Gatekeeping through a brief daily joint review between Maintenance and Operations to merge duplicates and reject low-value requests.',
          isCorrect: true,
          explanation:
            'حراسة البوابة هي الفلتر الرسمي الذي يفصل بين «طلب العمل» المبدئي غير المعتمد وبين «أمر الشغل» الرسمي الممول؛ بدونها يغرق المخطط في ضوضاء يومية تضيع وقت التخطيط الحقيقي.',
          explanationEn:
            'Gatekeeping is the formal filter converting raw, unapproved Work Requests into authorized Work Orders. Without it, the Planner drowns in unvalidated noise instead of building quality future job plans.',
        },
        {
          text: 'مرحلة الإغلاق المالي لأوامر الشغل السابقة.',
          textEn: 'Financial closure of prior work orders.',
          isCorrect: false,
          explanation:
            'الإغلاق المالي يتم في نهاية الدورة بعد التنفيذ ولا يتحكم في بوابة دخول الطلبات الجديدة.',
          explanationEn:
            'Financial closure happens at the end of the lifecycle after execution, not at the request intake gate.',
        },
        {
          text: 'منع المشغلين نهائياً من رفع أي طلبات عمل عبر النظام.',
          textEn:
            'Permanently banning operators from submitting any Work Requests.',
          isCorrect: false,
          explanation:
            'المشغلون هم خط الدفاع الأول لاكتشاف الأعطال مبكراً؛ الصواب هو تشجيع البلاغات وتصفيتها يومياً.',
          explanationEn:
            'Operators are the front line of early defect detection; intake should be welcomed and screened, never banned.',
        },
        {
          text: 'تحويل كافة الطلبات الـ 40 إلى أوامر طارئة وتنفيذها فوراً.',
          textEn:
            'Converting all 40 requests into emergency work orders for immediate execution.',
          isCorrect: false,
          explanation:
            'ذلك يدمر استقرار الجدول الأسبوعي ويحول المصنع إلى فوضى إطفاء حرائق.',
          explanationEn:
            'That destroys weekly schedule stability and plunges the plant into reactive firefighting.',
        },
      ],
    },
    {
      scenario:
        'في مصنع أغذية، يشكو فريق الصيانة من تضارب المسؤوليات: المخطط يقضي نصف يومه في الاتصال بالمشغلين لتأكيد تسليم المعدات وإعادة توزيع الفنيين عند غياب أحدهم، فتتراكم الخطط الفنية دون قطع غيار جاهزة.',
      scenarioEn:
        'At a food processing plant, responsibilities are blurred: the Planner spends half the day calling operators to negotiate equipment release windows and shuffling crew names when someone calls out sick, leaving future job plans unfinished and un-kitted.',
      question:
        'وفقاً لقاعدة دوك بالمر (Doc Palmer) لفصل الأدوار، كيف ينبغي توزيع المسؤوليات؟',
      questionEn:
        'Under Doc Palmer’s separation of duties principle, how should these responsibilities be divided?',
      difficulty: 'سهل',
      options: [
        {
          text: 'المخطط يجيب عن «ماذا وكيف؟» (خطوات، قطع، تصاريح للأسابيع القادمة)، بينما المجدول يجيب عن «متى ومن؟» (نوافذ التسليم مع الإنتاج وأسماء الفنيين للأسبوع القادم).',
          textEn:
            'The Planner owns "What & How" (steps, parts, permits for future weeks), while the Scheduler owns "When & Who" (release windows with Operations and named crew assignments).',
          isCorrect: true,
          explanation:
            'الفصل الصارم بين المخطط والمجدول والمشرف الميداني هو حجر الزاوية لرفع وقت الشغل الفعلي (Wrench Time)؛ المخطط يبني حزم المستقبل، والمجدول ينسق الأسبوع القادم، والمشرف يقود تنفيذ اليوم.',
          explanationEn:
            'Separating Planner, Scheduler, and Supervisor is the cornerstone of higher wrench time: Planners engineer future packages, Schedulers coordinate the upcoming week, and Supervisors execute today.',
        },
        {
          text: 'المخطط يتولى الأعطال الكهربائية والمجدول يتولى الأعطال الميكانيكية.',
          textEn:
            'The Planner handles electrical faults and the Scheduler handles mechanical faults.',
          isCorrect: false,
          explanation:
            'الفصل في إدارة الأعمال وظيفي حسب الزمن والمهمة، وليس حسب التخصص الهندسي.',
          explanationEn:
            'Work Management divides duties by time horizon and function, not by engineering craft.',
        },
        {
          text: 'إلغاء دور المجدول وإسناد جميع المهام للمخطط لسرعة التواصل.',
          textEn:
            'Eliminating the Scheduler role so the Planner handles everything for faster communication.',
          isCorrect: false,
          explanation:
            'دمج الدورين يعيد المخطط إلى فخ مطاردة التنسيق اليومي ويُفقد المصنع ميزة التخطيط المسبق.',
          explanationEn:
            'Merging the roles pulls the Planner right back into daily firefighting and erodes advance planning.',
        },
        {
          text: 'نقل مسؤولية كتابة خطوات الفك وحجز قطع الغيار إلى الفني وقت التنفيذ.',
          textEn:
            'Transferring teardown steps and spare-part staging to the technician during execution.',
          isCorrect: false,
          explanation:
            'إلقاء التخطيط على الفني يخفض وقت الشغل الفعلي بشدة بسبب البحث والانتظار أمام المخزن.',
          explanationEn:
            'Forcing craftspeople to plan on the fly collapses wrench time through waiting and storeroom trips.',
        },
      ],
    },
    {
      scenario:
        'انهى فني ميكانيكي استبدال مانع التسرب الميكانيكي للطلمبة P-104 وأغلق أمر الشغل بكتابة جملة واحدة فقط: «تم الإصلاح والمعدة تعمل بحالة جيدة» دون إدخال ساعات فعلية أو رموز عطل أو رقم القطعة.',
      scenarioEn:
        'A mechanical technician replaces the seal on Pump P-104 and closes the work order with a single note: "Fixed it, pump running fine," leaving actual hours, failure codes, and part numbers blank.',
      question:
        'ما الذي يتطلبه الإغلاق القياسي وفق معيار ISO 14224 لكي تستفيد منه هندسة الموثوقية والتخطيط؟',
      questionEn:
        'What does a compliant closeout require under ISO 14224 so reliability engineering and planning can actually use the record?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'إدخال ثلاثية رموز العطل (Problem → Cause → Remedy)، والساعات الفعلية المستغرقة، وقطع الغيار المستبدلة، وملاحظات الفحص.',
          textEn:
            'Structured three-part failure codes (Problem → Cause → Remedy), actual labor hours, spare parts consumed, and inspection notes.',
          isCorrect: true,
          explanation:
            'بدون رموز ISO 14224 (مثال: LEK ← WEC ← RPL) والساعات الفعلية لا يمكن بناء منحنى ويبول أو ترتيب أكثر المعدات عطلاً (Pareto) أو ضبط دقة تقديرات المخطط.',
          explanationEn:
            'Without standardized ISO 14224 codes (e.g., LEK → WEC → RPL) and actual hours, the plant cannot fit Weibull models, build bad-actor Pareto charts, or calibrate future planning estimates.',
        },
        {
          text: 'الاكتفاء بتوقيع مدير المصنع على ورقة الإغلاق.',
          textEn:
            'Only collecting the plant manager’s signature on the closeout sheet.',
          isCorrect: false,
          explanation:
            'التوقيع الإداري لا يضيف أي قيمة تحليلية أو بيانات كمية لملف المعدة.',
          explanationEn:
            'An administrative signature adds zero analytical or quantitative value to the asset record.',
        },
        {
          text: 'إعادة كتابة وصف البلاغ الأول كما أدخله المشغل.',
          textEn:
            'Copying the operator’s original symptom report verbatim into the closeout.',
          isCorrect: false,
          explanation:
            'الوصف الأولي يعرض العارض فقط، ولا يسجل السبب الفعلي أو الإجراء المتخذ أو الزمن الفعلي.',
          explanationEn:
            'The initial request only reflects the symptom, not the verified cause, remedy, or actual hours.',
        },
        {
          text: 'حذف أمر الشغل من النظام طالما أن الطلمبة تعمل الآن.',
          textEn:
            'Deleting the work order from the CMMS since the pump is running now.',
          isCorrect: false,
          explanation:
            'حذف السجلات يمحو تاريخ الأصل تماماً ويُعد خطأً فادحاً في حوكمة البيانات.',
          explanationEn:
            'Deleting records destroys asset history completely and violates basic CMMS data governance.',
        },
      ],
    },
    {
      scenario:
        'أُنجزت عمرة ضاغط هواء فعلياً في شهر يناير، لكن أمر الشغل ظل في حالة «مفتوح (Open)» في نظام CMMS لمدة 6 أشهر كاملة دون إغلاق فني ومالي.',
      scenarioEn:
        'An air compressor overhaul was physically completed in January, yet the work order remained in "Open" status in the CMMS for six full months without technical or financial closure.',
      question:
        'ما هو التأثير الأخطر لتأخير إغلاق أوامر الشغل المكتملة في النظام؟',
      questionEn:
        'What is the most damaging consequence of delaying closure on completed work orders?',
      difficulty: 'سهل',
      options: [
        {
          text: 'تحول أمر الشغل إلى وعاء مالي مفتوح تتسرب إليه ساعات وقطع خاطئة، وتشويه مؤشر التراكم (Backlog) وتقارير التكلفة الشهرية.',
          textEn:
            'The ticket remains an open cost bucket that attracts mischarged hours/parts while distorting Backlog KPIs and monthly cost reports.',
          isCorrect: true,
          explanation:
            'الأعمال المنتهية التي لم تُغلق ترفع رقم التراكم زيفاً وتسمح بتسجيل مصاريف أو سحب قطع من المخزن على رقم الأمر القديم، مما يفسد دقة الميزانية.',
          explanationEn:
            'Unclosed completed tickets artificially inflate Backlog and allow stray labor or storeroom withdrawals to be charged against the wrong asset, corrupting financial accuracy.',
        },
        {
          text: 'توقف الضاغط آلياً عن العمل بعد 180 يوماً من بقاء الأمر مفتوحاً.',
          textEn:
            'Automatic shutdown of the compressor after 180 days with an open ticket.',
          isCorrect: false,
          explanation:
            'الأثر محاسبي ومعلوماتي داخل CMMS ولا يتسبب في إيقاف فيزيائي آلي للمعدة.',
          explanationEn:
            'The impact is financial and informational inside the CMMS, not a physical auto-trip.',
        },
        {
          text: 'انخفاض جودة زيت التزييت داخل الضاغط بسبب تأخير الإغلاق.',
          textEn:
            'Degradation of compressor lubricating oil due to delayed closure.',
          isCorrect: false,
          explanation:
            'تدهور الزيت يعتمد على ساعات التشغيل والحرارة والتلوث لا على حالة التذكرة.',
          explanationEn:
            'Oil degradation depends on runtime, heat, and contamination rather than ticket status.',
        },
        {
          text: 'ارتفاع معدل MTBF للضاغط تلقائياً دون تغيير.',
          textEn: 'An automatic increase in the compressor’s MTBF.',
          isCorrect: false,
          explanation:
            'تأخير الإغلاق يشوّه التوقيتات والتكاليف ولا يحسّن موثوقية المعدة الفعلية.',
          explanationEn:
            'Delayed closure distorts timestamps and costs; it never improves actual equipment reliability.',
        },
      ],
    },
    {
      scenario:
        'في اجتماع تخطيط أسبوعي، طرح مشرف الصيانة سؤالاً: «هل ينبغي أن يشمل نظام CMMS أوامر الشغل الوقائية والتنبؤية (PM/PdM) أم يقتصر فقط على الأعطال المفاجئة؟». كما سأل عن المدة المثلى لإصلاح الطلمبة الحرجة إذا كان الوقت المخطط 6.0 ساعات والفعلي 5.5 ساعات.',
      scenarioEn:
        'During a weekly scheduling meeting, a supervisor asks whether the CMMS should track Preventive and Predictive work orders (PM/PdM) or only emergency breakdowns. The team also reviews a critical pump job planned for 6.0 hours that actually took 5.5 hours.',
      question:
        'ما هو الجواب المهني الصحيح وفق معايير SMRP لكي يعكس النظام الواقع الكامل للمصنع؟',
      questionEn:
        'What is the correct SMRP-aligned answer so the CMMS reflects the full operational reality of the plant?',
      difficulty: 'صعب',
      options: [
        {
          text: 'يجب تسجيل 100% من الأعمال (أعطال، وقائية، تنبؤية، وتعديلات) في CMMS لتغطية إجمالي الساعات والتكلفة؛ وفارق التنفيذ (−8.3%) يُراجع إيجابياً لتحسين دقة الخطة القياسية مستقبلاً.',
          textEn:
            'All work categories (breakdown, PM, PdM, modifications) must be tracked in CMMS to capture total labor and cost; the −8.3% variance is reviewed to calibrate the standard job plan.',
          isCorrect: true,
          explanation:
            'مؤشرات SMRP مثل نسبة العمل المخطط والمجدول ومعدل الصيانة الاستباقية مستحيلة الحساب إن لم تُسجّل كافة فئات الأعمال. كما أن مقارنة المخطط (6.0 h) بالفعلي (5.5 h) هي جوهر التحسين المستمر لدقة التقدير.',
          explanationEn:
            'SMRP KPIs such as Planned Work % and Proactive Work % cannot be calculated unless every work category flows through the CMMS. Comparing planned (6.0 h) vs actual (5.5 h) refines future estimate accuracy.',
        },
        {
          text: 'تسجيل الأعطال فقط لأن أعمال PM/PdM متكررة ولا تستحق فتح أوامر شغل.',
          textEn:
            'Track breakdowns only, since PM/PdM tasks are repetitive and do not justify work orders.',
          isCorrect: false,
          explanation:
            'استبعاد PM/PdM يخفي نصف ساعات الفنيين ويفسد مؤشر الموازنة بين الصيانة الوقائية والتصحيحية.',
          explanationEn:
            'Excluding PM/PdM hides a huge share of craft labor and corrupts the proactive-to-reactive balance KPI.',
        },
        {
          text: 'إغلاق الأمر بساعات 6.0 مطابقة للمخطط دائماً لتفادي ظهور أي انحراف.',
          textEn:
            'Always overwrite actual hours to match the 6.0 h plan so variance appears zero.',
          isCorrect: false,
          explanation:
            'تزوير الساعات الفعلية يقتل التعلم المستمر ويخفي فرص تحسين الجدولة وتقديرات المخطط.',
          explanationEn:
            'Fabricating actual hours destroys continuous learning and hides opportunities to sharpen job estimates.',
        },
        {
          text: 'إيقاف جدولة الأعمال التنبؤية (PdM) لأن نتائجها لا تُعد عملاً ميدانياً.',
          textEn:
            'Stop scheduling PdM routes because diagnostics do not count as field work.',
          isCorrect: false,
          explanation:
            'جولات الفحص التنبؤي تستهلك ساعات فنية وميزانية ويجب جدولتها وتوثيقها بالكامل.',
          explanationEn:
            'PdM diagnostic routes consume real labor capacity and budget and must be fully scheduled and tracked.',
        },
      ],
    },
  ],
};
