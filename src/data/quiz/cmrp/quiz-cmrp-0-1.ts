import type { QuizBank } from '../types';

export const quizCmrp01: QuizBank = {
  id: 'quiz-cmrp-0-1',
  questions: [
    {
      scenario:
        'فريق صيانة يستجيب بسرعة فائقة لإصلاح طلمبة تغذية تتعطل كل شهر، ويعيد تشغيلها في ساعتين كل مرة، بينما يرى مهندس الموثوقية أن استمرار توقفها شهرياً يمثل خسارة غير مقبولة.',
      scenarioEn:
        'A maintenance crew quickly repairs a feed pump that fails every single month, restoring operation in two hours each time, while the reliability engineer argues that monthly stops are unacceptable.',
      question:
        'ما الفرق الجوهري بين دور الصيانة ودور الموثوقية في هذا الموقف؟',
      questionEn:
        'What is the core difference between maintenance and reliability in this scenario?',
      difficulty: 'سهل',
      options: [
        {
          text: 'الصيانة تركز على إعادة المعدة للعمل بعد العطل، بينما الموثوقية تركز على منع العطل نفسه من التكرار.',
          textEn:
            'Maintenance restores the asset after failure; reliability removes the root cause so the failure stops recurring.',
          isCorrect: true,
          explanation:
            'هذا هو الجوهر: سرعة الإصلاح تعكس كفاءة الاستجابة التفاعلية، أما الموثوقية فتقضي على السبب الجذري ليختفي العطل المتكرر.',
          explanationEn:
            'Fast repair reflects reactive responsiveness, whereas reliability eliminates failure causes so breakdowns do not repeat.',
        },
        {
          text: 'الصيانة مخصصة للمعدات الكهربائية فقط والموثوقية للمعدات الميكانيكية فقط.',
          textEn:
            'Maintenance covers electrical equipment only while reliability covers mechanical equipment only.',
          isCorrect: false,
          explanation:
            'التخصصان يشملان جميع الأصول الكهربائية والميكانيكية وأجهزة القياس والتحكم معاً.',
          explanationEn:
            'Both disciplines apply across all electrical, mechanical, and instrumentation assets.',
        },
        {
          text: 'لا يوجد أي فرق بينهما؛ فهما اسمان مترادفان تماماً لنفس الوظيفة.',
          textEn: 'There is no difference; they are exact synonyms.',
          isCorrect: false,
          explanation:
            'المصانع الناجحة تدمج الاثنين معاً، لكن لكل دور هدفاً مختلفاً: الإصلاح مقابل المنع.',
          explanationEn:
            'World-class plants build both, yet their targets differ: restoring function versus preventing loss.',
        },
      ],
    },
    {
      scenario:
        'يسأل مدير مصنع جديد: «ما الفائدة الحقيقية لنظام CMMS طالما أن الفنيين يتواصلون عبر الهاتف ويصلحون الأعطال بسرعة؟»',
      scenarioEn:
        'A new plant manager asks: "Why do we need a CMMS if technicians coordinate by phone and fix breakdowns fast?"',
      question: 'ما التشبيه والأهمية الأدق لنظام CMMS داخل المصنع؟',
      questionEn:
        'Which analogy and role best describe a CMMS in an industrial plant?',
      difficulty: 'سهل',
      options: [
        {
          text: 'هو برنامج لتصميم الرسومات الهندسية ثلاثية الأبعاد للمصانع فقط.',
          textEn: 'It is strictly 3D CAD drafting software.',
          isCorrect: false,
          explanation:
            'الرسومات الهندسية تُنفَّذ ببرامج CAD، بينما يدير CMMS أوامر الشغل وتاريخ الأصول والتكاليف.',
          explanationEn:
            'CAD tools handle engineering drawings; CMMS tracks work orders, history, and lifecycle costs.',
        },
        {
          text: 'هو الملف الطبي الإلكتروني لكل معدة؛ يوثّق الأعطال وقطع الغيار والتكاليف لتمكين القرار الهندسي بالأرقام.',
          textEn:
            'It is the electronic medical record for every machine, logging faults, parts, and costs to support data-driven decisions.',
          isCorrect: true,
          explanation:
            'بدون تاريخ موثّق داخل CMMS تتبخر ذاكرة المصنع ويستحيل حساب مؤشرات الموثوقية أو معرفة أكثر المعدات استنزافاً للميزانية.',
          explanationEn:
            'Without CMMS records, institutional memory disappears and reliability metrics or cost tracking become impossible.',
        },
        {
          text: 'هو مجرد نظام حضور وانصراف للموظفين ولا علاقة له بالمعدات.',
          textEn:
            'It is only an employee attendance clock unrelated to assets.',
          isCorrect: false,
          explanation:
            'الحضور والانصراف يتبع الموارد البشرية، أما CMMS فهو العمود الفقري التشغيلي لإدارة الصيانة.',
          explanationEn:
            'Attendance belongs to HR; CMMS is the operational backbone of maintenance management.',
        },
      ],
    },
    {
      scenario:
        'في وردية مسائية، لاحظ فني اهتزازاً خفيفاً في مروحة تبريد فأبلغ المشغّل، وأُجري الإصلاح سريعاً دون فتح أمر شغل داخل نظام CMMS.',
      scenarioEn:
        'During a night shift, a technician heard slight vibration on a cooling fan, adjusted it on the spot, and never logged a Work Order in the CMMS.',
      question:
        'لماذا يُعد تنفيذ الأعمال «خارج أمر الشغل» مشكلة خطيرة في منهج CMRP؟',
      questionEn:
        'Why is performing unlogged work outside a Work Order a serious flaw in CMRP?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'لأن العطل وساعات العمل وتكلفة القطع تختفي من السجل، فتبدو المعدة سليمة ظاهرياً رغم تكرار مشاكلها.',
          textEn:
            'Because the failure, labor hours, and parts vanish from asset history, making a chronic bad actor look healthy on paper.',
          isCorrect: true,
          explanation:
            'القاعدة الذهبية في إدارة العمل: العمل غير المسجل بأمر شغل كأنه لم يحدث، فيضيع التحليل الجذري وتُشوَّه ميزانية المصنع.',
          explanationEn:
            'The golden rule of Work Management: unlogged work never happened in the data, blinding root cause analysis and budgeting.',
        },
        {
          text: 'لأن الفنيين يُمنَعون تماماً من استخدام أدوات الفحص في الوردية المسائية.',
          textEn:
            'Because technicians are banned from inspecting equipment during night shifts.',
          isCorrect: false,
          explanation:
            'الفحص المبكر مرحّب به في كل وردية؛ المشكلة هي غياب التوثيق لا توقيت الفحص.',
          explanationEn:
            'Early detection is encouraged on every shift; the flaw is skipping documentation, not inspecting at night.',
        },
        {
          text: 'لأن أمر الشغل يُستخدَم للمشاريع الجديدة الكبرى فقط ولا يُفتح للإصلاحات الصغيرة.',
          textEn:
            'Because Work Orders are reserved strictly for major capital projects, never small repairs.',
          isCorrect: false,
          explanation:
            'كل مهمة صيانة تستهلك وقتاً أو قطعاً — ولو صغيرة — تستحق تسجيلاً لتراكم بيانات الموثوقية.',
          explanationEn:
            'Every maintenance task consuming labor or parts deserves logging to build accurate reliability history.',
        },
      ],
    },
    {
      scenario:
        'مصنع أغذية ينفق 70% من ساعات الصيانة والعمل الإضافي على إصلاحات طارئة بعد توقف خطوط الإنتاج ليلاً دون تخطيط أو مراقبة مبكرة.',
      scenarioEn:
        'A food plant spends 70% of its maintenance hours and overtime on emergency repairs after night-shift line stops without planning or condition monitoring.',
      question: 'كيف يُصنَّف أسلوب العمل في هذا المصنع وفق منهج CMRP؟',
      questionEn: 'How does the CMRP framework classify this operating style?',
      difficulty: 'سهل',
      options: [
        {
          text: 'صيانة استباقية عالمية المستوى (World-Class Proactive).',
          textEn: 'World-class proactive maintenance.',
          isCorrect: false,
          explanation:
            'المنشآت الاستباقية تخطط لأكثر من 80% من عملها وتُبقي الطوارئ أقل من 20%.',
          explanationEn:
            'Proactive plants plan over 80% of their work and hold emergencies below 20%.',
        },
        {
          text: 'صيانة تفاعلية (Reactive Firefighting) مرتفعة التكلفة والمخاطر.',
          textEn: 'Reactive firefighting with inflated cost and safety risk.',
          isCorrect: true,
          explanation:
            'انتظار العطل ثم الإصلاح العاجل يضاعف تكلفة العمل الإضافي وقطع الغيار السريعة ويرفع مخاطر إصابات السلامة.',
          explanationEn:
            'Waiting for breakdowns drives up overtime, rush freight, and safety exposure.',
        },
        {
          text: 'تشغيل مدروس حتى العطل (Deliberate Run-to-Failure).',
          textEn: 'Deliberate Run-to-Failure strategy.',
          isCorrect: false,
          explanation:
            'التشغيل المدروس حتى العطل لا يُطبَّق على خطوط الإنتاج الحرجة، بل على معدات غير حرجة فقط.',
          explanationEn:
            'Deliberate RTF is strictly reserved for non-critical assets, never production-stopping lines.',
        },
      ],
    },
    {
      scenario:
        'يستعد مهندس صيانة لامتحان CMRP ويحاول تحديد الأولوية الأولى للمذاكرة بناءً على أوزان ركائز SMRP الرسمية في الـ 110 أسئلة.',
      scenarioEn:
        'A maintenance engineer preparing for CMRP wants to prioritize study time using the official SMRP weights across the 110 exam questions.',
      question:
        'أي ثنائي من ركائز SMRP يمثّل معاً أكثر من نصف أسئلة امتحان CMRP؟',
      questionEn:
        'Which pair of SMRP pillars together accounts for more than half of the CMRP exam?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'موثوقية المعدات (33 سؤالاً · 30%) وإدارة العمل (25 سؤالاً · 23%) = 58 من 110 أسئلة.',
          textEn:
            'Equipment Reliability (33 Qs · 30%) and Work Management (25 Qs · 23%) = 58 of 110 questions.',
          isCorrect: true,
          explanation:
            'هاتان الركيزتان تشكلان معاً نحو 53% من الامتحان، تليهما الأعمال والإدارة (22)، ثم موثوقية العمليات (16)، ثم التنظيم والقيادة (14).',
          explanationEn:
            'Together they represent ~53% of the exam, followed by Business & Management (22), Process Reliability (16), and Org & Leadership (14).',
        },
        {
          text: 'التنظيم والقيادة (14 سؤالاً) وموثوقية العمليات (16 سؤالاً).',
          textEn:
            'Organization & Leadership (14 Qs) and Process Reliability (16 Qs).',
          isCorrect: false,
          explanation:
            'مجموعهما 30 سؤالاً فقط (27%)، وهما مهمان لكنهما لا يمثلان نصف الامتحان.',
          explanationEn:
            'Together they account for 30 questions (27%), important but far under half the exam.',
        },
        {
          text: 'الأوزان متساوية تماماً: 22 سؤالاً لكل ركيزة من الركائز الخمس.',
          textEn: 'Weights are strictly equal: 22 questions per pillar.',
          isCorrect: false,
          explanation:
            '22 سؤالاً هو وزن ركيزة الأعمال والإدارة (P1) وحدها، لا جميع الركائز.',
          explanationEn:
            '22 questions is the weight of Business & Management (P1) alone, not all five pillars.',
        },
      ],
    },
    {
      scenario:
        'مهندس مبتدئ يشعر بالارتباك أمام مصطلحات مثل CBM وRCM وFMEA وOEE، ويعتقد أنه مضطر لتطبيق الصيانة الوقائية بالزمن (PM) على كل معدة بنفس القالب لضمان الأمان.',
      scenarioEn:
        'A beginner engineer feels overwhelmed by terms like CBM, RCM, FMEA, and OEE, and assumes applying calendar-based PM identically to every asset guarantees safety.',
      question: 'ما الفهم الأدق الذي يضعه هذا الدرس التمهيدي كقاعدة انطلاق؟',
      questionEn:
        'Which foundational mindset from this starter lesson corrects that assumption?',
      difficulty: 'صعب',
      options: [
        {
          text: 'لكل معدة طبيعة فشل مختلفة: المراقبة بالحالة (CBM) تقيس العلامات المبكرة، بينما RCM يختار التكتيك الأنسب لكل نمط عطل بدلاً من تعميم العمرة بالزمن.',
          textEn:
            'Assets fail differently: CBM tracks early condition signals, and RCM matches each failure mode to the right tactic rather than forcing blind calendar PM.',
          isCorrect: true,
          explanation:
            'التمييز بين التكتيكات وعدم تعميم الصيانة الوقائية بالزمن على كل معدة هو مفتاح الفهم في المحطتين الأولى والثانية.',
          explanationEn:
            'Matching tactics to failure physics instead of applying blanket calendar PM is the core takeaway powering Stations 1 and 2.',
        },
        {
          text: 'الصيانة الوقائية بالزمن (PM) هي الحل الوحيد الصالح لجميع المعدات الحديثة.',
          textEn:
            'Calendar-based PM is the single best solution for every modern machine.',
          isCorrect: false,
          explanation:
            'التعميم العشوائي لـ PM قد يدخل أعطالاً جديدة في معدات سليمة (وهو ما يثبته درس 1.1).',
          explanationEn:
            'Blanket calendar PM can actually introduce defects into healthy equipment (as Lesson 1.1 proves).',
        },
        {
          text: 'الاعتماد على OEE وحده يغني عن FMEA وعن نظام CMMS.',
          textEn: 'Tracking OEE alone replaces both FMEA and a CMMS.',
          isCorrect: false,
          explanation:
            'OEE مقياس لنتائج خط الإنتاج فقط؛ لا يشخّص أنماط الأعطال مثل FMEA ولا يحفظ تاريخ الأصول مثل CMMS.',
          explanationEn:
            'OEE measures line output losses only; it neither diagnoses failure modes like FMEA nor tracks asset history like CMMS.',
        },
      ],
    },
  ],
};
