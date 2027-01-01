import type { Localized } from '../../v3/types';

export const LESSON_COPY = {
  courseCode: 'CMRP 2.3',
  referenceStd: 'SAE JA1011 • RCM II',
  ch01Title: {
    ar: 'إنذار الدخان الصامت وسياق التشغيل',
    en: 'Silent Smoke Alarm & Operating Context',
  },
  ch02Title: {
    ar: 'الأسئلة السبعة الإلزامية وفق معيار SAE JA1011',
    en: 'Seven Mandatory SAE JA1011 Questions',
  },
  ch03Title: {
    ar: 'الأعطال المخفية والفشل المزدوج (PRV-401)',
    en: 'Hidden Failures & Multiple Failure (PRV-401)',
  },
  ch04Title: {
    ar: 'شجرة قرار RCM: المهام الاستباقية مقابل الافتراضية',
    en: 'RCM Decision Tree: Proactive vs Default Actions',
  },
  ch05Title: {
    ar: 'مختبر SCADA لحساب فترة اختبار الأمان (FFI)',
    en: 'SCADA Failure-Finding Interval (FFI) Lab',
  },
  ch06Title: {
    ar: 'تحدي امتحان CMRP الحي وفخاخ شجرة القرار',
    en: 'Live CMRP Exam Challenge & Decision Traps',
  },
  ch07Title: {
    ar: 'الخلاصة الذهبية والجسر للدرس 2.4',
    en: 'Golden Summary & Bridge to Lesson 2.4',
  },
} as const;

export interface SevenQItem {
  num: string;
  tag: string;
  title: Localized;
  answer: Localized;
  metric: string;
  color: string;
}

export const SEVEN_QUESTIONS_P201: SevenQItem[] = [
  {
    num: 'Q1',
    tag: 'CONTEXT',
    title: { ar: 'الوظائف ومعايير الأداء', en: 'Functions & Standards' },
    answer: {
      ar: 'ضخ مياه تغذية الغلاية بمعدل 150 م³/ساعة (±5%) وضغط 12 بار باستمرار.',
      en: 'Pump boiler feedwater at 150 m³/h (±5%) and 12 bar continuously.',
    },
    metric: '150 m³/h | 12 bar',
    color: '#1482DB',
  },
  {
    num: 'Q2',
    tag: 'TOTAL + PARTIAL',
    title: { ar: 'الأعطال الوظيفية', en: 'Functional Failures' },
    answer: {
      ar: 'فشل كلي (0 م³/ساعة) أو جزئي (أقل من 142 م³/ساعة أو 11.4 بار).',
      en: 'Total (0 m³/h) or partial (below 142 m³/h or 11.4 bar).',
    },
    metric: '0 | below 142',
    color: '#0F766E',
  },
  {
    num: 'Q3',
    tag: 'FMEA (2.2)',
    title: { ar: 'أنماط الفشل', en: 'Failure Modes' },
    answer: {
      ar: 'تآكل محمل 6312، تلف حشوة SiC/SiC بالتجويف، تكلس مفتاح PSH-201.',
      en: 'Bearing 6312 wear, SiC/SiC seal cavitation, scaled PSH-201 trip.',
    },
    metric: '6312 | PSH-201',
    color: '#D97706',
  },
  {
    num: 'Q4',
    tag: 'EVIDENCE',
    title: { ar: 'آثار الفشل', en: 'Failure Effects' },
    answer: {
      ar: 'اهتزاز 7.1 mm/s، حرارة 92°C، إصلاح 6 ساعات ($1,400)، بخار ساخن.',
      en: 'Vib 7.1 mm/s, 92°C, 6 hr repair ($1,400), hot vapor spray.',
    },
    metric: '7.1 mm/s | 6 hr',
    color: '#7C3AED',
  },
  {
    num: 'Q5',
    tag: 'H / S / O / N',
    title: { ar: 'عواقب الفشل', en: 'Failure Consequences' },
    answer: {
      ar: 'مفتاح مخفي (H)، رذاذ الحشوة سلامة (S)، توقف المحمل تشغيلي ($24,000).',
      en: 'Switch hidden (H), hot spray safety (S), bearing loss $24,000 (O).',
    },
    metric: 'H → S/E → O → N',
    color: '#BE123C',
  },
  {
    num: 'Q6',
    tag: 'P-F / β > 1',
    title: { ar: 'المهام الاستباقية', en: 'Proactive Tasks' },
    answer: {
      ar: 'اهتزاز CBM للمحمل كل أسبوعين (P-F = 6 أسابيع) وفحص أسبوعي للحشوة.',
      en: 'Vibration CBM every 2 wk (P-F = 6 wk); weekly seal check.',
    },
    metric: 'CBM / 2 wk',
    color: '#0F766E',
  },
  {
    num: 'Q7',
    tag: 'DEFAULT',
    title: { ar: 'الإجراءات الافتراضية', en: 'Default Actions' },
    answer: {
      ar: 'اختبار FFT للمفتاح كل 3 أشهر + درع أمان هندسي (Splash Guard) للحشوة.',
      en: 'FFT for PSH-201 every 3 mo + engineered splash guard.',
    },
    metric: 'FFT / 3 mo',
    color: '#1E293B',
  },
];

export interface FfiBarSpec {
  months: number;
  label: Localized;
  unavailPct: string;
  availPct: string;
  availNum: number;
  status: 'safe' | 'warn' | 'fail';
}

export const FFI_COMPARISON_BARS: FfiBarSpec[] = [
  {
    months: 2,
    label: { ar: 'كل شهرين (التقريب للأسفل)', en: 'Every 2 mo (Rounded Down)' },
    unavailPct: '0.83%',
    availPct: '99.17%',
    availNum: 99.17,
    status: 'safe',
  },
  {
    months: 3,
    label: { ar: 'كل 3 أشهر (ربع سنوي)', en: 'Every 3 mo (Quarterly)' },
    unavailPct: '1.25%',
    availPct: '98.75%',
    availNum: 98.75,
    status: 'warn',
  },
  {
    months: 6,
    label: { ar: 'كل 6 أشهر (نصف سنوي)', en: 'Every 6 mo (Semi-Annual)' },
    unavailPct: '2.50%',
    availPct: '97.50%',
    availNum: 97.5,
    status: 'fail',
  },
  {
    months: 12,
    label: { ar: 'كل 12 شهراً (عمرة سنوية)', en: 'Every 12 mo (Annual)' },
    unavailPct: '5.00%',
    availPct: '95.00%',
    availNum: 95.0,
    status: 'fail',
  },
];
