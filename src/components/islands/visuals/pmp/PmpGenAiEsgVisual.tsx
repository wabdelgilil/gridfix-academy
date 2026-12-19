import { useState } from 'react';

interface PmpGenAiEsgVisualProps {
  lang?: 'ar' | 'en';
}

type TierKey = 'low' | 'medium' | 'high';

export default function PmpGenAiEsgVisual({
  lang = 'ar',
}: PmpGenAiEsgVisualProps) {
  const [tier, setTier] = useState<TierKey>('high');
  const isAr = lang === 'ar';

  const tiers: Record<
    TierKey,
    {
      title: string;
      example: string;
      gate: string;
      esgCheck: string;
      badge: string;
    }
  > = {
    low: {
      title: isAr ? 'أثر منخفض (Low Impact)' : 'Low-Impact Output',
      example: isAr
        ? 'تلخيص محاضر الاجتماعات أو صياغة مسودة بريد داخلي.'
        : 'Summarizing meeting minutes or drafting an internal status note.',
      gate: isAr
        ? 'مراجعة عينة سريعة بواسطة عضو الفريق قبل الإرسال.'
        : 'Sample human spot-check before publishing.',
      esgCheck: isAr
        ? 'منع إدخال بيانات العملاء الحساسة في النماذج العامة.'
        : 'No PII or confidential client data entered into public models.',
      badge: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
    medium: {
      title: isAr ? 'أثر متوسط (Medium Impact)' : 'Medium-Impact Output',
      example: isAr
        ? 'توقع انحرافات الجدول أو تصنيف مخاطر الموردين.'
        : 'Forecasting schedule slippage or clustering vendor risks.',
      gate: isAr
        ? 'توقيع مالك الخطر أو مدير المشروع مع التحقق من مصدر البيانات (Provenance).'
        : 'PM / Risk Owner sign-off plus data provenance verification.',
      esgCheck: isAr
        ? 'تدقيق التحيز (Bias Audit) عند تغيير مصدر البيانات التاريخية.'
        : 'Bias audit triggered whenever training or source datasets change.',
      badge: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    high: {
      title: isAr ? 'أثر مرتفع (High Impact)' : 'High-Impact Decision',
      example: isAr
        ? 'ترسية عقود الموردين، قرارات السلامة، أو تقييم أداء الموظفين.'
        : 'Vendor contract award, safety thresholds, or staff evaluations.',
      gate: isAr
        ? 'موافقة بشرية إلزامية (Human-in-the-Loop) + توثيق القرار في سجل الحوكمة.'
        : 'Mandatory Human-in-the-Loop approval logged in the governance register.',
      esgCheck: isAr
        ? 'مقارنة انبعاثات الكربون، إعادة التدوير، والسلامة المهنية قبل الترسية وبعدها.'
        : 'Compare carbon intensity, recycled share, and safety metrics pre/post award.',
      badge: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
    },
  };

  const current = tiers[tier];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'PMBOK 8 // بوابة حوكمة GenAI وعتبات ESG'
            : 'PMBOK 8 // GENAI & ESG GOVERNANCE GATE'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['low', 'medium', 'high'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setTier(k)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                tier === k
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tiers[k].title}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        <div className={`rounded-lg border p-4 ${current.badge}`}>
          <h4 className="text-lg font-bold">{current.title}</h4>
          <p className="mt-1.5 text-sm text-slate-200">{current.example}</p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="text-xs font-bold text-sky-400">
              {isAr ? 'عتبة التدخل البشري (HITL)' : 'Human-in-the-Loop Gate'}
            </div>
            <div className="mt-1 text-xs leading-relaxed text-slate-300">
              {current.gate}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="text-xs font-bold text-emerald-400">
              {isAr ? 'ضابط الخصوصية وESG' : 'Privacy & ESG Control'}
            </div>
            <div className="mt-1 text-xs leading-relaxed text-slate-300">
              {current.esgCheck}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
