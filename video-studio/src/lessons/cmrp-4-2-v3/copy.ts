import type { Localized } from '../../v3/types';

export interface QueueTicketCopy {
  id: string;
  woCode: string;
  assetCode: string;
  ecr: number;
  wcr: number;
  rime: number;
  loudestRank: number;
  rimeRank: number;
  title: Localized;
  requester: Localized;
  tag: string;
  accent: string;
  bgTint: string;
  blockedOnRime?: boolean;
}

export const QUEUE_TICKETS: QueueTicketCopy[] = [
  {
    id: 'boiler-pm',
    woCode: 'WO-4081',
    assetCode: 'BLR-P101',
    ecr: 9,
    wcr: 9,
    rime: 81,
    loudestRank: 3,
    rimeRank: 1,
    title: {
      ar: 'طلمبة تغذية الغلاية الرئيسية',
      en: 'Main Boiler Feedwater Pump',
    },
    requester: {
      ar: 'قسم الموثوقية (PM / PdM)',
      en: 'Reliability Team (PM / PdM)',
    },
    tag: 'P1 • CRITICAL',
    accent: '#BE123C',
    bgTint: '#FFF1F2',
  },
  {
    id: 'conv-brg',
    woCode: 'WO-4087',
    assetCode: 'PKG-CV04',
    ecr: 8,
    wcr: 8,
    rime: 64,
    loudestRank: 4,
    rimeRank: 2,
    title: {
      ar: 'اهتزاز محمل سير خط التعبئة',
      en: 'Bottleneck Conveyor Bearing',
    },
    requester: {
      ar: 'فريق المراقبة المشروطة (CBM)',
      en: 'CBM Vibration Route',
    },
    tag: 'P2 • URGENT',
    accent: '#D97706',
    bgTint: '#FFFBEB',
  },
  {
    id: 'chiller-vlv',
    woCode: 'WO-4092',
    assetCode: 'CHL-V09',
    ecr: 6,
    wcr: 6,
    rime: 36,
    loudestRank: 2,
    rimeRank: 3,
    title: {
      ar: 'معايرة صمام مياه مبردة مساعد',
      en: 'Auxiliary Chilled-Water Valve',
    },
    requester: {
      ar: 'مشرف الوردية المسائية',
      en: 'Night Shift Supervisor',
    },
    tag: 'P3 • SCHEDULE',
    accent: '#0369A1',
    bgTint: '#F0F9FF',
  },
  {
    id: 'vip-ac',
    woCode: 'WO-4099',
    assetCode: 'ADM-AC02',
    ecr: 2,
    wcr: 3,
    rime: 6,
    loudestRank: 1,
    rimeRank: 4,
    title: {
      ar: 'تجميل وتبريد مكتب إداري',
      en: 'Executive Office AC Touch-Up',
    },
    requester: {
      ar: 'اتصال مباشر من مكتب الإدارة',
      en: 'Direct Executive Call',
    },
    tag: 'P4 • DEFER',
    accent: '#475569',
    bgTint: '#F8FAFC',
    blockedOnRime: true,
  },
];

export interface TriageTrayCopy {
  id: 'reject' | 'duplicate' | 'quickfix' | 'authorize';
  code: string;
  count: number;
  pct: string;
  color: string;
  bgTint: string;
  title: Localized;
  sample: Localized;
  rule: Localized;
}

export const TRIAGE_TRAYS: TriageTrayCopy[] = [
  {
    id: 'reject',
    code: 'TRAY 01',
    count: 14,
    pct: '28%',
    color: '#64748B',
    bgTint: '#F1F5F9',
    title: { ar: 'رفض أو إلغاء مبرر', en: 'Reject / Cancel' },
    sample: {
      ar: 'طلبات تجميلية أو خارج نطاق الصيانة',
      en: 'Cosmetic wishes or out-of-scope asks',
    },
    rule: {
      ar: 'ممنوع الحذف الصامت — يُسجل السبب ويُشعر المبلّغ',
      en: 'Never silent delete — log reason & notify requester',
    },
  },
  {
    id: 'duplicate',
    code: 'TRAY 02',
    count: 11,
    pct: '22%',
    color: '#7C3AED',
    bgTint: '#F5F3FF',
    title: { ar: 'دمج البلاغات المكررة', en: 'Duplicate Merge' },
    sample: {
      ar: '3 ورديات تبلّغ عن تسريب الطلمبة P-104',
      en: '3 shifts reporting the same P-104 seal leak',
    },
    rule: {
      ar: 'ربط بالأمر الأصلي لمنع ازدواج الصرف والتخطيط',
      en: 'Link to parent WO to prevent double parts issues',
    },
  },
  {
    id: 'quickfix',
    code: 'TRAY 03',
    count: 13,
    pct: '26%',
    color: '#D97706',
    bgTint: '#FFFBEB',
    title: { ar: 'إصلاح سريع / تشغيل ذاتي', en: 'Operator / Quick Fix' },
    sample: {
      ar: 'مهام تحت 30 دقيقة (شد غطاء، تنظيف فلتر)',
      en: 'Under 30 min (tighten guard, clean strainer)',
    },
    rule: {
      ar: 'صيانة ذاتية للمشغل أو أمر أعمال صغيرة موحّد',
      en: 'Route to Operator Care or standing Minor Works',
    },
  },
  {
    id: 'authorize',
    code: 'TRAY 04',
    count: 12,
    pct: '24%',
    color: '#0F766E',
    bgTint: '#ECFDF5',
    title: { ar: 'اعتماد وتحويل إلى WO رسمي', en: 'Authorized Formal WO' },
    sample: {
      ar: 'أعطال حقيقية وصيانة استباقية تحتاج قطعاً',
      en: 'Genuine defects & proactive work needing kits',
    },
    rule: {
      ar: 'تحصل على رقم WO مموّل وتقييم RIME للمخطط',
      en: 'Issued funded WO number + RIME score for planning',
    },
  },
];

