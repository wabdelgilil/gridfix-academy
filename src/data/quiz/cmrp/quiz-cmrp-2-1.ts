import type { QuizBank } from '../types';

export const quizCmrp21: QuizBank = {
  id: 'quiz-cmrp-2-1',
  questions: [
    {
      scenario:
        'تولى مهندس موثوقية جديد إدارة مصنع للبتروكيماويات، ولاحظ أن فريق الصيانة يتعامل مع جميع محركات المصنع الـ 800 بنفس القدر من الاهتمام ونفس وتيرة الفحص الوقائي الأسبوعي دون أي تمييز بين محرك لمضخة حريق ومحرك لمروحة تهوية في المخزن.',
      scenarioEn:
        'A new reliability engineer takes over a petrochemical plant and notices that the maintenance team treats all 800 plant motors with the same level of attention and the same weekly preventive inspection frequency, with no distinction between a fire pump motor and a warehouse ventilation fan motor.',
      question:
        'وفقاً لمنهجية SMRP، ما هي الخطوة الأساسية الأولى التي يجب على المهندس تنفيذها لإعادة توجيه موارد الصيانة بالشكل الصحيح؟',
      questionEn:
        'According to SMRP methodology, what is the essential first step the engineer must perform to redirect maintenance resources correctly?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'إجراء تحليل شامل لحرجية الأصول (Asset Criticality Analysis - ACA) لتصنيف المعدات إلى فئات (A, B, C) وتركيز جهود الموثوقية والميزانية على المعدات الأكثر تأثيراً على السلامة والإنتاج.',
          textEn:
            'Conduct a comprehensive asset criticality analysis (ACA) to classify equipment into tiers (A, B, C) and focus reliability efforts and budget on the assets with the highest impact on safety and production.',
          isCorrect: true,
          explanation:
            'تحليل الحرجية (ACA) هو الأساس الذي تُبنى عليه كل قرارات الصيانة في SMRP. من المستحيل والمكلف جداً صيانة كل الأصول بنفس الدرجة. تصنيف الأصول يضمن توجيه جهود الصيانة الوقائية والتنبؤية لأصول الفئة A (الحرجة)، مع تقليل الإنفاق على أصول الفئة C (غير الحرجة).',
          explanationEn:
            'Criticality analysis (ACA) is the foundation on which all SMRP maintenance decisions are built. Maintaining every asset at the same level is impossible and very costly. Asset classification ensures preventive and predictive maintenance efforts are directed to tier A (critical) assets while reducing spending on tier C (non-critical) assets.',
        },
        {
          text: 'مضاعفة عدد الفنيين وتكثيف ساعات العمل الإضافي لتغطية جميع المحركات الـ 800 بشكل متساوٍ.',
          textEn:
            'Double the number of technicians and intensify overtime hours to cover all 800 motors equally.',
          isCorrect: false,
          explanation:
            'هذا حل مكلف جداً ويهدر موارد الشركة ويخالف مبدأ الكفاءة الاقتصادية وإدارة الأصول.',
          explanationEn:
            'This is a very costly solution that wastes company resources and violates the principles of economic efficiency and asset management.',
        },
        {
          text: 'إلغاء الصيانة الوقائية لجميع المحركات والاعتماد فقط على الإصلاح بعد العطل لخفض التكاليف فوراً.',
          textEn:
            'Cancel preventive maintenance for all motors and rely only on repair after failure to cut costs immediately.',
          isCorrect: false,
          explanation:
            'إلغاء الصيانة سيؤدي إلى كوارث تشغيلية وتعطل مضخات الحريق والمعدات الحيوية.',
          explanationEn:
            'Cancelling maintenance will lead to operational disasters and failures of fire pumps and critical equipment.',
        },
        {
          text: 'تصنيف المحركات حسب قدرتها الكهربائية بالكيلووات فقط بغض النظر عن موقعها أو وظيفتها في خط الإنتاج.',
          textEn:
            'Classify the motors only by their electrical capacity in kilowatts, regardless of their location or function in the production line.',
          isCorrect: false,
          explanation:
            'الحجم أو القدرة الكهربائية لا يعكسان الحرجية؛ فمحرك صغير بقدرة 5 كيلووات قد يكون في نقطة اختناق حرجة يوقف مصنعاً بأكمله، بينما محرك 200 كيلووات قد يمتلك بديلاً احتياطياً بنسبة 100%!',
          explanationEn:
            'Size or electrical capacity does not reflect criticality; a small 5 kW motor may sit at a critical bottleneck that stops an entire plant, while a 200 kW motor may have 100% installed standby!',
        },
      ],
    },
    {
      scenario:
        'خلال ورشة عمل لتحديد حرجية معدات محطة غاز طبيعي، حصل صمام الأمان الرئيسي (PSV) على احتمالية فشل 1 (نادر جداً — مرة كل 10 سنوات)، لكن شدة عواقبه على السلامة والبيئة هي 5 (كارثية — انفجار أو تسرب غاز سام). أصرّ مدير الإنتاج على منحه درجة خطر 1 × 5 = 5 وتصنيفه فئة C.',
      scenarioEn:
        'During a criticality workshop for a natural gas station, the main pressure safety valve (PSV) scores probability 1 (very rare — once in 10 years), yet its EHS consequence is 5 (catastrophic — explosion or toxic gas release). The production manager insists the risk score is 1 × 5 = 5 and demands placing it in Tier C.',
      question:
        'بصفتك مهندس موثوقية معتمد (CMRP)، كيف تحسم هذا الخلاف وفق قواعد تحليل الحرجية المبني على العواقب؟',
      questionEn:
        'As a certified CMRP reliability engineer, how do you resolve this dispute under consequence-driven criticality rules?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تفعيل قاعدة السلامة القاطعة: أي عطل عواقبه 5 في السلامة والبيئة (EHS) يُصنّف فئة A تلقائياً مهما انخفضت احتماليته، ولا يجوز إدخاله في متوسط حسابي.',
          textEn:
            'Apply the non-negotiable safety override: any failure with consequence level 5 in EHS is automatically classified as Tier A regardless of low probability, and is never averaged away.',
          isCorrect: true,
          explanation:
            'في معايير SMRP و RCM (معيار SAE JA1011)، السلامة والصحة المهنية والبيئة (EHS) لها أولوية قاطعة فوق الإنتاج والتكلفة. صمام الأمان PSV مثال كلاسيكي: قد لا يُطلب فتحه إلا نادراً جداً، لكن فشله لحظة الخطر يسبب كارثة، لذلك يبقى فئة A تلقائياً.',
          explanationEn:
            'Under SMRP and RCM standards (SAE JA1011), Environment, Health, and Safety (EHS) overrides production and cost. A pressure safety valve (PSV) is the classic example: it rarely lifts, yet failing on demand is catastrophic, so it stays Tier A automatically.',
        },
        {
          text: 'موافقة مدير الإنتاج لأن حاصل الضرب (5) يقع حسابياً ضمن نطاق الفئة C (1–5).',
          textEn:
            'Agree with the production manager because the arithmetic product (5) falls inside the Tier C band (1–5).',
          isCorrect: false,
          explanation:
            'هذا أحد أشهر فخاخ امتحان CMRP! تطبيق الضرب الأعمى دون قاعدة تجاوز السلامة يعرّض الأرواح والمنشأة للكارثة.',
          explanationEn:
            'This is one of the most famous CMRP exam traps! Blindly multiplying without the EHS override exposes lives and the facility to catastrophe.',
        },
        {
          text: 'احتساب متوسط حسابي متساوٍ بين السلامة والإنتاج وتكلفة الإصلاح لتخفيف النتيجة إلى فئة B.',
          textEn:
            'Compute an equal arithmetic average across safety, production, and repair cost to soften the result to Tier B.',
          isCorrect: false,
          explanation:
            'الأرواح والبيئة ليست رقماً يُخفف بمتوسط حسابي مع تكاليف الإصلاح أو الإنتاج.',
          explanationEn:
            'Human lives and environmental protection cannot be diluted in an average alongside repair costs or output.',
        },
        {
          text: 'انتظار حدوث أول تسرب غاز فعلي لرفع احتمالية العطل قبل تصنيف الصمام فئة A.',
          textEn:
            'Wait for the first actual gas leak to raise the probability score before moving the valve to Tier A.',
          isCorrect: false,
          explanation:
            'مبدأ إدارة المخاطر الاستباقية في ISO 31000 و SMRP يمنع انتظار وقوع الكارثة قبل حماية الأصول الحرجة للسلامة.',
          explanationEn:
            'Proactive risk management under ISO 31000 and SMRP forbids waiting for a real disaster before protecting safety-critical assets.',
        },
      ],
    },
    {
      scenario:
        'يمتلك مصنع لتعبئة الأغذية مضختين متطابقتين من نفس الموديل والسعر (إتاحة كل مضخة منفردة 95%). المضخة (1) تعمل بمفردها لتغذية خط البسترة الحرج بدون أي بديل، بينما المضخة (2) تعمل على خط مياه تبريد عام وبجوارها مضخة بديلة جاهزة للإقلاع الفوري (1+1 Installed Standby).',
      scenarioEn:
        'A food packaging plant operates two identical pumps of the same model and price (each with 95% standalone availability). Pump (1) runs solo feeding the critical pasteurization line with no backup, while pump (2) runs on general cooling water with a ready installed standby beside it (1+1 Standby).',
      question:
        'كيف يؤثر وجود المضخة البديلة على إتاحة المنظومة وتصنيف الحرجية للمضخة (2) مقارنة بالمضخة (1)؟',
      questionEn:
        'How does the installed standby pump affect system availability and the criticality tier of pump (2) compared with pump (1)?',
      difficulty: 'صعب',
      options: [
        {
          text: 'ترتفع إتاحة منظومة التبريد إلى 99.75% (بمعادلة 1 − 0.05²)، وتنخفض عواقب الفشل التشغيلي للمضخة (2) فتنزل إلى فئة أقل (B)، بينما تظل المضخة (1) نقطة فشل مفردة فئة A.',
          textEn:
            'Cooling system availability jumps to 99.75% (via 1 − 0.05²), lowering operational failure consequences so pump (2) drops to a lower tier (B), while pump (1) stays a Tier A single point of failure.',
          isCorrect: true,
          explanation:
            'في نظام التوازي (1+1)، لا يتوقف الخط إلا إذا فشلت المضختان معاً في نفس الوقت: 0.05 × 0.05 = 0.0025 (0.25% فقط)، فتصبح الإتاحة 99.75%! هذا يُظهر لماذا تنخفض حرجية الأصل بسبب سياق التشغيل رغم تطابق المعدات.',
          explanationEn:
            'In a 1+1 parallel configuration, the line stops only if both pumps fail simultaneously: 0.05 × 0.05 = 0.0025 (just 0.25% downtime), yielding 99.75% availability. Operating context changes criticality even for identical hardware.',
        },
        {
          text: 'لا يؤثر إطلاقاً، فالمضختان متطابقتان من نفس الموديل والسعر وبالتالي لهما نفس الحرجية حتماً.',
          textEn:
            'No effect at all; identical pumps with the same model and price must share the exact same criticality tier.',
          isCorrect: false,
          explanation:
            'الحرجية صفة الوظيفة وسياق التشغيل (Operating Context) وليست صفة الحديد أو الفاتورة.',
          explanationEn:
            'Criticality belongs to function and operating context, never to the steel or purchase invoice.',
        },
        {
          text: 'وجود البديل يضاعف حرجية المضخة (2) لأن الفريق سيصون مضختين بدلاً من واحدة.',
          textEn:
            'The standby doubles pump (2) criticality because the crew now maintains two pumps instead of one.',
          isCorrect: false,
          explanation:
            'البديل يرفع عدد أوامر الصيانة قليلاً لكنه يخفض حرجية المنظومة الإنتاجية وخطر توقف الخط بشكل جذري.',
          explanationEn:
            'A standby adds minor maintenance workload yet dramatically lowers production stoppage risk and system criticality.',
        },
        {
          text: 'إتاحة منظومة التبريد تنخفض إلى 90.25% (0.95 × 0.95) عند إضافة المضخة الاحتياطية.',
          textEn:
            'Cooling system availability drops to 90.25% (0.95 × 0.95) when adding the standby pump.',
          isCorrect: false,
          explanation:
            'معادلة الضرب (0.95 × 0.95) تُستخدم في الأنظمة المتسلسلة (Series) وليس المتوازية (Parallel / Redundant).',
          explanationEn:
            'Multiplying (0.95 × 0.95) applies to series systems, not parallel redundant configurations.',
        },
      ],
    },
    {
      scenario:
        'في مستودع قطع الغيار بمصنع صلب، يضغط مدير المشتريات لخفض رأس المال المجمّد، ويقترح إلغاء تخزين عمود توربينة رئيسي (Rotor) لأن سعره مرتفع ولم يُستخدم منذ 4 سنوات، مع العلم أن مهلة توريده 16 أسبوعاً ويوقف المصنع بالكامل.',
      scenarioEn:
        'In a steel plant storeroom, the procurement manager pushes to cut working capital and proposes scrapping a main turbine rotor spare because it is expensive and has sat unused for 4 years, even though its lead time is 16 weeks and its failure halts the entire plant.',
      question:
        'ما هو القرار الصحيح وفق سياسة قطع الغيار المبنية على الحرجية (Criticality-Based Spares)؟',
      questionEn:
        'What is the correct decision under Criticality-Based Spares policy?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'الإبقاء عليه كقطعة غيار تأمينية (Insurance Spare) مع الحفاظ على شروط التخزين والتدوير الدوري، لأن غيابه يعرّض أصل فئة A لتوقف كارثي لـ 16 أسبوعاً.',
          textEn:
            'Retain it as an Insurance Spare with proper preservation and periodic shaft rotation, because its absence exposes a Tier A asset to a catastrophic 16-week outage.',
          isCorrect: true,
          explanation:
            'القطع التأمينية (Insurance Spares) تُقيّم بقيمة الخسارة التي تمنعها وليس بعدد مرات سحبها! توفير ثمنها يشبه إلغاء تأمين المصنع لأنه لم يحترق منذ 4 سنوات. أما خفض المخزون فيبدأ بأصول الفئة C المكدسة.',
          explanationEn:
            'Insurance spares are justified by avoided catastrophic downtime, not turnover rate! Dropping it is like cancelling fire insurance because no fire occurred in 4 years. Inventory cuts belong on overstocked Tier C items.',
        },
        {
          text: 'بيعه فوراً وتبني سياسة الشراء عند الطلب (Just-in-Time) لكل أصول الفئة A لرفع السيولة.',
          textEn:
            'Sell it immediately and adopt Just-in-Time buying for all Tier A assets to free up cash.',
          isCorrect: false,
          explanation:
            'تطبيق JIT على قطعة مهلة توريدها 16 أسبوعاً في أصل فئة A يعرّض الشركة لخسائر توقف بملايين الدولارات.',
          explanationEn:
            'Applying JIT to a 16-week lead-time Tier A component risks millions in prolonged outage losses.',
        },
        {
          text: 'الاحتفاظ بقطع تأمينية مماثلة لكل مراوح التهوية الصغيرة في المصنع (فئة C) لتحقيق المساواة.',
          textEn:
            'Keep equivalent insurance spares for every small ventilation fan (Tier C) to stay consistent.',
          isCorrect: false,
          explanation:
            'هذا يجمّد رأس المال في الفئة C بدون أي مبرر تشغيلي أو مالي.',
          explanationEn:
            'That locks up working capital in Tier C assets with zero operational or financial justification.',
        },
        {
          text: 'الاعتماد فقط على الحد الأدنى والأقصى (Min/Max) المبني على الاستهلاك السنوي بدلاً من الحرجية.',
          textEn:
            'Rely strictly on consumption-driven Min/Max thresholds instead of criticality.',
          isCorrect: false,
          explanation:
            'معدل الاستهلاك صفر لهذه القطعة على مدى 4 سنوات، لذا فإن معادلات Min/Max التقليدية ستوصي خطأً بحذفها!',
          explanationEn:
            'Because usage was zero over 4 years, blind consumption-based Min/Max formulas would wrongly delete it.',
        },
      ],
    },
    {
      scenario:
        'أصدر مشرف الوردية أمر شغل لإصلاح تسرب زيت على ممر رئيسي قادم من مضخة تصريف صغيرة مصنفة كفئة C (غير حرجة). أخبره مخطط الصيانة أن النظام يؤجل كل أوامر الفئة C تلقائياً لمدة شهر.',
      scenarioEn:
        'A shift supervisor raises a work order to fix an oil leak on a main walkway coming from a small drainage pump classified as Tier C (non-critical). The planner replies that the CMMS automatically defers all Tier C orders by one month.',
      question:
        'ما هو الخلل المنهجي في قرار مخطط الصيانة وفق التمييز بين الحرجية والأولوية (RIME)؟',
      questionEn:
        'What is the methodological flaw in the planner\u2019s decision under the Criticality vs. Work Order Priority (RIME) framework?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'خلط بين حرجية الأصل الثابتة (C) وأولوية أمر الشغل الديناميكية (التي = الحرجية × الإلحاح اللحظي)؛ تسرب الزيت على ممر يخلق خطر انزلاق فوري يرفع الأمر إلى أولوية P1 عاجلة دون تغيير فئة المضخة.',
          textEn:
            'Confusing static asset criticality (C) with dynamic work order priority (= Criticality × Urgency); oil on a walkway creates an immediate slip hazard that escalates the order to urgent P1 without changing the pump\u2019s tier.',
          isCorrect: true,
          explanation:
            'حرجية الأصل ثابتة بالتصميم، بينما أولوية أمر الشغل تتغير لحظياً حسب خطورة الموقف الحالي. خطر السلامة المباشر يرفع الإلحاح للسقف فوراً.',
          explanationEn:
            'Asset criticality stays fixed by design, while work order priority shifts dynamically with present risk. An immediate safety hazard pushes urgency straight to the top.',
        },
        {
          text: 'قرار المخطط سليم لأن أصول الفئة C لا يجوز أبداً أن تحصل على أولوية أعلى من P3.',
          textEn:
            'The planner is right because Tier C assets must never receive priority higher than P3.',
          isCorrect: false,
          explanation:
            'قاعدة جامدة خطيرة قد تسبب إصابات بشرية وحوادث سلامة في الممرات.',
          explanationEn:
            'A rigid rule like this risks real injuries and walkway safety incidents.',
        },
        {
          text: 'يجب رفع تصنيف المضخة في سجل الأصول إلى فئة A بشكل دائم بسبب هذا التسرب الواحد.',
          textEn:
            'The pump must be permanently promoted to Tier A in the asset register because of this single leak.',
          isCorrect: false,
          explanation:
            'لا نغيّر حرجية الأصل الثابتة بسبب حادث طارئ مؤقت؛ نرفع أولوية أمر الشغل فقط ثم تعود المعدة لوضعها الطبيعي بعد الإصلاح.',
          explanationEn:
            'We do not permanently alter static asset criticality for a transient incident; we escalate only the work order priority.',
        },
        {
          text: 'ينبغي تجاهل التسرب وتوجيه المشغل للعمل بمفرده دون فتح أمر شغل في CMMS.',
          textEn:
            'Ignore the leak and tell the operator to handle it off the books without a CMMS work order.',
          isCorrect: false,
          explanation:
            'العمل خارج نظام CMMS يخفي الخطر ويضيّع بيانات الأعطال التاريخية اللازمة لتحليل الموثوقية.',
          explanationEn:
            'Off-the-books fixes hide safety hazards and destroy the failure history needed for reliability analysis.',
        },
      ],
    },
    {
      scenario:
        'تستعد شركة صناعية كبيرة لإجراء أول ورشة تحليل حرجية (ACA Workshop) لـ 1,400 أصل مسجل في نظام CMMS. اقترح مدير الصيانة أن يجلس وحده في مكتبه ليُقيّم كل الأصول خلال أسبوع لتوفير الوقت وعدم تعطيل الإنتاج.',
      scenarioEn:
        'A large manufacturing company prepares its first Asset Criticality Analysis (ACA) workshop for 1,400 assets in the CMMS. The maintenance manager suggests sitting alone in his office to score every asset in a week to save time and avoid pulling staff from production.',
      question:
        'لماذا يُعد هذا الاقتراح وصفة لفشل دراسة الحرجية، وما هو البديل الصحيح وفق ممارسات SMRP؟',
      questionEn:
        'Why is this solo approach a recipe for ACA failure, and what is the proper SMRP practice?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'التقييم الفردي يغفل عواقب السلامة والتشغيل والمخزون ويكرّس التحيّز؛ البديل الصحيح هو تشكيل فريق متعدد التخصصات (التشغيل، الصيانة، الموثوقية، السلامة EHS، وسلاسل الإمداد) مع تعريف واضح لهيكل الأصول وفق ISO 14224.',
          textEn:
            'Solo scoring misses EHS, operations, and supply-chain consequences and bakes in bias; the right approach is a cross-functional team (Operations, Maintenance, Reliability, EHS, and Supply Chain) using a clean ISO 14224 asset hierarchy.',
          isCorrect: true,
          explanation:
            'مهندس الصيانة وحده لا يعرف كامل تبعات التوقف على عقود العملاء ولا تفاصيل مخاطر البيئة ولا مهل التوريد العالمية. ورشة متعددة التخصصات بمعايير رقمية مكتوبة مسبقاً تمنع تحيّز «أعلى صوت في الاجتماع» وتضمن قبول الجميع للنتائج.',
          explanationEn:
            'Maintenance alone cannot quantify customer penalties, EHS hazards, or global lead times. A cross-functional workshop anchored by pre-agreed numeric criteria defeats the "loudest voice" bias and creates plant-wide buy-in.',
        },
        {
          text: 'المشكلة الوحيدة هي قصر المدة؛ لو استمر مدير الصيانة وحده شهراً فستكون النتائج مثالية ومعتمدة.',
          textEn:
            'The only flaw is time; if the manager spends a month alone, the scoring will be accurate and accepted.',
          isCorrect: false,
          explanation:
            'طول المدة لا يعالج غياب خبرات التشغيل والسلامة والمشتريات في التقييم.',
          explanationEn:
            'Extra time alone cannot substitute for Operations, EHS, and Supply Chain perspectives.',
        },
        {
          text: 'يُفضل إسناد التصنيف بالكامل لمقاول خارجي دون إشراك أي موظف من داخل المصنع.',
          textEn:
            'Outsource the entire scoring to an external contractor with zero participation from plant staff.',
          isCorrect: false,
          explanation:
            'المقاول الخارجي لا يملك ذاكرة التشغيل الفعلية للمصنع ولن يتبنى الفريق الداخلي مخرجات لم يشارك في بنائها.',
          explanationEn:
            'External contractors lack local operating context, and internal teams rarely own results they did not co-create.',
        },
        {
          text: 'يجب حذف قاعدة بيانات CMMS والبدء بجدول عشوائي دون أي ترقيم قياسي للأصول.',
          textEn:
            'Wipe the CMMS database and start a random spreadsheet with no asset tagging hierarchy.',
          isCorrect: false,
          explanation:
            'فوضى الترقيم تدمر جودة الدراسة؛ الخطوة التحضيرية الأساسية هي تنظيف سجل الأصول (Asset Register) وبناء شجرة هرمية واضحة.',
          explanationEn:
            'Tagging chaos invalidates the study; a clean, hierarchical Asset Register is a mandatory prerequisite.',
        },
      ],
    },
  ],
};
