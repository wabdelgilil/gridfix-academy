import type { QuizBank } from '../types';

export const quizCmrp63: QuizBank = {
  id: 'quiz-cmrp-6-3',
  questions: [
    {
      scenario:
        'في مصنع كيماويات، اقترح فني صيانة متمرس استبدال صمام كروي (Ball Valve) تالف على خط أمونيا بضغط PN40 بصمام فراشة (Butterfly Valve) متوفر فوراً في المستودع بنفس القطر الاسمي (PN10 / EPDM)، لتجنب انتظار التوريد.',
      scenarioEn:
        'In a chemical plant, an experienced technician proposed replacing a failed PN40 ball valve on an ammonia line with an available same-diameter PN10 EPDM butterfly valve to avoid delivery delays.',
      question:
        'بصفتك مهندس اعتمادية معتمد (CMRP)، ما هو الإجراء الإلزامي الذي يفرضه نظام إدارة التغيير (MOC)؟',
      questionEn:
        'As a CMRP reliability engineer, what mandatory action does Management of Change (MOC) require?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'الموافقة فوراً لتقليل زمن التوقف MTTR لأن الصمامين لهما نفس القطر الاسمي.',
          textEn:
            'Approve immediately to cut MTTR because both valves share the same nominal diameter.',
          isCorrect: false,
          explanation:
            'تساوي القطر لا يعني التطابق الهندسي؛ اختلاف نوع الصمام ومعدل الضغط ومانع التسرب قد يؤدي لتسريب غاز سام.',
          explanationEn:
            'Matching diameter never guarantees equivalence; valve type, rating, and seat elastomer mismatches cause toxic leaks.',
        },
        {
          text: 'إيقاف التركيب وفتح دورة MOC كاملة تشمل دراسة توافق المواد، تقييم مخاطر السلامة والضغط، اعتماد العمليات والسلامة، وتحديث P&ID قبل التنفيذ.',
          textEn:
            'Stop installation and execute a full MOC cycle covering material compatibility, pressure/safety risk review, approvals, and P&ID updates.',
          isCorrect: true,
          explanation:
            'الاستبدال ليس مطابقاً للأصل (Not RIK). وفقاً لـ OSHA PSM (29 CFR 1910.119) وإرشادات CCPS، أي اختلاف في الخامة أو النوع أو التصميم يفرض دورة MOC كاملة.',
          explanationEn:
            'This is not Replacement in Kind (RIK). Per OSHA PSM (29 CFR 1910.119) and CCPS guidelines, any design or material deviation requires full MOC.',
        },
        {
          text: 'تركيب الصمام تجريبياً لمدة أسبوع مع مراقبته بصرياً لاكتشاف أي تسريب.',
          textEn:
            'Install the valve as a one-week trial while monitoring visually for leaks.',
          isCorrect: false,
          explanation:
            'مخاطرة قاتلة في خطوط الأمونيا السامة ولا تغني عن المراجعة الهندسية المسبقة.',
          explanationEn:
            'Unacceptable exposure on toxic ammonia service that bypasses pre-startup engineering review.',
        },
        {
          text: 'الاكتفاء بتغيير المورد وطلب الصمام نفسه من شركة أرخص دون دراسة.',
          textEn:
            'Simply order the same butterfly valve from a lower-cost supplier without review.',
          isCorrect: false,
          explanation:
            'المشكلة ليست في جهة الشراء بل في عدم مطابقة التصميم الأصلي وغياب مراجعة MOC.',
          explanationEn:
            'The defect is the design mismatch and bypassed MOC, not the procurement vendor.',
        },
      ],
    },
    {
      scenario:
        'يعاني فنيو الصيانة من استنشاق أبخرة مذيبات كيميائية خطرة أثناء تنظيف حوامل المحامل. اقترح المشرف توزيع أقنعة تنفس (Respirators) كحل نهائي وأسرع.',
      scenarioEn:
        'Maintenance technicians inhale hazardous chemical solvent vapors while cleaning bearing housings. The supervisor suggests issuing respirators as the fastest permanent fix.',
      question:
        'وفقاً لتسلسل السيطرة على المخاطر (Hierarchy of Controls) في ISO 45001، ما هو الترتيب الهندسي الصحيح؟',
      questionEn:
        'Per the ISO 45001 Hierarchy of Controls, what is the correct engineering approach?',
      difficulty: 'سهل',
      options: [
        {
          text: 'توزيع مهمات الوقاية الشخصية (PPE) كأفضل حل لأنها الأقل تكلفة.',
          textEn:
            'Issue PPE as the primary fix because it carries the lowest upfront cost.',
          isCorrect: false,
          explanation:
            'مهمات الوقاية الشخصية (PPE) هي أضعف مستوى في الهرم وخط الدفاع الأخير فقط.',
          explanationEn:
            'PPE sits at the bottom of the hierarchy and is strictly the last, weakest line of defense.',
        },
        {
          text: 'البدء بالاستبدال بمنظف مائي غير سام أو التحكم الهندسي بكابينة شفط مغلقة، وجعل PPE حلاً مؤقتاً وأخيراً.',
          textEn:
            'Prioritize substitution with a non-toxic water-based cleaner or enclosed extraction engineering controls, using PPE only as a last resort.',
          isCorrect: true,
          explanation:
            'يبدأ الهرم من الأقوى للأضعف: إزالة ← استبدال ← تحكم هندسي ← تحكم إداري ← PPE.',
          explanationEn:
            'The hierarchy orders effectiveness top-down: Elimination → Substitution → Engineering → Administrative → PPE.',
        },
        {
          text: 'إلغاء تنظيف المحامل نهائياً وتركيبها متسخة لتجنب الأبخرة.',
          textEn:
            'Stop cleaning bearing housings altogether and install them contaminated.',
          isCorrect: false,
          explanation:
            'يؤدي ذلك لفشل مبكر (Infant Mortality) دون معالجة جذر الخطر.',
          explanationEn:
            'Induces infant-mortality bearing failures without engineering out the hazard.',
        },
        {
          text: 'صرف بدل مخاطر مالي للفنيين مع إبقاء التعرض للأبخرة كما هو.',
          textEn:
            'Pay a hazard stipend to technicians while leaving vapor exposure unchanged.',
          isCorrect: false,
          explanation:
            'التعويض المالي ليس وسيلة تحكم في المخاطر ولا يحمي صحة العاملين.',
          explanationEn:
            'Financial compensation does not eliminate or control physical exposure.',
        },
      ],
    },
    {
      scenario:
        'في تحليل RCM لمضخة وقود غازية تغذي توربينة توليد، تبين أن احتمال فشل مانع التسرب الميكانيكي منخفض (مرة كل 5 سنوات)، لكن عواقبه عند الحدوث هي انفجار وحريق كارثي.',
      scenarioEn:
        'An RCM study on a turbine gas-fuel pump shows mechanical seal failure is unlikely (once every 5 years), yet failure triggers a catastrophic fire and explosion.',
      question: 'كيف يصنف مبدأ ALARP هذا الخطر، وما القرار الملزم؟',
      questionEn:
        'How does ALARP classify this risk, and what is the mandatory decision?',
      difficulty: 'صعب',
      options: [
        {
          text: 'يقع في المنطقة غير المقبولة (Intolerable)؛ يجب تطبيق تحكم هندسي مستقل مثل مانع تسرب مزدوج بحساسات وكاميرات كشف غاز وإيقاف طوارئ.',
          textEn:
            'Intolerable region; requires independent engineering safeguards such as dual seals with barrier monitoring, gas detection, and ESD.',
          isCorrect: true,
          explanation:
            'العواقب الكارثية على الأرواح تضع الخطر في المنطقة الحمراء مهما قل احتماله، ويُحظر قبوله أو تشغيله حتى الانهيار.',
          explanationEn:
            'Catastrophic safety consequences place the risk in the red intolerable zone regardless of low frequency.',
        },
        {
          text: 'بما أن الاحتمال منخفض (كل 5 سنوات)، يُسمح بتشغيل المضخة حتى الانهيار (RTF).',
          textEn:
            'Because likelihood is low, running to failure (RTF) is permitted.',
          isCorrect: false,
          explanation:
            'التشغيل حتى الانهيار محظور قطعاً مع عواقب السلامة والبيئة الكارثية.',
          explanationEn:
            'Run-to-Failure is strictly prohibited for catastrophic safety or environmental consequences.',
        },
        {
          text: 'وضع طفاية حريق يدوية بجوار المضخة يكفي لتحقيق مبدأ ALARP.',
          textEn:
            'Placing a portable extinguisher next to the pump satisfies ALARP.',
          isCorrect: false,
          explanation:
            'وسيلة إطفاء يدوية لا تتناسب أبداً مع شدة انفجار غازي ولا تخفض الاحتمال.',
          explanationEn:
            'A handheld extinguisher is grossly inadequate against a pressurized gas explosion.',
        },
        {
          text: 'الاعتماد على فني يراقب المضخة بالعين طوال الوردية.',
          textEn:
            'Assign an operator to watch the pump continuously during each shift.',
          isCorrect: false,
          explanation: 'يعرّض العنصر البشري لخطر مباشر ولا يمنع وقوع الانفجار.',
          explanationEn:
            'Exposes personnel to direct blast risk without preventing the failure.',
        },
      ],
    },
    {
      scenario:
        'أثناء فحص لوحة جهد متوسط (11kV)، اعتمد فني على تأكيد زميله شفهياً عبر الهاتف بأن القاطع مفصول، ولم يضع قفله الشخصي ولم يختبر انعدام الجهد، فوقع حادث صعق كهربائي.',
      scenarioEn:
        'During an 11kV switchgear inspection, a technician relied on a phone confirmation that the breaker was open, skipped his personal lock, and did not test for zero voltage, resulting in electrocution.',
      question:
        'أي قاعدة من قواعد عزل الطاقة (LOTO) تعالج الخلل النظامي لمنع تكرار الحادث؟',
      questionEn:
        'Which systemic LOTO rule directly eliminates this failure mode?',
      difficulty: 'سهل',
      options: [
        {
          text: 'إلغاء صيانة اللوحات الكهربائية نهائياً داخل المصنع.',
          textEn:
            'Eliminate all electrical switchgear maintenance permanently.',
          isCorrect: false,
          explanation:
            'حل غير واقعي يعطل المصنع ويزيد احتمالية الأعطال الكارثية.',
          explanationEn:
            'Operationally impossible and degrades reliability into catastrophic outages.',
        },
        {
          text: 'قاعدة «قفل شخصي لكل فني» + تفريغ الطاقة الكامنة + اختبار انعدام الجهد (Test before Touch) وربطها بتصريح العمل (PTW).',
          textEn:
            'One Person One Lock + bleed stored energy + Test before Touch tied to an active Permit to Work (PTW).',
          isCorrect: true,
          explanation:
            'التواصل الشفهي لا يُعد عزلاً. الإلزام الفردي بالقفل والاختبار الميداني يكسر سلسلة الحادث فوراً.',
          explanationEn:
            'Verbal assurance is never isolation. Personal locks and zero-energy verification break the incident chain.',
        },
        {
          text: 'توزيع قفازات قماشية إضافية للفنيين عند العمل على 11kV.',
          textEn: 'Issue extra cloth gloves for work near 11kV panels.',
          isCorrect: false,
          explanation: 'القفازات القماشية لا توفر أي عزل للجهد المتوسط.',
          explanationEn:
            'Cloth gloves provide zero dielectric protection at 11kV.',
        },
        {
          text: 'الاكتفاء بمعاقبة المتصل شفهياً وإغلاق التحقيق.',
          textEn: 'Discipline the caller verbally and close the investigation.',
          isCorrect: false,
          explanation:
            'لوم الأفراد دون إصلاح نظام LOTO يبقي الثغرة النظامية قائمة.',
          explanationEn:
            'Blaming individuals leaves the systemic LOTO gap open for the next crew.',
        },
      ],
    },
    {
      scenario:
        'في مصنع أغذية، تم تغيير منطق التحكم في برنامج PLC لرفع سرعة خط التعبئة بنسبة 15% دون تحديث إجراءات الطوارئ أو تدريب المشغلين.',
      scenarioEn:
        'In a food plant, PLC control logic was modified to boost packaging line speed by 15% without updating emergency stops or training operators.',
      question:
        'هل يخضع تعديل البرمجيات (PLC Logic) لنظام إدارة التغيير (MOC)؟',
      questionEn:
        'Does modifying PLC control logic fall under Management of Change (MOC)?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'لا، لأن التغيير برمجي فقط ولا يشمل استبدال أي قطعة ميكانيكية.',
          textEn:
            'No, because it is purely software with no mechanical hardware swapped.',
          isCorrect: false,
          explanation:
            'خطأ شائع في الامتحان؛ تعديلات البرمجيات وأنظمة التحكم تغيّر سلوك الطاقة والسرعة وتُعد تغييراً خاضعاً لـ MOC.',
          explanationEn:
            'Common exam trap: control-logic edits alter energy and speed envelopes and strictly require MOC.',
        },
        {
          text: 'نعم، لأن نظام MOC يشمل التغييرات الهندسية والتشغيلية والبرمجية والضبطية وأي تعديل يمس حدود التشغيل الآمنة.',
          textEn:
            'Yes — MOC governs mechanical, operational, procedural, and control-logic changes affecting safe operating limits.',
          isCorrect: true,
          explanation:
            'وفق إرشادات CCPS و OSHA PSM، أي تغيير في نقاط الضبط (Setpoints) أو منطق التحكم (PLC/SIS) يستلزم مراجعة MOC وتدريب وتحديث وثائق.',
          explanationEn:
            'Per CCPS and OSHA PSM, setpoint or PLC/SIS logic changes demand formal MOC review, training, and doc updates.',
        },
        {
          text: 'فقط إذا تجاوزت الزيادة في السرعة 50%.',
          textEn: 'Only if the speed increase exceeds 50%.',
          isCorrect: false,
          explanation:
            'لا توجد نسبة سماح عشوائية؛ أي تجاوز لحدود التصميم الآمنة يتطلب MOC.',
          explanationEn:
            'There is no arbitrary percentage exemption when altering design envelopes.',
        },
        {
          text: 'يُكتفى بإرسال بريد إلكتروني للمشرف بعد التشغيل بأسبوع.',
          textEn:
            'Sending a follow-up email a week after startup is sufficient.',
          isCorrect: false,
          explanation: 'المراجعة والاعتماد في MOC إلزامية قبل التنفيذ لا بعده.',
          explanationEn:
            'MOC authorization is mandatory prior to implementation, never retroactively.',
        },
      ],
    },
    {
      scenario:
        'أظهر تحقيق حادث جسيم (وفق نموذج الجبن السويسري لـ James Reason) أن ثلاث طبقات كانت متهاونة: أُجّل تفتيش صمام الأمان، وأُصدر تصريح عمل ورقي شكلي دون JSA ميداني، وأُلغيت مراجعة MOC لتعديل مؤقت.',
      scenarioEn:
        'A major incident investigation using James Reason’s Swiss Cheese model found three weak barriers: deferred safety-valve PM, a rubber-stamped PTW without field JSA, and a skipped MOC on a temporary bypass.',
      question:
        'ما الاستنتاج الأساسي الذي يعبر عن جوهر نموذج الجبن السويسري في إدارة المخاطر؟',
      questionEn:
        'What core lesson does the Swiss Cheese model highlight for risk management?',
      difficulty: 'صعب',
      options: [
        {
          text: 'الكارثة تقع دائماً بسبب خطأ فني واحد فقط، ويكفي فصل آخر شخص لمس المعدة.',
          textEn:
            'Disasters always stem from a single operator mistake, fixed by firing that person.',
          isCorrect: false,
          explanation:
            'يرفض النموذج تفسير «الخطأ الفردي المنفرد»؛ الحوادث الكبرى نتيجة اصطفاف ثغرات نظامية متعددة.',
          explanationEn:
            'Reason rejects single-point blame; major incidents occur when multiple systemic holes align.',
        },
        {
          text: 'تقع الحوادث حين تصطف الثقوب الكامنة في عدة حواجز دفاعية مستقلة معاً؛ وإغلاق أي حاجز منها يكسر مسار الخطر ويمنع الكارثة.',
          textEn:
            'Incidents occur when latent holes across independent barriers align; strengthening or closing any barrier breaks the failure path.',
          isCorrect: true,
          explanation:
            'صيانة الحواجز المستقلة (MOC + PM + PTW/JSA + LOTO) تمنع اصطفاف الثغرات وتحول دون تحول الخطأ الصغير إلى حادث جسيم.',
          explanationEn:
            'Maintaining independent barriers (MOC, PM, PTW/JSA, LOTO) prevents aligned latent failures.',
        },
        {
          text: 'الاعتماد على PPE عالية الجودة وحده يغني عن بقية الطبقات الثلاث.',
          textEn:
            'Upgrading PPE quality alone replaces the need for the other three layers.',
          isCorrect: false,
          explanation:
            'PPE أضعف خط دفاع ولا يمكنها تعويض غياب MOC والصيانة الوقائية والتصاريح.',
          explanationEn:
            'PPE is the weakest layer and cannot compensate for missing MOC, PM, or PTW controls.',
        },
        {
          text: 'التعديلات المؤقتة لا تحتاج إلى مراجعة ما دامت ستستمر أقل من شهر.',
          textEn:
            'Temporary bypasses require no review if they last under one month.',
          isCorrect: false,
          explanation:
            'كما أثبتت كارثة Flixborough، التعديلات المؤقتة غير المراجعة هي سبب رئيسي للكوارث.',
          explanationEn:
            'Temporary unreviewed bypasses (e.g., Flixborough) are among the deadliest causes of major accidents.',
        },
      ],
    },
  ],
};
