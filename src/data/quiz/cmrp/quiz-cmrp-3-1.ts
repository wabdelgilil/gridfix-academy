import type { QuizBank } from '../types';

export const quizCmrp31: QuizBank = {
  id: 'quiz-cmrp-3-1',
  questions: [
    {
      scenario:
        'يتكون خط إنتاج تعبئة عصائر من 4 محطات متتالية: محطة الغسيل (تنتج 120 زجاجة/دقيقة)، محطة التعبئة (تنتج 80 زجاجة/دقيقة)، محطة التغطية (تنتج 110 زجاجة/دقيقة)، ومحطة التغليف الكرتوني (تنتج 130 زجاجة/دقيقة). قامت إدارة المصنع بشراء ماكينة غسيل جديدة متطورة لرفع طاقتها إلى 160 زجاجة/دقيقة بتكلفة 200 ألف دولار.',
      scenarioEn:
        'A juice filling production line consists of 4 sequential stations: washing (120 bottles/min), filling (80 bottles/min), capping (110 bottles/min), and carton packing (130 bottles/min). Plant management purchased a new advanced washing machine to raise washing capacity to 160 bottles/min at a cost of $200,000.',
      question:
        'وفقاً لنظرية القيود (TOC) وإرشادات SMRP، ما هو التأثير الفعلي لماكينة الغسيل الجديدة على إنتاجية ومبيعات المصنع الإجمالية؟',
      questionEn:
        'According to the Theory of Constraints (TOC) and SMRP guidance, what is the actual impact of the new washing machine on total plant throughput and sales?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'صفر؛ لن تزيد إنتاجية المصنع بزجاجة واحدة، بل ستؤدي فقط لتكدس الزجاجات الفارغة وتجميد رأس المال قبل محطة التعبئة؛ لأن التعبئة هي نقطة الاختناق الحاكمة (80 زجاجة/دقيقة).',
          textEn:
            'Zero; plant throughput will not rise by a single bottle. It will only pile up empty bottles and freeze working capital upstream of filling because filling is the governing bottleneck (80 bottles/min).',
          isCorrect: true,
          explanation:
            'وفقاً لـ TOC، طاقة أي خط إنتاج متسلسل يحكمها أضعف حلقة فيه (نقطة الاختناق). ما دام معدل التعبئة 80 زجاجة/دقيقة، فسيبقى صافي المخرجات 80 زجاجة/دقيقة مهما ارتفعت سرعة الغسيل. أي استثمار في محطة غير خانقة يرفع مخزون تحت التشغيل (WIP) دون زيادة المبيعات.',
          explanationEn:
            'Under TOC, a sequential production line is strictly capped by its slowest link (the constraint). While filling remains at 80 bottles/min, net output stays at 80 bottles/min regardless of washer speed. Investing in a non-constraint only builds WIP inventory with zero incremental sales.',
        },
        {
          text: 'سترتفع إنتاجية المصنع فوراً إلى 160 زجاجة/دقيقة لأن المحطة الأولى هي التي تغذي بقية الخط.',
          textEn:
            'Plant throughput will immediately jump to 160 bottles/min because the first station feeds the rest of the line.',
          isCorrect: false,
          explanation:
            'الخط المتسلسل لا يعمل بسرعة أول محطة بل بسرعة أبطأ محطة، فتختنق الزيادة فوراً عند التعبئة.',
          explanationEn:
            'Sequential lines do not run at the first station speed; excess bottles immediately choke ahead of filling.',
        },
        {
          text: 'ستزيد الإنتاجية بنسبة 25% كمتوسط حسابي بين المحطات الأربع.',
          textEn:
            'Throughput will grow by 25% as the arithmetic average of all four stations.',
          isCorrect: false,
          explanation:
            'خطوط الإنتاج المتتابعة لا تعمل بالمتوسطات الحسابية بل بالحد الأدنى (`min`).',
          explanationEn:
            'Sequential lines are governed by the mathematical minimum, never by the arithmetic mean.',
        },
        {
          text: 'يجب تقليل سرعة التغليف الكرتوني لتتساوى مع محطة الغسيل الجديدة.',
          textEn:
            'Carton packing speed should be slowed down to match the new washer.',
          isCorrect: false,
          explanation:
            'خفض سرعة التغليف فوق سرعة الاختناق لا يضيف قيمة، وإذا انخفض تحت 80 فسيخلق قيداً جديداً.',
          explanationEn:
            'Adjusting packing toward 160 is operationally irrelevant and ignores the real bottleneck at 80 bottles/min.',
        },
      ],
    },
    {
      scenario:
        'سأل مدير الإنتاج مهندس الموثوقية: "لدينا ميزانية محدودة مقدارها 10,000 دولار لتركيب مجسات اهتزاز وحرارة متصلة لحظياً (Online CBM). أين يجب أن نوجه هذا الاستثمار أولاً لتعظيم العائد المالي للمصنع؟"',
      scenarioEn:
        'The production manager asks the reliability engineer: "We have a limited $10,000 budget for online vibration and temperature sensors (online CBM). Where should we invest first to maximize the plant financial return?"',
      question:
        'بصفتك مهندس CMRP، ما هو التوجيه الاستراتيجي الصحيح وفق ركيزة موثوقية العمليات في SMRP؟',
      questionEn:
        'As a CMRP engineer, what is the sound strategic recommendation under SMRP Process Reliability?',
      difficulty: 'سهل',
      options: [
        {
          text: 'توجيه الاستثمار لمعدة نقطة الاختناق (Bottleneck Asset) أولاً؛ لأن أي ساعة توقف فيها تعني خسارة مباشرة لا يمكن تعويضها من إنتاج ومبيعات المصنع بأكمله.',
          textEn:
            'Direct the investment to the bottleneck asset first; every lost hour there is an unrecoverable loss of total plant output and sales.',
          isCorrect: true,
          explanation:
            'القاعدة المالية لـ Goldratt و SMRP واضحة: قيمة ساعة واحدة على نقطة الاختناق تساوي قيمة ساعة من مبيعات المصنع كله. أما توقف معدة تمتلك طاقة فائضة فيمكن تعويضه دون خسارة زجاجة مباعة واحدة.',
          explanationEn:
            'Goldratt and SMRP establish that one hour on the bottleneck equals one hour of revenue for the entire plant. Downtime on a non-bottleneck with spare capacity can be absorbed by buffer and excess speed without losing a single sale.',
        },
        {
          text: 'توجيه الاستثمار للمعدة الأكبر حجماً ووزناً في المصنع بغض النظر عن موقعها في التدفق.',
          textEn:
            'Install sensors on the physically largest and heaviest machine regardless of its flow position.',
          isCorrect: false,
          explanation:
            'الحجم والكتلة لا يعكسان الأثر المالي للتوقف أو موقع المعدة بالنسبة لقيد الإنتاج.',
          explanationEn:
            'Physical size and weight do not correlate with throughput loss or constraint criticality.',
        },
        {
          text: 'توزيع الميزانية بالتساوي على جميع معدات المصنع دون تمييز لضمان العدالة.',
          textEn:
            'Split the budget equally across every machine in the plant for fairness.',
          isCorrect: false,
          explanation:
            'التوزيع المتساوي يشتت الموارد ويترك أخطر نقطة اختناق بلا حماية كافية.',
          explanationEn:
            'Equal allocation dilutes resources and leaves the governing constraint under-protected.',
        },
        {
          text: 'توجيه الاستثمار للمعدات الأرخص سعراً لتركيب أكبر عدد ممكن من المجسات.',
          textEn:
            'Target the cheapest assets to maximize the total number of installed sensors.',
          isCorrect: false,
          explanation:
            'كثرة الحساسات على معدات غير مؤثرة لا تولّد أي عائد إضافي (Throughput).',
          explanationEn:
            'Adding sensors to low-impact assets produces zero incremental throughput.',
        },
      ],
    },
    {
      scenario:
        'في تطبيق منهجية الطبلة والمخزن المؤقت والحبل (Drum-Buffer-Rope)، تتعرض محطة الغسيل الأمامية لتوقفات قصيرة متكررة مدة كل منها 8 دقائق. يضغط مدير المخازن لتصفير المخزن المؤقت قبل ماكينة التعبئة الخانقة بحجة تقليل التكاليف.',
      scenarioEn:
        'Inside a Drum-Buffer-Rope (DBR) line, the upstream washer experiences recurring 8-minute micro-stops. The warehouse manager pushes to cut the protective buffer ahead of the filling bottleneck down to zero to lower inventory.',
      question:
        'ما هو الدور الهندسي الصحيح لـ "المخزن المؤقت (Buffer)" ولماذا يُعدّ تصفيره خطأً مكلفاً؟',
      questionEn:
        'What is the engineering purpose of the protective buffer, and why is eliminating it completely a costly mistake?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'المخزن المؤقت يوفر وسادة زمنية آمنة قبل الاختناق تمتص التوقفات القصيرة الأمامية وتحميه من الجوع (Starvation) حتى لا تتوقف مبيعات المصنع.',
          textEn:
            'The buffer acts as a calculated time shield ahead of the bottleneck that absorbs upstream micro-stops and prevents starvation so plant sales continue uninterrupted.',
          isCorrect: true,
          explanation:
            'في DBR، الهدف ليس "صفر مخزون" مطلقاً، بل مخزون زمني محسوب يكفي لحماية الطبلة (القيد) من تقلبات المحطات السابقة. إذا كان التوقف 8 دقائق والمخزن صفراً، تجوع ماكينة التعبئة 8 دقائق كاملة وتضيع مبيعات المصنع فوراً.',
          explanationEn:
            'DBR does not blindly target zero inventory; it holds a deliberate, sized time buffer ahead of the drum. If an upstream micro-stop lasts 8 minutes and the buffer is zero, the bottleneck starves immediately and revenue is lost permanently.',
        },
        {
          text: 'المخزن المؤقت يهدف لتكديس أكبر كمية ممكنة من البضائع في الممرات لرفع قيمة الأصول المتداولة.',
          textEn:
            'The buffer exists to maximize corridor WIP so accounting current assets look higher.',
          isCorrect: false,
          explanation:
            'TOC تحارب تكدس المخزون العشوائي وتستخدم فقط مخزناً زمنياً مضبوطاً قبل القيد.',
          explanationEn:
            'TOC discourages bloated WIP; it allows only a sized protective buffer before the constraint.',
        },
        {
          text: 'المخزن المؤقت يوضع بعد آخر محطة في الخط بدلاً من ما قبل نقطة الاختناق.',
          textEn:
            'The buffer must always sit after the final packing station instead of ahead of the bottleneck.',
          isCorrect: false,
          explanation:
            'المخزن الواقي من الجوع يوضع قبل نقطة الاختناق مباشرة وليس بعدها.',
          explanationEn:
            'A starvation-protection buffer must sit immediately upstream of the constraint.',
        },
        {
          text: 'المخزن المؤقت يُلغي الحاجة لتنفيذ الصيانة الوقائية والتنبؤية على محطة الغسيل.',
          textEn:
            'Having a buffer removes any need to perform preventive or predictive maintenance on the washer.',
          isCorrect: false,
          explanation:
            'المخزن يحمي من التوقفات القصيرة المؤقتة، لكن إهمال صيانة المحطة الأمامية يؤدي لأعطال طويلة تفرغ المخزن.',
          explanationEn:
            'A buffer absorbs brief variability, not chronic neglect that drains the buffer completely.',
        },
      ],
    },
    {
      scenario:
        'في خط تصنيع متسلسل، اقترح مشرف وردية تشغيل جميع المحطات السابقة لنقطة الاختناق بأقصى سرعة 100% طوال الوردية لرفع مؤشر الكفاءة الفردية لكل مشغّل إلى الحد الأقصى.',
      scenarioEn:
        'A shift supervisor proposes running every upstream station ahead of the bottleneck at 100% maximum speed throughout the shift so every operator shows maximum local efficiency.',
      question:
        'ما هي النتيجة الحتمية لهذا القرار على التدفق وتكاليف التشغيل وفق نظرية القيود؟',
      questionEn:
        'What is the inevitable result of this decision on flow and operating costs under TOC?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تكدس حاد في مخزون تحت التشغيل (WIP) أمام القيد، تجميد للسيولة، وارتفاع مخاطر التلف والتباطؤ دون زيادة المبيعات النهائية بريال واحد.',
          textEn:
            'Severe WIP accumulation ahead of the constraint, frozen working capital, and higher handling/damage risk without generating a single extra unit of final sales.',
          isCorrect: true,
          explanation:
            'تشغيل المحطات غير الخانقة بأعلى من إيقاع القيد يخالف الخطوة الثالثة من خطوات التركيز الخمس (Subordinate). السعي وراء الكفاءة الفردية المحلية (Local Optimum) يدمر الكفاءة الكلية للمصنع.',
          explanationEn:
            'Running non-constraints faster than the drum violates focusing step 3 (Subordinate). Chasing local efficiency creates WIP congestion and damages overall system profitability.',
        },
        {
          text: 'مضاعفة أرباح المصنع تلقائياً لأن استغلال العمالة وصل إلى 100%.',
          textEn:
            'Plant profits double automatically because labor utilization reaches 100%.',
          isCorrect: false,
          explanation:
            'الكفاءة المحلية لمعدة غير خانقة لا تتحول إلى نقدية ما لم يعبر المنتج نقطة الاختناق ويُباع.',
          explanationEn:
            'Local utilization on a non-constraint produces no cash until product clears the bottleneck and sells.',
        },
        {
          text: 'نقل نقطة الاختناق تلقائياً إلى أول محطة في الخط.',
          textEn:
            'It automatically moves the bottleneck to the very first station in the line.',
          isCorrect: false,
          explanation:
            'زيادة ضخ الخامات لا تغير طاقة الماكينة الأبطأ بل تزيد الطابور أمامها.',
          explanationEn:
            'Pushing more input never increases bottleneck capacity; it only lengthens the queue.',
        },
        {
          text: 'خفض استهلاك الطاقة الكهربائية وتقليل تآكل المحركات.',
          textEn:
            'It lowers power consumption and reduces wear on electric motors.',
          isCorrect: false,
          explanation:
            'التشغيل الزائد يستهلك طاقة إضافية ويرفع الإجهاد الميكانيكي بلا عائد.',
          explanationEn:
            'Unnecessary max-speed operation burns extra energy and accelerates mechanical wear.',
        },
      ],
    },
    {
      scenario:
        'بعد تنفيذ تعديل هندسي وصيانة دقيقة، قفزت طاقة ماكينة التعبئة من 80 إلى 150 زجاجة/دقيقة، فأصبحت ماكينة التغطية (110 زجاجة/دقيقة) هي الأبطأ في الخط (الغسيل 120، التعبئة 150، التغطية 110، التغليف 130).',
      scenarioEn:
        'Following an engineering upgrade and precision maintenance, filling capacity jumps from 80 to 150 bottles/min. Capping (110 bottles/min) is now the slowest step (washing 120, filling 150, capping 110, packing 130).',
      question:
        'وفقاً للخطوة الخامسة من خطوات التركيز الخمس لـ Goldratt، ما هو الإجراء الإلزامي التالي لإدارة الموثوقية؟',
      questionEn:
        'According to Goldratt’s fifth focusing step, what is the mandatory next action for reliability management?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'العودة إلى الخطوة الأولى وتحديد القيد الجديد (ماكينة التغطية عند 110) ونقل أولويات الصيانة والاستثمار إليها فوراً لمنع الجمود (Inertia).',
          textEn:
            'Return to step 1, identify the new constraint (capping at 110 bottles/min), and immediately shift maintenance and improvement priorities to it to guard against inertia.',
          isCorrect: true,
          explanation:
            'تنص الخطوة الخامسة على أنه فور كسر القيد يجب العودة للخطوة الأولى وعدم السماح للقصور الذاتي (Inertia) أو اللوائح القديمة بأن تصبح القيد الجديد. استمرار التركيز على التعبئة وحدها بعد انتقال القيد إلى التغطية يهدر الموارد.',
          explanationEn:
            'Step 5 warns that once a constraint is broken, you must return to step 1 and never let inertia become the constraint. Continuing to focus exclusively on filling after capping becomes the weakest link wastes resources.',
        },
        {
          text: 'الاستمرار في شراء قطع غيار إضافية لماكينة التعبئة فقط لأنها كانت القيد التاريخي.',
          textEn:
            'Keep allocating all premium spares solely to the filling machine because it used to be the bottleneck.',
          isCorrect: false,
          explanation:
            'هذا تحديداً هو فخ القصور الذاتي (Inertia) الذي تحذر منه الخطوة الخامسة.',
          explanationEn:
            'This is the exact inertia trap that step 5 explicitly warns against.',
        },
        {
          text: 'التوقف عن أي تحسينات أخرى لأن إنتاجية الخط ارتفعت بالفعل.',
          textEn:
            'Freeze all improvement projects because line throughput already increased.',
          isCorrect: false,
          explanation:
            'التحسين في نظرية القيود دورة مستمرة ولا ينتهي بكسر قيد واحد.',
          explanationEn:
            'TOC is a continuous improvement cycle, not a one-time intervention.',
        },
        {
          text: 'خفض سرعة ماكينة التعبئة إلى 80 زجاجة/دقيقة لإبقاء القيد في مكانه.',
          textEn:
            'Slow filling back down to 80 bottles/min so the constraint stays where it was.',
          isCorrect: false,
          explanation:
            'إهدار الطاقة الجديدة يخفض المبيعات ويخالف أبسط قواعد الهندسة الصناعية.',
          explanationEn:
            'Throwing away newly gained capacity destroys throughput and violates engineering discipline.',
        },
      ],
    },
    {
      scenario:
        'في مصنع أغذية، يطالب المدير المالي بشراء فوهة تعبئة موازية بقيمة 350,000 دولار فوراً لحل مشكلة بطء محطة التعبئة. عند مراجعة سجلات التوقف، اكتشف مهندس CMRP أن الماكينة تفقد 90 دقيقة كل وردية بسبب إيقافها أثناء تبديل الورديات واستراحة الغداء وعدم تجهيز أغطية التعبئة مسبقاً.',
      scenarioEn:
        'In a food plant, finance considers approving a $350,000 parallel filler immediately to fix slow filling output. Reviewing downtime logs, the CMRP engineer discovers the filler loses 90 minutes per shift because it shuts down during shift handovers, meal breaks, and waiting for un-staged supplies.',
      question:
        'أي ترتيب للقرارات يتطابق مع منهجية خطوات التركيز الخمس في نظرية القيود قبل صرف أي ميزانية رأسمالية؟',
      questionEn:
        'Which sequence aligns with TOC’s five focusing steps before committing major capital expenditure?',
      difficulty: 'صعب',
      options: [
        {
          text: 'تنفيذ الخطوة 2 (الاستغلال) والخطوة 3 (الإخضاع) أولاً: إلغاء توقفات الاستراحات وتبديل الورديات وتجهيز المستلزمات مسبقاً، ثم تقييم الحاجة للخطوة 4 (الرفع الرأسمالي) فقط بعد استنفاد السعة المتاحة.',
          textEn:
            'Execute Step 2 (Exploit) and Step 3 (Subordinate) first: eliminate break/handover stops and pre-stage supplies, then consider Step 4 (Elevate with capital) only after current capacity is fully exploited.',
          isCorrect: true,
          explanation:
            'أغلى خطأ في المصانع هو القفز مباشرة من التحديد (1) إلى الرفع الرأسمالي (4)! استرداد 90 دقيقة ضائعة في كل وردية (18.75% من وردية 8 ساعات) يحقق قفزة فورية في المبيعات بأقل تكلفة قبل إنفاق 350,000 دولار.',
          explanationEn:
            'Jumping straight from Step 1 (Identify) to Step 4 (Elevate) wastes capital. Recovering 90 minutes per 8-hour shift (18.75% more running time) unlocks immediate revenue at minimal cost before spending $350,000.',
        },
        {
          text: 'شراء فوهة التعبئة الموازية فوراً لأن الرفع الرأسمالي أسرع طريقة لتفادي التنسيق بين الصيانة والإنتاج.',
          textEn:
            'Buy the parallel filler immediately because capex is faster than coordinating maintenance and operations.',
          isCorrect: false,
          explanation:
            'إذا لم يُعالج هدر الاستراحات وتبديل الورديات، فستفقد الماكينة الجديدة نفس النسبة من وقتها.',
          explanationEn:
            'Unfixed handover and break habits will waste the exact same fraction of time on the new machine.',
        },
        {
          text: 'البدء برفع سرعة محطة التغليف أولاً لتقليص زمن انتظار المنتج النهائي.',
          textEn:
            'Upgrade the packing station first to shorten finished-goods wait time.',
          isCorrect: false,
          explanation:
            'التغليف محطة غير خانقة، وتسريعها لن يعوّض دقيقة واحدة من توقفات التعبئة.',
          explanationEn:
            'Packing is a non-constraint; speeding it up recovers zero lost filler minutes.',
        },
        {
          text: 'إلغاء جميع مهام الصيانة المخططة على خط التعبئة لتوفير وقت الاستراحات.',
          textEn:
            'Cancel all planned maintenance on the filler to free up break time.',
          isCorrect: false,
          explanation:
            'إلغاء الصيانة يولّد أعطالاً مفاجئة طويلة تدمّر مبيعات المصنع بالكامل.',
          explanationEn:
            'Canceling planned maintenance triggers severe unplanned breakdowns that halt all plant sales.',
        },
      ],
    },
  ],
};
