import type { Localized } from '../../v3/types';

export type BetaMode = 'infant' | 'random' | 'wearout';

/** Exact 10-pump failure hours from WeibullTenPumpsVisual.tsx (eta ≈ 4,500h) */
export const TEN_PUMP_FAILURES: Record<BetaMode, number[]> = {
  infant: [180, 320, 540, 860, 1450, 2400, 3600, 4800, 5700, 6200],
  random: [420, 980, 1520, 2100, 2650, 3300, 4150, 4950, 5600, 6200],
  wearout: [3250, 3620, 3910, 4120, 4290, 4440, 4580, 4740, 4960, 5280],
};

export interface BetaZoneCopy {
  key: BetaMode;
  betaBadge: string;
  title: Localized;
  rateBehavior: Localized;
  example: Localized;
  tactic: Localized;
  color: string;
  bgTint: string;
}

export const BETA_ZONES: BetaZoneCopy[] = [
  {
    key: 'infant',
    betaBadge: 'β = 0.65 (أقل من 1)',
    title: { ar: 'وفيات الرضع', en: 'Infant Mortality' },
    rateBehavior: { ar: 'يتناقص مع الزمن', en: 'Decreasing failure rate' },
    example: { ar: 'مضخات هيدروليكية بعد العمرة', en: 'Hydraulic pumps post-overhaul' },
    tactic: { ar: 'صيانة دقيقة ومحاذاة — ممنوع PM بالزمن!', en: 'Precision maint. — NO time-based PM!' },
    color: '#D9480F',
    bgTint: '#FFF4ED',
  },
  {
    key: 'random',
    betaBadge: 'β = 1.05 (حول 1)',
    title: { ar: 'فشل عشوائي أسي', en: 'Random Failure' },
    rateBehavior: { ar: 'ثابت مستقل عن العمر', en: 'Constant rate (Exponential)' },
    example: { ar: 'صمامات التحكم الإلكترونية', en: 'Electronic control valves' },
    tactic: { ar: 'مراقبة مشروطة CBM أو RTF لغير الحرج', en: 'CBM for critical or RTF if Class C' },
    color: '#D97706',
    bgTint: '#FFFBEB',
  },
  {
    key: 'wearout',
    betaBadge: 'β = 3.8 (أكبر من 1)',
    title: { ar: 'تآكل مرتبط بالعمر', en: 'Age-Related Wear-Out' },
    rateBehavior: { ar: 'يتزايد حاداً قرب الجرف', en: 'Steep rise near wear-out cliff' },
    example: { ar: 'بطانات فرامل سيور الفحم', en: 'Conveyor brake linings' },
    tactic: { ar: 'هنا فقط تنجح PM بالزمن قبل B10', en: 'ONLY here does time-based PM win' },
    color: '#0F766E',
    bgTint: '#ECFDF5',
  },
];

export interface WeibullPlotStep {
  step: string;
  title: Localized;
  detail: Localized;
  color: string;
}

export const WEIBULL_PLOT_STEPS: WeibullPlotStep[] = [
  {
    step: '01',
    title: { ar: 'ترتيب ساعات الأعطال', en: 'Sort Time-to-Failure' },
    detail: { ar: 'اسحب من CMMS مع إدراج البيانات المعلقة', en: 'Pull CMMS hours + right-censored units' },
    color: '#1482DB',
  },
  {
    step: '02',
    title: { ar: 'حساب الرتبة التراكمية', en: 'Benard Median Rank' },
    detail: { ar: 'F(i) = (i − 0.3) ÷ (N + 0.4)', en: 'F(i) = (i − 0.3) ÷ (N + 0.4)' },
    color: '#0F766E',
  },
  {
    step: '03',
    title: { ar: 'رسم لوغاريتمي مزدوج', en: 'Double-Log Plot' },
    detail: { ar: 'تتحول المعادلة إلى خط مستقيم تماماً', en: 'Weibull curve becomes a straight line' },
    color: '#7C3AED',
  },
  {
    step: '04',
    title: { ar: 'قراءة β و η مباشرة', en: 'Read β Slope & η' },
    detail: { ar: 'الميل = β وتقاطع 63.2% = η', en: 'Slope = β; 63.2% intercept = η' },
    color: '#BE123C',
  },
];

export interface AssetSurvivalPreset {
  id: 'brake' | 'bearing' | 'valve';
  label: Localized;
  beta: number;
  eta: number;
  b10: number;
  color: string;
}

export const SURVIVAL_PRESETS: AssetSurvivalPreset[] = [
  {
    id: 'brake',
    label: { ar: 'بطانات فرامل السيور', en: 'Conveyor Brake Linings' },
    beta: 3.8,
    eta: 5000,
    b10: 2766,
    color: '#0D9488',
  },
  {
    id: 'bearing',
    label: { ar: 'محامل مضخة طرد مركزي', en: 'Centrifugal Pump Bearings' },
    beta: 1.8,
    eta: 8000,
    b10: 2292,
    color: '#1482DB',
  },
  {
    id: 'valve',
    label: { ar: 'صمام تحكم إلكتروني', en: 'Electronic Control Valve' },
    beta: 1.0,
    eta: 6000,
    b10: 632,
    color: '#D97706',
  },
];

export interface CompressorScenario {
  key: 'baseline' | 'mtbf_up' | 'mttr_down' | 'dual';
  label: Localized;
  tag: Localized;
  mtbf: number;
  mttr: number;
  aldt: number;
  ai: number;
  ao: number;
  color: string;
}

