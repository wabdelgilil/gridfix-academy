import { useState } from 'react';

interface SkillsGapAnalyzerProps {
  lang?: 'ar' | 'en';
}

interface SkillDef {
  id: string;
  ar: string;
  en: string;
  target: number;
}

const SKILLS: SkillDef[] = [
  { id: 'alignment', ar: 'المحاذاة بالليزر', en: 'Laser Alignment', target: 3 },
  {
    id: 'vibration',
    ar: 'تحليل الاهتزازات',
    en: 'Vibration Analysis',
    target: 3,
  },
  {
    id: 'hydraulics',
    ar: 'الهيدروليكا والصمامات',
    en: 'Hydraulics & Valves',
    target: 3,
  },
  {
    id: 'balancing',
    ar: 'الاتزان الديناميكي',
    en: 'Dynamic Balancing',
    target: 3,
  },
  {
    id: 'loto',
    ar: 'عزل الطاقة (LOTO)',
    en: 'Energy Isolation (LOTO)',
    target: 4,
  },
];

const INITIAL_LEVELS: Record<string, { current: number; required: number }> = {
  alignment: { current: 2, required: 3 },
  vibration: { current: 1, required: 3 },
  hydraulics: { current: 3, required: 3 },
  balancing: { current: 2, required: 3 },
  loto: { current: 3, required: 4 },
};

function priorityBadge(gap: number, isAr: boolean) {
  if (gap <= 0) {
    return {
      label: isAr ? 'مكتملة — لا تدريب مطلوب' : 'Met — no training needed',
      cls: 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    };
  }
  if (gap === 1) {
    return {
      label: isAr ? 'أولوية متوسطة — OJT' : 'Moderate — OJT',
      cls: 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    };
  }
  return {
    label: isAr ? 'أولوية حرجة — تدريب عاجل' : 'Critical — urgent training',
    cls: 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  };
}

