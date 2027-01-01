import type { QuizBank } from '../types';

export const quizCmrp42: QuizBank = {
  id: 'quiz-cmrp-4-2',
  questions: [
    {
      scenario:
        'تلقى المخطط في صباح الثلاثاء طلبين في وقت واحد: اتصال غاضب من مدير إداري يطالب بإصلاح تبريد مكتبه التجميلي (ECR = 2، WCR = 3)، وبلاغ من فريق المراقبة المشروطة عن صيانة حتمية لطلمبة مياه التغذية للغلاية الرئيسية (ECR = 9، WCR = 9) التي لا يوجد لها بديل.',
      scenarioEn:
        'On Tuesday morning, the planner receives two requests simultaneously: an angry call from an office director demanding cosmetic cooling repairs for his office (ECR = 2, WCR = 3), and a CBM alert calling for mandatory work on the main boiler feedwater pump (ECR = 9, WCR = 9) with no installed spare.',
      question:
        'وفق منظومة RIME الموضوعية، كيف يجب ترتيب الأولويتين وحماية موارد الورشة؟',
      questionEn:
        'Under the objective RIME framework, how should these two requests be prioritized to protect shop resources?',
      difficulty: 'سهل',
      options: [
        {
          text: 'طلمبة الغلاية تتصدر الأولوية بدرجة RIME = 81 (فئة P1)، بينما يُصنَّف تكييف المكتب عند RIME = 6 (فئة P4) ويُؤجل إلى نافذة فائض العمالة.',
          textEn:
            'The boiler pump leads at RIME = 81 (P1), while the office AC scores RIME = 6 (P4) and is deferred to slack capacity.',
          isCorrect: true,
          explanation:
            'تُحسب الدرجة بضرب حرجية الأصل في فئة العمل: 9 × 9 = 81 مقابل 2 × 3 = 6. هذه الفجوة الرقمية تنهي الجدل الشخصي وتمنع متلازمة الصوت الأعلى من سرقة ساعات الفنيين من الأصول الحرجة.',
          explanationEn:
            'RIME multiplies asset criticality by work class: 9 × 9 = 81 versus 2 × 3 = 6. The objective gap depersonalizes the decision and prevents loudest-voice syndrome from draining craft hours away from critical assets.',
        },
        {
          text: 'إرسال الفنيين إلى المكتب الإداري أولاً لاحتواء التوتر الوظيفي ثم العودة لطلمبة الغلاية لاحقاً.',
          textEn:
            'Dispatch technicians to the office first to defuse political tension, then return to the boiler pump later.',
          isCorrect: false,
          explanation:
            'هذا السلوك يجسد متلازمة الصوت الأعلى حرفياً؛ إذ يعرّض أصلًا حرجًا للتوقف الكامل مقابل راحة إدارية منخفضة الأثر.',
          explanationEn:
            'This is textbook loudest-voice syndrome, exposing a critical single-point asset to stoppage for a low-impact comfort item.',
        },
        {
          text: 'تقسيم الفريق بالتساوي لإنجاز الطلبين معاً في نفس الساعة دون تقييم الدرجة.',
          textEn:
            'Split the crew evenly to tackle both jobs simultaneously without scoring them.',
          isCorrect: false,
          explanation:
            'تشتيت الطاقم على مهمة P4 أثناء وجود خطر P1 يرفع زمن التوقف الحرج ويهدر الكفاءة التخطيطية.',
          explanationEn:
            'Splitting a crew onto a P4 job during a P1 risk extends critical exposure and destroys schedule discipline.',
        },
        {
          text: 'رفع درجة WCR لمكيف المكتب إلى 10 لإدخاله في فئة الطوارئ وإرضاء جميع الأطراف.',
          textEn:
            'Inflate the office AC WCR to 10 so both jobs qualify as emergencies.',
          isCorrect: false,
          explanation:
            'التلاعب برموز الأولوية يفسد بيانات CMMS ومؤشر نسبة الطوارئ ويدمر مصداقية نظام الفرز بأكمله.',
          explanationEn:
            'Inflating priority codes corrupts CMMS KPIs, distorts the emergency percentage, and destroys screening credibility.',
        },
      ],
    },
    {
      scenario:
        'في مصنع للأدوية، وصلت 50 تذكرة طلب عمل (WR) صباح اليوم إلى صندوق الوارد في نظام CMMS، منها 14 طلباً تجميلياً غير مجدٍ، و11 بلاغاً مكرراً لنفس التسريب، و13 ملاحظة بسيطة تقل عن 30 دقيقة، و12 عطلاً حقيقياً يحتاج تخطيطاً وقطع غيار.',
      scenarioEn:
        'At a pharmaceutical plant, 50 incoming work requests (WR) land in the CMMS inbox this morning: 14 non-value cosmetic wishes, 11 duplicate alerts for the same leak, 13 quick fixes under 30 minutes, and 12 genuine defects requiring planning and spare parts.',
      question:
        'ما الممارسة القياسية في اجتماع حراسة البوابة اليومي (15 دقيقة) للتعامل مع هذه الطلبات؟',
      questionEn:
        'What is the standard practice during the 15-minute daily gatekeeper meeting to handle these requests?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تصفية الطلبات إلى أربعة مسارات: رفض غير المجدي مع توثيق السبب، دمج المكرر في الأمر الأصلي، تحويل البسيط للتشغيل الذاتي أو الأعمال الصغيرة، واعتماد الـ 12 فقط كأوامر شغل رسمية (WO) للتخطيط.',
          textEn:
            'Sort them into four trays: reject non-value items with documented reasons, merge duplicates into the parent WO, route quick fixes to operator care or minor works, and authorize only the 12 as formal WOs for planning.',
          isCorrect: true,
          explanation:
            'حراسة البوابة الصارمة تحمي المخطط من الغرق في الضوضاء وتمنع ازدواج صرف قطع الغيار، فيركز المخطط كامل طاقته على الـ 12 أمراً حقيقياً فقط.',
          explanationEn:
            'Disciplined gatekeeping shields planners from inbox noise and stops double parts issues, concentrating planning bandwidth exclusively on the 12 real work orders.',
        },
        {
          text: 'تحويل جميع الطلبات الخمسين فوراً إلى أوامر شغل رسمية وإلزام المخطط بإعداد حزمة عمل كاملة لكل طلب.',
          textEn:
            'Convert all 50 requests immediately into formal WOs and require full planned job packages for every item.',
          isCorrect: false,
          explanation:
            'تحويل الضوضاء إلى أوامر رسمية يخنق قسم التخطيط ويضخم التراكم الوهمي (Phantom Backlog).',
          explanationEn:
            'Converting raw noise into formal WOs chokes the planning office and inflates phantom backlog.',
        },
        {
          text: 'حذف البلاغات المكررة والطلبات المرفوضة بصمت دون إبلاغ أصحابها لتقليل حجم الاجتماعات.',
          textEn:
            'Silently delete duplicates and rejected requests without notifying requesters to shorten meetings.',
          isCorrect: false,
          explanation:
            'الإغلاق الصامت يفقد التشغيل الثقة في نظام CMMS ويدفع المشغلين إلى الاتصالات الشفهية والالتفاف على النظام.',
          explanationEn:
            'Silent deletion erodes Operations trust in the CMMS and drives requesters back to verbal workarounds.',
        },
        {
          text: 'إيقاف قبول طلبات العمل الجديدة طوال الأسبوع حتى ينتهي الفريق من الطلبات السابقة.',
          textEn:
            'Freeze intake of all new work requests for the week until prior tickets are cleared.',
          isCorrect: false,
          explanation:
            'تجميد الإبلاغ لا يمنع حدوث الأعطال؛ بل يخفي المخاطر الحرجة عن غرفة التخطيط.',
          explanationEn:
            'Blocking work reporting never prevents defects; it simply blinds the planning desk to emerging risks.',
        },
      ],
    },
    {
      scenario:
        'الجدول الأسبوعي مجمَّد (Frozen Schedule) بنسبة 100% من ساعات الفريق الصافية ليوم الأحد حتى الخميس. ظهر يوم الثلاثاء وصل بلاغان: تسريب بخار حار يهدد سلامة الممر (RIME = 95)، وترشيح زيت تجميلي بسيط على غطاء وحدة ثانوية لا يؤثر على التشغيل (RIME = 8).',
      scenarioEn:
        'The weekly schedule is frozen at 100% of net available crew hours from Sunday through Thursday. On Tuesday afternoon two alerts arrive: a hot steam leak threatening a walkway (RIME = 95), and a cosmetic oil seep on a secondary unit guard with zero operational impact (RIME = 8).',
      question:
        'أي الإجراءين يجيزه ميثاق كسر الجدول الأسبوعي (Schedule Break-In Governance)؟',
      questionEn:
        'Which action is authorized under weekly schedule break-in governance?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'يُسمح لتسريب البخار (RIME = 95) بكسر الجدول فوراً بموافقة موثقة مع ترحيل مهمة مجدولة أقل أولوية، بينما يُحوَّل الترشيح التجميلي (RIME = 8) إلى تراكم الأسبوع القادم.',
          textEn:
            'The steam leak (RIME = 95) breaks the frozen schedule immediately with documented sign-off while displacing a lower-priority task; the cosmetic seep (RIME = 8) routes to next week’s backlog.',
          isCorrect: true,
          explanation:
            'كسر الجدول الأسبوعي محصور في حالات الطوارئ الحقيقية (خطر سلامة/بيئة أو توقف خط إنتاج خانق) ويجب توثيقه وإعلان المهمة المُزاحة لحساب التزام الجدول بدقة.',
          explanationEn:
            'Schedule break-ins are strictly reserved for genuine emergencies (safety/environmental hazards or bottleneck stoppages) and must document the displaced task to keep schedule compliance honest.',
        },
        {
          text: 'إدخال البلاغين معاً في جدول الثلاثاء لأن الفريق موجود بالفعل في المصنع.',
          textEn:
            'Insert both tickets into Tuesday’s schedule since the crew is already on site.',
          isCorrect: false,
          explanation:
            'إدخال مهمة P4 بلا مبرر يمزق خطة الأسبوع ويدمر كفاءة العمل المخطط.',
          explanationEn:
            'Inserting an unjustified P4 ticket shatters the frozen plan and destroys planned-work efficiency.',
        },
        {
          text: 'رفض كسر الجدول حتى لتسريب البخار لأن الحفاظ على نسبة الالتزام بالجدول 100% هو الأولوية الوحيدة.',
          textEn:
            'Refuse to break the schedule even for the steam leak because achieving 100% schedule compliance is the only goal.',
          isCorrect: false,
          explanation:
            'الالتزام بالجدول وسيلة لحماية الموثوقية لا غاية فوق سلامة الأرواح؛ أخطار السلامة تكسر أي جدول فوراً.',
          explanationEn:
            'Schedule compliance serves reliability, never overriding human safety; imminent hazards always break the schedule.',
        },
        {
          text: 'ترك القرار للفني الميداني دون إبلاغ المجدول أو مشرف الإنتاج.',
          textEn:
            'Leave the break-in choice to the field technician without alerting the scheduler or Operations.',
          isCorrect: false,
          explanation:
            'العمل غير الموثق يفسد التزام الجدول وحوكمة المخاطر بين الصيانة والإنتاج.',
          explanationEn:
            'Unrecorded breaks corrupt schedule compliance tracking and dismantle Maintenance–Operations alignment.',
        },
      ],
    },
    {
      scenario:
        'في مصنع تعبئة، يبلغ إجمالي ساعات الأعمال الجاهزة والمخططة (Ready Backlog) 1,280 ساعة عمل. يضم الفريق 10 فنيين، ومتوسط الساعات الصافية المتاحة للتخطيط لكل فني أسبوعياً بعد خصم الإجازات والاجتماعات والطوارئ هو 32 ساعة.',
      scenarioEn:
        'A bottling plant carries 1,280 hours of fully planned, ready-to-schedule backlog. The crew has 10 technicians, and net available schedulable hours per technician per week (after leave, meetings, and reactive allowance) is 32 hours.',
      question:
        'كم يبلغ حجم التراكم بالأسابيع (Crew-Weeks Backlog)، وكيف يُقيَّم مقارنة بالمعيار العالمي؟',
      questionEn:
        'What is the ready backlog in crew-weeks, and how does it compare to the world-class benchmark?',
      difficulty: 'متوسط',
      options: [
        {
          text: '4.0 أسابيع عمالة — ويقع داخل النطاق العالمي المثالي (2 إلى 4 أسابيع، وبحد أعلى مقبول 6 أسابيع).',
          textEn:
            '4.0 crew-weeks — right inside the world-class target band (2–4 weeks, acceptable upper margin up to 6 weeks).',
          isCorrect: true,
          explanation:
            'الطاقة الأسبوعية الصافية = 10 × 32 = 320 ساعة/أسبوع. التراكم بالأسابيع = 1,280 ÷ 320 = 4.0 أسابيع. هذا المستوى يمنح المجدول مرونة كاملة دون اختناق.',
          explanationEn:
            'Net weekly capacity = 10 × 32 = 320 hrs/wk. Backlog = 1,280 ÷ 320 = 4.0 crew-weeks. That level provides scheduling flexibility without starving or drowning the crew.',
        },
        {
          text: '3.2 أسابيع عمالة باستخدام 40 ساعة خام لكل فني، وهو غير مقبول لأن التراكم يجب أن يكون صفراً.',
          textEn:
            '3.2 crew-weeks using 40 gross hours per tech, which is unacceptable because backlog should be zero.',
          isCorrect: false,
          explanation:
            'أولاً يُقاس التراكم بالصافي القابل للجدولة لا بالخام، وثانياً التراكم الصفري علامة ضعف في التخطيط أو نقص تسجيل العمل.',
          explanationEn:
            'Backlog must use net schedulable hours, not gross payroll hours, and zero backlog signals planning failure or unlogged work.',
        },
        {
          text: '12.8 أسبوعاً — مما يعني ضرورة فصل نصف الفريق فوراً.',
          textEn:
            '12.8 crew-weeks — proving half the crew must be laid off immediately.',
          isCorrect: false,
          explanation:
            'هذه النتيجة ناتجة عن قسمة الساعات على عدد الفنيين فقط (1,280 ÷ 10) وإهمال الساعات الصافية لكل فني أسبوعياً.',
          explanationEn:
            'This arithmetic error divides ready hours only by headcount (1,280 ÷ 10) and ignores net hours per technician per week.',
        },
        {
          text: '1.0 أسبوع فقط — ويستدعي البحث عن عمل إضافي لتعويض الفراغ.',
          textEn:
            'Only 1.0 crew-week — requiring immediate overtime search to fill empty bays.',
          isCorrect: false,
          explanation: 'الحساب الصحيح يعطي 4.0 أسابيع وليس أسبوعاً واحداً.',
          explanationEn: 'The correct ratio is 4.0 crew-weeks, not 1.0 week.',
        },
      ],
    },
    {
      scenario:
        'تفاخر أحد مديري الصيانة في الاجتماع الشهري بأن حجم التراكم (Ready Backlog) في مصنعه انخفض إلى 0.4 أسبوع فقط، وأعلن أن ذلك دليل على أن الورشة «خالية من المتأخرات وتعمل بكفاءة 100%».',
      scenarioEn:
        'During a monthly review, a maintenance manager boasts that ready backlog dropped to just 0.4 crew-weeks, claiming it proves the shop is “backlog-free and operating at 100% efficiency.”',
      question:
        'ما التشخيص الهندسي الدقيق وفق معايير SMRP وNyman & Levitt لهذا الرقم؟',
      questionEn:
        'What is the accurate diagnostic per SMRP and Nyman & Levitt benchmarks?',
      difficulty: 'صعب',
      options: [
        {
          text: 'إنذار خطر حقيقي: التراكم دون أسبوعين يعني فائض عمالة (عاطلة أو تعمل بكفاءة منخفضة)، أو غياب فحص وتخطيط مسبق، أو تنفيذ أعمال كثيرة خارج نظام CMMS.',
          textEn:
            'A serious warning flag: backlog below 2 crew-weeks signals overstaffing/idle capacity, weak planning pipeline, or widespread unlogged work executed outside CMMS.',
          isCorrect: true,
          explanation:
            'الصيانة المخططة تحتاج مخزوناً جاهزاً (Buffer) بين 2 و4 أسابيع (حتى 6 أسابيع). عند هبوطه إلى 0.4 أسبوع يعمل المجدول يداً بيد بلا رؤية مستقبلية وقد يتضاعف الوقت الضائع للفنيين.',
          explanationEn:
            'Planned maintenance requires a ready buffer of 2–4 crew-weeks (up to 6). At 0.4 weeks the scheduler has no look-ahead buffer, exposing the crew to idle gaps and invisible off-system work.',
        },
        {
          text: 'الرقم مثالي ويجب تعميم التجربة على جميع مصانع الشركة.',
          textEn:
            'The figure is ideal and should be replicated across all company plants.',
          isCorrect: false,
          explanation:
            'هذا أشهر فخ مفاهيمي في امتحان CMRP؛ الخلط بين «التراكم المتأخر الخطير» و«التراكم المخطط الجاهز الصحي».',
          explanationEn:
            'This is a classic CMRP exam trap: confusing overdue delinquent jobs with healthy ready-to-schedule backlog.',
        },
        {
          text: 'الرقم يشير إلى حاجة المصنع لتعيين 30% فنيين إضافيين فوراً.',
          textEn:
            'The figure proves the plant immediately needs 30% more technicians.',
          isCorrect: false,
          explanation:
            'العكس هو الصحيح: انخفاض التراكم دون أسبوعين يشير إلى فائض عمالة أو ضعف رصد الأعطال، لا نقص عمالة.',
          explanationEn:
            'The opposite is true: sub-2-week backlog points to excess labor capacity or unlogged defects, not a staffing shortage.',
        },
        {
          text: 'يكفي رفع ساعات العمل الإضافي في عطلة نهاية الأسبوع لإرجاع التراكم إلى الصفر.',
          textEn:
            'Simply add weekend overtime to drive the backlog all the way to zero.',
          isCorrect: false,
          explanation:
            'صفر تراكم غير مرغوب فيه أصلاً؛ والعمل الإضافي هنا يهدر الميزانية بلا عائد.',
          explanationEn:
            'Zero backlog is undesirable in the first place, and adding overtime destroys budget without benefit.',
        },
      ],
    },
    {
      scenario:
        'استخدم أحد المصانع لائحة قديمة تمنح مروحة سحب الحرارة داخل غرفة الخوادم الرئيسية (Server Room) درجة حرجية ECR = 2 بحجة أن سعرها منخفض ولا تتصل مباشرة بخط التعبئة. حدث عطل بالمروحة فارتفعت الحرارة وتوقفت شبكة الإنتاج وأنظمة الفوترة 6 ساعات كاملة.',
      scenarioEn:
        'A plant used an outdated sheet assigning the main Server Room exhaust fan an ECR of 2 because its purchase price is low and it is not physically bolted to the bottling line. The fan failed, heat spiked, and the plant network plus billing systems crashed for 6 full hours.',
      question:
        'ما الخطأ المنهجي في تقييم حرجية الأصل (ECR) وما التصحيح الواجب في مصفوفة RIME؟',
      questionEn:
        'What methodological flaw occurred in scoring ECR, and how must the RIME matrix be corrected?',
      difficulty: 'صعب',
      options: [
        {
          text: 'الخطأ هو ربط الحرجية بسعر المعدة أو حجمها بدل أثر عطلها؛ يجب رفع ECR لمروحة غرفة الخوادم لتعكس توقف الشبكة والعمليات الحيوية بالكامل (ECR 8–9).',
          textEn:
            'The flaw was scoring criticality by asset price or size instead of consequence of failure; the server-room fan ECR must be raised (8–9) to reflect full network and operations impact.',
          isCorrect: true,
          explanation:
            'قواعد الحرجية المعتمدة في SMRP وRIME تقيس عواقب التوقف (السلامة، البيئة، الإنتاج، والعمليات الحرجة)، لا قيمة شراء المكون ولا موقعه الفيزيائي.',
          explanationEn:
            'SMRP and RIME criticality rules measure consequence of failure (safety, environment, throughput, and critical operations), never purchase price or physical size.',
        },
        {
          text: 'التصحيح هو إبقاء ECR = 2 ورفع WCR دائماً إلى 10 لجميع مراوح المصنع.',
          textEn:
            'Keep ECR = 2 and permanently force WCR = 10 for every fan in the facility.',
          isCorrect: false,
          explanation:
            'تضخيم WCR لكل المراوح يشوه الأولويات ويساوي بين مروحة حمام إداري ومروحة غرفة خوادم.',
          explanationEn:
            'Inflating WCR for every fan distorts priorities by equating a restroom exhaust fan with a critical server-room unit.',
        },
        {
          text: 'إخراج غرفة الخوادم من نظام CMMS نهائياً لأنها تتبع قسم تقنية المعلومات.',
          textEn:
            'Remove the server room from CMMS completely because IT owns the servers.',
          isCorrect: false,
          explanation:
            'أنظمة التكييف والتهوية والطاقة المساندة تقع ضمن مسؤولية الصيانة والمرافق ويجب ربطها بوضوح في سجل الأصول.',
          explanationEn:
            'Cooling, exhaust, and backup power systems belong inside the maintenance asset register with clear criticality ratings.',
        },
        {
          text: 'لا يوجد أي خطأ في التقييم؛ فتوقف الأنظمة الإلكترونية خارج نطاق حرجية الأصول.',
          textEn:
            'No scoring error occurred because IT downtime sits outside asset criticality scope.',
          isCorrect: false,
          explanation:
            'في المصانع الحديثة، توقف أنظمة التحكم والفوترة وMES يوقف الإنتاج والمبيعات مثل توقف خط ميكانيكي تماماً.',
          explanationEn:
            'In modern plants, ERP/MES and network outages halt production and shipments just as directly as mechanical breakdowns.',
        },
      ],
    },
  ],
};
