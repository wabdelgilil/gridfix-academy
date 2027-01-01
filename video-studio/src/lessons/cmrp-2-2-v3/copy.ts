import type { Localized } from '../../v3/types';

export interface FmeaTypeCard {
  code: string;
  title: Localized;
  scope: Localized;
  owner: Localized;
  timing: Localized;
  example: Localized;
  color: string;
  bgTint: string;
}

export const FMEA_TYPES: FmeaTypeCard[] = [
  {
    code: 'DFMEA',
    title: { ar: 'تحليل التصميم', en: 'Design FMEA' },
    scope: { ar: 'كشف عيوب تصميم المنتج أو المعدة قبل التصنيع', en: 'Expose design flaws prior to fabrication' },
    owner: { ar: 'مهندس التصميم والموثوقية', en: 'Design & Reliability Eng.' },
    timing: { ar: 'قبل اعتماد الرسومات', en: 'Before drawing freeze' },
    example: { ar: 'سُمك جدار وعاء الضغط، خامة ريش التوربينة', en: 'Vessel wall thickness, turbine blade alloy' },
    color: '#0369A1',
    bgTint: '#F0F9FF',
  },
  {
    code: 'PFMEA',
    title: { ar: 'تحليل العمليات', en: 'Process FMEA' },
    scope: { ar: 'مخاطر خطوات التصنيع أو التجميع أو التشغيل', en: 'Manufacturing, assembly & operating step risks' },
    owner: { ar: 'مهندس العمليات والجودة', en: 'Process & Quality Eng.' },
    timing: { ar: 'قبل إطلاق خط أو تعديل عملية', en: 'Before launch or process change' },
    example: { ar: 'لحام مواسير الغلاية، عزم ربط الفلانشة', en: 'Boiler weld pass, flange bolt torque' },
    color: '#7C3AED',
    bgTint: '#F5F3FF',
  },
  {
    code: 'EQUIP FMEA',
    title: { ar: 'معدات وصيانة (CMRP)', en: 'Equipment / Maintenance' },
    scope: { ar: 'تفكيك مكونات المعدة الحرجة لبناء الصيانة', en: 'Dissect Tier A assets to set maintenance tactics' },
    owner: { ar: 'ميسّر الموثوقية + المشغّل + الفني', en: 'Facilitator + Operator + Tech' },
    timing: { ar: 'لمعدات الفئة A القائمة أو عند التشغيل', en: 'Existing Tier A assets / commissioning' },
    example: { ar: 'مضخة ضغط عالٍ P-201، ضاغط غاز، فرن كلنكر', en: 'HP Pump P-201, gas compressor, kiln' },
    color: '#0F766E',
    bgTint: '#ECFDF5',
  },
];

export interface AnatomyLayerCopy {
  key: 'cause' | 'mode' | 'local' | 'system' | 'end';
  code: string;
  label: Localized;
  question: Localized;
  detail: Localized;
  example: Localized;
  color: string;
  bgTint: string;
}

