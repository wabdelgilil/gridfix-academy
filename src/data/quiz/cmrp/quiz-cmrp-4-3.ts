import type { QuizBank } from '../types';

export const quizCmrp43: QuizBank = {
  id: 'quiz-cmrp-4-3',
  questions: [
    {
      scenario:
        'في مصنع تعبئة يعمل بفريق صيانة مكون من 20 فنياً بدون تخطيط منظم، أظهرت دراسة عينات العمل (Work Sampling) أن متوسط زمن الأداة الفعلي (Wrench Time) يبلغ 28% فقط، بينما يضيع الباقي في انتظار قطع الغيار والبحث عن الأدوات وتصاريح العمل واستيضاح نطاق المهمة.',
      scenarioEn:
        'In a bottling plant with a 20-technician maintenance crew and no structured planning, a work sampling study measured Wrench Time at only 28%, with the remainder lost to waiting on parts, hunting tools, permits, and clarifying scope.',
      question:
        'إذا نجح قسم التخطيط الجديد في رفع زمن الأداة الفعلي إلى 55%، فما الأثر العملي على الطاقة الإنتاجية للفريق نفسه؟',
      questionEn:
        'If a new planning function raises Wrench Time from 28% to 55%, what is the practical impact on the same crew’s productive output?',
      difficulty: 'سهل',
      options: [
        {
          text: 'مضاعفة الإنتاجية الفعلية تقريباً (1.96 ضعف)، وهو ما يعادل إضافة نحو 19.3 فنياً افتراضياً دون تعيين شخص واحد جديد.',
          textEn:
            'Nearly doubling effective output (1.96x), equivalent to adding about 19.3 virtual technicians without hiring a single extra person.',
          isCorrect: true,
          explanation:
            'وفق قاعدة Doc Palmer، رفع Wrench Time من 28% (2.2 ساعة/يوم) إلى 55% (4.4 ساعة/يوم) يضاعف ساعات العمل المباشر لكل فني من 20 إلى ما يعادل 39.3 فنياً تقريباً.',
          explanationEn:
            'Per Doc Palmer, raising Wrench Time from 28% (2.2 hrs/day) to 55% (4.4 hrs/day) multiplies direct hands-on output for 20 technicians to roughly 39.3 equivalent technicians.',
        },
        {
          text: 'ارتفاع الطاقة الإنتاجية بنسبة 27% فقط لأن الفرق الحسابي بين 55% و28% هو 27 نقطة مئوية.',
          textEn:
            'Output increases by only 27%, because 55% minus 28% equals 27 percentage points.',
          isCorrect: false,
          explanation:
            'الفرق بالنقاط المئوية هو 27 نقطة، لكن النسبة النسبية للزيادة هي (55 ÷ 28 = 1.96)، أي زيادة بنحو 96% وليست 27%.',
          explanationEn:
            '27 is the percentage-point difference, whereas relative productivity gain is 55 ÷ 28 = 1.96 — nearly a 96% jump, not 27%.',
        },
        {
          text: 'ثبات الإنتاجية مع تحول الساعات الموفَّرة إلى وقت فراغ غير مستغل.',
          textEn:
            'Output remains unchanged while saved hours turn into unused idle time.',
          isCorrect: false,
          explanation:
            'إزالة العوائق تفتح المجال لإنجاز الأعمال المتراكمة (Backlog) والصيانة الوقائية والمراقبة المشروطة.',
          explanationEn:
            'Removing delays frees capacity directly for backlog reduction, PM compliance, and condition-monitoring work.',
        },
        {
          text: 'انخفاض جودة التنفيذ بسبب إجبار الفنيين على العمل بسرعة مضاعفة.',
          textEn:
            'Repair quality drops because technicians are forced to work twice as fast.',
          isCorrect: false,
          explanation:
            'التخطيط لا يسرّع حركة يد الفني إطلاقاً؛ بل يحذف وقت الانتظار والبحث ويمنحه خطوات قياسية (SOP) ترفع الجودة.',
          explanationEn:
            'Planning never rushes hands-on craft work; it removes waiting and hunting while providing clear SOPs that improve quality.',
        },
      ],
    },
    {
      scenario:
        'استلم المجدول حزمة عمل لاستبدال محامل مروحة رئيسية (WO-4510) مكتملة من حيث خطوات العمل وتصريح العزل (LOTO) والرسومات وتقدير الساعات، لكن المحامل المطلوبة ما زالت في طريقها من المورد وستصل يوم الأربعاء ظهراً.',
      scenarioEn:
        'The scheduler receives a job package to replace bearings on a main fan (WO-4510). Job steps, LOTO plan, drawings, and hour estimates are all complete, but the bearings are still in transit and arrive Wednesday noon.',
      question:
        'أصر أحد المشرفين على إدراج الأمر في جدول يوم الاثنين لبدء فك الغلاف مبكراً وكسب الوقت. ما القرار الصحيح وفق قاعدة الجاهزية (RTS)؟',
      questionEn:
        'A supervisor insists on placing the job on Monday’s schedule to dismantle the housing early and save time. What is the right decision under RTS discipline?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'رفض الجدولة وإبقاء الأمر في حالة انتظار قطع الغيار (HOLD — Awaiting Parts) حتى تصل المحامل فعلياً وتُجمع في صندوق التجهيز (Kitting Bin).',
          textEn:
            'Hold the job off the schedule in HOLD — Awaiting Parts status until bearings physically arrive and are staged in the kitting bin.',
          isCorrect: true,
          explanation:
            'قاعدة RTS صارمة: لا يدخل أي أمر شغل جدول الأسبوع قبل اكتمال 100% من الحزمة والقطع محرزة فعلياً. الفك المبكر يترك المعدة مكشوفة للتلوث ويضاعف زمن التوقف.',
          explanationEn:
            'RTS discipline is strict: zero work enters the weekly schedule until 100% of package items and kitted parts are physically ready. Early teardown exposes components to dust and doubles downtime.',
        },
        {
          text: 'إدراج الأمر يوم الاثنين وفك المروحة فقط، ثم نقل الفنيين إلى عمل آخر حتى يوم الأربعاء.',
          textEn:
            'Schedule it Monday to tear the fan down, then reassign the crew elsewhere until Wednesday.',
          isCorrect: false,
          explanation:
            'ذلك يضاعف زمن التنقل ويعرّض أسطح المحامل للصدأ والأتربة (وفيات الرضع) ويصنع توقفاً إنتاجياً بلا فائدة.',
          explanationEn:
            'That doubles mobilization time, exposes bearing seats to dust and corrosion (infant mortality), and creates pointless downtime.',
        },
        {
          text: 'جدولته بشرط وجود تأكيد شحن بالبريد الإلكتروني من المورد فقط.',
          textEn:
            'Schedule it as long as the vendor sends an email shipping confirmation.',
          isCorrect: false,
          explanation:
            'تأكيد الشحن لا يمنع تأخيرات الجمارك أو خطأ رقم القطعة عند الاستلام؛ الفحص الفعلي داخل المستودع هو شرط RTS الوحيد.',
          explanationEn:
            'A shipping email does not eliminate customs delays or wrong-part errors; physical receipt and kitting are the only valid RTS proof.',
        },
        {
          text: 'إلغاء أمر الشغل نهائياً وإعادة فتحه كعطل طارئ يوم الأربعاء.',
          textEn:
            'Cancel the work order completely and reopen it as an emergency breakdown on Wednesday.',
          isCorrect: false,
          explanation:
            'تحويل عمل مخطط إلى طارئ يدمّر مؤشرات الجدولة ويزيد التشتت بدلاً من الاحتفاظ به في قائمة الانتظار المنضبطة.',
          explanationEn:
            'Turning planned work into an emergency destroys schedule discipline instead of keeping it cleanly in the awaiting-parts backlog.',
        },
      ],
    },
    {
      scenario:
        'يُعدّ المخطط حزمة عمل لاستبدال مانع تسرب ميكانيكي على مضخة طاردة مركزية حرجة (Class A). وقد كتب: «استبدل المانع الميكانيكي وسلّم المضخة للتشغيل»، وحجز القطع على شاشة نظام CMMS دون تجميعها في صندوق مادي بالمخزن.',
      scenarioEn:
        'A planner prepares a job package to replace a mechanical seal on a critical Class A centrifugal pump. The written scope states only: “Replace mechanical seal and return pump to Operations,” and parts are reserved only digitally in the CMMS without physical staging.',
      question:
        'ما الخللان الأساسيان اللذان يمنعان اعتبار هذه الحزمة جاهزة للجدولة (RTS)؟',
      questionEn:
        'Which two core defects prevent this package from qualifying as Ready to Schedule (RTS)?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'ضعف نطاق العمل وغياب خطوات القياس ومعايير القبول (SOP)، والاعتماد على الحجز الرقمي للقطع دون تجميعها وتأمينها فعلياً (Physical Kitting).',
          textEn:
            'Vague scope lacking step-by-step SOP acceptance criteria, and relying on digital reservation without physical parts kitting and staging.',
          isCorrect: true,
          explanation:
            'الحجز الرقمي وحده لا يمنع صرف القطعة لفني آخر في وردية ليلية، كما أن النطاق الغامض يترك الفني بلا خلوصات أو عزوم ربط أو معايير قبول هندسية.',
          explanationEn:
            'A screen reservation cannot stop another shift from taking the part, and a vague one-line scope strips technicians of clearances, torque specs, and acceptance criteria.',
        },
        {
          text: 'عدم إرفاق قائمة بأسماء جميع موردي المضخة وتاريخ شرائها في عام 2012.',
          textEn:
            'Omitting the list of every historical pump supplier and its 2012 purchase date.',
          isCorrect: false,
          explanation:
            'هذه البيانات أرشيفية مالية ولا تُعد من عوائق التنفيذ الميداني الستة داخل حزمة العمل.',
          explanationEn:
            'Historical supplier and procurement records are financial archive data, not field execution items in a job package.',
        },
        {
          text: 'عدم وجود توقيع المدير العام للمصنع على طلب العمل قبل صرف القطعة.',
          textEn:
            'Missing the Plant General Manager’s signature before pulling the seal from inventory.',
          isCorrect: false,
          explanation:
            'المخطط والمشرف والمستودع يطبقون ضوابط الصرف القياسية؛ اشتراط توقيع المدير العام يخنق سرعة التخطيط.',
          explanationEn:
            'Standard storeroom and planning controls govern kitting; requiring GM sign-off only bottlenecks throughput.',
        },
        {
          text: 'المبالغة في تفاصيل العزل وساعات العمل في نظام CMMS.',
          textEn:
            'Over-detailing safety isolation and labor hours inside the CMMS.',
          isCorrect: false,
          explanation:
            'تفاصيل LOTO وتقدير الساعات من المكونات الإلزامية الأساسية وليست مبالغة.',
          explanationEn:
            'LOTO isolation details and craft-hour estimates are mandatory core elements, not excessive detail.',
        },
      ],
    },
    {
      scenario:
        'في مصنع كيميائي يضم 25 فنياً ومخططاً واحداً فقط، بدأ مدير الصيانة بتكليف المخطط بمتابعة تنفيذ الأعطال اليومية والبحث عن قطع الغيار في اللحظة الأخيرة، فأصبح المخطط يقضي 40% من أسبوعه في طوارئ اليوم بدلاً من التخطيط للأسبوع القادم.',
      scenarioEn:
        'In a chemical plant with 25 technicians and one planner, the maintenance manager starts pulling the planner into daily breakdown chasing and last-minute parts expediting. Soon, 40% of the planner’s week goes to today’s emergencies instead of next week’s work.',
      question: 'ما النتيجة المتوقعة وفق مبادئ Doc Palmer للتخطيط والجدولة؟',
      questionEn:
        'What is the predictable consequence according to Doc Palmer’s planning principles?',
      difficulty: 'صعب',
      options: [
        {
          text: 'ينهار خط أنابيب الحزم الجاهزة (RTS Pipeline) وتنخفض إنتاجية الفريق بأكمله (25 فنياً)، مما يسبّب خسارة ساعات عمل تفوق بكثير راتب المخطط نفسه.',
          textEn:
            'The RTS job-package pipeline starves and Wrench Time falls across all 25 technicians, destroying far more equivalent FTE capacity than the planner’s own role.',
          isCorrect: true,
          explanation:
            'وفق نسبة 1 مخطط : 20–30 فنياً، أي هبوط بسيط في زمن الأداة الفعلي على 25 فنياً (مثلاً من 55% إلى 36%) يُضيع ما يعادل عدة فنيين بدوام كامل. المشرف يدير اليوم والمخطط يؤسس المستقبل.',
          explanationEn:
            'At a 1:20–30 leverage ratio, even a moderate Wrench Time drop across 25 technicians wipes out multiple full-time equivalents. Supervisors own today; planners own the future.',
        },
        {
          text: 'يتحسن أداء المصنع لأن المخطط يمتلك خبرة أكبر في تسريع إصلاح أعطال اليوم.',
          textEn:
            'Plant performance improves because the planner accelerates today’s emergency fixes.',
          isCorrect: false,
          explanation:
            'مكسب ساعة واحدة اليوم يُدفع ثمنه عشرات الساعات الضائعة الأسبوع القادم عندما ينزل 25 فنياً بدون حزم عمل جاهزة.',
          explanationEn:
            'Saving one hour today costs dozens of lost hours next week when 25 technicians hit the floor with unplanned work.',
        },
        {
          text: 'يبقى زمن الأداة الفعلي ثابتاً طالما أن الفنيين يداومون ساعاتهم الثماني كاملة.',
          textEn:
            'Wrench Time stays flat as long as technicians work their full 8-hour shift.',
          isCorrect: false,
          explanation:
            'الحضور في المصنع لا يساوي العمل المباشر بالأداة؛ غياب الحزم الجاهزة يرفع زمن الانتظار مباشرة.',
          explanationEn:
            'Shift attendance does not equal hands-on tool time; missing packages directly inflate wait times.',
        },
        {
          text: 'يُحلّ الخلل تلقائياً بإلغاء اجتماعات الجدولة الأسبوعية لتوفير وقت المخطط.',
          textEn:
            'The issue resolves automatically by canceling the weekly scheduling meeting to free up planner time.',
          isCorrect: false,
          explanation:
            'إلغاء التنسيق الأسبوعي مع الإنتاج يفاقم الفوضى ويلغي التوافق على نوافذ الصيانة.',
          explanationEn:
            'Canceling the weekly handshake with Operations worsens chaos and breaks outage-window alignment.',
        },
      ],
    },
    {
      scenario:
        'يضع مهندس الصيانة الجدد قسماً إلزامياً في كل حزمة عمل يكتب فيه طريقة مسك المفتاح وترتيب فك كل برغي بسيط خطوة بخطوة، مما أدى لتضخم ملفات العمل إلى 15 صفحة وشعور الفنيين المحترفين بالإحباط والملل.',
      scenarioEn:
        'A new planner adds lengthy instructions to every job package explaining how to hold a wrench and loosen every standard bolt, bloating dossiers to 15 pages and frustrating experienced craftspeople.',
      question:
        'أي مبدأ من مبادئ Doc Palmer الستة ينتهكه هذا الأسلوب، وما البديل الصحيح؟',
      questionEn:
        'Which of Doc Palmer’s Six Principles does this violate, and what is the proper alternative?',
      difficulty: 'سهل',
      options: [
        {
          text: 'ينتهك مبدأ «احترام مهارة الفنيين»؛ يجب تحديد النطاق ومعايير القبول والعزوم الحرجة والقطع والأدوات والتصاريح دون إملاء المهارات الأساسية البديهية.',
          textEn:
            'It violates “Recognize the Skill of the Crafts”; plans should state scope, critical tolerances, torque specs, parts, tools, and permits without micromanaging basic craft skills.',
          isCorrect: true,
          explanation:
            'المخطط يحدد «ماذا» و«المواصفات الحرجة» والمخاطر، ويترك المهارات المهنية اليومية للفني المؤهل، مما يُبقي الحزمة مختصرة ومقروءة وفعّالة.',
          explanationEn:
            'Planners specify what must be done, critical clearances, and safety controls, trusting skilled trades on routine mechanics so packages stay lean and usable.',
        },
        {
          text: 'ينتهك مبدأ «إلغاء جميع الإجراءات القياسية (SOPs)» والاكتفاء بالتعليمات الشفهية فقط.',
          textEn:
            'It violates “Eliminate All SOPs” in favor of purely verbal briefings.',
          isCorrect: false,
          explanation:
            'لا يلغي Palmer الإجراءات المكتوبة أبداً، بل يضبط مستواها لتكون واضحة ومركّزة على المعايير الحرجة لا الحشو.',
          explanationEn:
            'Palmer never bans written procedures; he keeps them crisp and focused on critical standards rather than filler.',
        },
        {
          text: 'ينتهك مبدأ «إخفاء خطط العزل (LOTO)» لتقليل حجم الورق.',
          textEn: 'It violates “Hide LOTO Plans” to keep paper counts low.',
          isCorrect: false,
          explanation:
            'نقاط عزل الطاقة وتصاريح السلامة لا تُحذف أو تُختصر أبداً تحت أي ظرف.',
          explanationEn:
            'Energy isolation and safety permits are never omitted or shortened under any circumstances.',
        },
        {
          text: 'لا ينتهك أي مبدأ؛ فكلما زاد عدد صفحات الحزمة زاد زمن الأداة الفعلي تلقائياً.',
          textEn:
            'It violates no principle; longer job packages automatically increase Wrench Time.',
          isCorrect: false,
          explanation:
            'الحشو الورقي يُربك الفني ويجعله يتجاهل القراءة، فتضيع التعليمات الحرجة داخل الصفحات.',
          explanationEn:
            'Bloated packets cause technicians to skip reading them, burying truly critical specs in noise.',
        },
      ],
    },
    {
      scenario:
        'بعد انتهاء فريق الصيانة من استبدال صندوق تروس، دوّن الفني في ورقة التغذية الراجعة أن الأمر احتاج 10 ساعات فعلية بدلاً من 6 ساعات مقدّرة، لأن مفتاح العزم الكبير لم يكن موجوداً وأن برغياً في القاعدة يحتاج استبدالاً في المرة القادمة.',
      scenarioEn:
        'After completing a gearbox swap, the lead technician notes on the feedback sheet that actual duration was 10 hours instead of the estimated 6 hours because a large torque wrench was missing and one baseplate bolt needed replacement next time.',
      question:
        'ما الإجراء الصحيح الذي يضمن تحسين التخطيط في أوامر الشغل المستقبلية وفق مبدأ ملفات الأصول (Minifiles)؟',
      questionEn:
        'What is the right action to ensure future job plans improve under the Component-Level File (Minifile) principle?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تحديث حزمة العمل القياسية وملف الأصل الفردي فوراً بالساعات الفعلية، وإضافة مفتاح العزم المطلوب ورقم البرغي كقطع مسجَّلة لتفادي تكرار التأخير مستقبلاً.',
          textEn:
            'Update the component-level asset file and standard job plan immediately with actual hours, add the torque wrench to the tool list, and record the bolt part number to prevent repeat delays.',
          isCorrect: true,
          explanation:
            'التغذية الراجعة الميدانية هي ما يبني الذاكرة الفنية للمصنع داخل ملف كل أصل فردي. كل دورة صيانة تُثقل الخطة وتقرّب تقدير الساعات من الواقع.',
          explanationEn:
            'Field feedback builds institutional memory inside each asset’s minifile. Every closed job sharpens future estimates, tooling lists, and parts accuracy.',
        },
        {
          text: 'إغلاق أمر الشغل بسرعة وحذف الملاحظة حتى لا يتأثر مؤشر دقة التخطيط لهذا الشهر.',
          textEn:
            'Close the work order quickly and delete the note so this month’s planning-accuracy KPI looks better.',
          isCorrect: false,
          explanation:
            'إخفاء الانحرافات يقتل التحسين المستمر ويجعل نفس الخطأ يتكرر في كل مرة تُصان فيها المعدة.',
          explanationEn:
            'Hiding variance destroys continuous improvement and guarantees the exact same delay recurs next time.',
        },
        {
          text: 'معاقبة الفني لتجاوزه تقدير الساعات الذي كتبه المخطط.',
          textEn:
            'Penalize the technician for exceeding the planner’s original hour estimate.',
          isCorrect: false,
          explanation:
            'التقدير كان ناقصاً بسبب غياب أداة خاصة وملاحظة ميدانية صحيحة؛ معاقبة الفني تدفعه لإخفاء التغذية الراجعة مستقبلاً.',
          explanationEn:
            'The overrun came from a missing tool and real field conditions; punishing feedback silences honest reporting.',
        },
        {
          text: 'حفظ الملاحظة في درج الورشة دون نقلها إلى نظام CMMS أو ملف المعدة.',
          textEn:
            'Keep the paper note in a shop drawer without entering it into the CMMS or asset file.',
          isCorrect: false,
          explanation:
            'المعلومة الحبيسة في الدرج لا يستفيد منها المخطط في المرة القادمة وتضيع مع تغيّر الورديات.',
          explanationEn:
            'Paper notes trapped in a drawer disappear across shifts and never reach the planner on repeat jobs.',
        },
      ],
    },
  ],
};
