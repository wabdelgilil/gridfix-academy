export type TemplateId =
  | 'charter'
  | 'stakeholders'
  | 'wbsRaci'
  | 'gantt'
  | 'pmPlan'
  | 'risks'
  | 'changes'
  | 'closure'
  | 'teamCharter'
  | 'agileBacklog'
  | 'benefitsPlan'
  | 'esgVendor';

export interface ProjectMeta {
  projectName: string;
  projectManager: string;
  sponsor: string;
  startDate: string;
  targetBudget: string;
}

export interface CharterData {
  businessNeed: string;
  objectives: string;
  scopeSummary: string;
  milestones: string;
  highLevelRisks: string;
  pmAuthority: string;
}

export interface StakeholderRow {
  name: string;
  role: string;
  power: 'High' | 'Low';
  interest: 'High' | 'Low';
  current: 'Unaware' | 'Resistant' | 'Neutral' | 'Supportive' | 'Leading';
  desired: 'Supportive' | 'Leading' | 'Neutral';
  strategy: string;
}

export interface WbsRaciRow {
  wbsCode: string;
  workPackage: string;
  r: string;
  a: string;
  c: string;
  i: string;
}

export interface GanttTaskRow {
  task: string;
  owner: string;
  startWeek: number;
  durationWeeks: number;
  dependency: string;
  progress: number;
}

export interface PmPlanData {
  deliveryApproach: string;
  scopeBaseline: string;
  scheduleBaseline: string;
  costBaseline: string;
  qualityStandard: string;
  changeThreshold: string;
}

export interface RiskRow {
  event: string;
  kind: 'Threat' | 'Opportunity';
  probability: number;
  impactUsd: number;
  strategy: string;
  owner: string;
}

export interface ChangeRow {
  id: string;
  title: string;
  impact: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Deferred';
  decisionDate: string;
}

export interface ClosureData {
  acceptedDeliverables: string;
  finalBudgetNote: string;
  benefitsOwner: string;
  lessonsLearned: string;
  signOff: string;
}

export interface TeamCharterData {
  sharedValues: string;
  overlapHours: string;
  communicationNorms: string;
  conflictProtocol: string;
  definitionOfDone: string;
}

export interface AgileBacklogRow {
  id: string;
  story: string;
  priority: 'Must' | 'Should' | 'Could';
  points: number;
  sprint: string;
  status: 'Backlog' | 'In Progress' | 'Done';
}

export interface BenefitsPlanData {
  strategicGoal: string;
  financialMetrics: string;
  targetKpis: string;
  measurementCadence: string;
  handoffOwner: string;
}

export interface EsgVendorRow {
  vendor: string;
  technicalScore: number;
  costScore: number;
  esgScore: number;
  notes: string;
}

export interface TemplatesState {
  meta: ProjectMeta;
  charter: CharterData;
  stakeholders: StakeholderRow[];
  wbsRaci: WbsRaciRow[];
  gantt: GanttTaskRow[];
  pmPlan: PmPlanData;
  risks: RiskRow[];
  changes: ChangeRow[];
  closure: ClosureData;
  teamCharter: TeamCharterData;
  agileBacklog: AgileBacklogRow[];
  benefitsPlan: BenefitsPlanData;
  esgVendors: EsgVendorRow[];
}