export const COMPRESSOR_SCENARIOS: CompressorScenario[] = [
  {
    key: 'baseline',
    label: { ar: 'الوضع الحالي', en: 'Baseline' },
    tag: { ar: 'مرجعي', en: 'Reference' },
    mtbf: 500,
    mttr: 25,
    aldt: 15,
    ai: 95.24,
    ao: 92.59,
    color: '#D97706',
  },
  {
    key: 'mtbf_up',
    label: { ar: 'خيار A: رفع MTBF +50%', en: 'Option A: +50% MTBF' },
    tag: { ar: 'تعديل هندسي مكلف', en: 'High CapEx' },
    mtbf: 750,
    mttr: 25,
    aldt: 15,
    ai: 96.77,
    ao: 94.94,
    color: '#0284C7',
  },
  {
    key: 'mttr_down',
    label: { ar: 'خيار B: خفض MTTR −50%', en: 'Option B: −50% MTTR' },
    tag: { ar: 'حزم عمل (أسرع)', en: 'Kitting (Fast Win)' },
    mtbf: 500,
    mttr: 12.5,
    aldt: 4,
    ai: 97.56,
    ao: 96.81,
    color: '#0D9488',
  },
  {
    key: 'dual',
    label: { ar: 'خيار C: الشقين معاً', en: 'Option C: Both Levers' },
    tag: { ar: 'مستوى عالمي فوق 98%', en: 'World-Class' },
    mtbf: 750,
    mttr: 12.5,
    aldt: 4,
    ai: 98.36,
    ao: 97.85,
    color: '#16A34A',
  },
];

export interface MixSliceCopy {
  key: 'cbm' | 'pm' | 'proactive' | 'rtf';
  shortTag: string;
  title: Localized;
  rangeLabel: string;
  worldClassPct: number;
  reactivePct: number;
  betaRule: Localized;
  assets: Localized;
  color: string;
}

export const MAINTENANCE_MIX_SLICES: MixSliceCopy[] = [
  {
    key: 'cbm',
    shortTag: 'CBM / PdM',
    title: { ar: 'مراقبة مشروطة وتنبؤية', en: 'Condition-Based / Predictive' },
    rangeLabel: '45–55%',
    worldClassPct: 50,
    reactivePct: 10,
    betaRule: { ar: 'بيتا أقل من أو تساوي 1 أو تآكل تدريجي', en: 'β ≤ 1 or gradual fatigue' },
    assets: { ar: 'المحركات، التوربينات، الضواغط', en: 'Motors, turbines, compressors' },
    color: '#0284C7',
  },
  {
    key: 'pm',
    shortTag: 'Time PM',
    title: { ar: 'وقائية مجدولة بالزمن', en: 'Time-Based Preventive' },
    rangeLabel: '25–30%',
    worldClassPct: 25,
    reactivePct: 30,
    betaRule: { ar: 'فقط حيث بيتا أكبر من 1 بوضوح + التزييت', en: 'Strictly β > 1 + lubrication' },
    assets: { ar: 'بطانات الفرامل، الفلاتر، صمامات الأمان', en: 'Brake linings, filters, PSVs' },
    color: '#0D9488',
  },
  {
    key: 'proactive',
    shortTag: 'PROACTIVE',
    title: { ar: 'استباقية وصيانة دقيقة', en: 'Proactive & Precision' },
    rangeLabel: '10–15%',
    worldClassPct: 15,
    reactivePct: 5,
    betaRule: { ar: 'بيتا أقل من 1 لاقتلاع جذور وفيات الرضع', en: 'β < 1 root-cause elimination' },
    assets: { ar: 'محاذاة ليزرية، اتزان، RCA', en: 'Laser align, balance, RCA' },
    color: '#7C3AED',
  },
  {
    key: 'rtf',
    shortTag: 'RTF',
    title: { ar: 'تشغيل مدروس حتى العطل', en: 'Deliberate Run-to-Failure' },
    rangeLabel: '≤ 10%',
    worldClassPct: 10,
    reactivePct: 55,
    betaRule: { ar: 'بيتا = 1 للأصول غير الحرجة Class C', en: 'β = 1 non-critical Class C' },
    assets: { ar: 'مراوح تهوية بسيطة، إضاءة ممرات', en: 'Small exhaust fans, lights' },
    color: '#E11D48',
  },
];

export const LESSON_COPY = {
  courseCode: 'CMRP 2.4',
  ch01Title: {
    ar: 'ختام المحطة التانية: لغز الـ 10 طلمبات قبل المعادلات',
    en: 'Station 2 Finale: The 10-Pump Mystery Before Any Equation',
  },
  ch02Title: {
    ar: 'استخراج معامل الشكل بيتا (β) وخريطة المناطق الثلاث',
    en: 'Extracting Beta (β) & Mapping the Three Maintenance Zones',
  },
  ch03Title: {
    ar: 'سر العمر المميز إيتا (η) عند 63.2% وعمر الاستبدال B10',
    en: 'Characteristic Life Eta (η) at 63.2% & B10 Replacement Life',
  },
  ch04Title: {
    ar: 'معادلات الإتاحة، حالة التوربينة GT-01، وميزان الرافعتين',
    en: 'Availability Equations, Gas Turbine GT-01 & Lever Balance',
  },
  ch05Title: {
    ar: 'مختبر غرفة التحكم: المزيج المثالي لتكتيكات الصيانة (SMRP)',
    en: 'SCADA Lab: Optimal Maintenance Mix (SMRP Benchmarks)',
  },
  ch06Title: {
    ar: 'تحدي امتحان CMRP الحي والفخاخ الأربعة المتكررة',
    en: 'Live CMRP Exam Challenge & Four Recurring Traps',
  },
  ch07Title: {
    ar: 'الخلاصة الذهبية والجسر للدرس 3.1 (نظرية القيود TOC)',
    en: 'Golden Summary & Bridge to Lesson 3.1 (TOC)',
  },
} as const;