export const ANATOMY_LAYERS: AnatomyLayerCopy[] = [
  {
    key: 'cause',
    code: 'WHY',
    label: { ar: '1. سبب الفشل (Cause)', en: '1. Failure Cause' },
    question: { ar: 'لماذا حدث العطل؟', en: 'Why did it happen?' },
    detail: { ar: 'الجذر الفيزيائي أو التشغيلي الذي أطلق التدهور', en: 'Physical or systemic root that started degradation' },
    example: { ar: 'عدم محاذاة 0.35 مم + رطوبة بالزيت', en: '0.35 mm misalignment + wet grease' },
    color: '#0284C7',
    bgTint: '#F0F9FF',
  },
  {
    key: 'mode',
    code: 'HOW',
    label: { ar: '2. نمط الفشل (Mode)', en: '2. Failure Mode' },
    question: { ar: 'كيف تعطّل المكون فيزيائياً؟', en: 'How did the part fail?' },
    detail: { ar: 'المظهر الفيزيائي المرصود على القطعة نفسها', en: 'Observable physical failure on the component' },
    example: { ar: 'تقشّر مجاري المحمل (Spalling)', en: 'Bearing raceway spalling' },
    color: '#D9480F',
    bgTint: '#FFF7ED',
  },
  {
    key: 'local',
    code: 'LOCAL',
    label: { ar: '3أ. أثر محلي', en: '3a. Local Effect' },
    question: { ar: 'ما أثره على القطعة؟', en: 'Effect on the part?' },
    detail: { ar: 'عرَض مباشر يوجّه اختيار حساس المراقبة', en: 'Immediate symptom guiding CBM sensor choice' },
    example: { ar: 'حرارة فوق 95 °م واهتزاز فوق 7.1 مم/ث', en: 'Temp above 95 °C, vib above 7.1 mm/s' },
    color: '#CA8A04',
    bgTint: '#FEFCE8',
  },
  {
    key: 'system',
    code: 'SYS',
    label: { ar: '3ب. أثر نظامي', en: '3b. System Effect' },
    question: { ar: 'ما أثره على الدائرة؟', en: 'Effect on the loop?' },
    detail: { ar: 'فقدان وظيفة المضخة أو النظام الفرعي', en: 'Pump skid or process loop loses function' },
    example: { ar: 'فصل المضخة P-201 وفقدان ضغط التصريف', en: 'P-201 trips, header pressure drops' },
    color: '#7C3AED',
    bgTint: '#F5F3FF',
  },
  {
    key: 'end',
    code: 'END → S',
    label: { ar: '3ج. أثر نهائي', en: '3c. End Effect' },
    question: { ar: 'يحدد درجة الشدة (S)', en: 'Sets Severity (S)' },
    detail: { ar: 'التأثير الأعلى على السلامة والبيئة والإنتاج', en: 'Ultimate impact on safety, env & uptime' },
    example: { ar: 'توقف خط كامل بخسارة 50,000 $/ساعة', en: 'Full line halt costing $50,000/hr' },
    color: '#BE123C',
    bgTint: '#FFF1F2',
  },
];

export interface RpnPresetCopy {
  id: 'valve20' | 'drip20' | 'freq80' | 'bearing';
  s: number;
  o: number;
  d: number;
  rpn: number;
  ap: 'H' | 'M' | 'L';
  title: Localized;
  note: Localized;
}

export const RPN_TRAP_PRESETS: RpnPresetCopy[] = [
  {
    id: 'valve20',
    s: 10,
    o: 1,
    d: 2,
    rpn: 20,
    ap: 'H',
    title: { ar: 'صمام أمان قاتل (PSV)', en: 'Lethal Safety Valve' },
    note: { ar: 'خطر انفجار — يتصدر فوراً رغم RPN = 20', en: 'Explosion risk — MUST lead despite RPN = 20' },
  },
  {
    id: 'drip20',
    s: 2,
    o: 10,
    d: 1,
    rpn: 20,
    ap: 'L',
    title: { ar: 'تنقيط زيت ظاهر', en: 'Visible Oil Drip' },
    note: { ar: 'الرقم متساوٍ (20) لكن الخطر شبه معدوم', en: 'Same RPN (20), near-zero real hazard' },
  },
  {
    id: 'freq80',
    s: 2,
    o: 8,
    d: 5,
    rpn: 80,
    ap: 'L',
    title: { ar: 'عطل متكرر بسيط', en: 'Frequent Minor Wear' },
    note: { ar: 'أربعة أضعاف الصمام حسابياً لكنه تجميلي', en: '4x the PSV score yet cosmetic only' },
  },
  {
    id: 'bearing',
    s: 8,
    o: 6,
    d: 3,
    rpn: 144,
    ap: 'M',
    title: { ar: 'محمل مضخة P-201', en: 'Pump P-201 Bearing' },
    note: { ar: 'توقف خط رئيسي — مراقب بالاهتزاز', en: 'Major halt — vibration monitored' },
  },
];

export interface PumpFmeaRow {
  component: Localized;
  functionText: Localized;
  mode: Localized;
  cause: Localized;
  endEffect: Localized;
  s: number;
  o: number;
  d: number;
  rpn: number;
  ap: 'H' | 'H/M' | 'L';
  action: Localized;
  accent: string;
}

