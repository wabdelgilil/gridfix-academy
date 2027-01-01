import type { Localized } from '../../v3/types';

export const LESSON_COPY = {
  courseCode: 'CMRP 3.1',
  lessonTitle: {
    ar: 'تدفق العمليات ونظرية القيود ونقاط الاختناق',
    en: 'Process Flow & Theory of Constraints (TOC)',
  } satisfies Localized,
  ch01Title: {
    ar: 'تشبيه الطريق السريع والكوبري الضيق وفلسفة TOC',
    en: 'Highway & Narrow Bridge Analogy and TOC',
  } satisfies Localized,
  ch02Title: {
    ar: 'تشريح خط التعبئة رباعي المحطات وفخ المتوسط',
    en: 'Four-Station Bottling Line & the Average Trap',
  } satisfies Localized,
  ch03Title: {
    ar: 'خطوات التركيز الخمس لغولدرات وانتقال القيد',
    en: 'Goldratt’s Five Focusing Steps & Migration',
  } satisfies Localized,
  ch04Title: {
    ar: 'منظومة الطبلة والمخزن المؤقت والحبل (DBR)',
    en: 'Drum-Buffer-Rope (DBR) Flow Control',
  } satisfies Localized,
  ch05Title: {
    ar: 'مختبر العائد المالي للصيانة وأنواع القيود',
    en: 'SCADA Maintenance ROI Lab & Constraint Types',
  } satisfies Localized,
  ch06Title: {
    ar: 'تحدي امتحان CMRP الحي والفخاخ الثلاثة',
    en: 'Live CMRP Scenario Challenge & Exam Traps',
  } satisfies Localized,
  ch07Title: {
    ar: 'الخلاصة الذهبية والجسر للدرس 3.2 (OEE)',
    en: 'Course Recap & Bridge to Lesson 3.2 (OEE)',
  } satisfies Localized,
} as const;

export interface BottlingStation {
  id: string;
  label: Localized;
  baseCap: number;
  upgradedCap: number;
  isBottleneck: boolean;
  color: string;
}

export const BOTTLING_STATIONS: BottlingStation[] = [
  {
    id: 'wash',
    label: { ar: '1. الغسيل والتعقيم', en: '1. Washing' },
    baseCap: 120,
    upgradedCap: 160,
    isBottleneck: false,
    color: '#0284C7',
  },
  {
    id: 'fill',
    label: { ar: '2. التعبئة الدقيقة', en: '2. Filling' },
    baseCap: 80,
    upgradedCap: 80,
    isBottleneck: true,
    color: '#D97706',
  },
  {
    id: 'cap',
    label: { ar: '3. كبس الأغطية', en: '3. Capping' },
    baseCap: 110,
    upgradedCap: 110,
    isBottleneck: false,
    color: '#0284C7',
  },
  {
    id: 'pack',
    label: { ar: '4. التغليف الكرتوني', en: '4. Packing' },
    baseCap: 130,
    upgradedCap: 130,
    isBottleneck: false,
    color: '#0284C7',
  },
];

export interface FocusingStepSpec {
  id: number;
  badge: Localized;
  title: Localized;
  detail: Localized;
  rates: [number, number, number, number];
  constraintIdx: number;
  note: Localized;
}

export const FOCUSING_STEPS: FocusingStepSpec[] = [
  {
    id: 1,
    badge: { ar: '1. حدّد', en: '1. Identify' },
    title: { ar: 'تحديد نقطة الاختناق الحاكمة', en: 'Identify the System Constraint' },
    detail: {
      ar: 'وجود أكبر طابور أمام التعبئة (80/دقيقة) — أبطأ حلقة تحكم مبيعات المصنع.',
      en: 'Standing WIP queue ahead of Filling (80 bpm) — single weakest link.',
    },
    rates: [120, 80, 110, 130],
    constraintIdx: 1,
    note: { ar: 'القيد: التعبئة (80/دقيقة)', en: 'Constraint: Filling (80 bpm)' },
  },
  {
    id: 2,
    badge: { ar: '2. استغل', en: '2. Exploit' },
    title: { ar: 'استغلال القيد دون إنفاق رأسمالي كبير', en: 'Exploit Before Spending Capex' },
    detail: {
      ar: 'استرداد 90 دقيقة ضائعة/وردية (18.75% من 480 د) وتطبيق CBM لرفع السعة إلى 95/د.',
      en: 'Recover 90 lost min/shift (18.75% of 480 m) + CBM → lifts Filler to 95 bpm.',
    },
    rates: [120, 95, 110, 130],
    constraintIdx: 1,
    note: { ar: 'مكسب سريع: +15 زجاجة/د', en: 'Quick Win: +15 bpm' },
  },
  {
    id: 3,
    badge: { ar: '3. أخضع', en: '3. Subordinate' },
    title: { ar: 'إخضاع بقية المحطات لإيقاع القيد', en: 'Subordinate Non-Constraints to Drum' },
    detail: {
      ar: 'ضبط الغسيل عند 95/دقيقة بدل 120 يزيل التكدس العشوائي ويحرر السيولة.',
      en: 'Throttling Washer to 95 bpm eliminates excess WIP and frees cash.',
    },
    rates: [95, 95, 110, 130],
    constraintIdx: 1,
    note: { ar: 'توازن كامل بلا WIP زائد', en: 'Balanced Flow, Zero Excess WIP' },
  },
  {
    id: 4,
    badge: { ar: '4. ارفع', en: '4. Elevate' },
    title: { ar: 'الرفع الرأسمالي لكسر القيد الحالي', en: 'Elevate with Targeted Capital' },
    detail: {
      ar: 'بعد استنفاد الاستغلال والإخضاع: فوهة تعبئة موازية ترفع التعبئة إلى 150/دقيقة.',
      en: 'After steps 2–3: parallel filling head lifts Filling to 150 bpm.',
    },
    rates: [120, 150, 110, 130],
    constraintIdx: 2,
    note: { ar: 'كُسرت التعبئة (150) — انتبه!', en: 'Filling broken (150) — watch!' },
  },
  {
    id: 5,
    badge: { ar: '5. كرّر', en: '5. Repeat' },
    title: { ar: 'احذر القصور الذاتي — القيد انتقل!', en: 'Guard Against Inertia — Constraint Moved!' },
    detail: {
      ar: 'انتقل الاختناق فوراً إلى كبس الأغطية (110/دقيقة). انقل أولويات الصيانة إليها الآن.',
      en: 'Bottleneck moved to Capping (110 bpm). Shift maintenance priority now.',
    },
    rates: [120, 150, 110, 130],
    constraintIdx: 2,
    note: { ar: 'القيد الجديد: التغطية (110/د)', en: 'New Constraint: Capping (110)' },
  },
];

export const CONSTRAINT_TYPES = [
  {
    code: 'PHY',
    title: { ar: 'قيود مادية', en: 'Physical' },
    desc: { ar: 'ماكينة، فرن، أو خط تعبئة أبطأ من الطلب.', en: 'Machine or line slower than demand.' },
    color: '#F59E0B',
  },
  {
    code: 'POL',
    title: { ar: 'قيود السياسات', en: 'Policy' },
    desc: { ar: 'إيقاف وقت الغدا أو بطء اعتماد قطع الغيار.', en: 'Break shutdowns or slow spare approvals.' },
    color: '#38BDF8',
  },
  {
    code: 'MKT',
    title: { ar: 'قيود السوق', en: 'Market' },
    desc: { ar: 'طاقة المصنع تتجاوز طلبات العملاء الحالية.', en: 'Plant capacity exceeds customer orders.' },
    color: '#A78BFA',
  },
];
