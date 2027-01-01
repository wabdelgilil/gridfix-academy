import type { Localized } from '../../v3/types';

export interface AcaStepCopy {
  step: string;
  code: string;
  color: string;
  title: Localized;
  detail: Localized;
}

export const ACA_WORKFLOW_STEPS: AcaStepCopy[] = [
  {
    step: '01',
    code: 'ISO 14224',
    color: '#1482DB',
    title: { ar: 'تنظيف سجل الأصول', en: 'Clean Asset Register' },
    detail: {
      ar: 'شجرة هرمية موحدة وتحديد حدود كل معدة بدقة.',
      en: 'Unified hierarchy & exact asset boundary lock.',
    },
  },
  {
    step: '02',
    code: 'TEAM',
    color: '#0F766E',
    title: { ar: 'فريق متعدد التخصصات', en: 'Cross-Functional Team' },
    detail: {
      ar: 'تشغيل + صيانة + سلامة EHS + مشتريات + عمليات.',
      en: 'Ops + Maint + EHS + Supply Chain + Process.',
    },
  },
  {
    step: '03',
    code: 'ANCHORS',
    color: '#D97706',
    title: { ar: 'معايير رقمية مكتوبة', en: 'Numeric Scoring Anchors' },
    detail: {
      ar: 'قاموس أرقام يمنع تحيّز أعلى صوت في الاجتماع.',
      en: 'Written scale eliminates loudest-voice bias.',
    },
  },
  {
    step: '04',
    code: 'CMMS',
    color: '#BE123C',
    title: { ar: 'ربط فوري بنظام CMMS', en: 'Load Straight to CMMS' },
    detail: {
      ar: 'تحويل فئات A/B/C لتكتيك صيانة ومخزون فعلي.',
      en: 'Bind A/B/C tiers to PM/CBM tactics & spares.',
    },
  },
];

export interface ParetoTierCopy {
  tier: 'A' | 'B' | 'C';
  sharePct: number;
  riskPct: number;
  shareLabel: string;
  riskLabel: string;
  color: string;
  bgTint: string;
  title: Localized;
  tactic: Localized;
  spares: Localized;
  rule: Localized;
  leadTimeNote: Localized;
}

export const PARETO_TIERS: ParetoTierCopy[] = [
  {
    tier: 'A',
    sharePct: 15,
    riskPct: 80,
    shareLabel: '10–15%',
    riskLabel: '75–80%',
    color: '#BE123C',
    bgTint: '#FFF1F2',
    title: { ar: 'فئة A — الأصول الحرجة', en: 'Tier A — Critical Assets' },
    tactic: { ar: 'مراقبة مشروطة مستمرة (CBM)', en: 'Online Continuous CBM' },
    spares: { ar: 'قطع تأمينية محجوزة (Insurance Spares)', en: 'Dedicated Insurance Spares' },
    rule: { ar: 'نقاط فشل مفردة (SPOF) أو عواقب EHS = 5', en: 'Single Point of Failure or EHS = 5' },
    leadTimeNote: { ar: 'توريد طويل — غيابها يوقف المصنع أسابيع', en: 'Long lead time — outage halts plant' },
  },
  {
    tier: 'B',
    sharePct: 35,
    riskPct: 15,
    shareLabel: '30–40%',
    riskLabel: '~15%',
    color: '#D97706',
    bgTint: '#FFFBEB',
    title: { ar: 'فئة B — الأصول الأساسية', en: 'Tier B — Essential Assets' },
    tactic: { ar: 'صيانة وقائية دورية (PM) ومسار شهري', en: 'Periodic PM & Monthly Route' },
    spares: { ar: 'مخزون قياسي بنظام الحدين (Min/Max)', en: 'Standard Min/Max Reorder' },
    rule: { ar: 'تؤثر على السرعة أو تملك بديلاً يمتص الصدمة', en: 'Slows line or backed by standby' },
    leadTimeNote: { ar: 'توازن ذكي دون تجميد رأس المال', en: 'Balanced stock without cash bloat' },
  },
  {
    tier: 'C',
    sharePct: 50,
    riskPct: 5,
    shareLabel: '~50%',
    riskLabel: '~5%',
    color: '#0F766E',
    bgTint: '#ECFDF5',
    title: { ar: 'فئة C — الأصول غير الحرجة', en: 'Tier C — Non-Critical Assets' },
    tactic: { ar: 'تشغيل مدروس حتى العطل (Deliberate RTF)', en: 'Deliberate Run-to-Failure (RTF)' },
    spares: { ar: 'شراء عند الطلب (Free Stock / JIT)', en: 'Free Stock / Buy On Demand (JIT)' },
    rule: { ar: 'أثر ضئيل وإصلاح بسيط وتوفر محلي فوري', en: 'Minor impact & local off-the-shelf stock' },
    leadTimeNote: { ar: 'قرار مالي ذكي يوفر السيولة للفئة A', en: 'Frees cash to protect Tier A assets' },
  },
];

export interface ConsequenceDimCopy {
  code: 'EHS' | 'OPS' | 'COST' | 'REP';
  rank: number;
  label: Localized;
  lvl1: Localized;
  lvl3: Localized;
  lvl5: Localized;
  color: string;
}

