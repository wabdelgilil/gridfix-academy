import { useState } from 'react';

interface TurbineAvailabilityVisualProps {
  lang?: 'ar' | 'en';
}

export default function TurbineAvailabilityVisual({
  lang = 'ar',
}: TurbineAvailabilityVisualProps) {
  const [tab, setTab] = useState<'turbine' | 'beta'>('turbine');
  const [kitting, setKitting] = useState(true);
  const [betaCase, setBetaCase] = useState<'0.65' | '1.0' | '3.8'>('3.8');
  const isAr = lang === 'ar';

  const mtbf = 2000;
  const mttr = kitting ? 10 : 45;
  const availability = ((mtbf / (mtbf + mttr)) * 100).toFixed(2);
  const isWorldClass = Number(availability) >= 98;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              tab === 'turbine'
                ? isWorldClass
                  ? 'bg-emerald-400'
                  : 'bg-amber-400'
                : betaCase === '0.65'
                  ? 'bg-rose-500'
                  : betaCase === '1.0'
                    ? 'bg-sky-400'
                    : 'bg-emerald-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'GT-01 TELEMETRY // مختبر ويبول والإتاحة الذاتية'
              : 'GT-01 TELEMETRY // WEIBULL & AVAILABILITY LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('turbine')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'turbine'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? '1. التوربينة الغازية (Ai)' : '1. Gas Turbine (Ai)'}
          </button>
          <button
            type="button"
            onClick={() => setTab('beta')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'beta'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? '2. تكتيكات بيتا (β)' : '2. Beta (β) Tactics'}
          </button>
        </div>
      </div>

      {tab === 'turbine' ? (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {isAr
                  ? 'توربينة غازية (6000 ساعة تشغيل • 3 أعطال): أثر تجهيز حزم العمل (Kitting)'
                  : 'Gas Turbine (6000 Operating Hours • 3 Failures): Impact of Work Kitting'}
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'قارن بين انتظار قطع الغيار أثناء العطل وبين تجهيز حزم العمل مسبقاً لتقليص MTTR.'
                  : 'Compare waiting for spares during a breakdown vs pre-kitting work packages to slash MTTR.'}
              </p>
            </div>

            <div className="flex rounded-lg border border-slate-700 bg-[#090d11] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setKitting(false)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  !kitting
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'بدون تجهيز (MTTR = 45h)' : 'Unplanned (MTTR = 45h)'}
              </button>
              <button
                type="button"
                onClick={() => setKitting(true)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  kitting
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'حزم مجهزة (MTTR = 10h)' : 'Pre-Kitted (MTTR = 10h)'}
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
              <div className="font-mono text-[11px] text-slate-400">
                MTBF // RELIABILITY
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-sky-400">
                2,000 hrs
              </div>
              <p className="mt-1 text-xs text-slate-400">
                6,000 ÷ 3 = 2,000 hrs
              </p>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
              <div className="font-mono text-[11px] text-slate-400">
                MTTR // MAINTAINABILITY
              </div>
              <div
                className={`mt-2 font-mono text-2xl font-extrabold ${
                  kitting ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {mttr} hrs
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {kitting
                  ? isAr
                    ? '30 ساعة إصلاح ÷ 3 = 10 ساعات'
                    : '30 repair hrs ÷ 3 = 10 hrs'
                  : isAr
                    ? 'تأخير القطع يرفع MTTR إلى 45 ساعة'
                    : 'Spares delay inflates MTTR to 45 hrs'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-4 ${
                isWorldClass
                  ? 'border-emerald-500/40 bg-emerald-950/20'
                  : 'border-amber-500/40 bg-amber-950/20'
              }`}
            >
              <div className="font-mono text-[11px] text-slate-400">
                Ai // INHERENT AVAILABILITY
              </div>
              <div
                className={`mt-2 font-mono text-2xl font-extrabold ${
                  isWorldClass ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {availability}%
              </div>
              <p className="mt-1 text-xs text-slate-300">
                {isWorldClass
                  ? isAr
                    ? 'مستوى عالمي (> 98% World-Class)'
                    : 'World-Class Benchmark (> 98%)'
                  : isAr
                    ? 'دون المستوى العالمي بسبب طول الإصلاح'
                    : 'Below World-Class due to high MTTR'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-base font-bold text-white">
              {isAr
                ? 'اختر قيمة بيتا (β) لتحديد سلوك العطل والتكتيك الصحيح:'
                : 'Select Beta (β) to Match Failure Behavior & Maintenance Tactic:'}
            </h4>
            <div className="flex rounded-lg border border-slate-700 bg-[#090d11] p-1 text-xs font-semibold">
              {(['0.65', '1.0', '3.8'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBetaCase(b)}
                  className={`rounded-md px-3 py-1.5 font-mono transition-colors ${
                    betaCase === b
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  β = {b}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#121922] p-5">
            {betaCase === '0.65' && (
              <div>
                <div className="font-mono text-xs font-bold text-rose-400">
                  β = 0.65 (&lt; 1) // INFANT MORTALITY — HYDRAULIC PUMPS
                </div>
                <div className="mt-2 text-lg font-extrabold text-white">
                  {isAr
                    ? 'وفيات الرضع: الصيانة الوقائية بالزمن ضارة هنا!'
                    : 'Infant Mortality: Time-Based PM is Harmful Here!'}
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {isAr
                    ? 'معدل الفشل ينحدر مع الزمن (عيوب تركيب وجودة قطع). التكتيك الصحيح: مراقبة الجودة، التدشين الدقيق، واختبار التشغيل التجريبي.'
                    : 'Failure rate declines over time (installation/quality defects). Tactic: QC, careful commissioning, and run-in testing.'}
                </p>
              </div>
            )}

            {betaCase === '1.0' && (
              <div>
                <div className="font-mono text-xs font-bold text-sky-400">
                  β = 1.0 // RANDOM FAILURE (EXPONENTIAL) — ELECTRONICS
                </div>
                <div className="mt-2 text-lg font-extrabold text-white">
                  {isAr
                    ? 'فشل عشوائي: الاستبدال المجدول لا يقلل الاحتمال!'
                    : 'Random Failure: Scheduled Replacement Changes Nothing!'}
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {isAr
                    ? 'معدل فشل ثابت مستقل عن ساعات التشغيل. التكتيك الصحيح: المراقبة المشروطة (CBM) للحرجة، أو التشغيل حتى العطل (RTF) لغير الحرجة.'
                    : 'Constant failure rate independent of age. Tactic: CBM for critical assets, or Run-to-Failure for non-critical ones.'}
                </p>
              </div>
            )}

            {betaCase === '3.8' && (
              <div>
                <div className="font-mono text-xs font-bold text-emerald-400">
                  β = 3.8 (&gt; 1) // WEAR-OUT — CONVEYOR BRAKE LININGS (η =
                  5000h)
                </div>
                <div className="mt-2 text-lg font-extrabold text-white">
                  {isAr
                    ? 'تآكل مرتبط بالعمر: هنا فقط تنجح الصيانة بالزمن (Time-Based PM)!'
                    : 'Age-Related Wear-Out: Only Here Does Time-Based PM Succeed!'}
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {isAr
                    ? 'معدل الفشل يرتفع حتمياً مع العمر (63.2% يفشلون عند العمر المميز η = 5000 ساعة). التكتيك: استبدال مجدول قبل الجرف الحتمي.'
                    : 'Failure rate rises sharply with age (63.2% fail by η = 5000 hrs). Tactic: scheduled replacement before the wear-out cliff.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
