import { useState } from 'react';

interface FMEATableProps {
  lang?: 'ar' | 'en';
}

type ActionPriority = 'H' | 'M' | 'L';

interface Preset {
  id: string;
  nameAr: string;
  nameEn: string;
  causeAr: string;
  causeEn: string;
  effectAr: string;
  effectEn: string;
  s: number;
  o: number;
  d: number;
}

const presets: Preset[] = [
  {
    id: 'bearing',
    nameAr: 'محمل العمود الرئيسي — تآكل ونقر في المجاري',
    nameEn: 'Main Shaft Bearing — Raceway Spalling',
    causeAr: 'عدم محاذاة 0.35 مم وتلوث شحم التشغيل',
    causeEn: '0.35 mm misalignment & contaminated grease',
    effectAr: 'سخونة المحمل ← توقف المضخة ← توقف خط الإنتاج',
    effectEn: 'Overheating → Pump trip → Full line shutdown',
    s: 8,
    o: 6,
    d: 3,
  },
  {
    id: 'seal',
    nameAr: 'مانع التسرب الميكانيكي — تصدع أسطح الحلقات',
    nameEn: 'Mechanical Seal — Cracked Face Rings',
    causeAr: 'تشغيل جاف أو صدمة حرارية مفاجئة',
    causeEn: 'Dry running or sudden thermal shock',
    effectAr: 'تسريب سائل حار قابل للاشتعال ← خطر حريق وإصابة',
    effectEn: 'Hot flammable leak → Fire & injury hazard',
    s: 10,
    o: 2,
    d: 4,
  },
  {
    id: 'prv',
    nameAr: 'صمام الأمان — التصاق في وضع الإغلاق',
    nameEn: 'Safety Relief Valve — Seized Closed',
    causeAr: 'ترسبات كلسية وصدأ داخلي لغياب الاختبار',
    causeEn: 'Scale deposits & corrosion from missed testing',
    effectAr: 'ارتفاع الضغط فوق الحد التصميمي ← انفجار الغلاية',
    effectEn: 'Overpressure above MAWP → Catastrophic rupture',
    s: 10,
    o: 2,
    d: 8,
  },
  {
    id: 'filter',
    nameAr: 'فلتر سحب الهواء — انسداد تدريجي',
    nameEn: 'Air Intake Filter — Gradual Clogging',
    causeAr: 'غبار بيئي مرتفع وتأخر تنظيف الفلتر',
    causeEn: 'High ambient dust & overdue change-out',
    effectAr: 'انخفاض بسيط في الكفاءة دون توقف فوري',
    effectEn: 'Minor efficiency dip with no sudden trip',
    s: 3,
    o: 7,
    d: 2,
  },
  {
    id: 'leak',
    nameAr: 'جوان غطاء الزيت — تسريب زيت خفيف متكرر',
    nameEn: 'Oil Cover Gasket — Minor Oil Weeping',
    causeAr: 'تلف الجوان وضعف عزم ربط المسامير',
    causeEn: 'Aged gasket & uneven bolt torque',
    effectAr: 'تلوث أرضية حول المعدة دون خطر على الأرواح',
    effectEn: 'Housekeeping mess with zero safety threat',
    s: 3,
    o: 10,
    d: 6,
  },
];

function computeAP(s: number, o: number, d: number): ActionPriority {
  if (s >= 9) {
    if (o >= 4 || (o >= 2 && d >= 5)) return 'H';
    if (o >= 2 && d >= 2) return 'H';
    return d >= 5 ? 'M' : 'L';
  }
  if (s >= 7) {
    if (o >= 6) return 'H';
    if (o >= 4 && d >= 5) return 'H';
    if (o >= 4 || d >= 7) return 'M';
    return o >= 2 && d >= 5 ? 'M' : 'L';
  }
  if (s >= 4) {
    if (o >= 8) return 'H';
    if (o >= 6 && d >= 5) return 'M';
    if (o >= 4 && d >= 7) return 'M';
    return 'L';
  }
  return o >= 8 && d >= 7 ? 'M' : 'L';
}