export const CONSEQUENCE_DIMENSIONS: ConsequenceDimCopy[] = [
  {
    code: 'EHS',
    rank: 1,
    label: { ar: 'السلامة والبيئة (EHS)', en: 'EHS (Safety & Environment)' },
    lvl1: { ar: 'لا إصابة أو تسريب', en: 'No injury or spill' },
    lvl3: { ar: 'إصابة طبية محدودة', en: 'Localized medical case' },
    lvl5: { ar: 'انفجار / وفاة (تجاوز تلقائي A)', en: 'Explosion / fatality (Auto Tier A)' },
    color: '#BE123C',
  },
  {
    code: 'OPS',
    rank: 2,
    label: { ar: 'الإنتاج والعمليات', en: 'Operations & Production' },
    lvl1: { ar: 'لا توقف للخط', en: 'Zero line outage' },
    lvl3: { ar: 'خفض السرعة ساعات', en: 'Hours of slowdown' },
    lvl5: { ar: 'توقف المصنع أياماً', en: 'Multi-day plant halt' },
    color: '#D97706',
  },
  {
    code: 'COST',
    rank: 3,
    label: { ar: 'تكلفة الإصلاح المباشرة', en: 'Direct Repair Cost' },
    lvl1: { ar: 'أقل من 2,000 دولار', en: 'Under $2,000' },
    lvl3: { ar: '10 إلى 50 ألف دولار', en: '$10k–$50k' },
    lvl5: { ar: 'أكثر من 250 ألف دولار', en: 'Over $250,000' },
    color: '#0369A1',
  },
  {
    code: 'REP',
    rank: 4,
    label: { ar: 'العملاء والسمعة', en: 'Customers & Reputation' },
    lvl1: { ar: 'لا أثر على التسليم', en: 'No delivery slip' },
    lvl3: { ar: 'تأخير شحنة 24 ساعة', en: '24h shipment delay' },
    lvl5: { ar: 'إلغاء عقود رئيسية', en: 'Lost major contracts' },
    color: '#7C3AED',
  },
];

export interface RedundancyCaseCopy {
  id: 'solo' | 'onePlusOne' | 'nPlusOne';
  code: string;
  label: Localized;
  formula: string;
  availability: string;
  downtimeHrs: string;
  annualLoss: string;
  tier: string;
  accent: string;
  note: Localized;
}

export const REDUNDANCY_CASES: RedundancyCaseCopy[] = [
  {
    id: 'solo',
    code: 'SOLO • 1×100%',
    label: { ar: 'فردية بلا بديل (SPOF)', en: 'Solo Pump (SPOF)' },
    formula: 'A_sys = 0.95',
    availability: '95.00%',
    downtimeHrs: '438.0 hrs/yr',
    annualLoss: '$1,095,000',
    tier: 'TIER A',
    accent: '#EF4444',
    note: { ar: 'أي عطل يوقف الخط فوراً', en: 'Any trip halts the line' },
  },
  {
    id: 'onePlusOne',
    code: 'STANDBY • 1+1',
    label: { ar: 'مضخة احتياطية جاهزة', en: 'Installed Standby (1+1)' },
    formula: '1 − (0.05)² = 0.9975',
    availability: '99.75%',
    downtimeHrs: '21.9 hrs/yr',
    annualLoss: '$54,750',
    tier: 'TIER B',
    accent: '#10B981',
    note: { ar: 'انخفاض التوقف 20 ضعفاً!', en: '20× lower downtime!' },
  },
  {
    id: 'nPlusOne',
    code: 'PARALLEL • N+1 (2+1)',
    label: { ar: 'مضختان + ثالثة احتياطي', en: '2 Duty + 1 Standby (2-of-3)' },
    formula: '1 − (3q² − 2q³) = 0.99275',
    availability: '99.275%',
    downtimeHrs: '63.5 hrs/yr',
    annualLoss: '$158,750',
    tier: 'TIER B / C',
    accent: '#38BDF8',
    note: { ar: 'الخط يقف فقط لو وقعت 2 أو 3 معاً', en: 'Stops only if 2+ pumps fail' },
  },
];

export const LESSON_COPY = {
  courseCode: 'CMRP 2.1',
  ch01Title: {
    ar: 'تشبيه فرز الطوارئ وبناء دراسة الحرجية (ACA) من الصفر',
    en: 'ER Triage Metaphor & Building an ACA Study from Scratch',
  },
  ch02Title: {
    ar: 'قاعدة باريتو 80/20 وسياسة الصيانة وقطع الغيار (A / B / C)',
    en: 'Pareto 80/20 Tiers, Maintenance Tactics & Spares Policy',
  },
  ch03Title: {
    ar: 'معادلة الخطر والمحاور الأربعة وقاعدة تجاوز السلامة (EHS = 5)',
    en: 'Risk Equation, 4 Consequence Dimensions & EHS Override',
  },
  ch04Title: {
    ar: 'سياق التشغيل (P&ID) والفرق بين الحرجية الثابتة وأولوية RIME',
    en: 'P&ID Operating Context & Static Tier vs. Dynamic RIME',
  },
  ch05Title: {
    ar: 'غرفة التحكم — مختبر رياضيات الازدواجية (1+1 و N+1)',
    en: 'SCADA Lab — Redundancy Reliability & Downtime Cost Math',
  },
  ch06Title: {
    ar: 'تحدي امتحان CMRP الحي والفخاخ الأربعة الشهيرة',
    en: 'Live CMRP Scenario Challenge & Classic Exam Traps',
  },
  ch07Title: {
    ar: 'الخلاصة الذهبية والجسر للدرس 2.2 (FMEA) على منصة GridFix',
    en: 'Golden Recap & Bridge to Lesson 2.2 (FMEA) on GridFix',
  },
} as const;
