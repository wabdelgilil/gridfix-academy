import { useState } from 'react';

interface RIMECalculatorProps {
  lang?: 'ar' | 'en';
}

const ecrOptions = [
  {
    score: 10,
    ar: 'معدة خانقة لا بديل لها (أثر سلامة أو توقف كامل)',
    en: 'Single-point bottleneck (safety or full-plant halt)',
  },
  {
    score: 9,
    ar: 'أصل حرج رئيسي (غلاية / توربينة / خط رئيسي)',
    en: 'Critical core asset (boiler / turbine / main line)',
  },
  {
    score: 8,
    ar: 'أصل إنتاجي رئيسي (فئة A)',
    en: 'Major production asset (Class A)',
  },
  {
    score: 6,
    ar: 'أصل مهم مع بديل جزئي (فئة B)',
    en: 'Important asset with partial redundancy (Class B)',
  },
  {
    score: 4,
    ar: 'نظام خدمات مساعد',
    en: 'Auxiliary utility system',
  },
  {
    score: 2,
    ar: 'معدة غير حرجة (فئة C)',
    en: 'Non-critical equipment (Class C)',
  },
  {
    score: 1,
    ar: 'ملحق مكتبي ثانوي',
    en: 'Secondary office fixture',
  },
];

const wcrOptions = [
  {
    score: 10,
    ar: 'خطر داهم على السلامة أو البيئة',
    en: 'Imminent safety or environmental hazard',
  },
  {
    score: 9,
    ar: 'توقف إنتاجي وشيك خلال ساعات',
    en: 'Imminent production stoppage within hours',
  },
  {
    score: 8,
    ar: 'صيانة وقائية أو تنبؤية دورية (PM/PdM)',
    en: 'Scheduled preventive or predictive task (PM/PdM)',
  },
  {
    score: 6,
    ar: 'صيانة تصحيحية معتمدة ومخططة',
    en: 'Approved planned corrective repair',
  },
  {
    score: 4,
    ar: 'تحسين هندسي غير ملح',
    en: 'Non-urgent engineering improvement',
  },
  {
    score: 3,
    ar: 'عمل تجميلي أو راحة مكتبية بسيطة',
    en: 'Minor comfort or cosmetic request',
  },
  {
    score: 2,
    ar: 'دهان وتشطيب تجميلي',
    en: 'Paint and aesthetic touch-up',
  },
];

function tierOf(score: number) {
  if (score >= 75)
    return {
      code: 'P1',
      nameAr: 'طوارئ وأولوية حتمية (75–100)',
      nameEn: 'Emergency / Mandatory (75–100)',
      hintAr:
        'تدخل فوري — يجوز كسر الجدول الأسبوعي المجمّد لأن السلامة أو الإنتاج في خطر مباشر وبموافقة مشتركة موثقة.',
      hintEn:
        'Immediate dispatch — breaking the frozen weekly schedule is justified with documented joint sign-off.',
      badgeBg: 'bg-rose-700 text-white',
      panelCls:
        'border-rose-300 bg-rose-50/90 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100',
    };
  if (score >= 50)
    return {
      code: 'P2',
      nameAr: 'أولوية عليا / عاجل (50–74)',
      nameEn: 'Urgent / High Priority (50–74)',
      hintAr:
        'تُدرج في خطة الأسبوع القادم دون تأخير مع حجز قطع الغيار والتصاريح بالكامل.',
      hintEn:
        'Locked into next week’s plan without delay with full parts kitting and permit prep.',
      badgeBg: 'bg-amber-600 text-white',
      panelCls:
        'border-amber-300 bg-amber-50/90 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100',
    };
  if (score >= 25)
    return {
      code: 'P3',
      nameAr: 'أولوية مجدولة (25–49)',
      nameEn: 'Scheduled Priority (25–49)',
      hintAr:
        'تدخل قائمة التراكم المخطط وتُجدول خلال أسبوعين إلى أربعة أسابيع بكفاءة عالية.',
      hintEn:
        'Enters the planned backlog and is scheduled within 2 to 4 weeks at full planning discipline.',
      badgeBg: 'bg-sky-700 text-white',
      panelCls:
        'border-sky-300 bg-sky-50/90 text-sky-950 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100',
    };
  return {
    code: 'P4',
    nameAr: 'تراكم / مؤجل (1–24)',
    nameEn: 'Backlog / Deferred (1–24)',
    hintAr:
      'عمل تجميلي أو منخفض الأثر — يُؤجل للعمرات الكبرى أو نوافذ فائض العمالة.',
    hintEn:
      'Low-impact or cosmetic item — defer to scheduled outages or slack labor capacity.',
    badgeBg: 'bg-slate-600 text-white',
    panelCls:
      'border-slate-300 bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100',
  };
}

export default function RIMECalculator({ lang = 'ar' }: RIMECalculatorProps) {
  const [ecr, setEcr] = useState(9);
  const [wcr, setWcr] = useState(9);
  const isAr = lang === 'ar';

  const score = ecr * wcr;
  const t = tierOf(score);

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'حاسبة RIME — حرجية الأصل × فئة العمل'
            : 'RIME Calculator — Equipment Criticality × Work Class'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setEcr(9);
              setWcr(9);
            }}
            className="cursor-pointer rounded border border-slate-400/70 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
          >
            {isAr ? 'طلمبة الغلاية (81)' : 'Boiler Pump (81)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setEcr(2);
              setWcr(3);
            }}
            className="cursor-pointer rounded border border-slate-400/70 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
          >
            {isAr ? 'تكييف مكتب (6)' : 'Office AC (6)'}
          </button>
        </div>
      </div>

      <div className="space-y-4 bg-[#F7F5F0] p-5 dark:bg-slate-950/60">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-800 dark:text-slate-200">
              {isAr
                ? 'حرجية المعدة (ECR) — من 1 إلى 10'
                : 'Equipment Criticality (ECR) — 1 to 10'}
            </label>
            <select
              value={ecr}
              onChange={(e) => setEcr(Number(e.target.value))}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            >
              {ecrOptions.map((o) => (
                <option key={o.score} value={o.score}>
                  {o.score} — {isAr ? o.ar : o.en}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-800 dark:text-slate-200">
              {isAr
                ? 'فئة العمل وأهميته (WCR) — من 1 إلى 10'
                : 'Work Class Rating (WCR) — 1 to 10'}
            </label>
            <select
              value={wcr}
              onChange={(e) => setWcr(Number(e.target.value))}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            >
              {wcrOptions.map((o) => (
                <option key={o.score} value={o.score}>
                  {o.score} — {isAr ? o.ar : o.en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* High-contrast telemetry readout */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0f172a] px-5 py-3.5 text-slate-100">
          <div dir="ltr" className="font-mono text-sm font-bold text-sky-300">
            RIME = ECR × WCR = {ecr} × {wcr} = {score} / 100
          </div>
          <span
            dir="ltr"
            className={`rounded-md px-2.5 py-1 font-mono text-xs font-extrabold ${t.badgeBg}`}
          >
            {t.code} • {score} / 100
          </span>
        </div>

        <div className={`rounded-xl border p-4 text-sm ${t.panelCls}`}>
          <p className="font-bold">{isAr ? t.nameAr : t.nameEn}</p>
          <p className="mt-1 text-xs leading-relaxed">
            {isAr ? t.hintAr : t.hintEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
