import type { MockPmpQuestion } from './mock-pmp';

export const mockPmpStandaloneQuestions: MockPmpQuestion[] = [
  {
    domain: 1,
    difficulty: 'صعب',
    scenario:
      'يعمل فريق هجين موزّع بين 3 مناطق زمنية. لاحظت أن مطوّرَين يختلفان يومياً في اجتماع الوقوف على أولوية معالجة الديون التقنية مقابل الميزات الجديدة، مما يطيل الاجتماع إلى 35 دقيقة.',
    scenarioEn:
      'A hybrid team spans 3 time zones. Two developers argue daily during stand-up over technical debt vs. new features, stretching the meeting to 35 minutes.',
    question: 'ما الإجراء الأنسب لمدير المشروع في هذه اللحظة؟',
    questionEn: 'What should the project manager do first?',
    options: [
      {
        text: 'إلغاء اجتماع الوقوف اليومي واستبداله بتقارير بريدية.',
        textEn: 'Cancel daily stand-ups and switch to email status reports.',
        isCorrect: false,
        explanation:
          'إلغاء اجتماع الوقوف يدمّر شفافية التدفق اليومي بدلاً من معالجة سبب الخلاف.',
        explanationEn:
          'Canceling stand-ups removes daily visibility instead of addressing the conflict.',
      },
      {
        text: 'حصر الاجتماع في 15 دقيقة ونقل نقاش الأولويات إلى جلسة منفصلة مع مالك المنتج والفريق لتحديث ميثاق العمل.',
        textEn:
          'Timebox the stand-up to 15 minutes and move priority alignment to a dedicated session with the Product Owner to refine ground rules.',
        isCorrect: true,
        explanation:
          'يحافظ على انضباط السكرم، ويعالج السبب الجذري عبر مالك المنتج وقواعد الفريق المتفق عليها.',
        explanationEn:
          'Preserves the 15-minute timebox and resolves the priority conflict with the Product Owner and team ground rules.',
      },
      {
        text: 'الطلب من قسم الموارد البشرية نقل أحد المطورَين.',
        textEn: 'Ask HR to reassign one of the developers.',
        isCorrect: false,
        explanation:
          'التصعيد الإداري الفوري يتجاهل دور القائد الخادم في تيسير الحل التعاوني.',
        explanationEn:
          'Immediate escalation ignores servant leadership and collaborative resolution.',
      },
      {
        text: 'حسم الأولوية بنفسه فوراً وإلزام الفريق بقراره.',
        textEn: 'Decide the technical priority unilaterally and enforce it.',
        isCorrect: false,
        explanation:
          'أولويات الـ Backlog تخص مالك المنتج بالتشاور الفني مع الفريق، لا فرضاً فردياً من مدير المشروع.',
        explanationEn:
          'Backlog prioritization belongs to the Product Owner with team input, not unilateral PM decree.',
      },
    ],
  },
  {
    domain: 1,
    difficulty: 'متوسط',
    scenario:
      'أظهر تقييم الربع الثاني تراجع سرعة فريق افتراضي بنسبة 22% بعد انضمام أعضاء جدد لم يسبق لهم العمل بأسلوب كانبان.',
    scenarioEn:
      'A Q2 review shows a virtual team’s throughput dropped 22% after onboarding members unfamiliar with Kanban.',
    question: 'ما الخطوة الأولى التي تدعم أداء الفريق بشكل مستدام؟',
    questionEn: 'Which first step sustainably supports team performance?',
    options: [
      {
        text: 'تحديد فجوات المهارة عبر حوار فردي وتوفير تدريب وإرشاد (Coaching) عملي على حدود العمل الجاري (WIP).',
        textEn:
          'Assess skill gaps through 1-on-1s and provide hands-on coaching on WIP limits and workflow.',
        isCorrect: true,
        explanation:
          'تحديد فجوة المعرفة وتوفير الإرشاد يرفع الكفاءة الذاتية للفريق وفق مهام القيادة في ECO.',
        explanationEn:
          'Diagnosing capability gaps and coaching directly addresses the root cause of the throughput drop.',
      },
      {
        text: 'زيادة ساعات العمل الإضافي لتعويض الفارق.',
        textEn: 'Mandate overtime to recover the 22% throughput gap.',
        isCorrect: false,
        explanation:
          'العمل الإضافي المستمر يرفع الإرهاق والأخطاء ولا يعالج نقص المعرفة.',
        explanationEn:
          'Sustained overtime causes burnout and defects without fixing the onboarding gap.',
      },
      {
        text: 'إزالة حدود العمل الجاري للسماح بسحب مهام أكثر.',
        textEn: 'Remove WIP limits so members can pull more tasks.',
        isCorrect: false,
        explanation: 'إلغاء WIP يزيد تشتت السياق ويبطئ الإنجاز أكثر.',
        explanationEn:
          'Removing WIP limits increases context switching and worsens flow.',
      },
      {
        text: 'تأجيل تقييم الأداء حتى نهاية المشروع.',
        textEn: 'Defer performance review until project closure.',
        isCorrect: false,
        explanation: 'تأجيل المعالجة يراكم التأخير ويهدر فرصة التحسين المبكر.',
        explanationEn:
          'Delaying action compounds schedule risk and misses early improvement.',
      },
    ],
  },
  {
    domain: 1,
    difficulty: 'صعب',
    scenario:
      'خلال التفاوض على عقد دعم فني، أصرّ المورّد على بند يُعفيه من أي غرامة عند تأخر الاستجابة للحوادث الحرجة في عطلة نهاية الأسبوع.',
    scenarioEn:
      'During support contract negotiation, a vendor insists on an exemption from SLA penalties for critical weekend incidents.',
    question: 'كيف يتعامل مدير المشروع مع الموقف؟',
    questionEn: 'How should the project manager handle this negotiation?',
    options: [
      {
        text: 'قبول الشرط لتسريع توقيع العقد.',
        textEn: 'Accept the clause to accelerate contract signature.',
        isCorrect: false,
        explanation:
          'قبول الإعفاء يعرّض استمرارية الأعمال لخطر غير مقبول دون حماية تعاقدية.',
        explanationEn:
          'Accepting leaves critical operational risk unprotected.',
      },
      {
        text: 'إلغاء المفاوضات فوراً والبحث عن مورد آخر دون نقاش البدائل.',
        textEn: 'Terminate negotiations immediately without exploring options.',
        isCorrect: false,
        explanation: 'التفاوض البنّاء يبحث عن توازن المخاطر قبل الانسحاب.',
        explanationEn:
          'Principled negotiation explores win-win risk allocation before walking away.',
      },
      {
        text: 'تحليل أثر التوقف المالي ومناقشة خيارات متوازنة مثل مستويات استجابة متدرجة أو حوافز وتغطية مناوبة محددة.',
        textEn:
          'Quantify downtime impact and negotiate balanced options such as tiered response SLAs or dedicated on-call coverage.',
        isCorrect: true,
        explanation:
          'يحمي مصالح المنظمة بتحويل الخلاف إلى خيارات قابلة للتسعير والتفاوض.',
        explanationEn:
          'Protects business continuity by turning the impasse into priced, tiered SLA options.',
      },
      {
        text: 'إخفاء الشرط عن الراعي لتجنب تأخير الموافقة.',
        textEn: 'Omit the clause from the sponsor summary to avoid delays.',
        isCorrect: false,
        explanation: 'إخفاء المخاطر التعاقدية يخلّ بالأمانة المهنية والحوكمة.',
        explanationEn:
          'Hiding contractual exposure violates PMI ethics and governance.',
      },
    ],
  },
  {
    domain: 1,
    difficulty: 'متوسط',
    scenario:
      'أضاف أحد أصحاب المصلحة التنفيذيين متطلباً ثانوياً شفهياً لأحد أعضاء الفريق دون الرجوع لمدير المشروع أو مالك المنتج.',
    scenarioEn:
      'An executive stakeholder verbally asks a team member to add a minor feature without consulting the PM or Product Owner.',
    question: 'ما التصرف الصحيح الذي يحفظ العلاقة والحوكمة؟',
    questionEn:
      'What action protects both stakeholder collaboration and governance?',
    options: [
      {
        text: 'تنفيذ الطلب فوراً لإرضاء المسؤول التنفيذي.',
        textEn: 'Build the feature immediately to please the executive.',
        isCorrect: false,
        explanation:
          'التنفيذ المباشر يفتح باب زحف النطاق ويتجاوز مسار الأولويات.',
        explanationEn:
          'Direct execution causes scope creep and bypasses prioritization.',
      },
      {
        text: 'توجيه عضو الفريق لعدم التنفيذ، والتواصل مع التنفيذي بلباقة لإدخال الطلب في سجل التغيير أو الـ Backlog لتقييم أثره.',
        textEn:
          'Coach the team member not to act directly, and politely engage the executive to route the request through the Backlog or change control.',
        isCorrect: true,
        explanation:
          'يجمع بين اللباقة مع أصحاب المصلحة والالتزام بمسار التغيير والحوكمة.',
        explanationEn:
          'Maintains executive rapport while enforcing formal backlog/change governance.',
      },
      {
        text: 'توجيه إنذار رسمي لعضو الفريق.',
        textEn: 'Issue a formal warning to the team member.',
        isCorrect: false,
        explanation:
          'العقاب الفوري يضر بالثقة النفسية؛ الإرشاد والتوعية بالقناة الرسمية هما الأساس.',
        explanationEn:
          'Punishing the developer undermines psychological safety; coaching is appropriate.',
      },
      {
        text: 'تجاهل الطلب تماماً وعدم الرد على التنفيذي.',
        textEn: 'Ignore the request completely without following up.',
        isCorrect: false,
        explanation: 'تجاهل صاحب مصلحة مؤثر يضعف الثقة والتعاون.',
        explanationEn: 'Ignoring an influential stakeholder damages alignment.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'صعب',
    scenario:
      '| المؤشر | القيمة الحالية |\n|---|---|\n| BAC | 800,000 |\n| PV | 400,000 |\n| EV | 320,000 |\n| AC | 400,000 |\n\nيعمل المشروع بنهج تنبؤي ووصل إلى منتصف مدته الزمنية المخططة.',
    scenarioEn:
      '| Metric | Current Value |\n|---|---|\n| BAC | 800,000 |\n| PV | 400,000 |\n| EV | 320,000 |\n| AC | 400,000 |\n\nA predictive project is at the halfway point of its planned schedule.',
    question:
      'إذا استمر الأداء الحالي للتكلفة بنفس الكفاءة حتى النهاية، فما التقدير عند الإكمال (EAC) وما حالة المشروع؟',
    questionEn:
      'Assuming current cost efficiency continues, what is the Estimate at Completion (EAC) and project status?',
    options: [
      {
        text: 'EAC = 1,000,000؛ المشروع متأخر عن الجدول ومتجاوز للميزانية (CPI = 0.80, SPI = 0.80).',
        textEn:
          'EAC = 1,000,000; the project is behind schedule and over budget (CPI = 0.80, SPI = 0.80).',
        isCorrect: true,
        explanation:
          'CPI = 320/400 = 0.80 وSPI = 320/400 = 0.80، ومن ثم EAC = 800,000 / 0.80 = 1,000,000.',
        explanationEn:
          'CPI = 320/400 = 0.80 and SPI = 320/400 = 0.80, yielding EAC = 800,000 / 0.80 = 1,000,000.',
      },
      {
        text: 'EAC = 880,000؛ المشروع ضمن الميزانية ومتأخر فقط.',
        textEn: 'EAC = 880,000; on budget and only behind schedule.',
        isCorrect: false,
        explanation:
          'تلك الصيغة تفترض أن المتبقي سينفذ بالمعدل المخطط (CPI=1)، بينما السؤال نص على استمرار الأداء الحالي.',
        explanationEn:
          '880,000 assumes remaining work performs at CPI = 1.0, contradicting the prompt.',
      },
      {
        text: 'EAC = 640,000؛ المشروع يحقق وفراً مالياً.',
        textEn: 'EAC = 640,000; the project is under budget.',
        isCorrect: false,
        explanation:
          'عندما يكون CPI < 1 ترتفع التكلفة المتوقعة فوق BAC ولا تنخفض.',
        explanationEn:
          'When CPI < 1.0, forecasted completion cost exceeds BAC.',
      },
      {
        text: 'EAC = 800,000؛ الأداء مطابق للخطة.',
        textEn: 'EAC = 800,000; performance matches the baseline.',
        isCorrect: false,
        explanation: 'تساوي AC مع PV لا يعني التطابق لأن EV أقل من كليهما.',
        explanationEn:
          'AC equaling PV does not mean on-plan when EV lags both.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'متوسط',
    scenario:
      'أثناء مراجعة سبرنت ثالث في مشروع هجين، اكتشف المراقبون ارتفاع نسبة العيوب المكتشفة في بيئة الاختبار بنسبة 30% عن الحد المقبول في تعريف الإنجاز (DoD).',
    scenarioEn:
      'During Sprint 3 review of a hybrid project, QA reports defect leakage in staging jumped 30% above the Definition of Done threshold.',
    question: 'ما الإجراء الأصح قبل الانتقال إلى السبرنت التالي؟',
    questionEn: 'What is the best action before starting the next sprint?',
    options: [
      {
        text: 'نقل العناصر المعيبة إلى السبرنت التالي واحتسابها منجزاً.',
        textEn:
          'Carry defective items forward and still count them toward velocity.',
        isCorrect: false,
        explanation:
          'احتساب عمل لا يستوفي DoD يزيّف السرعة ويركّز الديون التقنية.',
        explanationEn:
          'Counting unfinished work toward velocity distorts metrics and accumulates debt.',
      },
      {
        text: 'عدم اعتماد العناصر المخالفة لـ DoD، وتحليل السبب الجذري في استعراض السبرنت (Retrospective) لتشديد الاختبار الآلي.',
        textEn:
          'Reject increment acceptance for non-DoD items and address root causes in the Retrospective to strengthen automated quality gates.',
        isCorrect: true,
        explanation:
          'الالتزام بـ DoD وتحسين العملية في Retrospective يمنعان تسرّب العيوب للإنتاج.',
        explanationEn:
          'Enforcing DoD and fixing root causes in the retrospective prevents production defects.',
      },
      {
        text: 'تخفيض معايير DoD مؤقتاً لتمرير التسليم.',
        textEn: 'Temporarily relax DoD criteria to pass the release.',
        isCorrect: false,
        explanation: 'تخفيف معايير الجودة يرحّل الخطر للعميل.',
        explanationEn:
          'Lowering quality standards shifts defects to customers.',
      },
      {
        text: 'تغريم فريق التطوير مالياً.',
        textEn: 'Financially penalize the development team.',
        isCorrect: false,
        explanation: 'اللّوم الفردي يتعارض مع ثقافة التحسين المستمر في الجودة.',
        explanationEn: 'Blame contradicts continuous quality improvement.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'صعب',
    scenario:
      'يوجد نشاط غير حرج على مسار موازٍ له هامش كلي (Total Float) يساوي 4 أيام، لكنه تأخر 6 أيام بسبب تأخر وصول شحنة جمركية.',
    scenarioEn:
      'A non-critical parallel activity has a Total Float of 4 days, but customs delays it by 6 days.',
    question: 'ما الأثر الفعلي على موعد نهاية المشروع الكلي؟',
    questionEn: 'What is the actual impact on the overall project finish date?',
    options: [
      {
        text: 'لا يتأثر موعد المشروع لأن النشاط لم يكن حرجاً في الأصل.',
        textEn: 'No impact because the activity was originally non-critical.',
        isCorrect: false,
        explanation:
          'بمجرد استهلاك الهامش (4 أيام) يتبقى يومان يتأخر بهما المشروع ما لم يُعالج.',
        explanationEn:
          'Once 4 days of float are consumed, the remaining 2 days extend the project.',
      },
      {
        text: 'يتأخر المشروع بمقدار يومين ويصبح هذا المسار مساراً حرجاً جديداً.',
        textEn:
          'The project finish date slips by 2 days and this path becomes a new critical path.',
        isCorrect: true,
        explanation: 'التأخير الصافي = 6 − 4 = يومين، ويتحول المسار إلى حرج.',
        explanationEn:
          'Net slippage is 6 − 4 = 2 days, creating a new critical path.',
      },
      {
        text: 'يتأخر المشروع 6 أيام كاملة.',
        textEn: 'The project slips by all 6 days.',
        isCorrect: false,
        explanation: 'الهامش المتاح (4 أيام) يمتص أول 4 أيام من التأخير.',
        explanationEn: 'The 4 days of float absorb the first 4 days of delay.',
      },
      {
        text: 'يتقلص المسار الحرج الأصلي بيومين تلقائياً.',
        textEn: 'The original critical path automatically shortens by 2 days.',
        isCorrect: false,
        explanation: 'تأخر مسار آخر لا يسرّع المسار الحرج الأصلي.',
        explanationEn: 'Delays on one path do not accelerate another path.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'متوسط',
    scenario:
      'ظهرت ثغرة أمنية غير متوقعة أثناء التنفيذ لم تكن مسجلة مسبقاً في سجل المخاطر، وبدأت تؤثر بالفعل على بيئة الاختبار.',
    scenarioEn:
      'An unexpected security vulnerability surfaces during execution that was not in the risk register and is already impacting staging.',
    question: 'ما الوثيقة والإجراء الصحيحان فوراً؟',
    questionEn: 'Which artifact and immediate action apply?',
    options: [
      {
        text: 'تسجيلها في سجل المشكلات (Issue Log) وتعيين مالك لتطبيق حل عاجل (Workaround) ثم تقييم احتياطي الإدارة إذا لزم.',
        textEn:
          'Log it in the Issue Log, assign an owner to execute a workaround, and assess management reserve if baseline budget is needed.',
        isCorrect: true,
        explanation:
          'الخطر غير المتوقع الذي تحقق فعلياً يُدار كـ Issue في Issue Log، ويُمول من Management Reserve لا Contingency.',
        explanationEn:
          'Realized unknown-unknowns are tracked in the Issue Log and funded via management reserve if needed.',
      },
      {
        text: 'انتظار اجتماع لجنة التغيير الشهري قبل اتخاذ أي خطوة.',
        textEn: 'Wait for the monthly CCB meeting before acting.',
        isCorrect: false,
        explanation: 'التأخير في مشكلة أمنية نشطة يفاقم الضرر.',
        explanationEn:
          'Delaying action on an active security issue escalates impact.',
      },
      {
        text: 'سحب التمويل مباشرة من احتياطي الطوارئ (Contingency Reserve) دون توثيق.',
        textEn: 'Draw directly from Contingency Reserve without documentation.',
        isCorrect: false,
        explanation:
          'احتياطي الطوارئ مخصص للمخاطر المعلومة المسجلة (Known-Unknowns)، وليس للمجهول غير المسجل.',
        explanationEn:
          'Contingency reserve covers identified risks, not unidentified issues.',
      },
      {
        text: 'إغلاق المشروع مؤقتاً حتى إشعار آخر.',
        textEn: 'Suspend the entire project indefinitely.',
        isCorrect: false,
        explanation: 'الإيقاف الشامل غير مبرر قبل تقييم الاحتواء.',
        explanationEn:
          'Full suspension is disproportionate before containment.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'متوسط',
    scenario:
      'طلب العميل إضافة وحدة تقارير إضافية في مشروع تنبؤي، وقدرت الدراسة أن التغيير يضيف 12 يوماً و15,000 دولار.',
    scenarioEn:
      'A client requests an extra reporting module on a predictive project, estimated to add 12 days and $15,000.',
    question: 'ما التسلسل الإجرائي الصحيح في التحكم المتكامل بالتغيير؟',
    questionEn: 'What is the proper Integrated Change Control sequence?',
    options: [
      {
        text: 'تنفيذ الوحدة أولاً ثم طلب اعتماد التكلفة عند التسليم.',
        textEn: 'Build the module first and request cost approval at handover.',
        isCorrect: false,
        explanation: 'التنفيذ قبل الاعتماد يعد زحف نطاق صريحاً.',
        explanationEn: 'Executing prior to approval is scope creep.',
      },
      {
        text: 'تسجيل طلب التغيير، تحليل الأثر على النطاق والجدول والتكلفة والمخاطر، عرضه على CCB، ثم تحديث الخطوط الأساسية بعد الاعتماد.',
        textEn:
          'Log the change request, analyze multi-constraint impact, submit to CCB for decision, and update baselines only upon approval.',
        isCorrect: true,
        explanation: 'التسلسل القياسي يحفظ سلامة الخط الأساس ومساءلة القرار.',
        explanationEn:
          'The standard sequence preserves baseline integrity and governance accountability.',
      },
      {
        text: 'رفض الطلب فوراً لأن خط الأساس قد جُمّد.',
        textEn: 'Reject automatically because baselines are frozen.',
        isCorrect: false,
        explanation:
          'الخطوط الأساسية تُحدَّث بالتغييرات المعتمدة؛ لا تُرفض التغييرات آلياً.',
        explanationEn:
          'Baselines can be updated via approved changes; requests are evaluated, not auto-rejected.',
      },
      {
        text: 'تعديل الجدول الزمني سراً لامتصاص الـ 12 يوماً.',
        textEn: 'Quietly adjust the schedule to absorb the 12 days.',
        isCorrect: false,
        explanation: 'التعديل غير المعتمد يضلل أصحاب المصلحة.',
        explanationEn: 'Unauthorized schedule edits mislead stakeholders.',
      },
    ],
  },
  {
    domain: 3,
    difficulty: 'صعب',
    scenario:
      'اقترح أحد أعضاء الفريق استخدام أداة ذكاء اصطناعي توليدي خارجية لتحليل عقود المورّدين وتصنيفهم تلقائياً دون مراجعة بشرية، مع رفع ملفات العقود الفعلية للعملاء إلى المنصة السحابية للأداة.',
    scenarioEn:
      'A team member proposes uploading client vendor contracts to a public GenAI tool to automatically score and rank vendors without human review.',
    question: 'ما قرار الحوكمة الصحيح وفق مخطط PMP 2026 وPMBOK 8؟',
    questionEn:
      'What is the proper governance decision under 2026 ECO and PMBOK 8?',
    options: [
      {
        text: 'الموافقة الفورية لتسريع إجراءات الشراء وتقليل التكلفة.',
        textEn:
          'Approve immediately to accelerate procurement and reduce cost.',
        isCorrect: false,
        explanation:
          'رفع عقود العملاء لمنصة عامة يخرق الخصوصية والالتزام التعاقدي.',
        explanationEn:
          'Uploading confidential contracts breaches privacy and contractual obligations.',
      },
      {
        text: 'منع رفع البيانات السرية لمنصة عامة، والتحقق من مصدر البيانات وتدقيق التحيز، وفرض بوابة اعتماد بشرية (Human-in-the-Loop) لقرار الترسية.',
        textEn:
          'Block uploading confidential data to public models, verify data provenance and bias audits, and enforce a mandatory Human-in-the-Loop approval gate for vendor decisions.',
        isCorrect: true,
        explanation:
          'حوكمة GenAI تتطلب حماية الخصوصية، توثيق مصدر البيانات، تدقيق التحيز، واعتماداً بشرياً في القرارات عالية الأثر.',
        explanationEn:
          'GenAI governance requires confidentiality, data provenance, bias auditing, and human approval on high-impact decisions.',
      },
      {
        text: 'حظر استخدام أي أداة ذكاء اصطناعي في المشروع نهائياً.',
        textEn: 'Ban all AI usage across the entire organization.',
        isCorrect: false,
        explanation:
          'الهدف هو الحوكمة المسؤولة ضمن بيئة مرخصة وآمنة، لا الحظر الأعمى.',
        explanationEn:
          'The goal is responsible, secure governance rather than blanket prohibition.',
      },
      {
        text: 'الاكتفاء بتوصية الأداة في محضر الاجتماع دون مراجعة.',
        textEn: 'Record the AI ranking in meeting minutes without review.',
        isCorrect: false,
        explanation: 'أداة GenAI لا تملك صلاحية القرار التعاقدي.',
        explanationEn: 'GenAI holds no procurement decision authority.',
      },
    ],
  },
  {
    domain: 3,
    difficulty: 'متوسط',
    scenario:
      'أكمل المشروع تسليم نظام الطاقة الشمسية في الموعد والميزانية، لكن بعد 3 أشهر من التشغيل تبيّن أن الوفورات الكهربائية لم تتحقق بسبب غياب تدريب فريق التشغيل.',
    scenarioEn:
      'A solar project delivered on schedule and budget, yet 3 months post-handover electricity savings did not materialize because ops staff were never trained.',
    question: 'أين كان الخلل في إدارة بيئة الأعمال والمنافع؟',
    questionEn: 'Where did benefits realization governance fail?',
    options: [
      {
        text: 'في إغلاق المشروع قبل التأكد من جاهزية تبني التغيير وخطة تحقيق المنافع (Benefits Management Plan) مع مالك الفائدة.',
        textEn:
          'Closing without operational readiness, organizational change adoption, and tracking under the Benefits Management Plan with the benefit owner.',
        isCorrect: true,
        explanation:
          'تسليم المخرج (Output) لا يضمن تحقق النتيجة (Outcome) والفائدة ما لم يُربط بالجاهزية التشغيلية والتبني.',
        explanationEn:
          'Delivering an output does not guarantee outcomes/benefits without readiness and adoption tracking.',
      },
      {
        text: 'في عدم استخدام طريقة المسار الحرج أثناء التركيب.',
        textEn: 'Not using Critical Path Method during installation.',
        isCorrect: false,
        explanation:
          'التركيب انتهى في موعده؛ المشكلة في التبني وتحقيق الفائدة.',
        explanationEn:
          'Installation finished on time; the gap is adoption and benefit realization.',
      },
      {
        text: 'في عدد اجتماعات الوقوف اليومي.',
        textEn: 'Insufficient daily stand-up frequency.',
        isCorrect: false,
        explanation: 'التنفيذ اليومي لم يكن سبب غياب خطة التدريب.',
        explanationEn:
          'Stand-up cadence did not cause the missing ops training.',
      },
      {
        text: 'لا يوجد خلل لأن المشروع انتهى ضمن الميزانية.',
        textEn: 'There is no failure since the project met budget.',
        isCorrect: false,
        explanation:
          'في PMBOK 8 تُقاس القيمة بتحقق المنافع والأثر، لا بالالتزام بالجدول والميزانية فقط.',
        explanationEn:
          'PMBOK 8 measures project success by value and benefits realized, not triple constraint alone.',
      },
    ],
  },
  {
    domain: 3,
    difficulty: 'متوسط',
    scenario:
      'تقدّم موردان بعروض متقاربة السعر، لكن المورّد (أ) يلتزم بمعايير انبعاثات كربون أقل بنسبة 35% وإعادة تدوير مخلفات الموقع، بينما المورّد (ب) لا يقدم أي التزام بيئي (ESG).',
    scenarioEn:
      'Two vendors submit similar bids: Vendor A commits to 35% lower carbon emissions and site waste recycling, while Vendor B provides no ESG commitments.',
    question: 'ما المعيار الحاسم في الاختيار وفق توجه 2026 للاستدامة؟',
    questionEn:
      'What guides the selection under 2026 sustainability standards?',
    options: [
      {
        text: 'اختيار المورّد الأقل سعراً ولو بفارق طفيف وتجاهل معايير ESG.',
        textEn: 'Select the lowest price regardless of ESG impact.',
        isCorrect: false,
        explanation:
          'تجاهل ESG يرفع المخاطر التنظيمية وتكلفة دورة الحياة والسمعة.',
        explanationEn:
          'Ignoring ESG increases compliance, lifecycle, and reputational risk.',
      },
      {
        text: 'تقييم العروض بمصفوفة متعددة المعايير تدمج التكلفة والجودة ومقاييس الاستدامة (ESG) وتكلفة دورة الحياة.',
        textEn:
          'Evaluate bids using weighted selection criteria integrating cost, quality, ESG metrics, and lifecycle value.',
        isCorrect: true,
        explanation:
          'الاستدامة في ECO 2026 جزء أصيل من معايير القرار التعاقدي وتقييم الأثر طويل الأمد.',
        explanationEn:
          'In the 2026 ECO, ESG is integrated into procurement criteria and lifecycle value.',
      },
      {
        text: 'إلغاء المناقصة وإسنادها بالأمر المباشر.',
        textEn: 'Cancel the tender and sole-source the contract.',
        isCorrect: false,
        explanation: 'الإسناد المباشر دون مبرر يخلّ بحوكمة المشتريات.',
        explanationEn:
          'Unjustified sole-sourcing violates procurement governance.',
      },
      {
        text: 'تأجيل تقييم الأثر البيئي لما بعد انتهاء الضمان.',
        textEn: 'Defer environmental impact review until after warranty.',
        isCorrect: false,
        explanation: 'التقييم البيئي يجب أن يُحسم قبل الترسية لا بعدها.',
        explanationEn:
          'ESG criteria must be evaluated prior to contract award.',
      },
    ],
  },
  // --- People (Domain 1): 6 additional 2026-format questions ---
  {
    domain: 1,
    difficulty: 'صعب',
    questionType: 'multi',
    selectCount: 2,
    scenario:
      'يعمل فريق تطوير عن بُعد عبر 4 دول. اشتكى أعضاء حديثو الانضمام من ترددهم في طرح الأسئلة التقنية أثناء الاجتماعات المسجلة خشية الظهور بمظهر غير كفؤ، كما تتأخر الردود على استفساراتهم عبر الدردشة 24 ساعة.',
    scenarioEn:
      'A remote team spans 4 countries. New members hesitate to ask technical questions in recorded meetings for fear of looking incompetent, and chat queries take 24 hours for responses.',
    question:
      'ما الإجراءان الأنسب لتعزيز السلامة النفسية وتدفق العمل غير المتزامن؟ (اختر إجابتين)',
    questionEn:
      'Which TWO actions best foster psychological safety and asynchronous collaboration? (Choose TWO)',
    options: [
      {
        text: 'تخصيص ساعات تداخل يومية محددة للاستفسارات الحية مع تفعيل التوثيق المفتوح للأسئلة الشائعة.',
        textEn:
          'Establish dedicated daily overlap hours for live pairing and maintain an open async FAQ knowledge base.',
        isCorrect: true,
        explanation:
          'تخصيص نافذة تداخل وتوثيق المعرفة يزيلان عوائق المناطق الزمنية ويسرّعان دمج الأعضاء الجدد.',
        explanationEn:
          'Dedicated overlap hours and shared documentation reduce time-zone friction and accelerate onboarding.',
      },
      {
        text: 'نشر معايير ميثاق الفريق التي تشجع الاستفسار المبكر وتطبّع مناقشة الأخطاء للتعلم دون لوم.',
        textEn:
          'Co-create team ground rules that reward early questions and frame errors as blameless learning.',
        isCorrect: true,
        explanation:
          'ميثاق الفريق التعاوني والثقافة الخالية من اللوم هما ركيزة السلامة النفسية في قيادة الفرق الافتراضية.',
        explanationEn:
          'Collaborative ground rules and blameless learning are core to psychological safety in virtual teams.',
      },
      {
        text: 'إلزام جميع الأعضاء بحضور كل الاجتماعات مهما كانت الساعة المحلية.',
        textEn:
          'Mandate attendance at all meetings regardless of local time zone.',
        isCorrect: false,
        explanation:
          'إلزام الحضور خارج أوقات العمل يسبب الاحتراق الوظيفي ويقوّض التوازن والالتزام.',
        explanationEn:
          'Forcing off-hours attendance causes burnout and undermines sustainable team engagement.',
      },
      {
        text: 'ربط التقييم السنوي بعدد الأسئلة التي يطرحها الموظف لتقليل الاستفسارات.',
        textEn:
          'Tie annual appraisals to fewer questions asked to encourage independence.',
        isCorrect: false,
        explanation:
          'معاقبة الاستفسار تدمر السلامة النفسية وتؤدي إلى إخفاء العوائق والمخاطر مبكراً.',
        explanationEn:
          'Penalizing questions destroys psychological safety and causes teams to hide blockers.',
      },
    ],
  },
  {
    domain: 1,
    difficulty: 'متوسط',
    questionType: 'multi',
    selectCount: 2,
    scenario:
      'لاحظت كقائد خادم أن أحد مهندسي ضمان الجودة يسلّم مهام الاختبار متأخراً في آخر سبرنتين، رغم التزامه العالي سابقاً.',
    scenarioEn:
      'As a servant leader, you notice a previously reliable QA engineer delivering test tasks late over the last two sprints.',
    question:
      'ما الإجراءان الأوّليان اللذان يجب على مدير المشروع اتخاذهما؟ (اختر إجابتين)',
    questionEn:
      'Which TWO initial actions should the project manager take? (Choose TWO)',
    options: [
      {
        text: 'عقد جلسة فردية خاصة ومحايدة للاستماع وفهم العوائق التقنية أو الشخصية.',
        textEn:
          'Hold a private, non-judgmental one-on-one conversation to understand technical or personal blockers.',
        isCorrect: true,
        explanation:
          'الاستماع الفردي الخاص يكشف السبب الجذري لتراجع الأداء دون إحراج علني أمام الفريق.',
        explanationEn:
          'Private one-on-one listening uncovers root causes without public embarrassment.',
      },
      {
        text: 'توفير التدريب أو الإقران اللازم وإزالة أي تبعيات أو عوائق تنظيمية تعطل الاختبار.',
        textEn:
          'Provide targeted coaching or pairing and remove organizational impediments blocking testing.',
        isCorrect: true,
        explanation:
          'دور القائد الخادم هو تمكين العضو وإزالة العوائق ودعم نمو مهاراته.',
        explanationEn:
          'Servant leadership focuses on enablement, removing impediments, and targeted coaching.',
      },
      {
        text: 'عرض تأخيرات المهندس في لوحة الأداء العلنية لتحفيزه.',
        textEn:
          'Display the engineer’s delays on a public scoreboard to motivate improvement.',
        isCorrect: false,
        explanation:
          'التشهير العلني بالأداء الفردي ينتهك الثقة ويدمر الروح المعنوية للفريق.',
        explanationEn:
          'Publicly shaming individual performance erodes trust and team morale.',
      },
      {
        text: 'رفع إنذار رسمي للموارد البشرية قبل التحدث مع المهندس.',
        textEn: 'Issue a formal HR warning before speaking with the engineer.',
        isCorrect: false,
        explanation:
          'التصعيد الإداري قبل الحوار الفردي وتشخيص السبب يتعارض مع مبادئ إدارة الأداء في PMP.',
        explanationEn:
          'Escalating to HR before private dialogue and root-cause coaching violates PMP leadership principles.',
      },
    ],
  },
  {
    domain: 1,
    difficulty: 'متوسط',
    questionType: 'matching',
    scenario:
      'أثناء تنفيذ مشروع تطوير بنية سحابية، برزت أربعة مواقف خلافية تتطلب تطبيق أسلوب إدارة النزاع المناسب.',
    scenarioEn:
      'During a cloud infrastructure project, four conflict situations arise requiring tailored conflict resolution modes.',
    question: 'طابق كل أسلوب لإدارة النزاع بالموقف الأنسب لتطبيقه:',
    questionEn:
      'Match each conflict resolution mode to the most appropriate project situation:',
    matchingPairs: [
      {
        left: 'التعاون / حل المشكلات (Collaborate / Problem Solve)',
        leftEn: 'Collaborate / Problem Solve',
        right:
          'تعارض جوهري في التصميم المعماري يتطلب حلاً مستداماً يرضي الطرفين مع وقت كافٍ للتحليل.',
        rightEn:
          'A core architectural disagreement needing a durable win-win solution with time for analysis.',
      },
      {
        left: 'التسوية (Compromise / Reconcile)',
        leftEn: 'Compromise / Reconcile',
        right:
          'خلاف بين قسمين متساويي النفوذ حول جدول الإطلاق حيث يقبل كل طرف بتنازل جزئي للمضي قدماً.',
        rightEn:
          'A deadlock between two equal stakeholders where partial concessions allow forward progress.',
      },
      {
        left: 'التهدئة / التوفيق (Smooth / Accommodate)',
        leftEn: 'Smooth / Accommodate',
        right:
          'خلاف ثانوي على تنسيق التقارير بينما الأولوية العاجلة هي الحفاظ على انسجام الفريق قبل العرض.',
        rightEn:
          'A minor formatting dispute where preserving team harmony before a demo is more important.',
      },
      {
        left: 'الحسم / التوجيه (Force / Direct)',
        leftEn: 'Force / Direct',
        right:
          'أزمة سلامة تشغيلية فورية في الموقع تستوجب قراراً حازماً وسريعاً دون تأخير.',
        rightEn:
          'An immediate site safety emergency requiring a decisive directive without delay.',
      },
    ],
    matchingExplanation:
      'أسلوب التعاون يحقق حلاً دائماً (Win-Win) عند توفر الوقت، بينما الحسم يقتصر على الطوارئ والسلامة، والتهدئة للخلافات الطفيفة، والتسوية لفك الجمود المؤقت.',
    matchingExplanationEn:
      'Collaborate yields win-win durability when time permits, Force fits safety/emergencies, Smooth preserves harmony on minor issues, and Compromise breaks deadlocks.',
    options: [],
  },
  {
    domain: 1,
    difficulty: 'متوسط',
    questionType: 'matching',
    scenario:
      'يمر الفريق بمراحل ومواقف قيادية متنوعة تتطلب مواءمة سلوك القائد مع احتياج الفريق.',
    scenarioEn:
      'The team faces varied leadership needs across delivery cycles requiring tailored leadership behaviors.',
    question: 'طابق كل مبدأ قيادي بالسلوك التطبيقي الذي يعكسه:',
    questionEn:
      'Match each leadership principle to the observable behavior it demonstrates:',
    matchingPairs: [
      {
        left: 'الذكاء العاطفي (Emotional Intelligence)',
        leftEn: 'Emotional Intelligence',
        right:
          'قراءة توتر أصحاب المصلحة أثناء جلسة مراجعة صعبة وضبط الانفعال لإدارة الحوار بهدوء.',
        rightEn:
          'Sensing stakeholder tension in a tough review and self-regulating to guide calm dialogue.',
      },
      {
        left: 'القيادة الخادمة (Servant Leadership)',
        leftEn: 'Servant Leadership',
        right:
          'تذليل عقبات الوصول إلى بيئة الاختبار ومساعدة الفريق على التركيز على تسليم القيمة.',
        rightEn:
          'Removing test-environment blockers and shielding the team to focus on value delivery.',
      },
      {
        left: 'القيادة الظرفية (Situational Leadership)',
        leftEn: 'Situational Leadership',
        right:
          'تقديم توجيه واضح لمتدرب جديد مقابل تفويض كامل لمهندس خبير في المهام الحرجة.',
        rightEn:
          'Providing structured direction to a junior hire while delegating autonomy to a senior architect.',
      },
      {
        left: 'إدارة أصحاب المصلحة (Stakeholder Engagement)',
        leftEn: 'Stakeholder Engagement',
        right:
          'إشراك مدير التشغيل المقاوم للتغيير مبكراً في تجارب القبول لتبديد مخاوفه.',
        rightEn:
          'Involving a resistant operations manager early in acceptance demos to address concerns.',
      },
    ],
    matchingExplanation:
      'تميّز القيادة الحديثة في PMP بين الوعي الذاتي والعاطفي، وإزالة العوائق (القيادة الخادمة)، وتكييف أسلوب التوجيه حسب نضج الفرد، وإشراك المعنيين المقاومين.',
    matchingExplanationEn:
      'Modern PMP leadership distinguishes self-regulation (EI), impediment removal (Servant), maturity-based adaptation (Situational), and proactive stakeholder engagement.',
    options: [],
  },
  {
    domain: 1,
    difficulty: 'صعب',
    scenario:
      'أظهرت مصفوفة تقييم إشراك أصحاب المصلحة في الشهر الثالث الوضع التالي:\n• مدير المالية: الحالي = مقاوم (Resistant) | المطلوب = داعم (Supportive)\n• مدير العمليات: الحالي = محايد (Neutral) | المطلوب = قائد للتغيير (Leading)\n• رئيس القسم القانوني: الحالي = داعم (Supportive) | المطلوب = داعم (Supportive)',
    scenarioEn:
      'Month 3 Stakeholder Engagement Assessment Matrix shows:\n• Finance Director: Current = Resistant | Desired = Supportive\n• Operations Manager: Current = Neutral | Desired = Leading\n• Legal Head: Current = Supportive | Desired = Supportive',
    question: 'ما الأولوية القصوى في خطة إشراك أصحاب المصلحة الآن؟',
    questionEn:
      'What is the highest priority in the stakeholder engagement plan now?',
    options: [
      {
        text: 'إغلاق فجوة مدير المالية أولاً عبر فهم مخاوفه حول العائد والميزانية ثم إشراك مدير العمليات في تجربة القيمة.',
        textEn:
          'Close the Finance Director’s two-step resistance gap first by addressing ROI/budget concerns, while engaging Operations in value pilots.',
        isCorrect: true,
        explanation:
          'وجود معني مؤثر في حالة مقاوم بينما المطلوب داعم يمثل أكبر خطر على المشروع ويتطلب تواصلاً مخصصاً وسريعاً.',
        explanationEn:
          'A high-influence stakeholder in Resistant status vs. Desired Supportive represents the largest engagement risk.',
      },
      {
        text: 'تجاهل مدير المالية لأن القسم القانوني داعم ويكفي لتمرير المشروع.',
        textEn:
          'Ignore the Finance Director because Legal already supports the project.',
        isCorrect: false,
        explanation:
          'تجاهل صاحب مصلحة مقاوم ومؤثر كمدير المالية يهدد التمويل واعتماد المخرجات.',
        explanationEn:
          'Ignoring an influential resistant stakeholder risks funding and adoption.',
      },
      {
        text: 'تكثيف الاجتماعات الأسبوعية مع رئيس القسم القانوني فقط.',
        textEn: 'Increase weekly meetings exclusively with the Legal Head.',
        isCorrect: false,
        explanation:
          'القسم القانوني حقق المستوى المطلوب بالفعل، بينما الفجوات الحرجة عند المالية والعمليات.',
        explanationEn:
          'Legal is already at the desired engagement level; effort must target the gaps.',
      },
      {
        text: 'تعديل خانة "المطلوب" لمدير المالية إلى "مقاوم" لتتطابق مع الواقع.',
        textEn:
          'Change the Finance Director’s desired state to Resistant so the matrix looks aligned.',
        isCorrect: false,
        explanation: 'تغيير المستهدف شكلياً لا يعالج مخاطر المعارضة الفعلية.',
        explanationEn:
          'Altering the target on paper does not mitigate real resistance risk.',
      },
    ],
  },
  {
    domain: 1,
    difficulty: 'متوسط',
    scenario:
      'يعاني فريق هجين متعدد الثقافات من سوء فهم متكرر للتكليفات المكتوبة؛ إذ يفسر فريق في شرق آسيا الطلبات المصاغة بأسلوب غير مباشر على أنها اختيارية، بينما يراها فريق أوروبا مهامّ ملزمة.',
    scenarioEn:
      'A multicultural hybrid team misinterprets written requests: an East Asian sub-team reads indirect phrasing as optional, while a European sub-team treats it as mandatory.',
    question: 'كيف يعالج مدير المشروع هذا التباين الثقافي؟',
    questionEn:
      'How should the project manager address this cross-cultural gap?',
    options: [
      {
        text: 'إعادة صياغة قنوات التواصل لتشمل تأكيداً مكتوباً صريحاً لمعايير القبول والمسؤوليات (RACI/DoD) مع مراجعة سريعة.',
        textEn:
          'Standardize communication protocols with explicit acceptance criteria, clear RACI/DoD ownership, and brief confirmation loops.',
        isCorrect: true,
        explanation:
          'الوضوح الصريح للمعايير والمسؤوليات وحلقات التأكد يزيلان غموض السياق الثقافي دون تحميل أي طرف اللوم.',
        explanationEn:
          'Explicit ownership, clear acceptance criteria, and confirmation loops eliminate high/low-context ambiguity.',
      },
      {
        text: 'فصل الفريقين في مشروعين منفصلين تماماً.',
        textEn: 'Split the two groups into completely separate projects.',
        isCorrect: false,
        explanation:
          'الفصل التنظيمي يعطل التكامل ويهدر كفاءة الفريق بدلاً من تحسين بروتوكولات التواصل.',
        explanationEn:
          'Splitting the team disrupts integration instead of improving communication norms.',
      },
      {
        text: 'مطالبة فريق شرق آسيا بتغيير ثقافته المهنية خلال أسبوع.',
        textEn:
          'Demand that the East Asian team adopt direct communication within a week.',
        isCorrect: false,
        explanation:
          'الفرض الثقافي يتعارض مع التنوع والشمول والقيادة الواعية ثقافياً.',
        explanationEn:
          'Cultural imposition violates inclusive, culturally aware leadership.',
      },
      {
        text: 'الاعتماد على المكالمات الصوتية غير الموثقة فقط.',
        textEn: 'Rely solely on undocumented voice calls.',
        isCorrect: false,
        explanation: 'غياب التوثيق يزيد سوء الفهم بين المناطق الزمنية واللغات.',
        explanationEn:
          'Lack of written confirmation worsens misalignment across time zones.',
      },
    ],
  },
  // --- Process (Domain 2): 6 additional 2026-format questions ---
  {
    domain: 2,
    difficulty: 'صعب',
    questionType: 'multi',
    selectCount: 2,
    scenario:
      'في مشروع هجين، أظهر مخطط الاحتراق الصاعد (Burnup Chart) تباطؤاً بنسبة 18% بسبب تغييرات متكررة يضيفها مالك المنتج منتصف السبرنت، بينما ارتفعت التكلفة الفعلية (AC) عن القيمة المكتسبة (EV).',
    scenarioEn:
      'In a hybrid project, the burnup chart shows an 18% velocity drop due to mid-sprint scope additions by the Product Owner, while Actual Cost (AC) exceeds Earned Value (EV).',
    question:
      'ما الإجراءان التصحيحان اللذان يعالجان السبب الجذري للانحراف؟ (اختر إجابتين)',
    questionEn:
      'Which TWO corrective actions address the root cause of the variance? (Choose TWO)',
    options: [
      {
        text: 'حماية السبرنت النشط بتوجيه الطلبات الجديدة إلى قائمة المنتج (Product Backlog) لإعادة ترتيب أولوياتها.',
        textEn:
          'Protect the active sprint by routing new requests into the Product Backlog for prioritization.',
        isCorrect: true,
        explanation:
          'منع التغييرات العشوائية داخل السبرنت يحافظ على استقرار التدفق ومصداقية الالتزام.',
        explanationEn:
          'Protecting the active sprint preserves flow stability and delivery predictability.',
      },
      {
        text: 'تحليل أسباب ارتفاع التكلفة (CPI < 1) مع الفريق ومراجعة خط الأساس وتحديث توقعات الإتمام (EAC).',
        textEn:
          'Analyze cost overrun drivers (CPI < 1) with the team and update the Estimate at Completion (EAC) forecast.',
        isCorrect: true,
        explanation:
          'تشخيص فجوة AC مقابل EV وتحديث EAC يمنحان الإدارة رؤية مالية دقيقة لقرار التصحيح.',
        explanationEn:
          'Investigating CPI drivers and updating EAC provide transparent financial forecasting.',
      },
      {
        text: 'إلغاء استخدام مخطط Burnup والاعتماد على النسب التقديرية الشفهية.',
        textEn:
          'Abandon the burnup chart and rely on verbal progress estimates.',
        isCorrect: false,
        explanation: 'إخفاء مقاييس التدفق يضعف الشفافية والقدرة على التنبؤ.',
        explanationEn:
          'Removing objective flow metrics reduces transparency and predictability.',
      },
      {
        text: 'إلزام الفريق بساعات عمل إضافية غير مدفوعة لتعويض التغييرات.',
        textEn: 'Mandate unpaid overtime to absorb mid-sprint additions.',
        isCorrect: false,
        explanation:
          'العمل الإضافي المستمر يرفع الأخطاء والاحتراق ولا يعالج اختراق نطاق السبرنت.',
        explanationEn:
          'Sustained overtime increases defects and burnout without fixing scope discipline.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'متوسط',
    questionType: 'multi',
    selectCount: 2,
    scenario:
      'طلب عميل رئيسي أثناء اختبار القبول إضافة وحدة تقارير إضافية لم ترد في بيان النطاق المعتمد، مبرراً بأنها "تحسين بسيط" ولا تحتاج موافقة رسمية.',
    scenarioEn:
      'During UAT, a key client requests an extra reporting module not in the approved scope statement, calling it a "minor tweak" that needs no formal approval.',
    question:
      'ما الإجراءان الواجبان على مدير المشروع لمنع زحف النطاق (Scope Creep)؟ (اختر إجابتين)',
    questionEn:
      'Which TWO actions must the project manager take to prevent scope creep? (Choose TWO)',
    options: [
      {
        text: 'توجيه الطلب عبر مسار التحكم المتكامل بالتغيير (CCB) أو مالك المنتج لتقييم الأثر على الجدول والتكلفة.',
        textEn:
          'Route the request through Integrated Change Control (CCB) or the Product Owner to assess schedule and cost impact.',
        isCorrect: true,
        explanation:
          'لا يُضاف أي عمل خارج خط الأساس إلا بعد تحليل الأثر والموافقة الموثقة.',
        explanationEn:
          'No unapproved work enters the baseline without documented impact analysis and approval.',
      },
      {
        text: 'توثيق الطلب في سجل التغييرات وتوضيح حدود النطاق المعتمد للعميل بشفافية.',
        textEn:
          'Log the request in the change log and transparently clarify approved scope boundaries to the client.',
        isCorrect: true,
        explanation:
          'التوثيق والشفافية يحميان خط الأساس ويمنعان التوسع غير الممول في النطاق.',
        explanationEn:
          'Logging and transparent communication protect the baseline from unfunded scope expansion.',
      },
      {
        text: 'تنفيذ الوحدة سراً لإرضاء العميل قبل الإغلاق.',
        textEn:
          'Build the module informally to keep the client happy before closure.',
        isCorrect: false,
        explanation:
          'التنفيذ غير الموثق هو تعريف زحف النطاق (Gold Plating / Scope Creep).',
        explanationEn:
          'Unapproved additions constitute gold plating and scope creep.',
      },
      {
        text: 'خصم تكلفة الميزة من احتياطي المخاطر الإداري دون إبلاغ الراعي.',
        textEn:
          'Deduct the feature cost from management reserve without sponsor approval.',
        isCorrect: false,
        explanation:
          'احتياطي الإدارة مخصص للمخاطر غير المتوقعة ويخضع لموافقة الراعي، لا لتوسيع النطاق.',
        explanationEn:
          'Management reserve requires sponsor authorization and covers unknown risks, not unapproved scope.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'متوسط',
    questionType: 'matching',
    scenario:
      'يستعد فريق المشتريات لاختيار نوع العقد الأنسب لأربع حزم عمل مختلفة في مشروع تحول رقمي.',
    scenarioEn:
      'The procurement team is selecting contract types for four distinct work packages in a digital transformation program.',
    question: 'طابق كل نوع عقد بالسيناريو الأنسب لتطبيقه:',
    questionEn: 'Match each contract type to the scenario where it fits best:',
    matchingPairs: [
      {
        left: 'سعر ثابت صارم (FFP)',
        leftEn: 'Firm Fixed Price (FFP)',
        right: 'حزمة توريد أجهزة شبكات بمواصفات قياسية مكتملة وواضحة بالكامل.',
        rightEn:
          'Procuring standard network hardware with 100% defined specifications.',
      },
      {
        left: 'سعر ثابت مع حافز (FPIF)',
        leftEn: 'Fixed Price Incentive Fee (FPIF)',
        right:
          'تطوير واجهة محددة النطاق مع رغبة في مكافأة المقاول على التسليم المبكر وخفض التكلفة ضمن سقف سعري.',
        rightEn:
          'Defined integration scope rewarding early delivery and cost savings under a ceiling price.',
      },
      {
        left: 'الوقت والمواد (T&M)',
        leftEn: 'Time and Materials (T&M)',
        right:
          'استشارات دعم عاجلة قصيرة الأجل لاستكشاف أعطال لم يُحدد حجم ساعاتها بعد.',
        rightEn:
          'Short-term urgent troubleshooting expertise where total hours cannot yet be scoped.',
      },
      {
        left: 'تكلفة مضاف إليها حافز (CPIF)',
        leftEn: 'Cost Plus Incentive Fee (CPIF)',
        right:
          'مشروع بحث وتطوير تقني عالي الغموض يتقاسم فيه المشتري والمورد مخاطر التكلفة مع هدف أداء.',
        rightEn:
          'High-uncertainty R&D effort where buyer and seller share cost risk tied to performance targets.',
      },
    ],
    matchingExplanation:
      'العقود ثابتة السعر تناسب النطاق الواضح وتضع مخاطر التكلفة على البائع، بينما عقود التكلفة تناسب البحث والتطوير المرن، وعقود T&M تناسب الاستشارات قصيرة الأجل.',
    matchingExplanationEn:
      'Fixed-price contracts fit well-defined scope (seller bears cost risk), cost-reimbursable fits R&D uncertainty, and T&M fits quick staff augmentation.',
    options: [],
  },
  {
    domain: 2,
    difficulty: 'متوسط',
    questionType: 'matching',
    scenario:
      'حدد فريق المخاطر أربعة تهديدات رئيسية أثناء مراجعة خطة الاستجابة للمخاطر.',
    scenarioEn:
      'The risk team identified four key threats while reviewing the risk response plan.',
    question: 'طابق كل استراتيجية استجابة للتهديد بالمثال التطبيقي الصحيح:',
    questionEn:
      'Match each threat response strategy to the concrete project action:',
    matchingPairs: [
      {
        left: 'التجنب (Avoid)',
        leftEn: 'Avoid',
        right:
          'استبعاد تقنية تجريبية غير مستقرة من التصميم واستبدالها بحل قياسي معتمد لإزالة الخطر تماماً.',
        rightEn:
          'Removing an unstable experimental component from design to eliminate the threat completely.',
      },
      {
        left: 'التخفيف (Mitigate)',
        leftEn: 'Mitigate',
        right:
          'إضافة اختبارات إجهاد مبكرة ونماذج أولية لتقليل احتمالية فشل الخادم وأثره.',
        rightEn:
          'Running early stress tests and prototypes to lower failure probability and impact.',
      },
      {
        left: 'النقل (Transfer)',
        leftEn: 'Transfer',
        right:
          'شراء تأمين شامل ضد أضرار الشحن البحري أو إسناد التركيب لمقاول متخصص بضمان أداء.',
        rightEn:
          'Purchasing marine cargo insurance or contracting a specialist vendor with performance bonds.',
      },
      {
        left: 'التصعيد (Escalate)',
        leftEn: 'Escalate',
        right:
          'إحالة خطر تغير تشريعي يمس عدة مشاريع في البرنامج إلى مدير البرنامج أو المحفظة.',
        rightEn:
          'Referring a cross-project regulatory threat outside project authority to program/portfolio level.',
      },
    ],
    matchingExplanation:
      'التجنب يزيل التهديد جذرياً، والتخفيف يقلل احتماله أو أثره، والنقل يحوّل الأثر المالي لطرف ثالث، والتصعيد يرفع الخطر خارج صلاحية مدير المشروع.',
    matchingExplanationEn:
      'Avoid eliminates the threat, Mitigate reduces probability/impact, Transfer shifts financial impact, and Escalate moves ownership above project authority.',
    options: [],
  },
  {
    domain: 2,
    difficulty: 'صعب',
    scenario:
      'بيانات الأداء في نهاية الشهر الخامس لمسار حرج (Total Float = 0):\n• القيمة المخططة (PV) = 400,000$\n• القيمة المكتسبة (EV) = 320,000$\n• التكلفة الفعلية (AC) = 360,000$',
    scenarioEn:
      'Month 5 performance data on a critical path activity (Total Float = 0):\n• Planned Value (PV) = $400,000\n• Earned Value (EV) = $320,000\n• Actual Cost (AC) = $360,000',
    question: 'ما التشخيص الدقيق لحالة المشروع والقرار الأنسب؟',
    questionEn: 'What is the accurate diagnosis and best next action?',
    options: [
      {
        text: 'المشروع متأخر زمنياً (SPI = 0.80) ومتجاوز للميزانية (CPI = 0.89)؛ يجب تحليل الأسباب الجذرية على المسار الحرج وتقييم ضغط الجدول (Fast Tracking) بحذر.',
        textEn:
          'Behind schedule (SPI = 0.80) and over budget (CPI = 0.89); perform root-cause analysis on the critical path and evaluate controlled fast tracking.',
        isCorrect: true,
        explanation:
          'SPI = 320/400 = 0.80 (< 1) وCPI = 320/360 = 0.89 (< 1). وبما أن العجز المالي قائم، فإن Fast Tracking (توازي الأنشطة مع ضبط المخاطر) أنسب من Crashing المكلف قبل التحليل.',
        explanationEn:
          'SPI = 0.80 and CPI = 0.89 indicate both schedule and cost slippage; root-cause review and controlled fast tracking avoid immediate extra crashing cost.',
      },
      {
        text: 'المشروع متقدم زمنياً وضمن الميزانية ولا يحتاج تدخلاً.',
        textEn: 'The project is ahead of schedule and under budget.',
        isCorrect: false,
        explanation:
          'كلا المؤشرين أقل من 1.0 مما يشير إلى انحراف سلبي في الوقت والتكلفة معاً.',
        explanationEn:
          'Both SPI and CPI are below 1.0, indicating negative schedule and cost variances.',
      },
      {
        text: 'ضخ ميزانية طوارئ عشوائية لمضاعفة العمالة في أنشطة غير حرجة.',
        textEn: 'Spend contingency randomly to crash non-critical activities.',
        isCorrect: false,
        explanation:
          'تسريع الأنشطة ذات الفائض لا يقلص مدة المشروع ويزيد تجاوز الميزانية.',
        explanationEn:
          'Crashing non-critical activities wastes budget without recovering schedule.',
      },
      {
        text: 'تغيير خط أساس التكلفة ليتطابق مع التكلفة الفعلية لإخفاء العجز.',
        textEn: 'Re-baseline cost to match AC to hide the overrun.',
        isCorrect: false,
        explanation:
          'إعادة تعيين خط الأساس لإخفاء ضعف الأداء ممارسة غير مهنية وتضلل الحوكمة.',
        explanationEn:
          'Re-baselining solely to mask poor performance violates governance ethics.',
      },
    ],
  },
  {
    domain: 2,
    difficulty: 'متوسط',
    scenario:
      'أظهرت لوحة ضبط الجودة (Control Chart) لخط إنتاج 8 نقاط متتالية تقع جميعها فوق خط المتوسط ولكن دون حد التحكم الأعلى (UCL).',
    scenarioEn:
      'A production Control Chart shows 8 consecutive data points all above the mean line, though still below the Upper Control Limit (UCL).',
    question: 'ما الدلالة الإحصائية والإجراء المطلوب؟',
    questionEn: 'What does this pattern indicate and what action is required?',
    options: [
      {
        text: 'تحقق قاعدة السبع (Rule of Seven) يشير إلى سبب خاص للانحراف؛ يجب إيقاف الفحص والتحقيق في السبب الجذري فوراً.',
        textEn:
          'A Rule of Seven violation indicates a special-cause variation; investigate the root cause immediately.',
        isCorrect: true,
        explanation:
          'سبع نقاط متتالية أو أكثر في جهة واحدة من المتوسط تعني أن العملية خارج السيطرة الإحصائية حتى لو لم تتجاوز حدود المواصفات.',
        explanationEn:
          'Seven or more consecutive points on one side of the mean signal a non-random special cause requiring investigation.',
      },
      {
        text: 'العملية طبيعية تماماً لأن النقاط لم تتجاوز حد UCL.',
        textEn:
          'The process is completely normal since no point crossed the UCL.',
        isCorrect: false,
        explanation:
          'قاعدة السبع تكشف الانحراف المنهجي قبل وقوع العيوب وتجاوز الحدود.',
        explanationEn:
          'The Rule of Seven detects systematic drift before defects breach control limits.',
      },
      {
        text: 'توسيع حدود التحكم (UCL/LCL) لتشمل الانحراف المستمر.',
        textEn: 'Widen the control limits to absorb the shift.',
        isCorrect: false,
        explanation: 'تعديل حدود التحكم تعسفياً لا يصلح العملية بل يخفي الخلل.',
        explanationEn:
          'Arbitrarily widening control limits masks process instability instead of fixing it.',
      },
      {
        text: 'تجاهل القراءات والاعتماد على فحص المنتج النهائي فقط.',
        textEn: 'Ignore the chart and rely solely on final product inspection.',
        isCorrect: false,
        explanation:
          'الوقاية تفوق الفحص (Prevention over Inspection) في إدارة الجودة الحديثة.',
        explanationEn:
          'Modern quality emphasizes prevention over end-of-line inspection.',
      },
    ],
  },
  // --- Business Environment (Domain 3): 6 additional 2026-format questions ---
  {
    domain: 3,
    difficulty: 'صعب',
    questionType: 'multi',
    selectCount: 2,
    scenario:
      'يرغب فريق المشروع في استخدام أداة ذكاء اصطناعي توليدي (GenAI) خارجية لتلخيص محاضر الاجتماعات وصياغة حالات الاختبار، مع العلم أن المشروع يتضمن بيانات عملاء مالية حساسة.',
    scenarioEn:
      'The project team wants to use an external Generative AI (GenAI) tool to summarize meeting minutes and draft test cases, while the project handles sensitive client financial data.',
    question:
      'ما الإجراءان الإلزاميان قبل السماح باستخدام الأداة وفق حوكمة 2026؟ (اختر إجابتين)',
    questionEn:
      'Which TWO actions are mandatory before approving this GenAI usage under 2026 governance? (Choose TWO)',
    options: [
      {
        text: 'مراجعة سياسات الخصوصية والأمن السيبراني ومنع إدخال أي بيانات عملاء حساسة (PII) في نماذج عامة.',
        textEn:
          'Verify cybersecurity/privacy compliance and prohibit entering sensitive client PII into public models.',
        isCorrect: true,
        explanation:
          'حماية البيانات والامتثال لسياسات الذكاء الاصطناعي المؤسسية شرط إلزامي قبل استخدام أي أداة خارجية.',
        explanationEn:
          'Data privacy and prohibiting PII leakage into public models are mandatory AI governance controls.',
      },
      {
        text: 'تطبيق مراجعة بشرية إلزامية (Human-in-the-Loop) للتحقق من دقة المخرجات وخلوها من الهلوسة قبل الاعتماد.',
        textEn:
          'Enforce human-in-the-loop review to validate outputs for accuracy and hallucinations before use.',
        isCorrect: true,
        explanation:
          'المسؤولية المهنية تبقى على الفريق ومدير المشروع؛ لذا يلزم التحقق البشري من مخرجات GenAI.',
        explanationEn:
          'Professional accountability remains with the team, requiring human validation of GenAI outputs.',
      },
      {
        text: 'السماح لكل عضو برفع ملفات العملاء كما يشاء لتسريع الإنتاجية.',
        textEn:
          'Allow each team member to upload raw client files freely to boost speed.',
        isCorrect: false,
        explanation:
          'رفع بيانات سرية لأدوات غير معتمدة يسبب خرقاً أمنياً وقانونياً جسيماً.',
        explanationEn:
          'Uploading confidential data to unapproved tools creates severe security and compliance breaches.',
      },
      {
        text: 'اعتماد مخرجات الأداة تلقائياً في مستندات التعاقد دون مراجعة.',
        textEn:
          'Auto-publish AI outputs into contractual documents without review.',
        isCorrect: false,
        explanation:
          'الاعتماد الأعمى على مخرجات الذكاء الاصطناعي يعرّض المشروع لأخطاء ومخاطر قانونية.',
        explanationEn:
          'Unverified reliance on AI outputs exposes the project to factual and legal errors.',
      },
    ],
  },
  {
    domain: 3,
    difficulty: 'متوسط',
    questionType: 'multi',
    selectCount: 2,
    scenario:
      'تم تسليم منصة الخدمة الذاتية للعملاء تقنياً في الموعد المحدد، لكن بعد شهرين تبيّن أن نسبة استخدام العملاء لم تتجاوز 12% ولم يتحقق وفر التكلفة المستهدف.',
    scenarioEn:
      'A customer self-service portal launched technically on time, yet two months later customer adoption is only 12% and target cost savings have not materialized.',
    question:
      'ما الإجراءان الصحيحان لسد فجوة تحقيق المنافع (Benefits Realization)؟ (اختر إجابتين)',
    questionEn:
      'Which TWO actions best close the benefits realization gap? (Choose TWO)',
    options: [
      {
        text: 'تفعيل خطة إدارة التغيير والتبني (ADKAR / تدريب المستخدمين) ومعالجة عوائق تجربة الاستخدام.',
        textEn:
          'Execute organizational change adoption (ADKAR / user enablement) and resolve usability friction.',
        isCorrect: true,
        explanation:
          'تحقيق القيمة يتطلب تبني المستخدمين للمخرج، وليس مجرد تسليم البرمجيات.',
        explanationEn:
          'Value realization depends on user adoption and change management, not technical go-live alone.',
      },
      {
        text: 'تحديث سجل المنافع والتنسيق مع مالك المنافع (Benefits Owner) لقياس المؤشرات الدورية وإطلاق تحسينات موجّهة.',
        textEn:
          'Collaborate with the Benefits Owner to track KPIs in the benefits register and launch targeted improvements.',
        isCorrect: true,
        explanation:
          'متابعة المنافع بعد الإطلاق عبر مالك المنافع يربط مخرجات المشروع بالأثر الاستراتيجي.',
        explanationEn:
          'Post-launch KPI tracking with the Benefits Owner ties deliverables to strategic business outcomes.',
      },
      {
        text: 'إغلاق ملف القيمة واعتبار المشروع ناجحاً بالكامل لأن الكود سُلّم في وقته.',
        textEn:
          'Close value tracking and declare full success since the code shipped on time.',
        isCorrect: false,
        explanation:
          'في PMBOK 8، المخرج بلا تبنٍ أو قيمة محققة لا يُعد نجاحاً كاملاً للأعمال.',
        explanationEn:
          'In PMBOK 8, an output without realized benefits fails to deliver strategic value.',
      },
      {
        text: 'حذف مؤشرات التبني من خطة تحقيق المنافع.',
        textEn: 'Remove adoption KPIs from the benefits realization plan.',
        isCorrect: false,
        explanation: 'إخفاء المؤشرات لا يصنع القيمة ولا يعالج ضعف الاستخدام.',
        explanationEn:
          'Deleting KPIs hides the problem instead of resolving poor adoption.',
      },
    ],
  },
  {
    domain: 3,
    difficulty: 'متوسط',
    questionType: 'matching',
    scenario:
      'يربط مكتب إدارة المشاريع (PMO) أداء المشروع ببيئة الأعمال من خلال أربع أدوات حوكمة استراتيجية.',
    scenarioEn:
      'The PMO connects project execution to the business environment using four strategic governance tools.',
    question: 'طابق كل أداة استراتيجية بالهدف الرئيسي الذي تحققه:',
    questionEn:
      'Match each strategic tool to its primary business-environment purpose:',
    matchingPairs: [
      {
        left: 'خطة تحقيق المنافع (Benefits Realization Plan)',
        leftEn: 'Benefits Realization Plan',
        right:
          'تحديد كيفية قياس القيمة والأثر المالي والتشغيلي بعد تسليم مخرجات المشروع.',
        rightEn:
          'Defines how financial and operational value will be measured and sustained post-handover.',
      },
      {
        left: 'الأهداف والنتائج الرئيسية (OKRs)',
        leftEn: 'Objectives & Key Results (OKRs)',
        right:
          'مواءمة أولويات المشروع مع أهداف المؤسسة عبر نتائج قابلة للقياس ربع سنوياً.',
        rightEn:
          'Aligns project outcomes with corporate goals via measurable quarterly results.',
      },
      {
        left: 'معايير الحوكمة البيئية والاجتماعية (ESG)',
        leftEn: 'ESG & Sustainability Criteria',
        right:
          'دمج خفض الانبعاثات وكفاءة الموارد والأثر المجتمعي في قرارات التصميم والمشتريات.',
        rightEn:
          'Embeds carbon reduction, resource efficiency, and social responsibility into design and procurement.',
      },
      {
        left: 'تقييم الامتثال التنظيمي (Compliance Assessment)',
        leftEn: 'Compliance Assessment',
        right:
          'التحقق من استيفاء القوانين والمعايير القطاعية والخصوصية قبل الإطلاق والتشغيل.',
        rightEn:
          'Verifies adherence to legal, industry, and data-privacy regulations before go-live.',
      },
    ],
    matchingExplanation:
      'بيئة الأعمال في PMP 2026 تربط التنفيذ بالامتثال التنظيمي، وتحقيق المنافع، ومواءمة OKRs، والاستدامة (ESG).',
    matchingExplanationEn:
      'PMP 2026 Business Environment links delivery to regulatory compliance, benefits realization, OKR alignment, and ESG sustainability.',
    options: [],
  },
  {
    domain: 3,
    difficulty: 'متوسط',
    questionType: 'matching',
    scenario:
      'تتفاوت هياكل مكاتب إدارة المشاريع (PMO) وإدارة التغيير التنظيمي بحسب ثقافة المؤسسة.',
    scenarioEn:
      'PMO structures and organizational change models vary depending on enterprise governance needs.',
    question: 'طابق كل نموذج حوكمة أو تغيير بالدور الدقيق الذي يؤديه:',
    questionEn: 'Match each governance or change model to its exact role:',
    matchingPairs: [
      {
        left: 'مكتب إدارة مشاريع داعم (Supportive PMO)',
        leftEn: 'Supportive PMO',
        right:
          'تقديم القوالب وأفضل الممارسات والتدريب كمستودع معرفة بدرجة تحكم منخفضة.',
        rightEn:
          'Provides templates, best practices, and training as a consultative repository with low control.',
      },
      {
        left: 'مكتب إدارة مشاريع ضابط (Controlling PMO)',
        leftEn: 'Controlling PMO',
        right:
          'إلزام الفرق بالامتثال لأطر العمل والحوكمة والتدقيق الدوري بدرجة تحكم متوسطة.',
        rightEn:
          'Requires compliance with frameworks, governance gates, and audits with moderate control.',
      },
      {
        left: 'مكتب إدارة مشاريع توجيهي (Directive PMO)',
        leftEn: 'Directive PMO',
        right:
          'تولي إدارة المشاريع مباشرة وتعيين مديري المشاريع التابعين له بدرجة تحكم عالية.',
        rightEn:
          'Directly manages projects and assigns PMs with high organizational control.',
      },
      {
        left: 'مكتب تسليم القيمة (Value Delivery Office)',
        leftEn: 'Value Delivery Office (VDO)',
        right:
          'تركيز الحوكمة المرنة على تمكين الفرق الرشيقة وتسريع تدفق القيمة للعميل.',
        rightEn:
          'Focuses adaptive governance on coaching agile teams and accelerating customer value flow.',
      },
    ],
    matchingExplanation:
      'يتدرج تحكم الـ PMO من داعم (منخفض) إلى ضابط (متوسط) إلى توجيهي (مرتفع)، بينما يركز VDO في PMBOK 8 على تدفق القيمة والرشاقة.',
    matchingExplanationEn:
      'PMO control scales from Supportive (low) to Controlling (moderate) to Directive (high), while PMBOK 8 VDO emphasizes agile value flow.',
    options: [],
  },
  {
    domain: 3,
    difficulty: 'صعب',
    scenario:
      'تقارن لجنة المحفظة بين مبادرتين استراتيجيتين بميزانية متاحة لمبادرة واحدة فقط:\n• المبادرة (أ): صافي القيمة الحالية NPV = 1.2M$ | الاسترداد = 18 شهراً | خفض انبعاثات ESG = +30%\n• المبادرة (ب): صافي القيمة الحالية NPV = 1.25M$ | الاسترداد = 34 شهراً | أثر ESG = 0% ومخاطر امتثال متوسطة',
    scenarioEn:
      'A portfolio committee compares two initiatives with budget for only one:\n• Initiative A: NPV = $1.20M | Payback = 18 months | ESG emissions cut = +30%\n• Initiative B: NPV = $1.25M | Payback = 34 months | ESG impact = 0% with medium compliance risk',
    question: 'أي مبادرة ترجحها معايير الاختيار المتوازن في بيئة أعمال 2026؟',
    questionEn:
      'Which initiative is favored under balanced 2026 business environment criteria?',
    options: [
      {
        text: 'المبادرة (أ) لأنها تحقق استرداداً أسرع (18 شهراً) وقيمة مالية متقاربة مع امتثال واستدامة (ESG) أعلى.',
        textEn:
          'Initiative A, because it delivers much faster payback (18 months), comparable NPV, and superior ESG/compliance alignment.',
        isCorrect: true,
        explanation:
          'الاختيار الاستراتيجي في 2026 يوازن بين NPV وسرعة استرداد رأس المال والمخاطر التنظيمية ومعايير ESG، لا رقم NPV المعزول بفارق طفيف.',
        explanationEn:
          '2026 portfolio selection balances NPV, payback speed, compliance risk, and ESG value rather than chasing a tiny NPV edge alone.',
      },
      {
        text: 'المبادرة (ب) تلقائياً لأن NPV أعلى بـ 50 ألف دولار فقط.',
        textEn: 'Initiative B automatically because its NPV is $50k higher.',
        isCorrect: false,
        explanation:
          'التركيز على فارق طفيف في NPV مع تجاهل طول الاسترداد ومخاطر الامتثال يخلّ بتقييم القيمة الشامل.',
        explanationEn:
          'Focusing solely on a marginal NPV difference while ignoring payback and compliance risk is flawed.',
      },
      {
        text: 'تنفيذ المبادرتين معاً بنصف الميزانية لكل منهما دون موافقة.',
        textEn:
          'Execute both initiatives with half budgets without authorization.',
        isCorrect: false,
        explanation: 'تجزئة الميزانية دون اعتماد تعرض المشروعين للفشل.',
        explanationEn:
          'Splitting budgets without authorization jeopardizes both initiatives.',
      },
      {
        text: 'تأجيل القرار حتى تنتهي السنة المالية دون تحليل.',
        textEn: 'Defer the decision until next fiscal year without analysis.',
        isCorrect: false,
        explanation: 'التأجيل غير المبرر يضيع فرصة القيمة الاستراتيجية.',
        explanationEn:
          'Unjustified delay forfeits strategic value realization.',
      },
    ],
  },
  {
    domain: 3,
    difficulty: 'متوسط',
    scenario:
      'أصدرت الهيئة المنظمة للقطاع تعديلاً إلزامياً على معايير أمن البيانات يبدأ تطبيقه قبل شهرين من موعد إطلاق المشروع، ولم يكن مشمولاً في النطاق الأصلي.',
    scenarioEn:
      'The industry regulator issues a mandatory data-security update taking effect two months before your planned go-live, outside the original scope.',
    question: 'ما التصرف الصحيح لمدير المشروع فوراً؟',
    questionEn: 'What should the project manager do immediately?',
    options: [
      {
        text: 'تقييم أثر المتطلب التنظيمي على النطاق والجدول والتكلفة وتقديم طلب تغيير عاجل للراعي/CCB لضمان الامتثال.',
        textEn:
          'Assess the regulatory impact on scope, schedule, and cost and submit an urgent change request to the sponsor/CCB to ensure compliance.',
        isCorrect: true,
        explanation:
          'الامتثال التنظيمي الإلزامي غير قابل للتفاوض؛ يجب تقييم أثره وإدراجه رسمياً عبر مسار التغيير.',
        explanationEn:
          'Mandatory regulatory compliance is non-negotiable and must be formally assessed and baselined via change control.',
      },
      {
        text: 'إطلاق المشروع في موعده أولاً ثم معالجة الامتثال في تحديث لاحق بعد الإطلاق.',
        textEn:
          'Launch on schedule first and handle regulatory compliance in a post-launch patch.',
        isCorrect: false,
        explanation:
          'إطلاق منتج غير ممتثل لقانون سارٍ يعرض المؤسسة لغرامات وإيقاف قانوني.',
        explanationEn:
          'Launching a non-compliant system exposes the organization to legal penalties and shutdown.',
      },
      {
        text: 'تجاهل التعديل لأنه لم يكن موجوداً وقت توقيع ميثاق المشروع.',
        textEn:
          'Ignore the regulation because it did not exist when the charter was signed.',
        isCorrect: false,
        explanation:
          'التغيرات التشريعية الخارجية تُلزم المشروع بتحديث خط الأساس.',
        explanationEn:
          'External regulatory changes supersede initial charter assumptions.',
      },
      {
        text: 'تأجيل جميع مهام الفريق دون إبلاغ الراعي.',
        textEn: 'Halt all team tasks without informing the sponsor.',
        isCorrect: false,
        explanation:
          'التوقف دون تحليل الأثر والتواصل مع الحوكمة يعطل المشروع بلا مبرر.',
        explanationEn:
          'Halting work without impact analysis and governance communication creates avoidable disruption.',
      },
    ],
  },
];
