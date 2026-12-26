import type { QuizBank } from '../types';

export const quizCmrp01: QuizBank = {
  id: 'quiz-cmrp-0-1',
  questions: [
    {
      scenario:
        'فريق صيانة يستجيب بسرعة فائقة لإصلاح طلمبة تتعطل كل شهر، ويعيد تشغيلها في ساعتين كل مرة، بينما يرى مهندس الموثوقية أن استمرار تعطلها شهرياً غير مقبول.',
      scenarioEn:
        'A maintenance crew quickly repairs a pump that fails every month, getting it back online in two hours each time, while the reliability engineer insists monthly breakdowns are unacceptable.',
      question:
        'ما الفرق الجوهري بين دور الصيانة ودور الموثوقية في هذا الموقف؟',
      questionEn:
        'What is the core difference between maintenance and reliability here?',
      difficulty: 'سهل',
      options: [
        {
          text: 'الصيانة تركز على إعادة المعدة للعمل بعد العطل، بينما الموثوقية تركز على منع العطل نفسه من التكرار.',
          textEn:
            'Maintenance focuses on restoring the asset after failure; reliability focuses on preventing the failure from recurring.',
          isCorrect: true,
          explanation:
            'هذا هو الجوهر: الصيانة تحافظ على المعدة وتُصلحها، أما الموثوقية فتدرس سبب العطل وتمنعه لكي لا يتكرر أصلاً.',
          explanationEn:
            'That is the core difference: maintenance restores assets, while reliability removes failure causes so breakdowns do not repeat.',
        },
        {
          text: 'الصيانة مخصصة للكهرباء فقط والموثوقية للميكانيكا فقط.',
          textEn:
            'Maintenance is only electrical and reliability is only mechanical.',
          isCorrect: false,
          explanation:
            'التخصصان يشملان جميع الأصول الكهربائية والميكانيكية والأجهزة الدقيقة معاً.',
          explanationEn:
            'Both disciplines cover all electrical, mechanical, and instrumentation assets.',
        },
        {
          text: 'لا يوجد أي فرق بينهما؛ فهما اسمان مترادفان تماماً.',
          textEn: 'There is no difference; they are exact synonyms.',
          isCorrect: false,
          explanation:
            'السرعة في الإصلاح (الصيانة) لا تمنع تكرار الخسائر؛ المنشآت الناجحة تجمع بين الاثنين.',
          explanationEn:
            'Fast repair does not eliminate repeat losses; world-class plants build both together.',
        },
      ],
    },
    {
      scenario:
        'يسأل مدير مصنع جديد: «ما فائدة نظام CMMS طالما أن الفنيين يتواصلون عبر الهاتف ويصلحون المعدات فوراً؟»',
      scenarioEn:
        'A new plant manager asks: "Why do we need a CMMS if technicians communicate by phone and fix machines quickly?"',
      question: 'ما التشبيه والأهمية الأدق لنظام CMMS؟',
      questionEn: 'What best explains the purpose of a CMMS?',
      difficulty: 'سهل',
      options: [
        {
          text: 'هو برنامج لتصميم الرسومات ثلاثية الأبعاد للمصانع فقط.',
          textEn: 'It is only 3D CAD drawing software.',
          isCorrect: false,
          explanation:
            'الرسومات الهندسية تُصمَّم ببرامج CAD؛ أما CMMS فيدير أوامر الشغل والتاريخ والتكاليف.',
          explanationEn:
            'CAD tools handle drawings; CMMS manages work orders, asset history, and costs.',
        },
        {
          text: 'هو الملف الطبي الإلكتروني لكل معدة؛ يوثق الأعطال والقطع والتكاليف لتمكين التحليل والقرار الهندسي.',
          textEn:
            'It is the electronic medical record of every asset, logging faults, parts, and costs to drive sound decisions.',
          isCorrect: true,
          explanation:
            'بدون سجل منظم في CMMS يضيع تاريخ المعدة وتصبح حسابات الموثوقية والتكلفة مستحيلة.',
          explanationEn:
            'Without CMMS records, asset history vanishes and reliability metrics become impossible.',
        },
        {
          text: 'هو مجرد أداة لحضور وانصراف الموظفين ولا علاقة له بالمعدات.',
          textEn:
            'It is just an employee attendance clock unrelated to assets.',
          isCorrect: false,
          explanation:
            'الحضور والانصراف يتبع الموارد البشرية؛ نظام CMMS محور عمل الصيانة وإدارة الأصول.',
          explanationEn:
            'Attendance belongs to HR; CMMS is the operational backbone of maintenance.',
        },
      ],
    },
    {
      scenario:
        'مصنع ينفق معظم ميزانيته وساعاته الإضافية على إصلاحات طارئة بعد توقف الخطوط ليلاً، دون تخطيط أو مراقبة مبكرة.',
      scenarioEn:
        'A plant spends most of its budget and overtime on emergency repairs after night-shift line stops, without planning or monitoring.',
      question: 'كيف يُصنَّف أسلوب العمل في هذا المصنع وفق منهج CMRP؟',
      questionEn: 'How does CMRP classify this operating style?',
      difficulty: 'سهل',
      options: [
        {
          text: 'صيانة استباقية عالمية المستوى (World-Class Proactive).',
          textEn: 'World-class proactive maintenance.',
          isCorrect: false,
          explanation:
            'المنشآت الاستباقية تخطط لأكثر من 80% من عملها وتبقي الطوارئ دون 20%.',
          explanationEn:
            'Proactive plants plan 80%+ of their work and hold emergencies below 20%.',
        },
        {
          text: 'صيانة تفاعلية (Reactive Firefighting) مكلفة وغير مستقرة.',
          textEn: 'Reactive firefighting — costly and unstable.',
          isCorrect: true,
          explanation:
            'انتظار العطل ثم الإصلاح العاجل يضاعف التكاليف ويزيد مخاطر السلامة.',
          explanationEn:
            'Waiting for breakdowns multiplies repair costs and safety hazards.',
        },
        {
          text: 'تحسين مستمر ناضج ومثالي.',
          textEn: 'Mature continuous improvement.',
          isCorrect: false,
          explanation:
            'التحسين المستمر يمنع تكرار الأعطال بدلاً من إطفاء الحرائق يومياً.',
          explanationEn:
            'Continuous improvement eliminates repeat failures rather than fighting daily fires.',
        },
      ],
    },
    {
      scenario:
        'يتأهب مهندس لاجتياز امتحان CMRP الدولي ويدرس توزيع المحاور الرسمية لمنظمة SMRP.',
      scenarioEn:
        'An engineer prepares for the CMRP exam and reviews the official SMRP pillar weights.',
      question: 'أي من الركائز الخمس تمثل عادةً الوزن الأكبر في الامتحان؟',
      questionEn:
        'Which of the five SMRP pillars carries the largest weight on the exam?',
      difficulty: 'سهل',
      options: [
        {
          text: 'إدارة الأعمال (Work Management) وموثوقية المعدات (Equipment Reliability) هما الأكبر وزناً.',
          textEn:
            'Work Management and Equipment Reliability carry the largest share.',
          isCorrect: true,
          explanation:
            'وفق خريطة SMRP الرسمية: موثوقية المعدات (33 سؤالاً) وإدارة العمل (25 سؤالاً) يمثلان معاً أكثر من نصف الامتحان (58 من 110).',
          explanationEn:
            'Per SMRP’s blueprint, Equipment Reliability (33) and Work Management (25) together represent over half the exam (58 of 110).',
        },
        {
          text: 'حفظ تواريخ تأسيس المصانع العالمية فقط.',
          textEn: 'Memorizing historical factory founding dates only.',
          isCorrect: false,
          explanation:
            'امتحان CMRP يركز على سيناريوهات عملية هندسية وإدارية لا على حفظ التواريخ.',
          explanationEn:
            'The CMRP exam tests practical scenarios, not trivia dates.',
        },
        {
          text: 'التسويق والمبيعات الخارجية فقط.',
          textEn: 'External sales and marketing only.',
          isCorrect: false,
          explanation:
            'التسويق خارج نطاق شهادة CMRP التي تختص بالصيانة والموثوقية وإدارة الأصول.',
          explanationEn:
            'Marketing lies outside CMRP’s maintenance, reliability, and asset management scope.',
        },
      ],
    },
  ],
};