export default function SkillsGapAnalyzer({
  lang = 'ar',
}: SkillsGapAnalyzerProps) {
  const isAr = lang === 'ar';
  const [levels, setLevels] = useState(INITIAL_LEVELS);
  const [kirkpatrick, setKirkpatrick] = useState<number>(3);

  function updateLevel(
    side: 'current' | 'required',
    id: string,
    value: number
  ) {
    setLevels((prev) => ({
      ...prev,
      [id]: { ...prev[id], [side]: Math.max(1, Math.min(4, value)) },
    }));
  }

  const rows = SKILLS.map((s) => ({
    ...s,
    current: levels[s.id].current,
    required: levels[s.id].required,
    gap: Math.max(0, levels[s.id].required - levels[s.id].current),
  }));

  const criticalCount = rows.filter((r) => r.gap >= 2).length;
  const metCount = rows.filter((r) => r.gap === 0).length;
  const totalGap = rows.reduce((sum, r) => sum + r.gap, 0);

  const kirkpatrickLevels = [
    {
      n: 1,
      nameAr: 'رد الفعل',
      nameEn: 'Reaction',
      descAr:
        'استبيان رضا المتدربين عن القاعة والمدرب — مؤشر انطباعي لا يثبت اكتساب مهارة.',
      descEn:
        'Trainee smile sheet on room and instructor — shows satisfaction, not skill.',
    },
    {
      n: 2,
      nameAr: 'التعلّم',
      nameEn: 'Learning',
      descAr:
        'اختبار المعرفة بعد الدورة مباشرة لقياس استيعاب المفاهيم والإجراءات.',
      descEn: 'Post-course exam or bench demo verifying concepts were grasped.',
    },
    {
      n: 3,
      nameAr: 'السلوك',
      nameEn: 'Behavior',
      descAr:
        'التدقيق الميداني الفعلي: هل يستخدم الفني الجهاز على المعدة وفق الإجراءات؟',
      descEn:
        'Field audit: does the technician actually apply the tool on live assets?',
    },
    {
      n: 4,
      nameAr: 'النتائج والعائد',
      nameEn: 'Results & ROI',
      descAr:
        'الأثر التشغيلي والمالي: انخفاض الأعطال المتكررة وارتفاع MTBF وتراجع إعادة العمل.',
      descEn:
        'Plant impact: lower repeat failures, higher MTBF, and reduced rework cost.',
    },
  ];

  const activeK = kirkpatrickLevels[kirkpatrick - 1];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-3 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'محلل الفجوة المهارية — مقارنة المستوى الفعلي بالمطلوب'
            : 'Skills Gap Analyzer — Current vs. Required Competency'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          L1–L4 • Gap Matrix
        </span>
      </div>

      <div className="space-y-5 bg-[#FAF7F0] p-5 dark:bg-slate-950/60">
        {/* Compact Summary Strip */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#D4CEC0] bg-[#EFECE4] px-4 py-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-600 dark:text-slate-400">
              {isAr ? 'المهارات المكتملة:' : 'Skills Met:'}
            </span>
            <span
              dir="ltr"
              className="rounded-md bg-emerald-700 px-2 py-0.5 font-mono text-white"
            >
              {metCount} / {rows.length}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-600 dark:text-slate-400">
              {isAr ? 'الفجوات الحرجة (≥2):' : 'Critical Gaps (≥2):'}
            </span>
            <span
              dir="ltr"
              className={`rounded-md px-2 py-0.5 font-mono text-white ${criticalCount > 0 ? 'bg-rose-700' : 'bg-emerald-700'}`}
            >
              {criticalCount}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-600 dark:text-slate-400">
              {isAr ? 'مجموع الفجوات:' : 'Total Gap Points:'}
            </span>
            <span
              dir="ltr"
              className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-white dark:bg-slate-700"
            >
              {totalGap}
            </span>
          </div>
        </div>

        {/* Skill Sliders */}
        <div className="space-y-3">
          {rows.map((r) => {
            const badge = priorityBadge(r.gap, isAr);
            return (
              <div
                key={r.id}
                className="rounded-xl border border-[#D4CEC0] bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? r.ar : r.en}{' '}
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400"
                    >
                      (L{r.current} / L{r.required})
                    </span>
                  </p>
                  <span
                    className={`rounded-full border px-3 py-0.5 text-[11px] font-bold ${badge.cls}`}
                  >
                    {r.gap === 0
                      ? badge.label
                      : isAr
                        ? `فجوة ${r.gap} — ${badge.label}`
                        : `Gap ${r.gap} — ${badge.label}`}
                  </span>
                </div>

                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'المستوى الحالي:' : 'Current Level:'}{' '}
                      <span dir="ltr" className="font-mono font-bold">
                        L{r.current}
                      </span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={4}
                      step={1}
                      value={r.current}
                      onChange={(e) =>
                        updateLevel('current', r.id, Number(e.target.value))
                      }
                      className="h-2 w-full cursor-pointer accent-emerald-700"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{isAr ? '1 مبتدئ' : '1 Novice'}</span>
                      <span>{isAr ? '2 إشراف' : '2 Superv.'}</span>
                      <span>{isAr ? '3 مستقل' : '3 Indep.'}</span>
                      <span>{isAr ? '4 مدرّب' : '4 Coach'}</span>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'المستوى المطلوب للوظيفة:' : 'Required Level:'}{' '}
                      <span dir="ltr" className="font-mono font-bold">
                        L{r.required}
                      </span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={4}
                      step={1}
                      value={r.required}
                      onChange={(e) =>
                        updateLevel('required', r.id, Number(e.target.value))
                      }
                      className="h-2 w-full cursor-pointer accent-slate-700"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span dir="ltr">L1</span>
                      <span dir="ltr">L2</span>
                      <span dir="ltr">L3</span>
                      <span dir="ltr">L4</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div
                  dir="ltr"
                  className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                >
                  <div
                    className={`h-full rounded-full transition-all motion-reduce:transition-none ${
                      r.gap === 0
                        ? 'bg-emerald-600'
                        : r.gap === 1
                          ? 'bg-amber-500'
                          : 'bg-rose-600'
                    }`}
                    style={{ width: `${(r.current / 4) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Kirkpatrick Selector */}
        <div className="rounded-xl border border-[#D4CEC0] bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <p className="mb-2.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            {isAr
              ? 'مستوى قياس أثر التدريب (Kirkpatrick):'
              : 'Training Evaluation Depth (Kirkpatrick):'}{' '}
            <span
              dir="ltr"
              className="font-mono text-emerald-700 dark:text-emerald-400"
            >
              L{kirkpatrick} / 4
            </span>
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {kirkpatrickLevels.map((k) => {
              const isSel = kirkpatrick === k.n;
              return (
                <button
                  key={k.n}
                  type="button"
                  onClick={() => setKirkpatrick(k.n)}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                    isSel
                      ? k.n >= 3
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-amber-700 bg-amber-700 text-white'
                      : 'border-[#D4CEC0] bg-[#FAF7F0] text-slate-700 hover:bg-[#EFECE4] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span dir="ltr">L{k.n}</span> — {isAr ? k.nameAr : k.nameEn}
                </button>
              );
            })}
          </div>
          <p
            className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed font-medium ${
              kirkpatrick >= 3
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
            }`}
          >
            {isAr ? activeK.descAr : activeK.descEn}{' '}
            {kirkpatrick >= 3
              ? isAr
                ? 'هذا هو النطاق الذي يثبت العائد الحقيقي على الاستثمار التدريبي.'
                : 'This is the zone that verifies real training ROI.'
              : isAr
                ? 'تنبيه: الاكتفاء بهذا المستوى لا يضمن انخفاض الأعطال في الميدان.'
                : 'Caution: stopping at this level provides no proof of fewer failures in the field.'}
          </p>
        </div>
      </div>
    </div>
  );
}
