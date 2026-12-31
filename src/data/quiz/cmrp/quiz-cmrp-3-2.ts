import type { QuizBank } from '../types';

export const quizCmrp32: QuizBank = {
  id: 'quiz-cmrp-3-2',
  questions: [
    {
      scenario:
        'ماكينة تعبئة تعمل في وردية مدتها 8 ساعات (480 دقيقة). كان وقت الإنتاج المخطط 450 دقيقة (بعد استبعاد 30 دقيقة لوجبة الغداء). تعرضت الماكينة لأعطال وأزمنة ضبط بلغت 90 دقيقة. سرعة الماكينة القياسية 2 قطعة/دقيقة، وأنتجت 600 قطعة إجمالاً، وُجد من بينها 30 قطعة معيبة تالفة.',
      scenarioEn:
        'A packaging machine operates on an 8-hour shift (480 minutes). Planned production time was 450 minutes (after excluding 30 minutes for lunch). The machine experienced breakdowns and adjustment times totaling 90 minutes. Its standard speed is 2 parts/minute, and it produced 600 parts in total, of which 30 were found defective.',
      question:
        'ما هي قيمة كفاءة المعدات الكلية (OEE) لهذه الماكينة وفقاً للمنهجية الحسابية المعتمدة لـ SMRP؟',
      questionEn:
        'What is the Overall Equipment Effectiveness (OEE) value for this machine per the calculation methodology adopted by SMRP?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'OEE = 63.3% ناتجة عن: الإتاحة A = 80%، الأداء P = 83.3%، والجودة Q = 95%.',
          textEn:
            'OEE = 63.3% resulting from: Availability A = 80%, Performance P = 83.3%, and Quality Q = 95%.',
          isCorrect: true,
          explanation:
            'الحساب الهندسي الدقيق: الإتاحة A = وقت التشغيل (450 − 90 = 360 دقيقة) ÷ الوقت المخطط (450 دقيقة) = 80.0%. الأداء P = الإنتاج الفعلي (600 قطعة) ÷ الطاقة القصوى لوقت التشغيل (360 × 2 = 720 قطعة) = 83.3%. الجودة Q = القطع السليمة (600 − 30 = 570) ÷ إجمالي القطع (600) = 95.0%. حاصل الضرب: 0.80 × 0.833 × 0.95 = 63.3%.',
          explanationEn:
            'Exact calculation: Availability A = operating time (450 − 90 = 360 min) ÷ planned time (450 min) = 80.0%. Performance P = actual output (600 parts) ÷ ideal output for operating time (360 × 2 = 720 parts) = 83.3%. Quality Q = good parts (600 − 30 = 570) ÷ total parts (600) = 95.0%. Serial product: 0.80 × 0.833 × 0.95 = 63.3%.',
        },
        {
          text: 'OEE = 86.1% كمتوسط حسابي للعوامل الثلاثة.',
          textEn: 'OEE = 86.1% as the arithmetic average of the three factors.',
          isCorrect: false,
          explanation:
            'المتوسط الحسابي يخفي أثر الخسائر المتتابعة ويعطي رقماً مضللاً؛ معادلة OEE هي حاصل ضرب متسلسل (A × P × Q) وليس متوسطاً.',
          explanationEn:
            'Arithmetic averaging masks compounding serial losses and produces a misleading figure; OEE is strictly a serial product (A × P × Q), never an average.',
        },
        {
          text: 'OEE = 75.0% مع إهمال القطع المعيبة لأنها قابلة لإعادة التدوير.',
          textEn:
            'OEE = 75.0% while ignoring defective parts because they can be recycled.',
          isCorrect: false,
          explanation:
            'أي قطعة لا تخرج سليمة من المرة الأولى (First-Pass Yield) تُعد خسارة جودة مباشرة حتى لو أعيد تدويرها أو إصلاحها لاحقاً.',
          explanationEn:
            'Any unit that fails first-pass quality is a direct quality loss in OEE, even if it is later reworked or recycled.',
        },
        {
          text: 'OEE = 95.0% اعتماداً على عامل الجودة فقط.',
          textEn: 'OEE = 95.0% based on the quality factor alone.',
          isCorrect: false,
          explanation:
            'عامل الجودة وحده يتجاهل تماماً الـ 90 دقيقة توقفاً والـ 120 قطعة مفقودة بسبب السرعة المنخفضة أو التوقفات الدقيقة.',
          explanationEn:
            'Quality alone ignores the 90 minutes of downtime and the 120 units lost to slow speed and minor stoppages.',
        },
      ],
    },
    {
      scenario:
        'افتخر مدير مصنع بأن ماكينته حققت نسبة إتاحة A = 95%، ونسبة جودة Q = 98%، ولكن OEE الإجمالي كان منخفضاً جداً (58%).',
      scenarioEn:
        'A plant manager boasted that his machine achieved an availability of A = 95% and a quality of Q = 98%, yet the overall OEE was very low (58%).',
      question:
        'ما هو المكون المسؤول عن هذا التدهور وما هي الخسائر الفيزيائية المرجحة في الماكينة؟',
      questionEn:
        'Which component is responsible for this degradation, and what physical losses are the likely cause in the machine?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'عامل الأداء (P) حيث انخفض إلى نحو 62.3%؛ والأسباب المرجحة هي التوقفات الدقيقة العابرة أو تشغيل الماكينة بسرعة أبطأ من سرعتها التصميمية.',
          textEn:
            'Performance (P), which dropped to roughly 62.3%; likely causes are minor transient stoppages or running below design speed.',
          isCorrect: true,
          explanation:
            'بقسمة OEE على حاصل ضرب العاملين المعلومين: P = 0.58 ÷ (0.95 × 0.98) = 62.3%. هذا يثبت أن المشكلة ليست أعطالاً كبرى ولا جودة خامات، بل سرعة تشغيل منخفضة أو عشرات التوقفات القصيرة غير المسجلة.',
          explanationEn:
            'Dividing OEE by the known factors yields P = 0.58 ÷ (0.95 × 0.98) = 62.3%. The bottleneck is neither major breakdowns nor defects, but slow cycles or frequent unlogged micro-stops.',
        },
        {
          text: 'عامل الجودة هو المسؤول حتماً ويجب استبدال مورّد الخامات.',
          textEn:
            'The quality factor is definitely responsible, and the raw material supplier must be replaced.',
          isCorrect: false,
          explanation:
            'الجودة تبلغ 98% وهي مرتفعة جداً؛ وحتى لو ارتفعت إلى 100% فلن يتجاوز OEE حدود 59.2%.',
          explanationEn:
            'Quality is already 98%; even raising it to a perfect 100% would only lift OEE to 59.2%.',
        },
        {
          text: 'عامل الإتاحة بسبب احتساب وقت الغداء ضمن التوقفات غير المخططة.',
          textEn:
            'Availability, because lunch time was counted as unplanned downtime.',
          isCorrect: false,
          explanation:
            'الإتاحة مرتفعة أصلاً (95%)، ووقت الغداء المخطط يُستبعد من وقت الإنتاج المخطط ولا يدخل في مقام الإتاحة.',
          explanationEn:
            'Availability is already high at 95%, and scheduled lunch breaks are excluded from planned production time.',
        },
        {
          text: 'تعارض حسابي لأن حاصل ضرب 95% و98% يجب أن يكون أعلى من 90%.',
          textEn:
            'A math error because multiplying 95% and 98% must exceed 90%.',
          isCorrect: false,
          explanation:
            'لا يوجد تعارض؛ حاصل ضرب 0.95 × 0.98 = 0.931، لكن وجود عامل ثالث (الأداء) عند 62.3% يهوي بالناتج الإجمالي إلى 58%.',
          explanationEn:
            'There is no contradiction: 0.95 × 0.98 = 0.931, and multiplying by the weak third factor (Performance at 62.3%) pulls the overall OEE down to 58%.',
        },
      ],
    },
    {
      scenario:
        'في مراجعة الخسائر الست الكبرى (Six Big Losses) في مصنع بلاستيك، تبين أن ماكينة الحقن تتوقف لمدة 4 ساعات عند كل عملية تغيير للقالب لتصنيع منتج جديد (Changeover / Mold Setup).',
      scenarioEn:
        'In a Six Big Losses review at a plastics plant, an injection molding machine stops for 4 hours at every mold changeover to run a new product.',
      question:
        'إلى أي من عوامل OEE الثلاثة تنتمي هذه الخسارة، وما هي المنهجية الصناعية العالمية المعتمدة لتقليصها؟',
      questionEn:
        'Which of the three OEE factors does this loss belong to, and what industry-accepted methodology reduces it?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'خسائر الإتاحة (Availability) تحت بند أزمنة الضبط والتجهيز؛ والعلاج المعتمد هو تقنية التبديل السريع للقوالب (SMED).',
          textEn:
            'Availability losses under setup and adjustment; the standard remedy is Single Minute Exchange of Die (SMED).',
          isCorrect: true,
          explanation:
            'أزمنة التبديل والضبط تقتطع مباشرة من وقت تشغيل الماكينة فتخفض الإتاحة. منهجية SMED (التي طوّرها شيجيو شينجو) تحوّل خطوات التجهيز الداخلية إلى خارجية تُنجز قبل إيقاف الماكينة، فتخفض التبديل من ساعات إلى أقل من 10 دقائق.',
          explanationEn:
            'Setup and changeover times directly deduct from operating time, lowering Availability. SMED converts internal tasks performed during downtime into external tasks prepared before stopping, cutting changeovers under 10 minutes.',
        },
        {
          text: 'خسائر الجودة (Quality) ويُعالج برفع درجة حرارة السخان.',
          textEn: 'Quality losses, solved by raising heater temperature.',
          isCorrect: false,
          explanation:
            'تبديل القالب توقف زمني عن الإنتاج وليس عيباً في مطابقة المنتج للمواصفات.',
          explanationEn:
            'Mold changeover is a time stoppage loss, not a product conformance defect.',
        },
        {
          text: 'خسائر الأداء (Performance) وتُحل بإلغاء تنوع المنتجات نهائياً.',
          textEn:
            'Performance losses, solved by eliminating product variety permanently.',
          isCorrect: false,
          explanation:
            'تبديل المنتجات متطلب سوقي ولا يُلغى بل يُسرَّع، كما أن التوقفات التي تتجاوز 5 دقائق للتبديل تُصنّف ضمن الإتاحة لا الأداء.',
          explanationEn:
            'Product variety is a commercial requirement, and extended changeover stoppages belong to Availability, not Performance.',
        },
        {
          text: 'خسارة غير قابلة للتحسين ويجب شراؤها بماكينة حقن إضافية فوراً.',
          textEn:
            'An unavoidable loss requiring immediate purchase of an extra molding press.',
          isCorrect: false,
          explanation:
            'شراء معدة جديدة قبل استغلال السعة الحالية وتقليص زمن التبديل عبر SMED يُعد هدراً رأسمالياً مخالفاً لفلسفة TOC وTPM.',
          explanationEn:
            'Buying new capital equipment before cutting changeover waste via SMED violates both TOC and TPM principles.',
        },
      ],
    },
    {
      scenario:
        'يطلب مدير الصيانة تحديد القيم المستهدفة لمعايير النخبة العالمية (World-Class OEE) وفق منهجية سييتشي ناكاجيما ومعهد JIPM وجمعية SMRP.',
      scenarioEn:
        'A maintenance manager asks for the target factor values representing World-Class OEE according to Seiichi Nakajima, JIPM, and SMRP.',
      question:
        'ما هي التوليفة المرجعية المعتمدة التي تميز المصانع ذات الكفاءة العالمية؟',
      questionEn:
        'Which benchmark combination characterizes world-class manufacturing effectiveness?',
      difficulty: 'سهل',
      options: [
        {
          text: 'إتاحة ≥ 90%، أداء ≥ 95%، جودة ≥ 99.9%، مما ينتج OEE إجمالي ≥ 85%.',
          textEn:
            'Availability ≥ 90%, Performance ≥ 95%, Quality ≥ 99.9%, yielding overall OEE ≥ 85%.',
          isCorrect: true,
          explanation:
            'هذه هي القيم المرجعية العالمية المنشورة في منهجية TPM (ناكاجيما) والمعتمدة في اختبارات CMRP: 0.90 × 0.95 × 0.999 = 85.4% (تقريباً ≥ 85%).',
          explanationEn:
            'These are the canonical world-class benchmarks from Nakajima’s TPM framework and CMRP exams: 0.90 × 0.95 × 0.999 = 85.4% (commonly cited as ≥ 85%).',
        },
        {
          text: 'إتاحة 100%، أداء 100%، وجودة 100% (OEE = 100%).',
          textEn:
            'Availability 100%, Performance 100%, Quality 100% (OEE = 100%).',
          isCorrect: false,
          explanation:
            'قيمة 100% تمثل الكمال النظري في المختبر وليس المعيار العملي للنخبة الصناعية.',
          explanationEn:
            '100% represents theoretical perfection, not the realistic industrial benchmark for world-class operations.',
        },
        {
          text: 'إتاحة 85%، أداء 85%، جودة 85% (OEE = 85%).',
          textEn: 'Availability 85%, Performance 85%, Quality 85% (OEE = 85%).',
          isCorrect: false,
          explanation:
            'حاصل ضرب 0.85 × 0.85 × 0.85 يساوي 61.4% فقط وليس 85%! هذا فخ شائع جداً في الامتحان.',
          explanationEn:
            'Multiplying 0.85 × 0.85 × 0.85 yields only 61.4%, not 85%—a classic CMRP exam trap.',
        },
        {
          text: 'إتاحة ≥ 70%، أداء ≥ 75%، جودة ≥ 90% (OEE ≥ 60%).',
          textEn:
            'Availability ≥ 70%, Performance ≥ 75%, Quality ≥ 90% (OEE ≥ 60%).',
          isCorrect: false,
          explanation:
            'تحقيق OEE عند 60% يُصنف ضمن المستوى المتوسط أو المنخفض للمصانع، وليس معيار النخبة العالمية.',
          explanationEn:
            '60% OEE reflects a typical average plant with major hidden losses, far below the 85% world-class threshold.',
        },
      ],
    },
    {
      scenario:
        'اكتشف مهندس موثوقية أن مشغلي خط التعبئة يسجلون الماكينة على أنها "تعمل" طوال الوردية، بينما توقف حساسات الحزام الماكينة 15 إلى 30 ثانية كل بضع دقائق بسبب انحشار خفيف للكرتون يُفَك يدوياً.',
      scenarioEn:
        'A reliability engineer discovers that operators log the packaging line as "running" all shift, while belt photo-eyes stop the line for 15 to 30 seconds every few minutes due to minor carton jams cleared by hand.',
      question:
        'وفقاً لتصنيف الخسائر الست الكبرى، كيف يُصنف هذا الهدر الخفي وما هي المعالجة الصحيحة له؟',
      questionEn:
        'Under the Six Big Losses taxonomy, how is this hidden waste classified and what is the proper fix?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'توقفات دقيقة وخمول عابر (Minor Stops / Idling) تستنزف عامل الأداء (P)؛ وتُعالج بالرصد الآلي عبر PLC وإصلاح ميكانيكي لأدلة الانزلاق.',
          textEn:
            'Minor stoppages/idling draining Performance (P); solved via automated PLC logging and mechanical guide-rail fixes.',
          isCorrect: true,
          explanation:
            'الانحشارات القصيرة الأقل من 5 دقائق غالباً لا تُدوَّن ورقياً لكنها تلتهم ساعات من طاقة الوردية تحت بند الأداء (P). الرصد الآلي عبر الحساسات يكشف تكرارها الحقيقي ويقود لعلاج ميكانيكي جذري.',
          explanationEn:
            'Short jams under 5 minutes rarely appear on paper shift logs yet steal hours of capacity from Performance (P). Automated sensor logging exposes their true frequency so teams can fix the mechanical guide.',
        },
        {
          text: 'أعطال كبرى (Breakdowns) تستنزف عامل الإتاحة (A) وتحتاج تغييراً فورياً للمحرك.',
          textEn:
            'Major breakdowns draining Availability (A), requiring immediate motor replacement.',
          isCorrect: false,
          explanation:
            'التوقفات التي لا تتجاوز بضع ثوانٍ تُصنف في فئة الأداء كتوقفات دقيقة، ولا علاقة للمحرك بانحشار الكرتون.',
          explanationEn:
            '15–30 second jams belong to Performance as minor stops, and replacing the drive motor will not fix misaligned carton guides.',
        },
        {
          text: 'خسائر جودة (Quality) تُعالج بتغيير مقاس الكرتون دون فحص الحساسات.',
          textEn:
            'Quality losses solved by discarding affected cartons without checking guides.',
          isCorrect: false,
          explanation:
            'العبوات نفسها ليست معيبة بالضرورة؛ الخسارة الأساسية هي زمن توقف عابر يخفض معدل الإنتاج الفعلي.',
          explanationEn:
            'The cartons are not necessarily defective; the core loss is lost cycle time reducing actual throughput.',
        },
        {
          text: 'هامش تشغيل طبيعي يُستبعد من معادلة OEE لكونه أقل من 5 دقائق.',
          textEn:
            'Normal operating allowance excluded from OEE because each stop is under 5 minutes.',
          isCorrect: false,
          explanation:
            'استبعاد التوقفات الدقيقة يزوّر رقم الأداء ويخفي 10% إلى 25% من الطاقة الإنتاجية القابلة للاسترداد.',
          explanationEn:
            'Excluding minor stops distorts Performance and conceals 10% to 25% of recoverable capacity.',
        },
      ],
    },
    {
      scenario:
        'مصنع ينتج بنظام ورديتين يومياً لمدة 5 أيام في الأسبوع (80 ساعة مجدولة من أصل 168 ساعة تقويمية في الأسبوع)، ويحقق خلال ساعات التشغيل المجدولة OEE = 80%. يقارن مدير المصنع رقمه بمصنع منافس يعمل 24/7 ويحقق OEE = 76%.',
      scenarioEn:
        'A plant runs two shifts per day, 5 days per week (80 scheduled hours out of 168 calendar hours per week) and achieves 80% OEE during scheduled hours. The plant manager compares this against a competitor running 24/7 at 76% OEE.',
      question:
        'ما قيمة مؤشر TEEP (إجمالي فعالية أداء المعدات) للمصنع الأول، وما الاستنتاج الهندسي الصحيح؟',
      questionEn:
        'What is the TEEP (Total Effective Equipment Performance) of the first plant, and what is the sound engineering conclusion?',
      difficulty: 'صعب',
      options: [
        {
          text: 'TEEP ≈ 38.1% (47.6% استغلال × 80% OEE)؛ ومقارنة OEE وحده تتجاهل أن المصنع يترك أكثر من نصف الأسبوع غير مجدول.',
          textEn:
            'TEEP ≈ 38.1% (47.6% utilization × 80% OEE); comparing OEE alone hides that more than half the calendar week is unscheduled.',
          isCorrect: true,
          explanation:
            'نسبة الاستغلال الزمني = 80 ÷ 168 = 47.62%. وبذلك يكون TEEP = 0.4762 × 0.80 = 38.1% (أي 64 ساعة إنتاج فعلي سليم فقط أسبوعياً). لهذا لا يصح مقارنة OEE دون النظر للوقت غير المجدول، وتفصل SMRP بين OEE (على الوقت المجدول) وTEEP (على كامل 168 ساعة).',
          explanationEn:
            'Asset utilization = 80 ÷ 168 = 47.62%. Therefore TEEP = 0.4762 × 0.80 = 38.1% (just 64 fully productive hours/week). OEE ignores unscheduled time; TEEP exposes the full 168-hour calendar capacity available before buying new assets.',
        },
        {
          text: 'TEEP = 80% لأن الأوقات غير المجدولة تُستبعد من حساب TEEP أيضاً.',
          textEn:
            'TEEP = 80% because unscheduled time is excluded from TEEP as well.',
          isCorrect: false,
          explanation:
            'العكس هو الصحيح؛ OEE يستبعد الوقت غير المجدول، بينما TEEP يعتمد كامل وقت التقويم (24 ساعة × 7 أيام = 168 ساعة) كمقام.',
          explanationEn:
            'That reverses the definition: OEE excludes unscheduled time, whereas TEEP uses total calendar time (168 hr/wk) as its denominator.',
        },
        {
          text: 'TEEP = 127.6% بجمع نسبة الاستغلال (47.6%) مع OEE (80%).',
          textEn: 'TEEP = 127.6% by adding utilization (47.6%) and OEE (80%).',
          isCorrect: false,
          explanation:
            'مؤشرات الكفاءة المتتابعة لا تُجمع أبداً؛ TEEP هو حاصل ضرب الاستغلال في OEE ولا يمكن أن يتجاوز 100%.',
          explanationEn:
            'Serial effectiveness metrics are never added; TEEP = Utilization × OEE and can never exceed 100%.',
        },
        {
          text: 'المصنع الأول أفضل استغلالاً للأصول الرأسمالية من المنافس بنسبة 4% مطلقاً.',
          textEn:
            'The first plant utilizes its capital assets 4% better than the 24/7 competitor.',
          isCorrect: false,
          explanation:
            'المنافس الذي يعمل 24/7 عند 76% OEE ينتج فعلياً نحو 127 ساعة/أسبوع مقابل 64 ساعة فقط للمصنع الأول، أي ضعف استغلال الأصول تقريباً.',
          explanationEn:
            'The 24/7 competitor at 76% OEE delivers ~127 productive hours/week versus only 64 hours/week at the first plant—nearly double the asset output.',
        },
      ],
    },
  ],
};
