import type { QuizBank } from '../types';

export const quizCmrp24: QuizBank = {
  id: 'quiz-cmrp-2-4',
  questions: [
    {
      scenario:
        'أجرى مهندس موثوقية تحليلاً إحصائياً لبيانات أعطال مجموعة من المضخات الهيدروليكية باستخدام توزيع ويبول، ووجد أن قيمة معامل الشكل بيتا تساوي (Beta = 0.65).',
      scenarioEn:
        'A reliability engineer statistically analyzed the failure data of a group of hydraulic pumps using the Weibull distribution and found the shape parameter beta equal to (Beta = 0.65).',
      question:
        'ما هو التفسير الهندسي لهذه القيمة وفقاً لمعايير SMRP، وما هو القرار الصحيح لاستراتيجية الصيانة؟',
      questionEn:
        'What is the engineering interpretation of this value per SMRP standards, and what is the correct maintenance strategy decision?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'الأعطال تتبع مرحلة "وفيات الرضع (Infant Mortality)" الناتجة عن أخطاء التركيب أو جودة قطع الغيار؛ والحل هو تحسين جودة التدشين والفحص ومنع التدخلات الميكانيكية المتكررة، وليس عمل صيانة وقائية بالزمن.',
          textEn:
            'The failures follow the "infant mortality" stage resulting from installation errors or spare part quality; the solution is improving commissioning and inspection quality and preventing repeated mechanical interventions, not time-based preventive maintenance.',
          isCorrect: true,
          explanation:
            'عندما تكون قيمة بيتا أقل من 1 (Beta < 1.0)، فهذا مؤشر قاطع على أن معدل الفشل ينخفض مع مرور الوقت (Infant Mortality / Early Failure). الأسباب الشائعة هي عيوب التصنيع، أخطاء التركيب، أو التلوث أثناء التجميع. فرض صيانة وقائية دورية بالزمن سيزيد الطين بلة بإعادة المعدة لنقطة البداية الخطرة!',
          explanationEn:
            'When beta is less than 1 (Beta < 1.0), this decisively indicates a decreasing failure rate over time (infant mortality / early failure). Common causes are manufacturing defects, installation errors, or assembly contamination. Imposing periodic time-based preventive maintenance makes things worse by resetting the asset into the early failure zone!',
        },
        {
          text: 'الأعطال تتبع مرحلة التآكل والتقادم الطبيعي (Wear-out)، ويجب تقليل الفترات بين العمرات الدورية.',
          textEn:
            'The failures follow the natural wear-out stage, and the intervals between periodic overhauls must be reduced.',
          isCorrect: false,
          explanation:
            'مرحلة التآكل تتطلب أن تكون بيتا أكبر من 1 (Beta > 1.0)، وتقليص الفترات عند β = 0.65 يضاعف الأعطال المبكرة.',
          explanationEn:
            'The wear-out stage requires beta greater than 1 (Beta > 1.0); shortening intervals at β = 0.65 multiplies early failures.',
        },
        {
          text: 'المضخات تعمل بموثوقية كاملة 100% ولا تحتاج لأي متابعة.',
          textEn:
            'The pumps operate at 100% full reliability and need no monitoring at all.',
          isCorrect: false,
          explanation:
            'بيتا 0.65 تعني وجود أعطال مبكرة متكررة تحتاج لضبط الجودة وفحص الاستلام.',
          explanationEn:
            'Beta 0.65 indicates recurring early failures requiring quality control and acceptance checks.',
        },
        {
          text: 'يجب زيادة سرعة دوران المضخة بنسبة 35% لرفع قيمة بيتا إلى 1.',
          textEn:
            'The pump rotation speed must be increased by 35% to raise the beta value to 1.',
          isCorrect: false,
          explanation:
            'معامل بيتا مؤشر إحصائي لشكل معدل الفشل ولا علاقة له بزيادة سرعة الدوران الميكانيكية.',
          explanationEn:
            'Beta is a statistical shape parameter of the failure rate and cannot be raised by increasing shaft speed.',
        },
      ],
    },
    {
      scenario:
        'أظهر تحليل ويبول لصمامات تحكم إلكترونية أن قيمة معامل الشكل (Beta = 1.05) تقريباً. اقترح رئيس قسم الصيانة جدولة استبدال وقائي لجميع الصمامات كل 6 أشهر.',
      scenarioEn:
        'A Weibull analysis of electronic control valves showed the shape parameter value (Beta = 1.05) approximately. The maintenance department head proposed scheduling preventive replacement of all valves every 6 months.',
      question:
        'كيف يقيّم مهندس الموثوقية (CMRP) هذا المقترح استناداً لخصائص توزيع ويبول؟',
      questionEn:
        'How does the reliability engineer (CMRP) evaluate this proposal based on the Weibull distribution characteristics?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'مقترح غير مجدٍ اقتصادياً وهندسياً؛ لأن بيتا القريبة من 1 (Beta ≈ 1.0) تعني أن معدل الفشل عشوائي تماماً وثابت مع الزمن (Exponential Distribution)، والاستبدال المجدول بالزمن لن يقلل احتمالية الفشل بل يهدر الميزانية.',
          textEn:
            'An economically and engineering-ineffective proposal; beta close to 1 (Beta ≈ 1.0) means the failure rate is completely random and constant over time (exponential distribution), and time-scheduled replacement will not reduce failure probability but waste budget.',
          isCorrect: true,
          explanation:
            'عندما تكون بيتا تساوي 1 تقريباً (Beta ≈ 1.0)، يكون معدل الفشل ثابتاً (Constant Failure Rate) كالأعطال العشوائية للدوائر الإلكترونية. احتمالية عطل الصمام الجديد في الغد مطابقة لاحتمالية عطل صمام يعمل منذ عام. التكتيك المناسب هو المراقبة المشروطة CBM للحرجة أو التشغيل حتى العطل RTF لغير الحرجة.',
          explanationEn:
            'When beta is approximately 1 (Beta ≈ 1.0), the failure rate is constant, like random electronic circuit failures. A brand-new valve has the same failure probability tomorrow as a one-year-old valve. The right tactic is CBM for critical assets or deliberate RTF for non-critical ones.',
        },
        {
          text: 'مقترح ممتاز لأن تغيير الصمامات كل 6 أشهر يضمن عدم تعطلها نهائياً.',
          textEn:
            'An excellent proposal because replacing the valves every 6 months guarantees they never fail.',
          isCorrect: false,
          explanation:
            'الصمامات ذات الفشل العشوائي قد تفشل بعد 3 أيام من الاستبدال الجديد تماماً كما تفشل القديمة.',
          explanationEn:
            'Random-failure valves can fail 3 days after replacement just as easily as older ones.',
        },
        {
          text: 'يجب استبدال الصمامات كل شهر بدلاً من 6 أشهر.',
          textEn:
            'The valves should be replaced every month instead of 6 months.',
          isCorrect: false,
          explanation:
            'مضاعفة الاستبدال تهدر قطع الغيار وتضيف خطر أخطاء التركيب دون أي فائدة اعتمادية.',
          explanationEn:
            'More frequent replacement wastes spares and adds installation-error risk with zero reliability benefit.',
        },
        {
          text: 'بيتا = 1 تعني أن الصمامات لا تفشل إطلاقاً.',
          textEn: 'Beta = 1 means the valves never fail at all.',
          isCorrect: false,
          explanation:
            'بيتا = 1 تعني معدل فشل ثابت (λ ثابتة) وليس انعدام الأعطال.',
          explanationEn:
            'Beta = 1 means a constant failure rate (constant λ), not zero failures.',
        },
      ],
    },
    {
      scenario:
        'أظهرت دراسة ويبول لبطانات فرامل سيور الفحم في محطة طاقة أن معامل الشكل يساوي (Beta = 3.8)، مع عمر مميز (Eta = 5000 ساعة تشغيل).',
      scenarioEn:
        'A Weibull study of coal conveyor brake linings at a power station showed the shape parameter equal to (Beta = 3.8), with a characteristic life (Eta = 5000 operating hours).',
      question:
        'ما هو التكتيك الأمثل للصيانة في هذه الحالة، وماذا يعني الرقم Eta = 5000 ساعة تحديداً؟',
      questionEn:
        'What is the optimal maintenance tactic in this case, and what does Eta = 5000 hours specifically mean?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تطبيق الصيانة الوقائية المجدولة بالزمن قبل جرف التآكل (قرب عمر B10)؛ لأن بيتا 3.8 تعني تآكلاً ميكانيكياً منضبطاً يقارب التوزيع الطبيعي، وإيتا 5000 ساعة تعني أن 63.2% من البطانات ستفشل عند بلوغ 5000 ساعة.',
          textEn:
            'Apply time-based scheduled preventive replacement before the wear-out cliff (near B10 life); beta 3.8 indicates disciplined mechanical wear-out near the normal distribution, and eta 5000h means 63.2% of linings will fail by 5000 operating hours.',
          isCorrect: true,
          explanation:
            'عندما تصل بيتا إلى 3.5–4، يماثل ويبول التوزيع الطبيعي (Normal Distribution)، حيث يوجد عمر تآكل واضح تنجح معه الصيانة الوقائية بالزمن. أما إيتا (η = 5000h) فهي العمر المميز الذي يفشل عنده دائماً 63.2% من المجتمع (1 - 1/e)، لذا يجب استبدال البطانات قبل 5000 ساعة بكثير (حوالي 2,750 ساعة عند B10).',
          explanationEn:
            'At beta 3.5–4, Weibull approximates the normal distribution with a clear wear-out cliff where time-based PM excels. Eta (η = 5000h) is the characteristic life where 63.2% (1 - 1/e) of the population fails, so replacement must be scheduled well before 5000h (around 2,750h at B10).',
        },
        {
          text: 'ترك البطانات تعمل حتى 5000 ساعة ثم استبدالها، لأن 50% فقط تكون قد تآكلت حينها.',
          textEn:
            'Run the linings to 5000 hours and then replace them, because only 50% will have worn out by then.',
          isCorrect: false,
          explanation:
            'فخ امتحان شهير! إيتا ليست الوسيط (50%) بل 63.2% — انتظار 5000 ساعة يعني ترك ثلثي البطانات تنهار فعلياً قبل الاستبدال!',
          explanationEn:
            'Classic exam trap! Eta is NOT the median (50%) — it is 63.2%. Waiting until 5000h lets nearly two-thirds fail in service!',
        },
        {
          text: 'ترك البطانات لتعمل حتى تنكسر وتتوقف تماماً (Run to Failure).',
          textEn:
            'Leave the linings to run until they break and stop completely (run to failure).',
          isCorrect: false,
          explanation:
            'تركها تفشل يعطل سيور الفحم ويهدد السلامة ويدمر الأقراص الحديدية المجاورة.',
          explanationEn:
            'Running brake linings to failure halts coal conveyors, threatens safety, and destroys adjacent brake discs.',
        },
        {
          text: 'تجاهل قيمة بيتا وإيتا والاعتماد فقط على سعر البطانة لتحديد موعد التغيير.',
          textEn:
            'Ignore beta and eta and rely solely on lining price to set the replacement interval.',
          isCorrect: false,
          explanation:
            'قرار الصيانة في CMRP يعتمد على فيزياء الفشل والبيانات الإحصائية لا على السعر وحده.',
          explanationEn:
            'CMRP maintenance decisions rely on failure physics and statistical data, not component price alone.',
        },
      ],
    },
    {
      scenario:
        'عملت مضخة بترولية لمدة 8000 ساعة تشغيل خلال العام، وتعرضت لـ 4 أعطال مفاجئة استغرقت زمناً إجمالياً للإصلاح الفعلي قدره 40 ساعة.',
      scenarioEn:
        'An oil pump operated for 8000 operating hours during the year and experienced 4 sudden failures that took a total active repair time of 40 hours.',
      question:
        'ما هي قيمة متوسط الوقت بين الأعطال (MTBF)، ومتوسط وقت الإصلاح (MTTR)، ونسبة الإتاحة الذاتية (Inherent Availability) لهذه المضخة؟',
      questionEn:
        'What are the values of Mean Time Between Failures (MTBF), Mean Time To Repair (MTTR), and Inherent Availability (Ai) for this pump?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'MTBF = 2000 ساعة، MTTR = 10 ساعات، والإتاحة الذاتية Ai = 99.50%.',
          textEn:
            'MTBF = 2000 hours, MTTR = 10 hours, and inherent availability Ai = 99.50%.',
          isCorrect: true,
          explanation:
            'الحساب الهندسي الدقيق:\n1. MTBF = 8000 ساعة ÷ 4 أعطال = 2000 ساعة.\n2. MTTR = 40 ساعة إصلاح ÷ 4 أعطال = 10 ساعات.\n3. الإتاحة الذاتية Ai = MTBF ÷ (MTBF + MTTR) = 2000 ÷ (2000 + 10) = 2000 ÷ 2010 = 99.50%.',
          explanationEn:
            'Exact engineering calculation:\n1. MTBF = 8000 hours ÷ 4 failures = 2000 hours.\n2. MTTR = 40 repair hours ÷ 4 failures = 10 hours.\n3. Inherent availability Ai = MTBF ÷ (MTBF + MTTR) = 2000 ÷ (2000 + 10) = 2000 ÷ 2010 = 99.50%.',
        },
        {
          text: 'MTBF = 8000 ساعة، MTTR = 40 ساعة، والإتاحة = 80%.',
          textEn: 'MTBF = 8000 hours, MTTR = 40 hours, and availability = 80%.',
          isCorrect: false,
          explanation: 'لم يتم القسمة على عدد الأعطال (4) لحساب المتوسطات.',
          explanationEn:
            'You must divide both operating hours and repair hours by the 4 failures to get the means.',
        },
        {
          text: 'MTBF = 400 ساعة، MTTR = 4 ساعات، والإتاحة = 90%.',
          textEn: 'MTBF = 400 hours, MTTR = 4 hours, and availability = 90%.',
          isCorrect: false,
          explanation: 'أرقام وحسابات خاطئة لا تطابق المعطيات.',
          explanationEn:
            'Incorrect numbers that do not match the given operating and repair data.',
        },
        {
          text: 'لا يمكن حساب الإتاحة إلا إذا كانت المضخة تعمل بدون توقف لمدة 10 سنوات.',
          textEn:
            'Availability cannot be calculated unless the pump operates continuously for 10 years.',
          isCorrect: false,
          explanation:
            'معايير SMRP تحسب هذه المؤشرات شهرياً وربع سنوياً وسنوياً لمتابعة أداء الأصول.',
          explanationEn:
            'SMRP metrics calculate these KPIs monthly, quarterly, and annually to track asset performance.',
        },
      ],
    },
    {
      scenario:
        'في مراجعة أداء خط تعبئة، أظهر تقرير الهندسة أن الإتاحة الذاتية (Ai) للمعدة تساوي 98.0%، بينما اشتكى مدير الإنتاج أن المعدة لم تكن متاحة فعلياً سوى 92.6% من الوقت (Ao). اتضح أن متوسط وقت انتظار قطع الغيار وتصاريح العمل (ALDT) كان 30 ساعة في كل عطل.',
      scenarioEn:
        'In a packaging line review, engineering reported Inherent Availability (Ai) of 98.0%, while the production manager complained the machine was actually available only 92.6% of the time (Ao). Records showed an average Administrative & Logistics Delay Time (ALDT) of 30 hours per failure.',
      question:
        'ما سبب الفجوة الكبيرة بين Ai (98.0%) و Ao (92.6%)، وكيف يعالجها مهندس الموثوقية؟',
      questionEn:
        'What causes the wide gap between Ai (98.0%) and Ao (92.6%), and how should the reliability engineer close it?',
      difficulty: 'صعب',
      options: [
        {
          text: 'الإتاحة الذاتية (Ai) تقيس الإصلاح الفعلي (MTTR) فقط وتتجاهل تأخيرات الانتظار، بينما الإتاحة التشغيلية (Ao) تشمل إجمالي التوقف (MDT) بما فيه انتظار القطع والتصاريح؛ والحل هو تحسين التخطيط وتجهيز حزم العمل (Kitting) وإدارة المخازن.',
          textEn:
            'Inherent Availability (Ai) only counts active repair time (MTTR) and ignores delays, whereas Operational Availability (Ao) includes total Mean Downtime (MDT) such as spares and permit delays; closing the gap requires better planning, work kitting, and storeroom readiness.',
          isCorrect: true,
          explanation:
            'هذا أحد أهم الفروق في امتحان CMRP: الإتاحة الذاتية Ai = MTBF / (MTBF + MTTR) تعكس التصميم المثالي، أما الإتاحة التشغيلية Ao = MTBM / (MTBM + MDT) فهي ما يعيشه المصنع فعلاً لأنها تشمل تأخيرات اللوجستيات والمخازن وتصاريح العمل والصيانة المجدولة.',
          explanationEn:
            'This is a key CMRP exam distinction: Inherent Availability Ai = MTBF / (MTBF + MTTR) reflects ideal design, whereas Operational Availability Ao = MTBM / (MTBM + MDT) reflects plant reality because MDT includes logistics, storeroom, permit delays, and preventive downtime.',
        },
        {
          text: 'يوجد خطأ في معادلة الإنتاج لأن Ao يجب أن تكون دائماً أكبر من Ai.',
          textEn:
            'Production miscalculated because Ao must always be higher than Ai.',
          isCorrect: false,
          explanation:
            'العكس هو الصحيح رياضياً: لأن MDT أكبر من أو يساوي MTTR دائماً، فإن Ao أقل من أو تساوي Ai دائماً.',
          explanationEn:
            'The opposite is mathematically true: because MDT is always greater than or equal to MTTR, Ao is always less than or equal to Ai.',
        },
        {
          text: 'الحل هو شراء معدة جديدة تماماً لأن المعدة الحالية غير موثوقة.',
          textEn:
            'The solution is buying a brand-new machine because the current asset is unreliable.',
          isCorrect: false,
          explanation:
            'المعدة نفسها ذات إتاحة ذاتية ممتازة (98%)! المشكلة تنظيمية في المخازن والتخطيط لا في تصميم المعدة.',
          explanationEn:
            'The machine itself has strong inherent availability (98%)! The bottleneck is storeroom and planning delays, not machine design.',
        },
        {
          text: 'استخدام MTTF بدلاً من MTBF سيحل الفجوة تلقائياً.',
          textEn:
            'Using MTTF instead of MTBF will automatically eliminate the gap.',
          isCorrect: false,
          explanation:
            'MTTF مخصص للمكونات غير القابلة للإصلاح (مثل المصباح أو الفيوز) ولا يعالج تأخيرات المخازن.',
          explanationEn:
            'MTTF applies to non-repairable items (like bulbs or fuses) and does not fix storeroom delays.',
        },
      ],
    },
    {
      scenario:
        'أحد مديري المصانع يرغب في رفع نسبة الإتاحة (Availability) لضاغط هواء حرج (MTBF = 500 ساعة، MTTR = 25 ساعة، Ai = 95.24%)، ويسأل مهندس الموثوقية: "هل نركز على زيادة MTBF أم تقليل MTTR؟"',
      scenarioEn:
        'A plant manager wants to raise availability for a critical air compressor (MTBF = 500h, MTTR = 25h, Ai = 95.24%) and asks the reliability engineer: "Should we focus on raising MTBF or cutting MTTR?"',
      question: 'وفقاً لمنهجية SMRP، ما هي الإجابة الهندسية الأكثر دقة وشمولاً؟',
      questionEn:
        'According to SMRP methodology, what is the most accurate and comprehensive engineering answer?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'كلاهما ضروري ومتكامل؛ خفض MTTR بالتخطيط وحزم العمل (Kitting) يحقق قفزة أسرع وأقل تكلفة على المدى القصير، بينما رفع MTBF بالموثوقية يمنع الأعطال جذرياً، والجمع بينهما هو الطريق للمستوى العالمي (> 98%).',
          textEn:
            'Both are necessary and complementary; cutting MTTR via planning and kitting delivers a faster, lower-cost short-term jump, while raising MTBF via reliability engineering eliminates failures at the root, and combining both reaches World-Class (> 98%).',
          isCorrect: true,
          explanation:
            'رياضياً على هذا الضاغط: رفع MTBF بنسبة 50% (إلى 750h) يرفع Ai إلى 96.77%، بينما خفض MTTR بنسبة 50% (إلى 12.5h) يرفع Ai إلى 97.56%، والجمع بينهما يقفز بها إلى 98.36% (مستوى عالمي).',
          explanationEn:
            'Mathematically on this compressor: +50% MTBF (750h) raises Ai to 96.77%, whereas -50% MTTR (12.5h) raises Ai to 97.56%, and combining both reaches 98.36% (World-Class).',
        },
        {
          text: 'التركيز فقط على MTTR وجعل الفنيين يركضون بسرعة أكبر في الورشة.',
          textEn:
            'Focus only on MTTR and make technicians rush faster in the workshop.',
          isCorrect: false,
          explanation:
            'السرعة العشوائية تسبب حوادث سلامة وتزيد من أخطاء التركيب ووفيات الرضع (β < 1).',
          explanationEn:
            'Rushing causes safety incidents and induces assembly errors that drive infant mortality (β < 1).',
        },
        {
          text: 'التركيز فقط على MTBF وتجاهل زمن الإصلاح تماماً حتى لو استغرق شهوراً.',
          textEn:
            'Focus only on MTBF and completely ignore repair time even if it takes months.',
          isCorrect: false,
          explanation:
            'إذا استغرق الإصلاح وقتاً طويلاً فإن الإتاحة ستنهار وتتوقف أرباح المصنع.',
          explanationEn:
            'Long repair durations still drag availability down and halt plant revenue.',
        },
        {
          text: 'إلغاء قياس كلا المؤشرين والاعتماد على عدد ساعات العمل الإضافي للفنيين.',
          textEn:
            'Stop measuring both indicators and rely on technician overtime hours.',
          isCorrect: false,
          explanation:
            'ساعات العمل الإضافي مؤشر تكلفة وتفاعلية وليس مؤشر موثوقية أو إتاحة أصول.',
          explanationEn:
            'Overtime hours measure cost and reactivity, not asset reliability or availability.',
        },
      ],
    },
  ],
};
