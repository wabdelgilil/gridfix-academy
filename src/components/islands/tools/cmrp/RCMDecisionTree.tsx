import { useState } from 'react';

type Answer = boolean | null;

interface RCMDecisionTreeProps {
  lang?: 'ar' | 'en';
}

interface OutcomeResult {
  tacticAr: string;
  tacticEn: string;
  code: string;
  color: string;
  textAr: string;
  textEn: string;
}

function outcome(
  isEvident: boolean,
  hasSafety: boolean,
  hasOperational: boolean,
  hasCbm: boolean
): OutcomeResult {
  if (!isEvident && hasSafety) {
    return {
      code: 'H1 → FFT / Redesign',
      tacticAr: 'مهمة اكتشاف العطل الإلزامية (FFT) أو إعادة التصميم',
      tacticEn: 'Mandatory Failure-Finding Task (FFT) or Redesign',
      color:
        'bg-rose-50 text-rose-900 ring-rose-500 dark:bg-rose-950/40 dark:text-rose-200 dark:ring-rose-500/70',
      textAr:
        'العطل مخفي ويهدد السلامة في حالة فشل مزدوج (مثل صمام الأمان PRV أو مولد الطوارئ): يلزم اختبار وظيفي دوري (FFT) يضمن الجاهزية المطلوبة (FFI = 2 × U × MTBF)، وإذا لم يحقق ذلك مستوى خطر مقبولاً فإعادة التصميم الهندسي إلزامية.',
      textEn:
        'Hidden failure with safety/environmental multiple-failure risk (e.g., PRV or standby generator): schedule a periodic Failure-Finding Task (FFT) sized via FFI = 2 × U × MTBF. If risk stays intolerable, redesign is mandatory.',
    };
  }
  if (!isEvident) {
    return {
      code: 'H2 / H3 → Economic FFT / RTF',
      tacticAr: 'مهمة اكتشاف عطل دورية (FFT) مجدية اقتصادياً أو RTF',
      tacticEn: 'Cost-Effective FFT or No Scheduled Maintenance (RTF)',
      color:
        'bg-amber-50 text-amber-900 ring-amber-500 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-500/70',
      textAr:
        'العطل مخفي بلا أثر على السلامة: طبّق مهمة اكتشاف عطل (FFT) فقط إذا كانت تكلفتها أقل من خسارة الفشل المزدوج المتزامن؛ وإلا يُعتمد عدم جدولة صيانة (RTF) كقرار اقتصادي واعٍ.',
      textEn:
        'Hidden failure without safety impact: apply periodic FFT only if testing costs less than the expected multiple-failure loss; otherwise select No Scheduled Maintenance (RTF).',
    };
  }
  if (hasSafety && hasCbm) {
    return {
      code: 'S1 → On-Condition (CBM)',
      tacticAr: 'مهمة مشروطة بالحالة (On-Condition / CBM)',
      tacticEn: 'On-Condition Task (CBM / PdM)',
      color:
        'bg-teal-50 text-teal-900 ring-teal-500 dark:bg-teal-950/40 dark:text-teal-200 dark:ring-teal-500/70',
      textAr:
        'العطل ظاهر ويمس السلامة وله نافذة تدهور واضحة (P-F Interval): راقب الاهتزاز أو الحرارة أو تحليل الزيت على فترات أقل من نصف P-F، وتدخل فوراً قبل الفشل الوظيفي.',
      textEn:
        'Evident safety/environmental failure with a measurable P-F interval: monitor vibration, thermography, or oil at intervals shorter than P-F and intervene prior to functional failure.',
    };
  }
  if (hasSafety) {
    return {
      code: 'S → Mandatory Redesign',
      tacticAr: 'إعادة تصميم هندسية إلزامية (Mandatory Redesign)',
      tacticEn: 'Mandatory Engineering Redesign',
      color:
        'bg-rose-50 text-rose-900 ring-rose-500 dark:bg-rose-950/40 dark:text-rose-200 dark:ring-rose-500/70',
      textAr:
        'العطل ظاهر ويهدد الأرواح أو البيئة ولا توجد مهمة استباقية فعالة ومجدية لمنعه: يفرض معيار SAE JA1011 إعادة تصميم المعدة أو إضافة حواجز أمان هندسية فوراً دون أي مساومة.',
      textEn:
        'Evident safety/environmental consequence with NO technically feasible proactive task: SAE JA1011 strictly mandates redesigning the asset or adding engineered protection immediately.',
    };
  }
  if (hasOperational && hasCbm) {
    return {
      code: 'O1 → Economic CBM',
      tacticAr: 'صيانة مشروطة بالحالة (CBM) مجدية اقتصادياً',
      tacticEn: 'Economically Justified CBM',
      color:
        'bg-teal-50 text-teal-900 ring-teal-500 dark:bg-teal-950/40 dark:text-teal-200 dark:ring-teal-500/70',
      textAr:
        'العطل يسبب خسائر إنتاجية وتوجد إشارة إنذار مبكرة (P-F Interval): تكلفة المراقبة المشروطة أقل بكثير من كلفة التوقف المفاجئ، وتُجنب المصنع فك المعدة بلا داعي.',
      textEn:
        'Operational failure with a detectable P-F warning: condition monitoring costs far less than unplanned downtime and avoids intrusive unnecessary teardowns.',
    };
  }
  if (hasOperational) {
    return {
      code: 'O2 → Scheduled PM / RTF',
      tacticAr: 'استبدال/إصلاح مجدول (إذا β > 1) أو RTF',
      tacticEn: 'Scheduled Restoration/Discard (if β > 1) or RTF',
      color:
        'bg-amber-50 text-amber-900 ring-amber-500 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-500/70',
      textAr:
        'العطل يسبب توقفاً إنتاجياً ولا يقبل المراقبة المشروطة: إذا أثبتت البيانات تآكلاً مرتبطاً بالعمر (β > 1) فاعتمد استبدالاً أو عمرة مجدولة؛ وإلا فقارن تكلفة إعادة التصميم بتكلفة التشغيل حتى العطل.',
      textEn:
        'Operational loss without viable CBM: use scheduled restoration or discard ONLY if data confirms age-related wear-out (β > 1); otherwise compare redesign vs planned RTF cost.',
    };
  }
  return {
    code: 'N → Deliberate RTF',
    tacticAr: 'التشغيل حتى العطل كقرار هندسي واعٍ (RTF)',
    tacticEn: 'Deliberate Run-to-Failure (RTF)',
    color:
      'bg-slate-100 text-slate-900 ring-slate-500 dark:bg-slate-800/80 dark:text-slate-100 dark:ring-slate-500',
    textAr:
      'لا أثر على السلامة ولا توقف إنتاجي مباشر: تكلفة أي صيانة وقائية تفوق تكلفة الإصلاح عند العطل. نوفر جهد الفريق للأصول الحرجة.',
    textEn:
      'No safety or direct operational loss: preventive tasks cost more than corrective repair. Reserve engineering effort for critical assets.',
  };
}

