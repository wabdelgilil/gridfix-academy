import type { QuizBank } from '../types';

export const quizCmrp52: QuizBank = {
  id: 'quiz-cmrp-5-2',
  questions: [
    {
      scenario:
        'أنفقت شركة بتروكيماويات مبلغ 100 ألف دولار على دورة تدريبية خارجية لفنيي الصيانة حول المحاذاة بالليزر. في ختام الدورة، أظهر استبيان التقييم أن 96% من المتدربين راضون جداً عن المدرب والقاعة والضيافة.',
      scenarioEn:
        'A petrochemical plant spent $100,000 on an external laser alignment course for maintenance technicians. At the end of the course, 96% of trainees rated the instructor, venue, and hospitality as excellent.',
      question:
        'وفقاً لنموذج كيركباتريك (Kirkpatrick)، أي مستوى يمثله هذا الاستبيان، وما هو القصور الإداري عند الاكتفاء به؟',
      questionEn:
        'Under the Kirkpatrick evaluation model, which level does this survey represent, and what is the management flaw in stopping there?',
      difficulty: 'سهل',
      options: [
        {
          text: 'المستوى 1 (رد الفعل — Reaction) فقط؛ وهو انطباع أولي لا يثبت اكتساب المهارة (L2) ولا التطبيق الميداني (L3) ولا انخفاض الأعطال (L4).',
          textEn:
            'Level 1 (Reaction) only; it captures immediate impressions and does not prove skill acquisition (L2), field transfer (L3), or failure reduction (L4).',
          isCorrect: true,
          explanation:
            'نموذج كيركباتريك يتدرج من رد الفعل (L1) إلى التعلّم (L2) ثم السلوك الميداني (L3) وأخيراً النتائج والعائد (L4). الاكتفاء باستبيان الرضا خطأ شائع لا يربط ميزانية التدريب بأي أثر على موثوقية الأصول.',
          explanationEn:
            'Kirkpatrick progresses from Reaction (L1) to Learning (L2), Behavior (L3), and Results (L4). Relying on smile sheets alone leaves training spend completely disconnected from asset reliability.',
        },
        {
          text: 'المستوى 4 (النتائج — Results) لأنه يعكس رضا جميع المشاركين بنسبة تقارب الكمال.',
          textEn:
            'Level 4 (Results) because nearly every attendee expressed high satisfaction.',
          isCorrect: false,
          explanation:
            'المستوى الرابع يُقاس بمؤشرات المصنع مثل انخفاض أعطال عدم المحاذاة وارتفاع MTBF وتراجع تكلفة إعادة العمل، لا باستبيان الرضا.',
          explanationEn:
            'Level 4 is measured by plant outcomes such as fewer misalignment failures, higher MTBF, and reduced rework cost — never by satisfaction surveys.',
        },
        {
          text: 'المستوى 3 (السلوك — Behavior) لأن تقييم المدرب يدل على التزام الفنيين بالحضور الكامل.',
          textEn:
            'Level 3 (Behavior) because positive ratings confirm full class attendance.',
          isCorrect: false,
          explanation:
            'السلوك الميداني (L3) يُقاس بملاحظة استخدام الأداة فعلياً داخل الورشة والمصنع بعد أسابيع من الدورة، وليس بالحضور.',
          explanationEn:
            'Behavior (L3) requires observing actual tool usage on live jobs weeks after training, not merely attending class.',
        },
        {
          text: 'المستوى 2 (التعلّم — Learning) لأن القاعة المريحة تضمن استيعاب المحتوى الهندسي تلقائياً.',
          textEn:
            'Level 2 (Learning) because a comfortable room ensures automatic technical mastery.',
          isCorrect: false,
          explanation:
            'التعلّم (L2) يحتاج اختباراً معرفياً أو تطبيقاً عملياً مقيساً قبل الدورة وبعدها لإثبات اكتساب المعرفة.',
          explanationEn:
            'Learning (L2) requires objective pre/post assessments or bench demonstrations to verify knowledge gain.',
        },
      ],
    },
    {
      scenario:
        'بعد مراجعة سجلات الأعطال عقب العمرة السنوية، اكتشف مهندس الموثوقية أن 40% من المحركات التي استُبدلت محاملها تعرّضت لعطل مبكر خلال الأسبوع الأول (Infant Mortality)، وتبيّن أن عدداً من الفنيين يستخدمون المطرقة بدلاً من جهاز التسخين الحثي.',
      scenarioEn:
        'After reviewing failure records following an annual turnaround, a reliability engineer found that 40% of motors with newly replaced bearings failed within the first week (Infant Mortality). Field checks revealed several technicians were hammering bearings instead of using an induction heater.',
      question:
        'ما هو الإجراء الإداري والهندسي الأنسب لمنع تكرار هذا النمط فوراً وضبط التكليف المستقبلي؟',
      questionEn:
        'What is the most effective management and engineering action to stop this pattern and control future task assignments?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'بناء مصفوفة جدارات (Competency Matrix) تحدد مهارة تركيب المحامل بالحرارة، وحظر التكليف المنفرد لمن هم دون المستوى L3، مع إطلاق برنامج تدريب على رأس العمل (OJT).',
          textEn:
            'Establish a Competency Matrix defining heated bearing mounting, restrict solo assignment below Level 3, and launch structured On-the-Job Training (OJT).',
          isCorrect: true,
          explanation:
            'تكليف فني غير مؤهل (L1 أو L2) بتركيب محامل أصول حرجة يولّد وفيات رضع مباشرة. مصفوفة الجدارات تربط صلاحية التكليف بالقدرة الموثّقة وتوجّه التدريب العملي بدقة.',
          explanationEn:
            'Assigning unqualified (L1/L2) technicians to critical bearing mounting directly causes infant mortality. A Competency Matrix gates task dispatch on verified mastery and targets OJT precisely.',
        },
        {
          text: 'توقيع عقوبات مالية جماعية على جميع الفنيين لرفع مستوى الحذر العام.',
          textEn:
            'Issue across-the-board pay deductions to raise general caution.',
          isCorrect: false,
          explanation:
            'العقاب الجماعي لا يعالج غياب التأهيل أو الأداة القياسية، بل يضر بالشفافية والإبلاغ عن الأخطاء.',
          explanationEn:
            'Collective punishment ignores the skill and tooling gap while undermining reporting culture and morale.',
        },
        {
          text: 'إعادة إرسال جميع الفنيين إلى محاضرة نظرية مدتها يومان دون تطبيق عملي على محرك حقيقي.',
          textEn:
            'Send every technician to a two-day lecture with no hands-on motor practice.',
          isCorrect: false,
          explanation:
            'المهارة اليدوية الدقيقة لا تُبنى بالمحاضرات فقط؛ يلزم تحديد الفجوة الفردية والتدريب العملي الميداني (OJT).',
          explanationEn:
            'Precision mechanical mounting cannot be fixed by lectures alone; targeted assessment and live OJT are required.',
        },
        {
          text: 'زيادة مخزون المحامل الاحتياطية في المستودع لاستبدال المحامل التالفة بسرعة أكبر.',
          textEn:
            'Increase spare bearing inventory so failed bearings can be swapped faster.',
          isCorrect: false,
          explanation:
            'تضخيم المخزون يموّل الهدر ويعالج العَرض لا السبب الجذري المتمثل في خطأ التركيب.',
          explanationEn:
            'Adding spares finances ongoing waste and treats the symptom instead of eliminating improper installation.',
        },
      ],
    },
    {
      scenario:
        'يطلب مدير الصيانة منك تصنيف فني جديد أنهى لتوه دورة تمهيدية في تحليل الاهتزازات، ولكنه لم يجمع قراءات ميدانية منفرداً بعد على المضخات الحرجة.',
      scenarioEn:
        'A maintenance manager asks you to classify a newly hired technician who just completed an introductory vibration course but has not yet collected field readings independently on critical pumps.',
      question:
        'ما هو المستوى الصحيح له في مصفوفة الجدارات الرباعية المعتمدة (L1–L4)، وما قرار التكليف المناسب؟',
      questionEn:
        'Which level on the standard 4-level Competency Matrix applies, and what is the proper dispatch decision?',
      difficulty: 'سهل',
      options: [
        {
          text: 'المستوى 1 (مبتدئ — Novice): لديه معرفة نظرية عامة، ولا يجوز تكليفه منفرداً على أصول حرجة بل يبدأ بمرافقة فني مستوى 4.',
          textEn:
            'Level 1 (Novice): holds foundational theory only; must not work solo on critical assets and should shadow a Level 4 coach.',
          isCorrect: true,
          explanation:
            'السلم الرباعي: L1 مبتدئ (نظري فقط)، L2 يعمل تحت إشراف مباشر، L3 مستقل ومتمكن (الهدف التشغيلي للمهام الحرجة)، وL4 خبير ومدرّب.',
          explanationEn:
            'Standard ladder: L1 Novice (theory only), L2 Supervised practice, L3 Independent target for critical work, and L4 Master/OJT Coach.',
        },
        {
          text: 'المستوى 3 (مستقل ومتمكن — Independent) لأن اجتياز الدورة النظرية يكفي للعمل المنفرد.',
          textEn:
            'Level 3 (Independent) because completing the introductory course clears him for solo work.',
          isCorrect: false,
          explanation:
            'المعرفة النظرية (L2 في كيركباتريك) لا تساوي الاستقلالية الميدانية (L3 في مصفوفة الجدارات).',
          explanationEn:
            'Classroom knowledge does not equal verified independent execution on live equipment.',
        },
        {
          text: 'المستوى 4 (خبير ومدرّب — Coach) لتشجيعه على تدريب زملائه الأقدم.',
          textEn:
            'Level 4 (Master Coach) to motivate him to mentor senior crew members.',
          isCorrect: false,
          explanation:
            'المستوى الرابع يُمنح فقط لمن يثبت قدرة متقدمة على تشخيص الأعطال المعقدة وتدريب الآخرين عملياً.',
          explanationEn:
            'Level 4 is strictly reserved for proven experts capable of diagnosing complex faults and coaching others via OJT.',
        },
        {
          text: 'المستوى 2 (تحت الإشراف — Supervised) مع السماح له بالعمل المنفرد في المناوبات الليلية فقط.',
          textEn:
            'Level 2 (Supervised) while allowing solo work during night shifts.',
          isCorrect: false,
          explanation:
            'تخفيف معيار الإشراف في المناوبة الليلية يرفع احتمالية الأخطاء والحوادث عند غياب الدعم الفني.',
          explanationEn:
            'Waiving supervision on night shifts dramatically raises error and safety risk when backup is limited.',
        },
      ],
    },
    {
      scenario:
        'كشفت دراسة زمن المفتاح (Wrench Time) في مصنع متوسط الحجم أن الفني الميكانيكي ينتظر في المتوسط 90 دقيقة وصول الكهربائي لفصل محرك صغير، ثم ينتظر 60 دقيقة أخرى وصول فني الأجهزة لمعايرة الحساس البسيط بعد إغلاق المضخة.',
      scenarioEn:
        'A wrench-time study at a mid-sized plant showed a mechanical technician waits an average of 90 minutes for an electrician to disconnect a small motor, and another 60 minutes for an I&C tech to recalibrate a basic sensor after reassembly.',
      question:
        'ما هو الحل المنهجي الذي يرفع زمن المفتاح دون المساس بقواعد السلامة وعزل الطاقة (LOTO)؟',
      questionEn:
        'Which systematic solution boosts wrench time without compromising energy isolation (LOTO) safety?',
      difficulty: 'متوسط',
      options: [
        {
          text: 'تنفيذ برنامج تعدد المهارات (Multi-Skilling / Cross-Skilling) بتدريب واعتماد الفني الميكانيكي على مهام الفصل الكهربائي البسيط الآمن والمعايرة الأولية.',
          textEn:
            'Implement a certified Multi-Skilling / Cross-Skilling program authorizing trained mechanics to safely perform minor motor isolation and basic calibration.',
          isCorrect: true,
          explanation:
            'تعدد المهارات يزيل أوقات الانتظار الناتجة عن حواجز التخصص الضيقة، ما يقلص زمن التوقف الكلي ويرفع الإنتاجية الفعلية مع الالتزام الكامل بـ LOTO.',
          explanationEn:
            'Multi-skilling eliminates inter-craft handoff delays, slashing turnaround duration and raising wrench time while preserving full LOTO discipline.',
        },
        {
          text: 'السماح للميكانيكي بفصل الكابلات الحية مباشرة لتوفير انتظار الكهربائي.',
          textEn:
            'Allow mechanics to disconnect energized cables directly to avoid waiting.',
          isCorrect: false,
          explanation:
            'مخالفة سلامة قاتلة تعرض الفني للصعق الكهربائي وخرق صريح لقوانين عزل الطاقة.',
          explanationEn:
            'A fatal safety violation that exposes technicians to electrocution and breaches LOTO law.',
        },
        {
          text: 'تعيين عدد مضاعف من فنيي الكهرباء والأجهزة دون تغيير حدود التخصصات.',
          textEn:
            'Double the electrical and I&C headcount while leaving rigid craft silos intact.',
          isCorrect: false,
          explanation:
            'تضخيم العمالة يرفع التكلفة الثابتة دون معالجة جذر المشكلة المتمثل في تتابع الانتظار.',
          explanationEn:
            'Adding headcount inflates fixed labor cost without removing the sequential handoff bottleneck.',
        },
        {
          text: 'إلغاء فحص المعايرة النهائي بعد تبديل مانع التسرب لتسليم المضخة مبكراً.',
          textEn:
            'Skip final sensor calibration after seal replacement to hand back the pump sooner.',
          isCorrect: false,
          explanation:
            'إلغاء التحقق النهائي يدفع أعطالاً تشغيلية وأخطاء قياس مباشرة عند إعادة التشغيل.',
          explanationEn:
            'Skipping post-work calibration introduces hidden operational faults immediately on startup.',
        },
      ],
    },
    {
      scenario:
        'تخصص شركتك 60 ألف دولار سنوياً لتطوير مهارات 24 فنياً، واقترح مدير الصيانة صرف 75% من الميزانية على دورات فندقية عامة لجميع الفريق بالتساوي، بينما تظهر مصفوفة الجدارات أن 60% من الأعطال تتركز في ضعف مهارة الاهتزازات لدى 6 فنيين فقط.',
      scenarioEn:
        'Your plant budgets $60,000 annually to develop 24 technicians. A manager proposes spending 75% equally on generic hotel seminars for everyone, even though the Competency Matrix shows 60% of repeat failures stem from vibration-skill gaps in just 6 technicians.',
      question:
        'ما هو القرار الأصح وفق منهجية تحليل الفجوة المهارية (Skills Gap Analysis) ونموذج 70–20–10؟',
      questionEn:
        'Which decision best aligns with Skills Gap Analysis and the 70–20–10 learning model?',
      difficulty: 'صعب',
      options: [
        {
          text: 'توجيه الميزانية للفجوات الأعلى أثراً (تحليل الاهتزازات للفنيين الستة)، وتخصيص معظم وقت التعلّم للتدريب العملي الميداني (70% OJT) ومرافقة خبير (20%) بدل الندوات العامة.',
          textEn:
            'Target budget at the highest-impact gap (vibration for the 6 technicians), allocating most development time to hands-on OJT (70%) and coaching (20%) rather than generic seminars.',
          isCorrect: true,
          explanation:
            'تحليل الفجوة المهارية يمنع هدر الميزانية في تدريب مهارات مكتملة أصلاً، بينما يضمن نموذج 70–20–10 ترجمة المعرفة إلى سلوك ميداني مستدام (L3 وL4).',
          explanationEn:
            'Skills Gap Analysis prevents funding already-met competencies, while 70–20–10 converts targeted training into sustained field behavior (L3/L4).',
        },
        {
          text: 'توزيع الميزانية بالتساوي على الجميع لمنع أي حساسية داخل الفريق، حتى لو كانت المهارات مكتملة.',
          textEn:
            'Split the budget equally across everyone to avoid perceptions of unfairness, even for met skills.',
          isCorrect: false,
          explanation:
            'العدالة التدريبية تعني إغلاق الفجوة الفعلية لكل فرد، لا إنفاق المال على مهارات متقنة بالفعل.',
          explanationEn:
            'Training fairness means closing each individual’s real gap, not spending equally on competencies already mastered.',
        },
        {
          text: 'تحويل كامل الميزانية لمؤتمر سنوي واحد خارج البلاد بهدف رفع الروح المعنوية.',
          textEn:
            'Redirect the entire budget to one overseas annual conference to boost morale.',
          isCorrect: false,
          explanation:
            'يحقق مؤقتاً رد فعل إيجابي (L1) لكنه لا يعالج جذور أعطال الاهتزازات الميدانية.',
          explanationEn:
            'May briefly lift Reaction (L1), yet leaves the underlying vibration failure gap completely unresolved.',
        },
        {
          text: 'إلغاء جميع البرامج التدريبية هذا العام لأن 18 فنياً لا يواجهون فجوة حرجة.',
          textEn:
            'Cancel all training this year because 18 technicians have no critical gap.',
          isCorrect: false,
          explanation:
            'إهمال تدريب الفئة ذات الفجوة الحرجة يبقي 60% من الأعطال قائمة بتكلفة أعلى بكثير من ميزانية التدريب.',
          explanationEn:
            'Leaving the critical gap unaddressed sustains 60% of repeat failures at a cost far exceeding the training budget.',
        },
      ],
    },
    {
      scenario:
        'بعد 4 أشهر من تدريب فنيي الصيانة على جهاز المحاذاة بالليزر وتوفير الجهازيْن في الورشة، سألتك الإدارة التنفيذية عن الدليل الذي يثبت أن التدريب وصل فعلاً إلى المستوى الرابع (Results) من نموذج كيركباتريك.',
      scenarioEn:
        'Four months after laser alignment training and purchasing two laser units for the shop, executive leadership asks for proof that the program achieved Kirkpatrick Level 4 (Results).',
      question:
        'أي مجموعة من الأدلة التالية تمثل إثباتاً صحيحاً للمستوى الرابع (L4) مقارنةً بالمستويات الأدنى؟',
      questionEn:
        'Which evidence set validly demonstrates Level 4 (Results) rather than lower Kirkpatrick levels?',
      difficulty: 'صعب',
      options: [
        {
          text: 'انخفاض موثّق في أعطال عدم المحاذاة والمحامل في سجل CMMS، وارتفاع MTBF للمضخات الحرجة، وتراجع تكلفة إعادة العمل مقارنة بخط الأساس قبل التدريب.',
          textEn:
            'Documented drop in misalignment-related bearing failures in CMMS, higher MTBF on critical pumps, and lower rework cost compared against the pre-training baseline.',
          isCorrect: true,
          explanation:
            'المستوى الرابع يُثبت بالأثر التشغيلي والمالي المقاس مقارنة بخط أساس واضح، ولا يكتفي بالاختبارات (L2) أو حتى بتسجيل استخدام الجهاز وحده (L3).',
          explanationEn:
            'Level 4 requires measurable business and reliability impact against a pre-training baseline — going beyond quizzes (L2) and even tool-usage audits alone (L3).',
        },
        {
          text: 'نجاح 100% من الفنيين في الاختبار التحريري بنهاية الدورة بدرجة تفوق 90%.',
          textEn:
            '100% of technicians scoring above 90% on the final written exam.',
          isCorrect: false,
          explanation:
            'هذه النتيجة تمثل المستوى الثاني (التعلّم — Learning) فقط ولا تثبت تحقق عائد تشغيلي.',
          explanationEn:
            'Exam scores represent Level 2 (Learning) only and do not verify operational results.',
        },
        {
          text: 'توقيع المشرف على نموذج يؤكد حضور جميع الفنيين ومشاهدته لأداة الليزر على طاولة الورشة.',
          textEn:
            'A supervisor sign-off confirming attendance and noting the laser kit sits on the workbench.',
          isCorrect: false,
          explanation:
            'وجود الجهاز على الطاولة لا يثبت حتى السلوك الميداني (L3)، فما بالك بالنتائج (L4).',
          explanationEn:
            'Seeing equipment on a bench proves neither field behavior (L3) nor plant results (L4).',
        },
        {
          text: 'خطاب شكر من قسم المشتريات يشيد بانخفاض سعر جهاز الليزر عن العروض المنافسة.',
          textEn:
            'A procurement note praising the discounted purchase price of the laser kit.',
          isCorrect: false,
          explanation:
            'الوفر في سعر الشراء قرار مشتريات ولا يقيس أثر التدريب على أداء الأصول.',
          explanationEn:
            'Procurement discounts reflect purchasing efficiency, not training impact on asset reliability.',
        },
      ],
    },
  ],
};
