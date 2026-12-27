import { useState } from 'react';
import useLang from '../../../../lib/useLang';

function getZone(beta: number, isAr: boolean) {
  if (beta < 0.95) {
    return {
      name: isAr
        ? 'وفيات الرضع — فشل مبكر (Infant Mortality)'
        : 'Infant Mortality — Decreasing Failure Rate',
      cls: 'bg-violet-50 text-violet-900 ring-violet-500 dark:bg-violet-950/40 dark:text-violet-200',
      cause: isAr
        ? 'معدل الفشل ينخفض مع الزمن. الأسباب الشائعة: عيوب التصنيع، أخطاء المحاذاة والتركيب، التلوث أثناء التجميع، أو التشغيل التجريبي غير المكتمل.'
        : 'Failure rate decreases over time. Common causes: manufacturing defects, alignment/installation errors, assembly contamination, or skipped burn-in.',
      tactic: isAr
        ? 'أوقف الصيانة الوقائية بالزمن فوراً؛ ركّز على الصيانة الدقيقة (المحاذاة الليزرية، عزم الربط، جودة التدشين، وفحص الاستلام).'
        : 'Stop time-based PM immediately; apply precision maintenance (laser alignment, torque control, commissioning QA, and acceptance testing).',
    };
  }
  if (beta <= 1.08) {
    return {
      name: isAr
        ? 'فشل عشوائي — معدل خطر ثابت (Random / Exponential)'
        : 'Random Failure — Constant Hazard Rate (Exponential)',
      cls: 'bg-blue-50 text-blue-900 ring-blue-500 dark:bg-blue-950/40 dark:text-blue-200',
      cause: isAr
        ? 'معدل الفشل ثابت ومستقل عن ساعات التشغيل (التوزيع الأسي). شائع في الدوائر الإلكترونية، صمامات التحكم، والأنظمة المعقدة.'
        : 'Failure rate is constant and independent of operating age (Exponential distribution). Common in electronics, control valves, and complex assemblies.',
      tactic: isAr
        ? 'الاستبدال بالزمن عديم الجدوى ويهدر الميزانية. طبّق المراقبة المشروطة بالحالة (CBM) للأصول الحرجة، أو التشغيل حتى العطل (RTF) لغير الحرجة.'
        : 'Time-based replacement wastes budget with zero reliability gain. Use Condition-Based Monitoring (CBM) for critical assets, or deliberate RTF for Class C.',
    };
  }
  if (beta < 2.5) {
    return {
      name: isAr
        ? 'بداية التآكل والإجهاد التدريجي (Early Wear-Out)'
        : 'Early Wear-Out — Gradual Fatigue & Degradation',
      cls: 'bg-amber-50 text-amber-900 ring-amber-500 dark:bg-amber-950/40 dark:text-amber-200',
      cause: isAr
        ? 'معدل الفشل يتزايد تدريجياً مع العمر التراكمي. شائع في كراسي التحميل (المحامل)، الأختام الميكانيكية، والتروس تحت إجهاد متكرر.'
        : 'Failure rate rises gradually with cumulative age. Common in rolling-element bearings, mechanical seals, and gears under cyclic fatigue.',
      tactic: isAr
        ? 'المراقبة المشروطة بالاهتزاز وتحليل الزيت (CBM) هي الأنسب لأنها تلتقط التدهور قبل الانهيار دون إهدار العمر المتبقي.'
        : 'Vibration and oil-analysis CBM is optimal — it catches degradation before failure without throwing away remaining useful life.',
    };
  }
  return {
    name: isAr
      ? 'تآكل حاد يماثل التوزيع الطبيعي (Rapid Wear-Out)'
      : 'Rapid Wear-Out — Approaching Normal Distribution (β ≈ 3.5)',
    cls: 'bg-rose-50 text-rose-900 ring-rose-500 dark:bg-rose-950/40 dark:text-rose-200',
    cause: isAr
      ? 'معدل الفشل يرتفع بحدة بعد عمر واضح (يماثل التوزيع الطبيعي عند β ≈ 3.5). شائع في بطانات الفرامل، الفلاتر، بطانات الكسارات، وسيور الاحتكاك.'
      : 'Failure rate surges sharply past a clear wear-out age (approximating the Normal distribution around β ≈ 3.5). Common in brake linings, filters, and crusher liners.',
    tactic: isAr
      ? 'هنا فقط تنجح الصيانة الوقائية بالزمن (Time-Based PM): جدوِل الاستبدال قبل بلوغ عمر B10 وجرف الانهيار الحتمي.'
      : 'Only here does Time-Based PM excel: schedule replacement just before the B10 life and the wear-out cliff.',
  };
}