export const PUMP_P201_ROWS: PumpFmeaRow[] = [
  {
    component: { ar: 'صمام الأمان (PRV)', en: 'Safety Valve (PRV)' },
    functionText: { ar: 'تصريف عند 20 بار', en: 'Relieve at 20 bar' },
    mode: { ar: 'التصاق في وضع الإغلاق', en: 'Seized closed' },
    cause: { ar: 'ترسبات كلسية لغياب الاختبار', en: 'Calcified scale, missed proof test' },
    endEffect: { ar: 'تجاوز ضغط التصميم وانفجار', en: 'Overpressure & boiler rupture' },
    s: 10,
    o: 2,
    d: 8,
    rpn: 160,
    ap: 'H',
    action: { ar: 'اختبار وظيفي شهري + صمام مزدوج', en: 'Monthly proof test + redundant valve' },
    accent: '#F43F5E',
  },
  {
    component: { ar: 'مانع التسرب الميكانيكي', en: 'Mechanical Seal' },
    functionText: { ar: 'منع تسرب السائل الحار', en: 'Contain hot fluid' },
    mode: { ar: 'تصدّع أسطح الحلقات', en: 'Cracked seal faces' },
    cause: { ar: 'تشغيل جاف وصدمة حرارية', en: 'Dry run & thermal shock' },
    endEffect: { ar: 'تسرب سائل مشتعل وخطر حريق', en: 'Flammable leak & fire hazard' },
    s: 9,
    o: 4,
    d: 4,
    rpn: 144,
    ap: 'H',
    action: { ar: 'مانع مزدوج مضغوط + حساس جفاف', en: 'Double pressurized seal + dry sensor' },
    accent: '#FB923C',
  },
  {
    component: { ar: 'محمل العمود الرئيسي', en: 'Main Shaft Bearing' },
    functionText: { ar: 'حمل العمود وتقليل الاحتكاك', en: 'Support shaft load' },
    mode: { ar: 'تقشّر مجاري المحمل', en: 'Raceway spalling' },
    cause: { ar: 'عدم محاذاة 0.35 مم وتلوث شحم', en: '0.35 mm misalignment & wet grease' },
    endEffect: { ar: 'توقف المضخة بخسارة $50k/ساعة', en: 'Line halt costing $50k/hr' },
    s: 8,
    o: 6,
    d: 3,
    rpn: 144,
    ap: 'H/M',
    action: { ar: 'محاذاة ليزرية + ترشيح زيت + اهتزاز', en: 'Laser align + oil filter + vib route' },
    accent: '#FBBF24',
  },
  {
    component: { ar: 'جوان غطاء الزيت', en: 'Oil Cover Gasket' },
    functionText: { ar: 'إحكام غلق بيت الزيت', en: 'Seal lube sump' },
    mode: { ar: 'تسريب زيت خفيف متكرر', en: 'Minor recurring oil weep' },
    cause: { ar: 'تقادم الجوان وعدم تساوي العزم', en: 'Aging gasket & uneven torque' },
    endEffect: { ar: 'اتساخ الأرضية بلا خطر أو توقف', en: 'Floor mess, zero safety/halt risk' },
    s: 3,
    o: 10,
    d: 6,
    rpn: 180,
    ap: 'L',
    action: { ar: 'استبدال بالعمرة المخططة وضبط العزم', en: 'Replace in planned PM & torque' },
    accent: '#10B981',
  },
];

export interface ReductionStageCopy {
  key: 'baseline' | 'detect' | 'occur' | 'redesign';
  rank: string;
  label: Localized;
  action: Localized;
  s: number;
  o: number;
  d: number;
  rpn: number;
  ap: 'H' | 'L';
  color: string;
  verdict: Localized;
}