export const EMPTY_TEMPLATES_STATE: TemplatesState = {
  meta: {
    projectName: '',
    projectManager: '',
    sponsor: '',
    startDate: '2026-01-15',
    targetBudget: '$250,000',
  },
  charter: {
    businessNeed: '',
    objectives: '',
    scopeSummary: '',
    milestones: '',
    highLevelRisks: '',
    pmAuthority: '',
  },
  stakeholders: [
    {
      name: '',
      role: '',
      power: 'High',
      interest: 'High',
      current: 'Neutral',
      desired: 'Supportive',
      strategy: '',
    },
  ],
  wbsRaci: [
    {
      wbsCode: '1.1',
      workPackage: '',
      r: '',
      a: '',
      c: '',
      i: '',
    },
  ],
  gantt: [
    {
      task: '',
      owner: '',
      startWeek: 1,
      durationWeeks: 2,
      dependency: '—',
      progress: 0,
    },
  ],
  pmPlan: {
    deliveryApproach: '',
    scopeBaseline: '',
    scheduleBaseline: '',
    costBaseline: '',
    qualityStandard: '',
    changeThreshold: '',
  },
  risks: [
    {
      event: '',
      kind: 'Threat',
      probability: 30,
      impactUsd: 20000,
      strategy: '',
      owner: '',
    },
  ],
  changes: [
    {
      id: 'CR-001',
      title: '',
      impact: '',
      status: 'Pending',
      decisionDate: '',
    },
  ],
  closure: {
    acceptedDeliverables: '',
    finalBudgetNote: '',
    benefitsOwner: '',
    lessonsLearned: '',
    signOff: '',
  },
  teamCharter: {
    sharedValues: '',
    overlapHours: '',
    communicationNorms: '',
    conflictProtocol: '',
    definitionOfDone: '',
  },
  agileBacklog: [
    {
      id: 'US-01',
      story: '',
      priority: 'Must',
      points: 5,
      sprint: 'Sprint 1',
      status: 'Backlog',
    },
  ],
  benefitsPlan: {
    strategicGoal: '',
    financialMetrics: '',
    targetKpis: '',
    measurementCadence: '',
    handoffOwner: '',
  },
  esgVendors: [
    {
      vendor: '',
      technicalScore: 80,
      costScore: 80,
      esgScore: 80,
      notes: '',
    },
  ],
};

