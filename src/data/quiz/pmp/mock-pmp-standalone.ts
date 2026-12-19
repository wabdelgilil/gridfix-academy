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
];
