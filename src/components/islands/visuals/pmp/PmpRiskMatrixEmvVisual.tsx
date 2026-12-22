import { useState } from 'react';

interface PmpRiskMatrixEmvVisualProps {
  lang?: 'ar' | 'en';
}

export default function PmpRiskMatrixEmvVisual({
  lang = 'ar',
}: PmpRiskMatrixEmvVisualProps) {
  const [prob, setProb] = useState(40);
  const [impact, setImpact] = useState(120000);
  const [isOpportunity, setIsOpportunity] = useState(false);
  const isAr = lang === 'ar';

  const signedImpact = isOpportunity ? impact : -impact;
  const emv = Math.round((prob / 100) * signedImpact);

  const severityLevel =
    prob >= 50 && impact >= 100000
      ? 'high'
      : prob >= 25 || impact >= 75000
        ? 'medium'
        : 'low';

  const responseAdvice = isOpportunity
    ? severityLevel === 'high'
      ? isAr
        ? 'استغلال (Exploit): خصص أفضل الموارد لضمان تحقق الفرصة 100%.'
        : 'Exploit: Assign top resources to guarantee 100% realization.'
      : isAr
        ? 'تعزيز / مشاركة (Enhance / Share): ارفع الاحتمال أو تشارك مع شريك متخصص.'
        : 'Enhance / Share: Increase probability or partner to capture upside.'
    : severityLevel === 'high'
      ? isAr
        ? 'تجنب أو نقل (Avoid / Transfer): أزل السبب الجذري أو انقله بعقد/تأمين.'
        : 'Avoid / Transfer: Eliminate the root cause or transfer via contract/insurance.'
      : severityLevel === 'medium'
        ? isAr
          ? 'تخفيف (Mitigate): نفذ اختبارات مبكرة أو خطة بديلة لخفض الأثر.'
          : 'Mitigate: Run early prototypes or fallback steps to lower exposure.'
        : isAr
          ? 'قبول (Accept): راقبه في قائمة المراقبة مع احتياطي طوارئ محسوب.'
          : 'Accept: Track on the watchlist with allocated contingency reserve.';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'RISK & EMV SIMULATOR // محاكي القيمة النقدية المتوقعة والاستجابة'
            : 'RISK & EMV SIMULATOR // EXPECTED MONETARY VALUE & RESPONSE'}
        </span>
        <div className="flex gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setIsOpportunity(false)}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !isOpportunity
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'تهديد (Threat)' : 'Threat (-)'}
          </button>
          <button
            type="button"
            onClick={() => setIsOpportunity(true)}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              isOpportunity
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'فرصة (Opportunity)' : 'Opportunity (+)'}
          </button>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{isAr ? 'الاحتمالية (Probability)' : 'Probability'}</span>
              <span dir="ltr" className="font-mono text-sky-400">
                {prob}%
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              step={5}
              value={prob}
              onChange={(e) => setProb(Number(e.target.value))}
              className="mt-2 w-full accent-sky-500"
            />
          </label>

          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>{isAr ? 'الأثر المالي (Impact)' : 'Financial Impact'}</span>
              <span dir="ltr" className="font-mono text-amber-400">
                ${impact.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={20000}
              max={300000}
              step={10000}
              value={impact}
              onChange={(e) => setImpact(Number(e.target.value))}
              className="mt-2 w-full accent-amber-500"
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'معادلة EMV' : 'EMV Formula'}
            </div>
            <div dir="ltr" className="mt-1 font-mono text-xs text-slate-200">
              {prob}% × ${signedImpact.toLocaleString()}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'القيمة المتوقعة (EMV)' : 'Expected Monetary Value'}
            </div>
            <div
              dir="ltr"
              className={`mt-1 font-mono text-lg font-bold ${
                emv >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {emv >= 0
                ? `+$${emv.toLocaleString()}`
                : `-$${Math.abs(emv).toLocaleString()}`}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'مستوى التعرض' : 'Exposure Tier'}
            </div>
            <div className="mt-1 text-sm font-bold text-amber-300">
              {severityLevel === 'high'
                ? isAr
                  ? 'مرتفع (حرج)'
                  : 'High (Critical)'
                : severityLevel === 'medium'
                  ? isAr
                    ? 'متوسط'
                    : 'Medium'
                  : isAr
                    ? 'منخفض'
                    : 'Low'}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3.5 text-sm text-slate-200">
          <strong className="text-sky-300">
            {isAr ? 'التوصية الاستراتيجية: ' : 'Recommended Strategy: '}
          </strong>
          {responseAdvice}
        </div>
      </div>
    </div>
  );
}