export const SAMPLE_TEMPLATES_STATE: TemplatesState = {
  meta: {
    projectName: 'نظام المراقبة التنبؤية للمنشآت الصناعية (Smart PdM)',
    projectManager: 'م. أحمد الشريف، PMP',
    sponsor: 'نائب الرئيس للعمليات الهندسية',
    startDate: '2026-02-01',
    targetBudget: '$420,000',
  },
  charter: {
    businessNeed:
      'خفض الأعطال الطارئة في الضواغط والمضخات الحرجة بنسبة 40% خلال 12 شهراً وتحقيق وفر تشغيلي سنوي يتجاوز $650,000.',
    objectives:
      '1) تركيب 120 حساس اهتزاز وحرارة خلال 16 أسبوعاً. 2) إطلاق لوحة تنبؤ مركزية متكاملة مع نظام الصيانة CMMS. 3) تدريب 35 مهندساً وفنياً قبل التسليم.',
    scopeSummary:
      'يشمل توريد الحساسات، بوابة البيانات السحابية، وتكامل CMMS. يستبعد الأعمال المدنية الثقيلة وتغيير المحركات الرئيسية.',
    milestones:
      'M1: اعتماد التصميم (الأسبوع 3) | M2: تركيب الحساسات (الأسبوع 10) | M3: اختبار القبول UAT (الأسبوع 14) | M4: الإطلاق الكامل (الأسبوع 16).',
    highLevelRisks:
      'تأخر شحن الحساسات المتخصصة؛ مقاومة فرق التشغيل لآليات التنبيه الجديدة؛ قيود الأمن السيبراني على الشبكة الصناعية.',
    pmAuthority:
      'صلاحية كاملة لتوجيه فريق المشروع، إدارة احتياطي الطوارئ حتى $35,000، واعتماد طلبات التغيير ضمن ±5% من الجدول.',
  },
  stakeholders: [
    {
      name: 'م. خالد المنصور',
      role: 'مدير التشغيل بالمصنع',
      power: 'High',
      interest: 'High',
      current: 'Resistant',
      desired: 'Supportive',
      strategy: 'إشراك مبكر في تجارب القبول وتوضيح خفض ساعات التوقف الطارئ',
    },
    {
      name: 'د. سارة العتيبي',
      role: 'رئيس الأمن السيبراني',
      power: 'High',
      interest: 'Low',
      current: 'Neutral',
      desired: 'Supportive',
      strategy: 'تقرير امتثال مختصر أسبوعياً وإغلاق ثغرات بوابة البيانات مبكراً',
    },
    {
      name: 'فريق الصيانة الميدانية',
      role: 'فنيو الموثوقية',
      power: 'Low',
      interest: 'High',
      current: 'Supportive',
      desired: 'Leading',
      strategy: 'ورش تدريب عملية وتعيين سفراء تغيير في كل وردية',
    },
  ],
  wbsRaci: [
    {
      wbsCode: '1.1',
      workPackage: 'تقييم الأصول الحرجة وتصميم شبكة الحساسات',
      r: 'مهندس الموثوقية',
      a: 'مدير المشروع',
      c: 'مدير التشغيل',
      i: 'الراعي',
    },
    {
      wbsCode: '1.2',
      workPackage: 'توريد وتركيب 120 حساس اهتزاز وحرارة',
      r: 'مقاول الأجهزة',
      a: 'مهندس الموقع',
      c: 'الأمن والسلامة',
      i: 'المشتريات',
    },
    {
      wbsCode: '1.3',
      workPackage: 'تكامل منصة التحليل التنبؤي مع CMMS',
      r: 'فريق البرمجيات',
      a: 'قائد التقنية',
      c: 'الأمن السيبراني',
      i: 'فريق الصيانة',
    },
  ],
  gantt: [
    {
      task: '1.1 الميثاق والتصميم المعماري',
      owner: 'مدير المشروع',
      startWeek: 1,
      durationWeeks: 3,
      dependency: '—',
      progress: 100,
    },
    {
      task: '1.2 توريد وتركيب الحساسات',
      owner: 'فريق الموقع',
      startWeek: 4,
      durationWeeks: 6,
      dependency: '1.1 (FS)',
      progress: 75,
    },
    {
      task: '1.3 بناء وتكامل لوحة CMMS',
      owner: 'فريق البرمجيات',
      startWeek: 5,
      durationWeeks: 7,
      dependency: '1.1 (FS)',
      progress: 60,
    },
    {
      task: '1.4 اختبار القبول والتدريب',
      owner: 'ضمان الجودة',
      startWeek: 12,
      durationWeeks: 3,
      dependency: '1.2, 1.3',
      progress: 20,
    },
    {
      task: '1.5 الإطلاق وتسليم المنافع',
      owner: 'العمليات',
      startWeek: 15,
      durationWeeks: 2,
      dependency: '1.4 (FS)',
      progress: 0,
    },
  ],
  pmPlan: {
    deliveryApproach:
      'نهج هجين (Hybrid): تنبؤي لتوريد وتركيب الحساسات + رشيق (Sprints كل أسبوعين) لتطوير لوحة التنبيهات.',
    scopeBaseline:
      'بيان النطاق المعتمد + هيكل WBS من 3 مستويات + قاموس WBS في المستودع المركزي.',
    scheduleBaseline:
      '16 أسبوعاً بإجمالي 5 معالم رئيسية؛ المسار الحرج يمر عبر التوريد (1.2) فالاختبار (1.4).',
    costBaseline:
      '$385,000 تقدير الأنشطة + $35,000 احتياطي طوارئ = $420,000 خط الأساس (+ $30,000 احتياطي إدارة).',
    qualityStandard:
      'دقة قراءة الاهتزاز ±2%، توفر المنصة 99.5%، وصفر عيوب حرجة قبل الإطلاق.',
    changeThreshold:
      'أي تغيير يتجاوز $10,000 أو 5 أيام عمل يُرفع إلى لجنة التحكم بالتغيير (CCB).',
  },
  risks: [
    {
      event: 'تأخر شحن الحساسات عبر الميناء 3 أسابيع',
      kind: 'Threat',
      probability: 40,
      impactUsd: 45000,
      strategy: 'تخفيف: طلب شحنة أولية جزئية 30% جواً للخط الحرج',
      owner: 'مدير المشتريات',
    },
    {
      event: 'توفير خصم 12% عند توحيد عقد الحساسات والتركيب',
      kind: 'Opportunity',
      probability: 60,
      impactUsd: 25000,
      strategy: 'استغلال: التفاوض على حزمة موحدة قبل الترسية',
      owner: 'مدير المشروع',
    },
  ],
  changes: [
    {
      id: 'CR-001',
      title: 'إضافة تنبيهات SMS فورية لمديري الورديات',
      impact: '+$6,500 تكلفة | +4 أيام على مسار البرمجيات (خارج المسار الحرج)',
      status: 'Approved',
      decisionDate: '2026-03-10',
    },
    {
      id: 'CR-002',
      title: 'تغطية محطة ضخ فرعية ثانية غير مشمولة بالعقد',
      impact: '+$65,000 تكلفة | +4 أسابيع تأخير',
      status: 'Deferred',
      decisionDate: '2026-03-18',
    },
  ],
  closure: {
    acceptedDeliverables:
      'تم استلام 120 حساساً وتشغيل لوحة التنبؤ وتكامل CMMS بتوقيع مدير التشغيل وضمان الجودة.',
    finalBudgetNote:
      'التكلفة الفعلية $412,000 مقابل خط الأساس $420,000 (توفير $8,000؛ CPI = 1.02).',
    benefitsOwner:
      'م. خالد المنصور (مدير التشغيل) لمتابعة خفض الأعطال الطارئة ربع سنوياً.',
    lessonsLearned:
      'الربط المبكر مع الأمن السيبراني وفّر 3 أسابيع عند الاعتماد؛ إشراك الفنيين مبكراً سرّع التبني.',
    signOff: 'معتمد للإغلاق الرسمي — الراعي التنفيذي ومدير المشروع.',
  },
  teamCharter: {
    sharedValues:
      'الشفافية التامة في كشف العوائق مبكراً، التعلّم بلا لوم، والالتزام بجودة التسليم.',
    overlapHours:
      'ساعات التداخل الإلزامية للفرق الموزعة: 11:00 ص – 03:00 م بتوقيت الرياض لاجتماع الوقوف والتنسيق.',
    communicationNorms:
      'اجتماع وقوف يومي 15 دقيقة؛ القرارات المعمارية تُوثَّق كتابياً خلال 24 ساعة؛ الرد غير المتزامن خلال 4 ساعات عمل.',
    conflictProtocol:
      'حل الخلافات التقنية أولاً بالتعاون والحوار المباشر (Collaborate)، والتصعيد لمدير المشروع فقط إذا استمر الجمود 48 ساعة.',
    definitionOfDone:
      'مراجعة كود ثنائية + اجتياز اختبارات الأمان والأداء + تحديث دليل التشغيل + قبول مالك المنتج.',
  },
  agileBacklog: [
    {
      id: 'US-01',
      story: 'ربط قراءات حساسات الاهتزاز لحظياً بلوحة الإنذار المبكر',
      priority: 'Must',
      points: 8,
      sprint: 'Sprint 1',
      status: 'Done',
    },
    {
      id: 'US-02',
      story: 'توليد أمر عمل صيانة تلقائي في CMMS عند تجاوز عتبة الخطر',
      priority: 'Must',
      points: 13,
      sprint: 'Sprint 2',
      status: 'In Progress',
    },
    {
      id: 'US-03',
      story: 'تقرير استهلاك الطاقة والانبعاثات الكربونية للضواغط شهرياً',
      priority: 'Should',
      points: 5,
      sprint: 'Sprint 3',
      status: 'Backlog',
    },
  ],
  benefitsPlan: {
    strategicGoal:
      'رفع جاهزية الأصول الحرجة إلى 98.5% وخفض تكلفة الصيانة الطارئة والهدر الطاقي ضمن مستهدفات 2026.',
    financialMetrics:
      'NPV = +$890,000 (3 سنوات) | IRR = 34% | فترة الاسترداد (Payback) = 11 شهراً.',
    targetKpis:
      '1) خفض الأعطال الطارئة 40%. 2) خفض استهلاك الكهرباء بالضواغط 12%. 3) نسبة تبنّي الفنيين للنظام >= 90%.',
    measurementCadence:
      'قياس أولي بعد 30 يوماً من الإطلاق، ثم مراجعة قيمة ربع سنوية لمدة سنتين.',
    handoffOwner:
      'م. خالد المنصور (Benefits Owner) بالتنسيق مع مكتب تسليم القيمة (VDO).',
  },
  esgVendors: [
    {
      vendor: 'شركة النظم الدقيقة (Vendor A)',
      technicalScore: 90,
      costScore: 82,
      esgScore: 92,
      notes:
        'حساسات منخفضة استهلاك الطاقة + شهادة ISO 14001 + تدوير 85% من المخلفات',
    },
    {
      vendor: 'المورّد الصناعي السريع (Vendor B)',
      technicalScore: 84,
      costScore: 90,
      esgScore: 55,
      notes: 'سعر أقل قليلاً لكن دون التزامات خفض كربون أو خطة تدوير موثقة',
    },
  ],
};