const presets = [
  {
    id: 'relief',
    nameAr: 'صمام أمان غلاية (PRV) — مخفي وسلامة',
    nameEn: 'Boiler Safety Valve (PRV) — Hidden & Safety',
    evident: false,
    safety: true,
    operational: false,
    cbm: false,
  },
  {
    id: 'bearing',
    nameAr: 'محمل خط إنتاج — ظاهر وتشغيلي وقابل للمراقبة',
    nameEn: 'Production Bearing — Evident, Operational & CBM',
    evident: true,
    safety: false,
    operational: true,
    cbm: true,
  },
  {
    id: 'spray',
    nameAr: 'انفجار مفاجئ بخط بخار — سلامة بلا مهمة',
    nameEn: 'Sudden Steam Rupture — Safety, No Task',
    evident: true,
    safety: true,
    operational: true,
    cbm: false,
  },
  {
    id: 'lamp',
    nameAr: 'لمبة ممر مخزن — ظاهرة بلا أثر',
    nameEn: 'Corridor Lamp — Evident, Non-Operational',
    evident: true,
    safety: false,
    operational: false,
    cbm: false,
  },
];

export default function RCMDecisionTree({ lang = 'ar' }: RCMDecisionTreeProps) {
  const isAr = lang === 'ar';
  const [step, setStep] = useState(1);
  const [isEvident, setIsEvident] = useState<Answer>(null);
  const [hasSafety, setHasSafety] = useState<Answer>(null);
  const [hasOperational, setHasOperational] = useState<Answer>(null);
  const [hasCbm, setHasCbm] = useState<Answer>(null);

  function reset() {
    setStep(1);
    setIsEvident(null);
    setHasSafety(null);
    setHasOperational(null);
    setHasCbm(null);
  }

  function applyPreset(id: string) {
    const p = presets.find((x) => x.id === id);
    if (!p) return;
    setIsEvident(p.evident);
    setHasSafety(p.safety);
    setHasOperational(p.operational);
    setHasCbm(p.cbm);
    setStep(5);
  }

  const done = step === 5 && isEvident !== null && hasSafety !== null;
  const r = done
    ? outcome(
        isEvident as boolean,
        hasSafety as boolean,
        hasOperational ?? false,
        hasCbm ?? false
      )
    : null;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="card mt-6 overflow-hidden border border-slate-300 bg-white dark:border-slate-700 dark:bg-[#0d1218]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-brand-50 px-5 py-3 text-sm font-bold text-brand-800 dark:border-slate-800 dark:bg-[#131a22] dark:text-sky-300">
        <span>
          {isAr
            ? 'شجرة قرار RCM (معيار SAE JA1011) — أربعة أسئلة نحو التكتيك الأمثل'
            : 'RCM Decision Tree (SAE JA1011) — Four Questions to the Optimal Tactic'}
        </span>
        {done && r && (
          <span
            dir="ltr"
            className="rounded bg-sky-600/15 px-2 py-0.5 font-mono text-xs font-bold text-sky-700 dark:text-sky-300"
          >
            {r.code}
          </span>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-ink-500 dark:text-slate-400">
            {isAr ? 'سيناريوهات جاهزة:' : 'Quick scenarios:'}
          </span>
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121922] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isAr ? p.nameAr : p.nameEn}
            </button>
          ))}
          <button
            type="button"
            onClick={reset}
            className={`${isAr ? 'mr-auto' : 'ml-auto'} cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink-500 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121922] dark:text-slate-400 dark:hover:text-white`}
          >
            {isAr ? 'إعادة التعيين' : 'Reset'}
          </button>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                step > s
                  ? 'bg-emerald-500'
                  : step === s
                    ? 'bg-sky-600'
                    : 'bg-slate-200 dark:bg-slate-800'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 dark:bg-[#121922]">
            <p className="text-xs font-bold text-ink-500 dark:text-slate-400">
              {isAr ? 'الخطوة 1 من 4' : 'Step 1 of 4'}
            </p>
            <p className="mt-1 text-sm font-bold text-ink-800 dark:text-white">
              {isAr
                ? 'هل نمط الفشل ظاهر للمشغلين في ظروف التشغيل العادية؟'
                : 'Is the failure mode evident to operators under normal operating conditions?'}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setIsEvident(true);
                  setStep(2);
                }}
                className="cursor-pointer rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700"
              >
                {isAr ? 'نعم — عطل ظاهر (Evident)' : 'Yes — Evident Failure'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEvident(false);
                  setStep(2);
                }}
                className="cursor-pointer rounded-lg bg-slate-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
              >
                {isAr ? 'لا — عطل مخفي (Hidden)' : 'No — Hidden Failure'}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 dark:bg-[#121922]">
            <p className="text-xs font-bold text-ink-500 dark:text-slate-400">
              {isAr ? 'الخطوة 2 من 4' : 'Step 2 of 4'}
            </p>
            <p className="mt-1 text-sm font-bold text-ink-800 dark:text-white">
              {isAr
                ? isEvident
                  ? 'هل يسبب الفشل إصابة أو وفاة أو مخالفة بيئية؟'
                  : 'في حال حدوث عطل ثانٍ (فشل مزدوج)، هل يمس ذلك السلامة أو البيئة؟'
                : isEvident
                  ? 'Does this failure cause injury, fatality, or an environmental breach?'
                  : 'In a multiple-failure event, would this hidden fault threaten safety or the environment?'}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setHasSafety(true);
                  setStep(isEvident ? 4 : 5);
                }}
                className="cursor-pointer rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-700"
              >
                {isAr
                  ? 'نعم — يمس السلامة أو البيئة'
                  : 'Yes — Safety / Environmental'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasSafety(false);
                  setStep(isEvident ? 3 : 5);
                }}
                className="cursor-pointer rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700"
              >
                {isAr ? 'لا — بلا أثر على السلامة' : 'No — No Safety Impact'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 dark:bg-[#121922]">
            <p className="text-xs font-bold text-ink-500 dark:text-slate-400">
              {isAr ? 'الخطوة 3 من 4' : 'Step 3 of 4'}
            </p>
            <p className="mt-1 text-sm font-bold text-ink-800 dark:text-white">
              {isAr
                ? 'هل يؤثر العطل على الإنتاج أو الجودة أو يسبب خسائر تشغيلية مباشرة؟'
                : 'Does the failure hurt output, quality, or cause direct operational loss?'}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setHasOperational(true);
                  setStep(4);
                }}
                className="cursor-pointer rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-amber-700"
              >
                {isAr ? 'نعم — خسائر إنتاجية' : 'Yes — Operational Loss'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasOperational(false);
                  setStep(5);
                }}
                className="cursor-pointer rounded-lg bg-slate-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
              >
                {isAr ? 'لا — تكلفة إصلاح فقط' : 'No — Repair Cost Only'}
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 dark:bg-[#121922]">
            <p className="text-xs font-bold text-ink-500 dark:text-slate-400">
              {isAr ? 'الخطوة 4 من 4' : 'Step 4 of 4'}
            </p>
            <p className="mt-1 text-sm font-bold text-ink-800 dark:text-white">
              {isAr
                ? 'هل للعطل نافذة تدهور (P-F Interval) تتيح كشفه بالاهتزاز أو الحرارة أو الزيت؟'
                : 'Is there a detectable P-F warning window for vibration, thermography, or oil analysis?'}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setHasCbm(true);
                  setStep(5);
                }}
                className="cursor-pointer rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700"
              >
                {isAr
                  ? 'نعم — المراقبة المشروطة مجدية'
                  : 'Yes — CBM is Feasible'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasCbm(false);
                  setStep(5);
                }}
                className="cursor-pointer rounded-lg bg-slate-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
              >
                {isAr
                  ? 'لا — مفاجئ أو غير قابل للقياس'
                  : 'No — Sudden / Unmeasurable'}
              </button>
            </div>
          </div>
        )}

        {step === 5 && r && (
          <div className={`rounded-xl p-4 text-sm ring-2 ${r.color}`}>
            <p className="font-bold">
              {isAr
                ? `التكتيك الموصى به: ${r.tacticAr}`
                : `Recommended Tactic: ${r.tacticEn}`}
            </p>
            <p className="mt-1.5 text-xs font-normal leading-relaxed opacity-95">
              {isAr ? r.textAr : r.textEn}
            </p>
            <p
              className="mt-2.5 font-mono text-[11px] font-semibold opacity-75"
              dir="ltr"
            >
              {isEvident ? 'Evident' : 'Hidden'} •{' '}
              {hasSafety ? 'Safety/Env' : 'No safety'} •{' '}
              {hasOperational ? 'Operational' : 'Non-operational'} •{' '}
              {hasCbm ? 'P-F Detectable' : 'No P-F'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