function actionFor(
  rpn: number,
  severity: number,
  ap: ActionPriority,
  isAr: boolean
) {
  if (severity >= 9) {
    return {
      level: isAr ? 'أولوية سلامة مطلقة' : 'Absolute Safety Priority',
      cls: 'bg-rose-50 text-rose-900 ring-rose-500 dark:bg-rose-950/50 dark:text-rose-100 dark:ring-rose-500/70',
      text: isAr
        ? 'الشدة 9 أو 10 تعني خطراً على الأرواح أو البيئة — عالج هذا النمط هندسياً أولاً (بإعادة التصميم أو حاجز أمان مزدوج) مهما كان رقم RPN منخفضاً.'
        : 'Severity 9 or 10 signals a life-safety or environmental hazard — engineer a control first (redesign or dual containment) regardless of how low RPN looks.',
    };
  }
  if (ap === 'H' || rpn >= 150) {
    return {
      level: isAr ? 'تدخل فوري' : 'Immediate Action',
      cls: 'bg-rose-50 text-rose-900 ring-rose-400 dark:bg-rose-950/40 dark:text-rose-100 dark:ring-rose-500/60',
      text: isAr
        ? 'خطر مرتفع ومتكرر أو ضعيف الكشف — أعد التصميم أو حسّن التزييت والمراقبة المشروطة فوراً.'
        : 'High, frequent, or poorly detected risk — redesign or upgrade lubrication and CBM monitoring immediately.',
    };
  }
  if (ap === 'M' || rpn >= 80) {
    return {
      level: isAr ? 'إجراء مخطط' : 'Planned Action',
      cls: 'bg-amber-50 text-amber-900 ring-amber-400 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-500/60',
      text: isAr
        ? 'خطر متوسط — أدرجه في خطة الصيانة الوقائية والمراقبة الدورية القادمة مع متابعة السبب الجذري.'
        : 'Moderate risk — schedule it into the preventive maintenance and condition-monitoring plan.',
    };
  }
  return {
    level: isAr ? 'مراقبة روتينية' : 'Routine Monitoring',
    cls: 'bg-teal-50 text-teal-900 ring-teal-500 dark:bg-teal-950/40 dark:text-teal-100 dark:ring-teal-500/60',
    text: isAr
      ? 'خطر منخفض — يكفي الفحص الدوري الروتيني وتسجيل القراءات في نظام CMMS.'
      : 'Low risk — routine periodic inspection and CMMS logging are sufficient.',
  };
}

