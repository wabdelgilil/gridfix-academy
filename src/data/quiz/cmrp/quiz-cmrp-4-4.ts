import type { QuizBank } from '../types';

export const quizCmrp44: QuizBank = {
  id: 'quiz-cmrp-4-4',
  questions: [
    {
      scenario:
        'فريق ميكانيكي يضم 12 فنياً يعمل كل منهم 40 ساعة أسبوعياً. في الأسبوع القادم هناك 48 ساعة إجازات معتمدة، و24 ساعة تدريب سلامة إلزامي، و18 ساعة اجتماعات دورية. اقترح مشرف الفريق جدولة 270 ساعة فقط وترك الباقي احتياطياً للطوارئ.',
      scenarioEn:
        'A mechanical crew has 12 technicians working 40 hours per week. Next week includes 48 hours of approved leave, 24 hours of mandatory safety training, and 18 hours of routine meetings. The supervisor proposes scheduling only 270 hours and holding the rest as an emergency buffer.',
      question:
        'ما عدد الساعات الواجب جدولتها فعلياً وفق قاعدة Doc Palmer وSMRP؟',
      questionEn:
        'How many hours should actually be scheduled under Doc Palmer and SMRP principles?',
      difficulty: 'متوسط',
      options: [
        {
          text: '390 ساعة (100% من صافي الطاقة المتاحة).',
          textEn: '390 hours (100% of net available labor capacity).',
          isCorrect: true,
          explanation:
            'إجمالي الساعات = 12 × 40 = 480 ساعة. بعد خصم المستقطعات (48 + 24 + 18 = 90 ساعة) يكون صافي الطاقة 390 ساعة، ويجب جدولتها بالكامل 100%.',
          explanationEn:
            'Gross capacity is 12 × 40 = 480 hours. Deducting 90 non-wrench hours (48 + 24 + 18) leaves 390 net hours, all of which must be scheduled at 100%.',
        },
        {
          text: '480 ساعة (كامل الساعات الإجمالية دون خصم الإجازات).',
          textEn: '480 hours (gross hours with no deductions).',
          isCorrect: false,
          explanation:
            'جدولة الإجمالي تتجاهل الغياب والتدريب المؤكدين فتصنع عجزاً حتمياً في التنفيذ وتخفض الالتزام مصطنعاً.',
          explanationEn:
            'Scheduling gross hours ignores known leave and training, creating guaranteed misses and artificially depressing compliance.',
        },
        {
          text: '270 ساعة (نحو 70% من الصافي لحماية الفريق من الطوارئ).',
          textEn: '270 hours (~70% of net capacity as an emergency cushion).',
          isCorrect: false,
          explanation:
            'وفق قانون باركنسون، ترك 120 ساعة فارغة يجعل العمل القائم يتمدد ويبطئ الإيقاع فتضيع الساعات قبل حدوث أي طارئ.',
          explanationEn:
            "Under Parkinson's Law, leaving 120 empty hours causes active tasks to stretch and slows crew pacing before any real emergency happens.",
        },
        {
          text: '312 ساعة (80% فقط مطابقة لمستهدف الالتزام بالجدول).',
          textEn:
            '312 hours (only 80%, matching the schedule compliance target).',
          isCorrect: false,
          explanation:
            'هذا خلط شائع في الامتحان: 80%–85% هو مستهدف الالتزام المحقق، وليس نسبة التحميل المستهدفة للجدول.',
          explanationEn:
            'This is a classic exam trap: 80%–85% is the expected compliance outcome, not the target loading percentage.',
        },
      ],
    },
    {
      scenario:
        'استمرت إدارة الصيانة في أحد المصانع لمدة ستة أشهر في جدولة 75% فقط من صافي طاقة الفنيين خوفاً من الأعطال المفاجئة. وعند مراجعة بيانات الحضور وإنتاجية الورشة، لم تُسجَّل أي طاقة فائضة تُذكر في نهاية أي أسبوع.',
      scenarioEn:
        'For six months, a maintenance department scheduled only 75% of net craft capacity out of fear of surprise breakdowns. Yet reviewing timesheets and shop output showed virtually zero leftover idle capacity at the end of any week.',
      question: 'ما التفسير الأقرب لهذه الظاهرة في أدبيات الجدولة الصناعية؟',
      questionEn:
        'Which concept from maintenance scheduling literature best explains this outcome?',
      difficulty: 'سهل',
      options: [
        {
          text: 'قانون باركنسون: العمل يتمدد تلقائياً ليملأ كل الوقت المتاح له.',
          textEn:
            "Parkinson's Law: work automatically expands to fill the time available.",
          isCorrect: true,
          explanation:
            'الوقت غير المجدول لا يبقى متاحاً كمخزون سائل، بل يُمتص في بطء غير مقصود ومهام غير ضرورية وضياع إيقاع الوردية.',
          explanationEn:
            'Unscheduled hours do not sit neatly in reserve; they are absorbed by unintended slowdown, extra tinkering, and lost shift urgency.',
        },
        {
          text: 'تأثير التراكم الحرج (Critical Backlog Saturation).',
          textEn: 'Critical backlog saturation effect.',
          isCorrect: false,
          explanation:
            'التراكم يتعلق بحجم الأعمال الجاهزة بالأسابيع، ولا يفسر اختفاء الفراغ المجدول داخل الأسبوع نفسه.',
          explanationEn:
            'Backlog measures weeks of ready work waiting, not why intentional open hours vanish inside the active week.',
        },
        {
          text: 'فشل كامل في حساب MTBF للمعدات الحرجة.',
          textEn: 'Complete failure in MTBF calculations for critical assets.',
          isCorrect: false,
          explanation:
            'MTBF يقيس موثوقية المعدات بين الأعطال ولا يفسر تمدد زمن المهام العادية عند ترك فراغ في الجدول.',
          explanationEn:
            'MTBF tracks asset reliability between failures rather than crew pacing against open schedule slots.',
        },
        {
          text: 'زيادة جودة العمل بنسبة 25% تلقائياً بسبب تخفيف الضغط.',
          textEn:
            'An automatic 25% boost in craft quality from reduced pressure.',
          isCorrect: false,
          explanation:
            'التسرّع غير المخطط يضر الجودة، لكن ترك فراغ 25% لا يرفع الجودة تلقائياً وإنما يستنزف الإنتاجية.',
          explanationEn:
            'Quality requires clear procedures and staged parts; simply leaving 25% slack erodes throughput rather than raising quality.',
        },
      ],
    },
    {
      scenario:
        'اعتاد منسق الجدولة إرسال خطة الأسبوع بالبريد الإلكتروني مساء السبت إلى مشرفي الصيانة والإنتاج دون عقد اجتماع مشترك. يوم الأحد صباحاً، رفض مشرف التشغيل إيقاف الضغّاط C-201 بسبب التزام شحن عملاء لم يُناقَش مسبقاً.',
      scenarioEn:
        'The scheduler began emailing next week’s plan on Saturday evening to maintenance and operations supervisors without holding a joint meeting. On Sunday morning, the operations supervisor refused to release compressor C-201 because of an undisclosed customer shipment.',
      question: 'ما الإجراء التنظيمي الصحيح لمنع تكرار هذا التصادم أسبوعياً؟',
      questionEn:
        'What scheduling governance step prevents this clash from repeating every week?',
      difficulty: 'سهل',
      options: [
        {
          text: 'عقد اجتماع جدولة مشترك منتظم قبل نهاية الأسبوع (الأربعاء أو الخميس) ينتهي بمصافحة التزام متبادل وتجميد الجدول.',
          textEn:
            'Hold a recurring joint scheduling meeting before week’s end (Wednesday/Thursday) ending in a dual commitment handshake and frozen schedule.',
          isCorrect: true,
          explanation:
            'الجدول الأسبوعي عقد مشترك وليس قائمة من طرف واحد؛ اجتماع الـ 30 دقيقة يحسم نوافذ التسليم والتعارضات قبل تجميد الخطة وتجهيز القطع.',
          explanationEn:
            'The weekly schedule is a binding two-way contract, not a unilateral email; a 30-minute joint review resolves release windows before the freeze.',
        },
        {
          text: 'إرسال البريد الإلكتروني يوم الخميس بدلاً من السبت دون اجتماع.',
          textEn:
            'Send the email on Thursday instead of Saturday, still with no meeting.',
          isCorrect: false,
          explanation:
            'تبكير البريد لا يحل غياب الالتزام المتبادل ولا يكشف تعارضات الإنتاج غير المعلنة.',
          explanationEn:
            'Earlier emails do not establish mutual ownership or surface hidden operational constraints.',
        },
        {
          text: 'طلب تفويض رسمي يسمح للصيانة بإيقاف المعدات دون الرجوع للعمليات.',
          textEn:
            'Request authority for Maintenance to shut down equipment without Operations approval.',
          isCorrect: false,
          explanation:
            'العمليات هي المالكة للأصل وتشغله وتتحمل مخاطر السلامة والإنتاج؛ التوقف يتم بالتنسيق والعزل المشترك.',
          explanationEn:
            'Operations owns asset custody, process safety, and production commitments; isolation requires joint agreement.',
        },
        {
          text: 'إلغاء الجدولة الأسبوعية والاعتماد على توزيع العمل صباح كل يوم.',
          textEn:
            'Eliminate the weekly schedule and dispatch jobs purely every morning.',
          isCorrect: false,
          explanation:
            'التوزيع اليومي الارتجالي يدمر تجهيز القطع المسبق (Kitting) ويحول الصيانة إلى تفاعل مستمر.',
          explanationEn:
            'Morning-only dispatch breaks kitting lead times and drives the plant back into reactive firefighting.',
        },
      ],
    },
    {
      scenario:
        'يفخر مدير صيانة بأن قسمه يحقق نسبة التزام بالجدول الأسبوعي قدرها 98% منذ أربعة أشهر متتالية. وعند التدقيق، تبيّن أن المخططين يضعون تقدير 8 ساعات لكل مهمة تستغرق عادةً 4 ساعات فقط، كما يتركون 20% من طاقة الفنيين خارج الخطة.',
      scenarioEn:
        'A maintenance manager boasts of 98% weekly schedule compliance for four consecutive months. An audit discovers that planners estimate 8 hours for typical 4-hour jobs and also leave 20% of craft capacity off the schedule.',
      question: 'كيف تُشخِّص أدبيات Doc Palmer وSMRP هذا الرقم البالغ 98%؟',
      questionEn:
        'How do Doc Palmer and SMRP guidelines diagnose a sustained 98% compliance score here?',
      difficulty: 'صعب',
      options: [
        {
          text: 'فخ التحفظ المبالغ وحشو التقديرات (Sandbagging / Padding) الذي يعطي شعوراً زائفاً بالنجاح ويخفي خسارة الطاقة.',
          textEn:
            'A sandbagging/padding trap creating an illusion of excellence while masking lost craft capacity.',
          isCorrect: true,
          explanation:
            'الالتزام المستدام فوق 95% غالباً يعني أن الجدول غير طموح أو أن الساعات مضخّمة؛ النطاق الصحي مع تحميل 100% هو 80%–90%.',
          explanationEn:
            'Sustained compliance above 95% typically indicates inflated estimates or under-scheduling; healthy performance at 100% load sits in the 80%–90% sweet spot.',
        },
        {
          text: 'وصول المصنع إلى قمة الأداء العالمي (World-Class Benchmark) الذي يجب تثبيته.',
          textEn:
            'Proof the plant has reached peak world-class benchmark and should lock in these habits.',
          isCorrect: false,
          explanation:
            'الأداء العالمي لا يتحقق بالتلاعب بالمقام أو تضخيم تقديرات الوقت لإرضاء مؤشر الأداء.',
          explanationEn:
            'World-class performance cannot be achieved by shrinking the denominator or padding task durations.',
        },
        {
          text: 'دليل على أن تخطيط المهام يحتاج تقليصاً لتسريع الإنجاز أكثر.',
          textEn:
            'Evidence that job planning should be reduced to move even faster.',
          isCorrect: false,
          explanation:
            'المشكلة في نزاهة التقديرات وتحميل الطاقة، لا في وجود حزم عمل مخططة.',
          explanationEn:
            'The defect lies in estimate integrity and loading discipline, not in planning itself.',
        },
        {
          text: 'نتيجة طبيعية تماماً طالما لا تتكرر أعطال السلامة.',
          textEn:
            'A completely healthy result as long as no safety incidents occur.',
          isCorrect: false,
          explanation:
            'السلامة أولوية مطلقة، لكن تجاهل هدر 20%+ من ساعات العمالة يرفع التكاليف ويراكم المتأخرات الخفية.',
          explanationEn:
            'Safety is non-negotiable, yet tolerating 20%+ hidden labor waste inflates costs and silently grows backlog.',
        },
      ],
    },
    {
      scenario:
        'في نهاية اجتماع الخميس، اعتمدت الصيانة والعمليات جدولة 400 ساعة من الأعمال الجاهزة (RTS) عبر فريق من 10 فنيين. خلال الأسبوع دخلت 60 ساعة طوارئ حقيقية (Break-ins) لمعدات حرجة، فأزاحت 60 ساعة من الأعمال المخططة منخفضة الأولوية إلى المتأخرات.',
      scenarioEn:
        'At Thursday’s meeting, Maintenance and Operations locked in 400 hours of RTS work for a 10-person crew. During the week, 60 hours of genuine critical break-ins occurred, displacing 60 hours of low-priority scheduled work back into backlog.',
      question:
        'ما نسبة الالتزام بالجدول الأسبوعي (Schedule Compliance) لهذا الأسبوع؟',
      questionEn:
        'What is the Weekly Schedule Compliance percentage for this week?',
      difficulty: 'متوسط',
      options: [
        {
          text: '85% — وهو داخل النطاق العالمي المستهدف رغم الطوارئ.',
          textEn:
            '85% — right inside the world-class target band despite the break-ins.',
          isCorrect: true,
          explanation:
            'المنجز من المجدول = 400 − 60 = 340 ساعة. الالتزام = (340 ÷ 400) × 100 = 85%، ولا تُحسب الطوارئ غير المجدولة ضمن البسط.',
          explanationEn:
            'Completed scheduled work is 400 − 60 = 340 hours. Compliance = (340 / 400) × 100 = 85%; unscheduled break-in hours never count in the numerator.',
        },
        {
          text: '100% لأن الفريق عمل 400 ساعة كاملة شاملة الطوارئ.',
          textEn:
            '100% because the crew still worked 400 total hours including emergencies.',
          isCorrect: false,
          explanation:
            'إدخال الطوارئ في البسط يحوّل مؤشر الالتزام بالجدول إلى مؤشر انشغال عام ويُخفي أثر الانقطاعات.',
          explanationEn:
            'Counting break-in hours in the numerator turns compliance into a utilization metric and hides disruption.',
        },
        {
          text: '70% لأن الطوارئ تُخصم مرتين من البسط والمقام.',
          textEn: '70% because break-ins are subtracted twice.',
          isCorrect: false,
          explanation:
            'الصيغة الصحيحة هي (الساعات المنجزة من المجدول ÷ إجمالي الساعات المجدولة) × 100 فقط.',
          explanationEn:
            'The correct formula is strictly (Scheduled hours completed ÷ Total scheduled hours) × 100.',
        },
        {
          text: '60% بسبب نقل الأعمال منخفضة الأولوية إلى المتأخرات.',
          textEn: '60% because low-priority work shifted to backlog.',
          isCorrect: false,
          explanation:
            'إزاحة 60 ساعة من أصل 400 ساعة تعني بقاء 340 ساعة منجزة (85%) وليس 60%.',
          explanationEn:
            'Displacing 60 hours out of 400 leaves 340 hours completed (85%), not 60%.',
        },
      ],
    },
    {
      scenario:
        'يفضل مشرف الورشة كتابة عبارة عامة في جدول الأسبوع مثل: «طاقم الميكانيكا يصلح المضخات P-104 وP-108 وP-112» وتوزيع الأسماء شفهياً صباح الأحد أمام مكتب الورشة.',
      scenarioEn:
        'A shop supervisor prefers writing generic lines on the weekly schedule such as “Mechanical Crew repairs pumps P-104, P-108, and P-112” and handing out names verbally during Sunday morning briefing.',
      question:
        'لماذا يوصي معيار الجدولة الفعالة بالتخصيص بالاسم (Named Assignment) مسبقاً على لوحة الأسبوع؟',
      questionEn:
        'Why does effective scheduling practice require assigning named technicians in advance on the weekly board?',
      difficulty: 'سهل',
      options: [
        {
          text: 'لأنه يرسّخ المسؤولية الفردية، ويقلل وقت انتظار الصباح، ويضمن مطابقة المهارة والترخيص مع المهمة.',
          textEn:
            'It establishes clear individual ownership, cuts morning dispatch delays, and matches required skills/certifications to each job.',
          isCorrect: true,
          explanation:
            'حين يُسند الأمر باسم فني محدد، يراجع حزمة العمل مسبقاً، ويستلم صندوق القطع مباشرةً، وتتحسن دقة التغذية الراجعة بعد الإغلاق.',
          explanationEn:
            'When a job belongs to a named technician, they review the package early, pick up the staged kit immediately, and provide accountable closeout feedback.',
        },
        {
          text: 'لأنه يمنع الفنيين من تبادل الخبرة أو التعاون داخل الوردية.',
          textEn:
            'Because it prevents technicians from collaborating or sharing knowledge.',
          isCorrect: false,
          explanation:
            'التخصيص بالاسم يحدد المسؤول الأول عن المهمة ولا يمنع إسناد مساعدين أو العمل الجماعي المخطط.',
          explanationEn:
            'Named ownership identifies the lead technician without forbidding planned helpers or teamwork.',
        },
        {
          text: 'لأن نظام CMMS لا يسمح بحفظ أوامر شغل دون أسماء شخصية.',
          textEn:
            'Because CMMS software cannot save work orders without personal names.',
          isCorrect: false,
          explanation:
            'السبب تنظيمي وإداري لرفع الانضباط وزمن الأداة، وليس قيداً تقنياً في برامج CMMS.',
          explanationEn:
            'The rationale is accountability and wrench time optimization, not a software database limitation.',
        },
        {
          text: 'لإلغاء دور مشرف الميدان يوم التنفيذ بالكامل.',
          textEn:
            'To eliminate the field supervisor’s role entirely on execution day.',
          isCorrect: false,
          explanation:
            'المشرف يبقى مسؤولاً عن القيادة والسلامة وحل العوائق الميدانية؛ الجدول الواضح يحرره من فوضى الفرز الصباحي.',
          explanationEn:
            'Supervisors remain vital for safety, coaching, and clearing field obstacles; a named schedule frees them from morning chaos.',
        },
      ],
    },
  ],
};