export interface ChemicalPlantTicket {
  ecr: number;
  wcr: number;
  score: number;
  tier: 'P1' | 'P2' | 'P3' | 'P4';
  code: string;
  label: Localized;
  action: Localized;
  color: string;
}

export const CHEMICAL_PLANT_TICKETS: ChemicalPlantTicket[] = [
  {
    ecr: 10,
    wcr: 10,
    score: 100,
    tier: 'P1',
    code: 'PSV-01',
    label: { ar: 'صمام أمان الغلاية معطل (خطر انفجار)', en: 'Boiler PSV Relief Valve Stuck' },
    action: { ar: 'إيقاف آمن وتدخل فوري', en: 'Safe shutdown & immediate dispatch' },
    color: '#BE123C',
  },
  {
    ecr: 9,
    wcr: 9,
    score: 81,
    tier: 'P1',
    code: 'BLR-P101',
    label: { ar: 'طلمبة تغذية الغلاية (توقف وشيك)', en: 'Boiler Feedwater Pump (Imminent)' },
    action: { ar: 'أولوية حتمية لكسر الجدول', en: 'Mandatory break-in priority' },
    color: '#BE123C',
  },
  {
    ecr: 8,
    wcr: 8,
    score: 64,
    tier: 'P2',
    code: 'PKG-CV04',
    label: { ar: 'صيانة وقائية لسير خط التعبئة', en: 'Bottleneck Conveyor PM Route' },
    action: { ar: 'خطة الأسبوع القادم (تفوقت على التصحيحية!)', en: 'Next week schedule (beats aux corrective)' },
    color: '#D97706',
  },
  {
    ecr: 6,
    wcr: 6,
    score: 36,
    tier: 'P3',
    code: 'CHL-V09',
    label: { ar: 'معايرة صمام مياه مبردة مساعد', en: 'Auxiliary Chilled-Water Valve' },
    action: { ar: 'تخطيط وجدولة خلال 2–4 أسابيع', en: 'Plan & schedule within 2–4 weeks' },
    color: '#0284C7',
  },
  {
    ecr: 2,
    wcr: 3,
    score: 6,
    tier: 'P4',
    code: 'ADM-AC02',
    label: { ar: 'دهان ولمسة تجميلية لتكييف مكتب', en: 'Executive Office AC Cosmetic' },
    action: { ar: 'تأجيل لفائض العمالة أو العمرة', en: 'Defer to slack hours or turnaround' },
    color: '#64748B',
  },
];

export const RIME_TIERS = [
  {
    key: 'P1',
    range: '75 – 100',
    note: { ar: 'طوارئ حتمية (المرجع الكلاسيكي: ≥72)', en: 'Emergency (Classic ref: ≥72)' },
    color: '#BE123C',
  },
  {
    key: 'P2',
    range: '50 – 74',
    note: { ar: 'أولوية عليا — خطة الأسبوع القادم', en: 'Urgent — next week schedule' },
    color: '#D97706',
  },
  {
    key: 'P3',
    range: '25 – 49',
    note: { ar: 'عمل مخطط — خلال 2 إلى 4 أسابيع', en: 'Scheduled — within 2–4 weeks' },
    color: '#0284C7',
  },
  {
    key: 'P4',
    range: '1 – 24',
    note: { ar: 'تراكم / مؤجل للعمرات أو الفائض', en: 'Backlog / defer to shutdown' },
    color: '#64748B',
  },
] as const;

export const LESSON_COPY = {
  courseCode: 'CMRP 4.2',
  ch01Title: {
    ar: 'قاعة الطوارئ ومتلازمة الصوت الأعلى مقابل RIME',
    en: 'ER Triage Metaphor & Loudest Voice vs. RIME',
  },
  ch02Title: {
    ar: 'بوابة الفرز الصباحية: 4 صوانٍ تصفّي 50 طلباً في 15 دقيقة',
    en: '15-Min Morning Gatekeeping: 4 Trays Filtering 50 Requests',
  },
  ch03Title: {
    ar: 'معادلة RIME وخريطة الحرارة 10×10 ومثال المصنع الكيميائي',
    en: 'RIME Formula, 10×10 Heatmap & Chemical Plant Worked Case',
  },
  ch04Title: {
    ar: 'حوكمة كسر الجدول الأسبوعي المجمَّد (Sun → Thu)',
    en: 'Frozen Weekly Schedule & Break-In Governance Gate',
  },
  ch05Title: {
    ar: 'غرفة التحكم — مختبر التراكم بالأسابيع (Crew-Weeks) والسلال الثلاث',
    en: 'SCADA Lab — Crew-Weeks Backlog & Three Operational Baskets',
  },
  ch06Title: {
    ar: 'تحدي امتحان CMRP الحي والفخاخ الأربعة المتكررة',
    en: 'Live CMRP Exam Challenge & Four Recurring Traps',
  },
  ch07Title: {
    ar: 'الخلاصة الذهبية والجسر للدرس 4.3 على منصة GridFix Academy',
    en: 'Golden Summary & Bridge to Lesson 4.3 on GridFix Academy',
  },
} as const;