export default function FMEATable({ lang = 'ar' }: FMEATableProps) {
  const isAr = lang === 'ar';
  const [presetId, setPresetId] = useState('bearing');
  const [severity, setSeverity] = useState(8);
  const [occurrence, setOccurrence] = useState(6);
  const [detection, setDetection] = useState(3);

  const selected = presets.find((p) => p.id === presetId) ?? presets[0];
  const rpn = severity * occurrence * detection;
  const ap = computeAP(severity, occurrence, detection);
  const a = actionFor(rpn, severity, ap, isAr);

  function pick(id: string) {
    const p = presets.find((x) => x.id === id);
    if (!p) return;
    setPresetId(id);
    setSeverity(p.s);
    setOccurrence(p.o);
    setDetection(p.d);
  }

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="card mt-6 overflow-hidden border border-slate-200 dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-brand-50 px-5 py-3 text-sm font-semibold text-brand-800 dark:border-slate-700 dark:bg-slate-800/90 dark:text-sky-300">
        <span>
          {isAr
            ? 'جدول FMEA التفاعلي — الشدة × الحدوث × الكشف + أولوية AIAG-VDA (AP)'
            : 'Interactive FMEA Table — S × O × D + AIAG-VDA Action Priority (AP)'}
        </span>
        <span
          dir="ltr"
          className={`rounded px-2 py-0.5 font-mono text-xs font-bold ring-1 ${
            ap === 'H'
              ? 'bg-rose-100 text-rose-800 ring-rose-400 dark:bg-rose-950/70 dark:text-rose-200 dark:ring-rose-500/60'
              : ap === 'M'
                ? 'bg-amber-100 text-amber-800 ring-amber-400 dark:bg-amber-950/70 dark:text-amber-200 dark:ring-amber-500/60'
                : 'bg-emerald-100 text-emerald-800 ring-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200 dark:ring-emerald-500/60'
          }`}
        >
          AP: {ap === 'H' ? 'HIGH' : ap === 'M' ? 'MEDIUM' : 'LOW'}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-slate-200">
            {isAr ? 'نمط الفشل (Failure Mode)' : 'Failure Mode'}
          </label>
          <select
            value={presetId}
            onChange={(e) => pick(e.target.value)}
            className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            {presets.map((p) => (
              <option key={p.id} value={p.id}>
                {isAr ? p.nameAr : p.nameEn} (S={p.s} O={p.o} D={p.d})
              </option>
            ))}
          </select>
          <div className="mt-2 grid gap-2 text-xs sm:grid-cols-2">
            <div className="rounded-md bg-slate-50 px-3 py-2 text-ink-700 dark:bg-slate-800/70 dark:text-slate-300">
              <strong className="font-bold text-ink-900 dark:text-white">
                {isAr ? 'السبب: ' : 'Cause: '}
              </strong>
              {isAr ? selected.causeAr : selected.causeEn}
            </div>
            <div className="rounded-md bg-slate-50 px-3 py-2 text-ink-700 dark:bg-slate-800/70 dark:text-slate-300">
              <strong className="font-bold text-ink-900 dark:text-white">
                {isAr ? 'الأثر: ' : 'Effect: '}
              </strong>
              {isAr ? selected.effectAr : selected.effectEn}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-1 flex items-center justify-between text-sm font-semibold text-ink-700 dark:text-slate-200">
              <span>{isAr ? 'الشدة (Severity)' : 'Severity (S)'}</span>
              <span
                className="rounded border border-slate-300 px-2 py-0.5 font-mono text-sm font-bold dark:border-slate-600"
                dir="ltr"
              >
                {severity} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
              className="w-full cursor-pointer accent-rose-600"
            />
            <p className="text-[11px] text-ink-500 dark:text-slate-400">
              {isAr
                ? '1 = لا أثر — 10 = كارثة بشرية دون إنذار. الشدة 9 أو 10 أولوية مطلقة دائماً.'
                : '1 = No effect — 10 = Catastrophic hazard without warning. Severity 9–10 is always top priority.'}
            </p>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm font-semibold text-ink-700 dark:text-slate-200">
              <span>
                {isAr ? 'معدل الحدوث (Occurrence)' : 'Occurrence (O)'}
              </span>
              <span
                className="rounded border border-slate-300 px-2 py-0.5 font-mono text-sm font-bold dark:border-slate-600"
                dir="ltr"
              >
                {occurrence} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={occurrence}
              onChange={(e) => setOccurrence(Number(e.target.value))}
              className="w-full cursor-pointer accent-amber-500"
            />
            <p className="text-[11px] text-ink-500 dark:text-slate-400">
              {isAr
                ? '1 = نادر للغاية — 10 = عطل مستمر وشبه حتمي.'
                : '1 = Remote/extremely rare — 10 = Persistent, near inevitable.'}
            </p>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm font-semibold text-ink-700 dark:text-slate-200">
              <span>{isAr ? 'صعوبة الكشف (Detection)' : 'Detection (D)'}</span>
              <span
                className="rounded border border-slate-300 px-2 py-0.5 font-mono text-sm font-bold dark:border-slate-600"
                dir="ltr"
              >
                {detection} / 10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={detection}
              onChange={(e) => setDetection(Number(e.target.value))}
              className="w-full cursor-pointer accent-blue-600"
            />
            <p className="text-[11px] text-ink-500 dark:text-slate-400">
              {isAr
                ? '1 = كشف فوري مضمون — 10 = عطل مخفي تماماً لا يُكتشف قبل وقوعه.'
                : '1 = Almost certain early detection — 10 = Completely hidden before failure.'}
            </p>
          </div>
        </div>

        <div className={`rounded-xl p-4 text-sm ring-2 ${a.cls}`}>
          <p className="font-bold">
            {isAr ? 'رقم أولوية المخاطر: ' : 'Risk Priority Number: '}
            <strong dir="ltr">
              RPN = {severity} × {occurrence} × {detection} = {rpn}
            </strong>{' '}
            {isAr ? '(من 1000)' : '(of 1000)'} — {a.level} (
            <span dir="ltr" className="font-mono">
              AP = {ap}
            </span>
            )
          </p>
          <p className="mt-1 text-xs font-normal opacity-95">{a.text}</p>
          {severity >= 9 && (
            <p className="mt-1.5 text-xs font-bold opacity-100">
              {isAr
                ? 'تنبيه السلامة: لا تعتمد على الرقم الإجمالي وحده — نمط بشدة 10 ورقم 60 (10 × 2 × 3) يتقدم على نمط بشدة 3 ورقم 180 (3 × 10 × 6).'
                : 'Safety Alert: Never rely on total RPN alone — a Severity 10 mode with RPN 60 (10 × 2 × 3) outranks a Severity 3 mode with RPN 180 (3 × 10 × 6).'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