export const RISK_REDUCTION_STAGES: ReductionStageCopy[] = [
  {
    key: 'baseline',
    rank: 'STAGE 0',
    label: { ar: 'الوضع الأصلي', en: 'Baseline' },
    action: { ar: 'مانع تسرب أحادي دون حساسات', en: 'Single seal, no sensors' },
    s: 9,
    o: 7,
    d: 8,
    rpn: 504,
    ap: 'H',
    color: '#F43F5E',
    verdict: { ar: 'خطر حريق مرتفع بلا إنذار مبكر', en: 'High fire risk, no warning' },
  },
  {
    key: 'detect',
    rank: 'RANK 3',
    label: { ar: 'الكشف فقط (CBM)', en: 'Detection Only' },
    action: { ar: 'حساس اهتزاز وحرارة بـ SCADA', en: 'Vib & temp sensor on SCADA' },
    s: 9,
    o: 7,
    d: 2,
    rpn: 126,
    ap: 'H',
    color: '#F59E0B',
    verdict: { ar: 'خفض D فقط — الشدة 9 ثابتة!', en: 'D drops only — S=9 unchanged!' },
  },
  {
    key: 'occur',
    rank: 'RANK 2',
    label: { ar: 'خفض الحدوث (O)', en: 'Reduce Occurrence' },
    action: { ar: 'محاذاة ليزرية + حلقات SiC + زيت نظيف', en: 'Laser align + SiC + clean lube' },
    s: 9,
    o: 2,
    d: 2,
    rpn: 36,
    ap: 'H',
    color: '#38BDF8',
    verdict: { ar: 'يمنع التآكل — أي كسر ما زال S=9', en: 'Prevents wear — rupture still S=9' },
  },
  {
    key: 'redesign',
    rank: 'RANK 1',
    label: { ar: 'إعادة التصميم (S)', en: 'Redesign (S)' },
    action: { ar: 'مانع مزدوج مضغوط + تصريف مغلق', en: 'Double seal + closed drain' },
    s: 3,
    o: 2,
    d: 2,
    rpn: 12,
    ap: 'L',
    color: '#10B981',
    verdict: { ar: 'يحتجز الخطر — S هبطت 9 ← 3', en: 'Contains hazard — S drops 9 → 3' },
  },
];

export const RPN_FLAWS: { code: string; title: Localized; desc: Localized }[] = [
  {
    code: '01',
    title: { ar: 'تساوي الأوزان بشكل مضلل', en: 'Equal Weighting Fallacy' },
    desc: { ar: 'يعامل S=10 بوزن D=10 نفسه', en: 'Weights S=10 identically to D=10' },
  },
  {
    code: '02',
    title: { ar: 'عدم تفرد القيمة', en: 'Non-Unique Products' },
    desc: { ar: '10×1×2 = 20 يساوي 2×10×1 = 20', en: '10×1×2 = 20 ties 2×10×1 = 20' },
  },
  {
    code: '03',
    title: { ar: 'الحدود الاعتباطية', en: 'Arbitrary Cutoffs' },
    desc: { ar: 'قاعدة فوق 100 تدفن صماماً قاتلاً عند 60', en: 'Cutoff at 100 buries lethal PSV at 60' },
  },
  {
    code: '04',
    title: { ar: 'وهم التحسين بالكشف', en: 'Detection-Only Illusion' },
    desc: { ar: 'حساس يخفض RPN بنسبة 75% دون خفض الخطر', en: 'Sensor cuts RPN 75% with hazard intact' },
  },
];

export const LESSON_COPY = {
  courseCode: 'CMRP 2.2',
  ch01Title: {
    ar: 'وصلة الغاز مقابل حنفية المطبخ وأنواع FMEA الثلاثة',
    en: 'Gas Fitting vs. Faucet & Three FMEA Types',
  },
  ch02Title: {
    ar: 'تشريح العطل القياسي: السبب والنمط والأثر ثلاثي المستويات',
    en: 'Failure Anatomy: Cause, Mode & 3-Tier Effects',
  },
  ch03Title: {
    ar: 'معادلة RPN ومقياس 1–10 وفخ الرقم الإجمالي الخادع',
    en: 'RPN Formula, 1–10 Scale & Equal-Score Trap',
  },
  ch04Title: {
    ar: 'أولوية الإجراء AP الحديثة (AIAG-VDA) و FMEA مقابل FMECA',
    en: 'AIAG-VDA Action Priority (AP) & FMEA vs. FMECA',
  },
  ch05Title: {
    ar: 'مختبر SCADA — جدول المضخة P-201 وهرم خفض المخاطر',
    en: 'SCADA Lab — Pump P-201 FMEA & Risk-Reduction Hierarchy',
  },
  ch06Title: {
    ar: 'تحدي امتحان CMRP الحي والفخاخ الأربعة المتكررة',
    en: 'Live CMRP Exam Challenge & Four Recurring Traps',
  },
  ch07Title: {
    ar: 'الخلاصة الذهبية والجسر للدرس 2.3 (RCM) على GridFix Academy',
    en: 'Golden Summary & Bridge to Lesson 2.3 (RCM)',
  },
} as const;
