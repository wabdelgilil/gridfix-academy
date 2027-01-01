import type { QuizBank } from '../types';

export const quizCmrp62: QuizBank = {
  id: 'quiz-cmrp-6-2',
  questions: [
    {
      scenario:
        'في الاجتماع الشهري لإدارة العمليات، اشتكى مدير الإنتاج من ارتفاع ساعات التوقف غير المخططة في خط التعبئة للشهر الثالث على التوالي، واقترح مجلس الإدارة اعتماد مؤشر «ساعات التوقف غير المخططة» مقياساً وحيداً لتقييم مدير الصيانة وصرف مكافآته.',
      scenarioEn:
        'At the monthly operations review, the production manager reported rising unplanned downtime on the packaging line for the third straight month, and the board proposed adopting "Unplanned Downtime Hours" as the sole KPI for evaluating the maintenance manager and bonuses.',
      question:
        'بصفتك مهندس موثوقية معتمداً (CMRP)، ما النقد الهندسي السليم لهذا القرار وفق مبادئ بطاقة الأداء المتوازن (BSC) ومؤشرات SMRP؟',
      questionEn:
        'As a certified CMRP, what is the sound engineering critique of this decision under Balanced Scorecard (BSC) and SMRP metrics principles?',
      difficulty: 'سهل',
      options: [
        {
          text: 'القرار صائب تماماً لأن ساعات التوقف هي النتيجة الوحيدة التي تهم الإنتاج ويجب أن يتحملها قسم الصيانة بمفرده.',
          textEn:
            'The decision is completely right because downtime hours are the only metric operations cares about and maintenance must own it alone.',
          isCorrect: false,
          explanation:
            'الاعتماد على مؤشر تأخيري واحد يتجاهل مسؤولية التشغيل وجودة الخامات وبيئة العمل المشتركة.',
          explanationEn:
            'Relying on a single lagging metric ignores shared operational drivers such as operator errors and raw material quality.',
        },
        {
          text: 'ساعات التوقف مؤشر تأخيري (Lagging) يصف ما مضى ولا يوجّه السلوك اليومي؛ ويجب موازنته بمؤشرات قيادية (Leading) مثل الالتزام بالجدول الأسبوعي وإنجاز مسارات الفحص التنبؤي وتجهيز حزم العمل.',
          textEn:
            'Downtime is a lagging indicator describing past outcomes without steering daily action; it must be balanced with leading indicators such as schedule compliance, CBM route completion, and job package kitting.',
          isCorrect: true,
          explanation:
            'وفق إطار كابلان ونورتون ومعايير SMRP، المؤشرات التأخيرية تقيس النتائج بعد وقوعها ولا يمكن إدارتها رجعياً، بينما المؤشرات القيادية هي المدخلات القابلة للضبط اليومي التي تحسّن النتائج لاحقاً.',
          explanationEn:
            'Per Kaplan & Norton and SMRP metrics guidance, lagging KPIs report past outcomes that cannot be retroactively changed, whereas leading KPIs measure controllable daily inputs that drive future reliability.',
        },
        {
          text: 'يجب استبدال ساعات التوقف بتكلفة قطع الغيار وحدها لتسهيل المتابعة المحاسبية.',
          textEn:
            'Replace downtime hours with spare parts cost alone to simplify accounting reviews.',
          isCorrect: false,
          explanation:
            'تكلفة قطع الغيار وحدها أيضاً مؤشر تأخيري، بل قد يشجّع على تأجيل الإصلاحات الضرورية.',
          explanationEn:
            'Spare parts cost alone is another lagging metric and risks incentivizing deferred repairs.',
        },
        {
          text: 'يرفض المقترح لأن الصيانة لا تُقاس بأي مؤشرات لها علاقة بإنتاجية الخطوط.',
          textEn:
            'Reject the proposal because maintenance should never be measured against production line performance.',
          isCorrect: false,
          explanation:
            'قسم العمليات هو العميل الداخلي الأساسي لإدارة الصيانة، والإتاحة التشغيلية مسؤولية مشتركة.',
          explanationEn:
            'Operations is maintenance’s primary internal customer, and line availability is a shared partnership goal.',
        },
      ],
    },
    {
      scenario:
        'ضاغط هواء رئيسي في محطة صناعية مجدول للعمل 1,000 ساعة. خلال هذه الفترة تعرّض لـ 4 أعطال طارئة، واستغرقت عمليات الإصلاح وإعادة التشغيل: 5 ساعات و3 ساعات و8 ساعات و4 ساعات على التوالي.',
      scenarioEn:
        'A main industrial air compressor is scheduled to run 1,000 hours. During this window it experienced 4 emergency failures with repair and restart durations of 5, 3, 8, and 4 hours respectively.',
      question:
        'ما قيم كل من MTBF و MTTR والإتاحة الذاتية (Ai) التقريبية لهذا الضاغط؟',
      questionEn:
        'What are the approximate MTBF, MTTR, and inherent availability (Ai) values for this compressor?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'MTBF = 245 ساعة | MTTR = 5.0 ساعات | Ai = 98.0%',
          textEn: 'MTBF = 245 hrs | MTTR = 5.0 hrs | Ai = 98.0%',
          isCorrect: true,
          explanation:
            'إجمالي التوقف = 5 + 3 + 8 + 4 = 20 ساعة. ساعات التشغيل الصافية = 1,000 − 20 = 980 ساعة. إذن MTBF = 980 ÷ 4 = 245 ساعة، و MTTR = 20 ÷ 4 = 5.0 ساعات، و Ai = 245 ÷ (245 + 5) = 98.0%.',
          explanationEn:
            'Total downtime = 5 + 3 + 8 + 4 = 20 hrs. Net uptime = 1,000 − 20 = 980 hrs. Thus MTBF = 980 ÷ 4 = 245 hrs, MTTR = 20 ÷ 4 = 5.0 hrs, and Ai = 245 ÷ (245 + 5) = 98.0%.',
        },
        {
          text: 'MTBF = 250 ساعة | MTTR = 5.0 ساعات | Ai = 98.04%',
          textEn: 'MTBF = 250 hrs | MTTR = 5.0 hrs | Ai = 98.04%',
          isCorrect: false,
          explanation:
            'هذا خطأ شائع ينتج عن قسمة 1,000 ساعة المجدولة مباشرة على 4 دون طرح ساعات التوقف العشرين أولاً.',
          explanationEn:
            'This common exam trap divides gross scheduled time (1,000 hrs) by 4 instead of subtracting the 20 downtime hours first.',
        },
        {
          text: 'MTBF = 490 ساعة | MTTR = 20 ساعة | Ai = 96.1%',
          textEn: 'MTBF = 490 hrs | MTTR = 20 hrs | Ai = 96.1%',
          isCorrect: false,
          explanation:
            'خطأ في القسمة: جرى قسمة التشغيل على 2 بدلاً من 4، ولم يُقسّم إجمالي الإصلاح على عدد الأعطال.',
          explanationEn:
            'Arithmetic error: uptime was divided by 2 instead of 4, and total repair time was not divided by failure count.',
        },
        {
          text: 'MTBF = 980 ساعة | MTTR = 4.0 ساعات | Ai = 99.6%',
          textEn: 'MTBF = 980 hrs | MTTR = 4.0 hrs | Ai = 99.6%',
          isCorrect: false,
          explanation:
            'تم تجاهل عدد الأعطال عند حساب MTBF ووضع عدد الأعطال مكان متوسط زمن الإصلاح.',
          explanationEn:
            'Failure count was ignored in MTBF and mistakenly substituted for average repair duration.',
        },
      ],
    },
    {
      scenario:
        'تُعدّ شركة تعدين بطاقة أداء متوازن (BSC) لإدارة الصيانة والموثوقية بحيث ترتبط مباشرة بأهداف الشركة الاستراتيجية، وتريد توزيع مؤشرات الأداء بدقة داخل الأبعاد الأربعة.',
      scenarioEn:
        'A mining company is designing a Balanced Scorecard (BSC) for its maintenance and reliability department aligned with corporate strategy, and needs to assign KPIs accurately across all four perspectives.',
      question: 'أي توزيع يطابق إطار كابلان ونورتون ومنهجية SMRP؟',
      questionEn:
        'Which KPI allocation accurately reflects Kaplan & Norton and SMRP methodology?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'المالي: التكلفة كنسبة من ERV | العملاء: الإتاحة وتلبية طلبات الإنتاج | العمليات الداخلية: الالتزام بالجدول ونسبة العمل الاستباقي | التعلم والنمو: ساعات التدريب ومصفوفة الجدارات.',
          textEn:
            'Financial: cost as % of ERV | Customer: availability & order fulfillment | Internal processes: schedule compliance & proactive ratio | Learning & growth: training hours & skills matrix coverage.',
          isCorrect: true,
          explanation:
            'التوزيع سليم ومترابط سببياً: تدريب الكوادر (التعلم والنمو) يحسّن جودة العمليات الداخلية، فترتفع الإتاحة لعملاء الإنتاج، فتتحسن الكفاءة المالية كنسبة من قيمة الاستبدال المقدرة (ERV).',
          explanationEn:
            'This allocation preserves the causal chain: stronger capabilities (Learning & Growth) elevate Internal Processes, boosting Availability for internal customers (Operations), which sustainably improves Financial performance (% ERV).',
        },
        {
          text: 'وضع جميع مؤشرات التكلفة داخل بعد العمليات الداخلية وترك البعد المالي فارغاً.',
          textEn:
            'Place all cost metrics inside Internal Processes and leave the Financial perspective empty.',
          isCorrect: false,
          explanation:
            'يخل بالتوازن ويحرم القيادة العليا من رؤية العائد المالي على إدارة الأصول.',
          explanationEn:
            'Breaks the four-perspective balance and hides financial stewardship from executives.',
        },
        {
          text: 'قصر بعد العملاء على المستهلك النهائي فقط وإخراج قسم الإنتاج منه.',
          textEn:
            'Limit the Customer perspective strictly to external buyers and exclude Production.',
          isCorrect: false,
          explanation:
            'قسم الإنتاج والعمليات هو العميل الداخلي المباشر لخدمات الصيانة والموثوقية.',
          explanationEn:
            'Production and operations serve as maintenance’s direct internal customer.',
        },
        {
          text: 'إلغاء بعد التعلم والنمو لأن التدريب لا يحقق عائداً فورياً في ميزانية الربع الحالي.',
          textEn:
            'Eliminate Learning & Growth because training shows no immediate return in the current quarter.',
          isCorrect: false,
          explanation:
            'قطع التدريب هو أسرع طريق لارتفاع الأخطاء البشرية ووفيات الرضع وتراجع الأبعاد الثلاثة الأخرى.',
          explanationEn:
            'Cutting training accelerates human error, infant mortality, and decay across the other three perspectives.',
        },
      ],
    },
    {
      scenario:
        'سجّل مصنع غذائي التزاماً بجدول الصيانة الوقائية (PM Compliance) بنسبة 98% لثلاثة أشهر متتالية، لكن عدد الأعطال المفاجئة وتوقفات خطوط التعبئة ارتفع في الفترة نفسها بنسبة ملحوظة.',
      scenarioEn:
        'A food plant reported 98% PM schedule compliance for three consecutive months, yet emergency breakdowns and packaging line stoppages rose sharply over the same period.',
      question: 'ما التشخيص الهندسي الأرجح لهذا التناقض الكلاسيكي؟',
      questionEn:
        'What is the most likely engineering diagnosis of this classic contradiction?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'بيانات الأعطال مبالغ فيها طالما أن نسبة الالتزام بالصيانة الوقائية ممتازة.',
          textEn:
            'The breakdown logs must be exaggerated since PM compliance looks excellent.',
          isCorrect: false,
          explanation:
            'ساعات التوقف الفعلية على الخط تمثّل الواقع التشغيلي الملموس ولا يجوز تجاهلها.',
          explanationEn:
            'Actual line downtime reflects operational reality and must never be dismissed to protect a paper KPI.',
        },
        {
          text: 'ظاهرة التأشير الشكلي السريع (Pencil Whipping) أو وجود مهام PM غير مبنية على RCM لا تعالج أنماط الفشل الحقيقية وتُدخل أعطالاً بشرية.',
          textEn:
            'Pencil whipping (rapid paper sign-offs without real inspection) or PM tasks not grounded in RCM that fail to address true failure modes and introduce human error.',
          isCorrect: true,
          explanation:
            'هذا أشهر فخ تشخيصي في امتحان CMRP: مؤشر قيادي مرتفع جداً مع مؤشر تأخيري متدهور يفضح ضعف جودة التنفيذ (تأشير شكلي) أو عدم ملاءمة محتوى خطط الصيانة الوقائية.',
          explanationEn:
            'This is the signature CMRP diagnostic paradox: near-perfect leading compliance coupled with deteriorating lagging reliability exposes either superficial paper sign-offs or misaligned PM content.',
        },
        {
          text: 'استخدام زيوت تشحيم مطابقة لمواصفات الشركة المصنّعة.',
          textEn: 'Using genuine lubricants that meet OEM specifications.',
          isCorrect: false,
          explanation:
            'الزيوت المطابقة تقلل التآكل ولا تتسبب في ارتفاع الأعطال المفاجئة.',
          explanationEn:
            'Specification-grade lubricants reduce wear and do not drive rising breakdowns.',
        },
        {
          text: 'مضاعفة تكرار المهام الوقائية الحالية فوراً دون مراجعة محتواها.',
          textEn:
            'Double the frequency of the current PM tasks immediately without reviewing their content.',
          isCorrect: false,
          explanation:
            'تكرار مهام خاطئة يزيد التدخل البشري ويضاعف الأعطال المبكرة (Infant Mortality).',
          explanationEn:
            'Multiplying ineffective intrusive PMs increases human-induced failures and infant mortality.',
        },
      ],
    },
    {
      scenario:
        'في المراجعة السنوية لمصنع أسمنت، قفز متوسط زمن الإصلاح (MTTR) للكسارة الرئيسية من 2.0 ساعة إلى 8.5 ساعات، بينما بقي متوسط الوقت بين الأعطال (MTBF) مستقراً تقريباً.',
      scenarioEn:
        'During an annual cement plant review, the main crusher’s MTTR climbed from 2.0 hours to 8.5 hours while its MTBF stayed essentially unchanged.',
      question:
        'أي حزمة إجراءات تمتلك الأولوية القصوى لمعالجة هذا التدهور في MTTR؟',
      questionEn:
        'Which bundle of actions holds top priority to reverse this MTTR spike?',
      difficulty: 'صعب',
      options: [
        {
          text: 'استبدال الكسارة بالكامل بأخرى جديدة من مورد مختلف.',
          textEn:
            'Replace the entire crusher with a new unit from a different OEM.',
          isCorrect: false,
          explanation:
            'استثمار رأسمالي مفرط وغير مبرر؛ لأن ثبات MTBF يثبت أن متانة المعدة لم تتغير.',
          explanationEn:
            'Unjustified capital expenditure; flat MTBF confirms inherent reliability did not degrade.',
        },
        {
          text: 'تطوير حزم العمل (Job Packages) وتجهيز قطع الغيار مسبقاً (Kitting) ومراجعة سهولة الوصول للمعدة وتدريب الفنيين على أدوات الفك والتركيب.',
          textEn:
            'Upgrade planned job packages, pre-stage spare parts (kitting), improve maintainability access, and train technicians on disassembly/reassembly tooling.',
          isCorrect: true,
          explanation:
            'مؤشر MTTR يقيس قابلية الصيانة وسرعة الاستجابة؛ وارتفاعه يرتبط عادة بانتظار القطع وغياب إجراءات العمل القياسية ونقص الأدوات والمهارة.',
          explanationEn:
            'MTTR measures maintainability and response readiness; spikes normally stem from parts delays, missing job packages/SOPs, tooling gaps, and skills shortages.',
        },
        {
          text: 'اختصار خطوات العزل الآمن للطاقة (LOTO) لتوفير ساعة من زمن الإصلاح.',
          textEn:
            'Shorten energy isolation (LOTO) steps to shave one hour off repair time.',
          isCorrect: false,
          explanation:
            'مخالفة سلامة جسيمة وغير مقبولة؛ لا يجوز المساومة على حياة الفنيين لرفع مؤشر رقمي.',
          explanationEn:
            'A severe, unacceptable safety violation; human life is never traded for a KPI score.',
        },
        {
          text: 'فرض خصومات مالية على طاقم الوردية الليلية لإجبارهم على إنهاء العمل بسرعة أكبر.',
          textEn:
            'Apply pay deductions to the night crew to push them to finish repairs faster.',
          isCorrect: false,
          explanation:
            'الضغط العقابي يشجّع على الإصلاحات المؤقتة ويخفي الأعطال دون حل جذور الانتظار.',
          explanationEn:
            'Punitive pressure encourages rushed workarounds and underreporting without fixing logistics or planning.',
        },
      ],
    },
    {
      scenario:
        'مضخة مركزية حرجة لها MTBF = 500 ساعة و MTTR = 4 ساعات (إصلاح فعلي بالموقع). لكن عند مراجعة سجلات المخازن تبيّن أن متوسط انتظار قطع الغيار والتصاريح (ALDT) يبلغ 16 ساعة في كل عطل.',
      scenarioEn:
        'A critical centrifugal pump has MTBF = 500 hours and hands-on repair time MTTR = 4 hours. Warehouse and permit logs, however, reveal an average logistics and administrative delay (ALDT) of 16 hours per event.',
      question:
        'قارن بين الإتاحة الذاتية (Ai) والإتاحة التشغيلية (Ao) لهذه المضخة وحدد الإجراء الأعلى أثراً.',
      questionEn:
        'Compare the pump’s inherent availability (Ai) and operational availability (Ao), and identify the highest-impact lever.',
      difficulty: 'صعب',
      options: [
        {
          text: 'Ai = 99.2% بينما Ao = 96.2% تقريباً؛ وأعلى أثر يأتي من تقليص انتظار القطع والتصاريح (ALDT) لا من تغيير تصميم المضخة.',
          textEn:
            'Ai ≈ 99.2% while Ao ≈ 96.2%; the highest-impact lever is slashing parts and permit delays (ALDT), not redesigning the pump.',
          isCorrect: true,
          explanation:
            'الإتاحة الذاتية Ai = 500 ÷ (500 + 4) = 99.21%. أما الإتاحة التشغيلية فتحسب إجمالي التوقف MDT = 4 + 16 = 20 ساعة، فتصبح Ao = 500 ÷ (500 + 20) = 96.15%. الفجوة البالغة 3% سببها لوجستي وإداري بالكامل.',
          explanationEn:
            'Inherent availability Ai = 500 ÷ (500 + 4) = 99.21%. Operational availability includes full mean downtime MDT = 4 + 16 = 20 hrs, giving Ao = 500 ÷ (500 + 20) = 96.15%. The entire 3% gap is logistics and permit delay.',
        },
        {
          text: 'Ai = Ao = 99.2% لأن انتظار قطع الغيار لا يُحتسب ضمن إتاحة التشغيل الفعلية.',
          textEn:
            'Ai = Ao = 99.2% because waiting for spare parts does not count against operational availability.',
          isCorrect: false,
          explanation:
            'المصنع يخسر الإنتاج أثناء انتظار القطع؛ لذلك تحسب Ao إجمالي زمن التوقف الحقيقي (MDT) وليس زمن الإصلاح فقط.',
          explanationEn:
            'Production is lost while waiting for parts; Ao captures full Mean Downtime (MDT), not wrench time alone.',
        },
        {
          text: 'Ai = 96.2% بينما Ao = 99.2% لأن التصاريح تحمي المعدة وترفع جاهزيتها.',
          textEn:
            'Ai = 96.2% while Ao = 99.2% because permits protect the asset and raise operational readiness.',
          isCorrect: false,
          explanation:
            'الإتاحة التشغيلية تكون دائماً أقل من أو مساوية للإتاحة الذاتية (Ao ≤ Ai) وليست أعلى منها.',
          explanationEn:
            'Operational availability is always less than or equal to inherent availability (Ao ≤ Ai), never higher.',
        },
        {
          text: 'يجب رفع MTBF إلى 1,500 ساعة قبل البحث في أسباب انتظار القطع لمدّة 16 ساعة.',
          textEn:
            'Triple MTBF to 1,500 hours first before investigating the 16-hour parts delay.',
          isCorrect: false,
          explanation:
            'الاستثمار الهندسي المكلف لتقليل عدد الأعطال دون إزالة 16 ساعة تأخير يضيّع أسرع مكسب متاح.',
          explanationEn:
            'Heavy engineering redesign while ignoring a 16-hour administrative delay leaves the quickest gain on the table.',
        },
      ],
    },
  ],
};