export default function WeibullExplorer() {
  const lang = useLang();
  const isAr = lang === 'ar';

  const [beta, setBeta] = useState(1.0);
  const [eta, setEta] = useState(5000);
  const [timeT, setTimeT] = useState(2500);

  const [mtbf, setMtbf] = useState(2000);
  const [mttr, setMttr] = useState(10);
  const [aldt, setAldt] = useState(6);

  const z = getZone(beta, isAr);

  // Exact Weibull calculations
  const reliability = Math.exp(-Math.pow(timeT / eta, beta));
  const failureProb = 1 - reliability;
  const b10Life = eta * Math.pow(-Math.log(0.9), 1 / beta);
  const hazardRate =
    timeT > 0 ? (beta / eta) * Math.pow(timeT / eta, beta - 1) : 0;

  // Exact Availability & Failure Rate calculations
  const lambdaPer1000h = (1 / mtbf) * 1000;
  const inherentAvail = (mtbf / (mtbf + mttr)) * 100;
  const mdt = mttr + aldt;
  const operationalAvail = (mtbf / (mtbf + mdt)) * 100;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="card mt-6 overflow-hidden dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="border-b border-slate-200 bg-brand-50 px-5 py-3 text-sm font-semibold text-brand-800 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300">
        {isAr
          ? '📈 مستكشف ويبول وحاسبة الموثوقية والإتاحة (β, η, Ai, Ao)'
          : '📈 Weibull Explorer & Availability Calculator (β, η, Ai, Ao)'}
      </div>

      <div className="space-y-5 p-5">
        {/* Section 1: Weibull Parameters */}
        <div className="space-y-3">
          <div>
            <div className="mb-1 flex items-center justify-between text-sm font-semibold text-ink-700 dark:text-slate-200">
              <span>
                {isAr
                  ? 'معامل الشكل بيتا (Shape Parameter β)'
                  : 'Shape Parameter Beta (β)'}
              </span>
              <span
                className="rounded border border-slate-300 px-2 py-0.5 font-mono text-sm font-bold dark:border-slate-600"
                dir="ltr"
              >
                β = {beta.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.4"
              max="4.5"
              step="0.05"
              value={beta}
              onChange={(e) => setBeta(Number(e.target.value))}
              className="w-full cursor-pointer accent-brand-600"
            />
            <div className="flex flex-wrap gap-1.5 pt-1.5">
              {[
                { labelAr: 'رضّع 0.6', labelEn: 'Infant 0.6', v: 0.6 },
                { labelAr: 'عشوائي 1.0', labelEn: 'Random 1.0', v: 1.0 },
                { labelAr: 'تآكل مبكر 1.8', labelEn: 'Early Wear 1.8', v: 1.8 },
                { labelAr: 'تآكل حاد 3.5', labelEn: 'Normal Wear 3.5', v: 3.5 },
              ].map((b) => (
                <button
                  key={b.v}
                  type="button"
                  onClick={() => setBeta(b.v)}
                  className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-ink-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {isAr ? b.labelAr : b.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-700 dark:text-slate-300">
                {isAr
                  ? 'العمر المميز إيتا (η) بالساعة — فشل 63.2%'
                  : 'Characteristic Life Eta (η) in hours — 63.2% failed'}
              </label>
              <input
                type="number"
                min="100"
                step="250"
                value={eta}
                onChange={(e) =>
                  setEta(Math.max(100, Number(e.target.value) || 100))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-700 dark:text-slate-300">
                {isAr
                  ? 'زمن التشغيل المستهدف (t) بالساعة'
                  : 'Target Mission Time (t) in hours'}
              </label>
              <input
                type="number"
                min="1"
                step="250"
                value={timeT}
                onChange={(e) =>
                  setTimeT(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Live Weibull Output Metrics */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="text-[11px] font-semibold text-ink-500 dark:text-slate-400">
                {isAr ? 'الموثوقية R(t)' : 'Reliability R(t)'}
              </div>
              <div
                dir="ltr"
                className="mt-1 font-mono text-lg font-black text-emerald-700 dark:text-emerald-400"
              >
                {(reliability * 100).toFixed(1)}%
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="text-[11px] font-semibold text-ink-500 dark:text-slate-400">
                {isAr ? 'احتمال الفشل F(t)' : 'Unreliability F(t)'}
              </div>
              <div
                dir="ltr"
                className="mt-1 font-mono text-lg font-black text-rose-700 dark:text-rose-400"
              >
                {(failureProb * 100).toFixed(1)}%
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="text-[11px] font-semibold text-ink-500 dark:text-slate-400">
                {isAr ? 'عمر B10 (فشل 10%)' : 'B10 Life (10% fail)'}
              </div>
              <div
                dir="ltr"
                className="mt-1 font-mono text-lg font-black text-brand-700 dark:text-sky-400"
              >
                {Math.round(b10Life).toLocaleString()} h
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="text-[11px] font-semibold text-ink-500 dark:text-slate-400">
                {isAr ? 'الخطر اللحظي h(t)' : 'Hazard Rate h(t)'}
              </div>
              <div
                dir="ltr"
                className="mt-1 font-mono text-sm font-black text-amber-700 dark:text-amber-400"
              >
                {(hazardRate * 1000).toFixed(3)} /1kh
              </div>
            </div>
          </div>

          <div className={`rounded-xl p-4 text-sm ring-2 ${z.cls}`}>
            <p className="font-bold">
              {isAr ? 'المنطقة:' : 'Zone:'} {z.name}
            </p>
            <p className="mt-1 text-xs font-normal opacity-90">{z.cause}</p>
            <p className="mt-1 text-xs font-bold opacity-100">
              {isAr ? 'التكتيك الموصى به:' : 'Recommended Tactic:'} {z.tactic}
            </p>
          </div>
        </div>

        {/* Section 2: Inherent & Operational Availability Calculator */}
        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          <p className="text-sm font-bold text-ink-800 dark:text-slate-100">
            {isAr
              ? 'حاسبة الإتاحة الذاتية (Ai) والتشغيلية (Ao) ومعدل الأعطال (λ)'
              : 'Inherent (Ai), Operational Availability (Ao) & Failure Rate (λ) Calculator'}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-700 dark:text-slate-300">
                {isAr
                  ? 'متوسط الوقت بين الأعطال (MTBF) بالساعة'
                  : 'MTBF (Operating Hours)'}
              </label>
              <input
                type="number"
                min="1"
                value={mtbf}
                onChange={(e) =>
                  setMtbf(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-700 dark:text-slate-300">
                {isAr
                  ? 'متوسط زمن الإصلاح الفعلي (MTTR) بالساعة'
                  : 'MTTR — Active Repair (Hours)'}
              </label>
              <input
                type="number"
                min="0.1"
                step="0.5"
                value={mttr}
                onChange={(e) =>
                  setMttr(Math.max(0.1, Number(e.target.value) || 0.1))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-700 dark:text-slate-300">
                {isAr
                  ? 'تأخيرات القطع والتصاريح (ALDT) بالساعة'
                  : 'Logistics & Admin Delay (ALDT Hours)'}
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={aldt}
                onChange={(e) =>
                  setAldt(Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-800/80">
              <span className="block text-xs font-semibold text-ink-500 dark:text-slate-400">
                {isAr ? 'معدل الأعطال λ = 1/MTBF' : 'Failure Rate λ = 1/MTBF'}
              </span>
              <strong
                className="font-mono text-lg text-ink-900 dark:text-white"
                dir="ltr"
              >
                {lambdaPer1000h.toFixed(3)} / 1,000h
              </strong>
            </div>

            <div className="rounded-lg bg-emerald-50 px-3 py-2.5 dark:bg-emerald-950/30">
              <span className="block text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                {isAr ? 'الإتاحة الذاتية (Ai)' : 'Inherent Availability (Ai)'}
              </span>
              <strong
                className="font-mono text-xl text-emerald-800 dark:text-emerald-300"
                dir="ltr"
              >
                {inherentAvail.toFixed(2)}%
              </strong>
              <span className="block text-[11px] text-emerald-700 dark:text-emerald-400">
                {inherentAvail >= 98
                  ? isAr
                    ? 'مستوى عالمي (≥ 98%)'
                    : 'World-Class (≥ 98%)'
                  : isAr
                    ? 'دون 98% — حسّن MTBF وMTTR'
                    : 'Below 98% — improve MTBF & MTTR'}
              </span>
            </div>

            <div className="rounded-lg bg-amber-50 px-3 py-2.5 dark:bg-amber-950/30">
              <span className="block text-xs font-semibold text-amber-800 dark:text-amber-300">
                {isAr
                  ? 'الإتاحة التشغيلية (Ao)'
                  : 'Operational Availability (Ao)'}
              </span>
              <strong
                className="font-mono text-xl text-amber-800 dark:text-amber-300"
                dir="ltr"
              >
                {operationalAvail.toFixed(2)}%
              </strong>
              <span className="block text-[11px] text-amber-700 dark:text-amber-400">
                {isAr
                  ? `تشمل تأخير الانتظار (MDT = ${mdt.toFixed(1)}h)`
                  : `Includes delays (MDT = ${mdt.toFixed(1)}h)`}
              </span>
            </div>
          </div>

          <p className="mt-2.5 text-[11px] text-ink-500 dark:text-slate-400">
            {isAr
              ? 'مثال التوربينة الغازية: 6,000 ساعة تشغيل مع 3 أعطال و30 ساعة إصلاح فعلي ← MTBF = 2,000 ساعة، MTTR = 10 ساعات، λ = 0.5 عطل لكل 1,000 ساعة، وAi = 99.50%.'
              : 'Gas turbine benchmark: 6,000h run, 3 failures, 30h active repair → MTBF = 2,000h, MTTR = 10h, λ = 0.5 failures/1,000h, Ai = 99.50%.'}
          </p>
        </div>
      </div>
    </div>
  );
}
