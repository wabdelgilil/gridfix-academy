import { useState } from 'react';

interface PmpQualityProcurementVisualProps {
  lang?: 'ar' | 'en';
}

type ContractKey = 'ffp' | 'fpif' | 'tm' | 'cpif';

export default function PmpQualityProcurementVisual({
  lang = 'ar',
}: PmpQualityProcurementVisualProps) {
  const [tab, setTab] = useState<'coq' | 'contracts'>('coq');
  const [prevention, setPrevention] = useState(40);
  const [contract, setContract] = useState<ContractKey>('ffp');
  const isAr = lang === 'ar';

  const failureCost = Math.max(15, 160 - prevention * 2);

  const contracts: Record<
    ContractKey,
    {
      name: string;
      buyerRisk: string;
      sellerRisk: string;
      fit: string;
    }
  > = {
    ffp: {
      name: isAr ? 'سعر ثابت صارم (FFP)' : 'Firm Fixed Price (FFP)',
      buyerRisk: isAr ? 'منخفض جداً' : 'Lowest Buyer Risk',
      sellerRisk: isAr ? 'مرتفع (يتحمل تجاوز التكلفة)' : 'Highest Seller Risk',
      fit: isAr
        ? 'نطاق واضح ومحدد 100% ومستقر من البداية.'
        : '100% well-defined, stable scope.',
    },
    fpif: {
      name: isAr
        ? 'سعر ثابت مع حافز (FPIF)'
        : 'Fixed Price Incentive Fee (FPIF)',
      buyerRisk: isAr ? 'منخفض إلى متوسط' : 'Low-Moderate Buyer Risk',
      sellerRisk: isAr
        ? 'متوسط إلى مرتفع (ضمن سقف سعري PTA)'
        : 'Moderate-High (with Ceiling)',
      fit: isAr
        ? 'نطاق محدد مع رغبة في تحفيز البائع على خفض التكلفة أو التسليم المبكر.'
        : 'Defined scope with shared cost/schedule savings incentives under a ceiling.',
    },
    tm: {
      name: isAr ? 'الوقت والمواد (T&M)' : 'Time & Materials (T&M)',
      buyerRisk: isAr
        ? 'متوسط إلى مرتفع (يلزم سقف NTE)'
        : 'Moderate-High (needs NTE cap)',
      sellerRisk: isAr ? 'منخفض' : 'Low Seller Risk',
      fit: isAr
        ? 'استشارات عاجلة قصيرة أو تعاقد سريع لم يُحدد حجم ساعاته بالكامل.'
        : 'Rapid staff augmentation or urgent short-term support.',
    },
    cpif: {
      name: isAr
        ? 'تكلفة مضاف إليها حافز (CPIF)'
        : 'Cost Plus Incentive Fee (CPIF)',
      buyerRisk: isAr ? 'مرتفع (يتطلب تدقيق الفواتير)' : 'High Buyer Risk',
      sellerRisk: isAr ? 'منخفض' : 'Low Seller Risk',
      fit: isAr
        ? 'مشاريع بحث وتطوير أو تقنيات ناشئة عالية الغموض وتغيّر النطاق.'
        : 'High-uncertainty R&D or emerging technology initiatives.',
    },
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'QUALITY & PROCUREMENT // تكلفة الجودة (COQ) ومخاطر العقود'
            : 'QUALITY & PROCUREMENT // COST OF QUALITY & CONTRACT SPECTRUM'}
        </span>
        <div className="flex gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('coq')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'coq'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'تكلفة الجودة (COQ)' : 'Cost of Quality'}
          </button>
          <button
            type="button"
            onClick={() => setTab('contracts')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'contracts'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'مقارن العقود' : 'Contract Risk'}
          </button>
        </div>
      </div>

      {tab === 'coq' ? (
        <div className="space-y-4 p-5">
          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>
                {isAr
                  ? 'الاستثمار في الوقاية والتقييم (Conformance)'
                  : 'Prevention & Appraisal Investment'}
              </span>
              <span dir="ltr" className="font-mono text-emerald-400">
                ${prevention}k
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={70}
              step={5}
              value={prevention}
              onChange={(e) => setPrevention(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-500"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
              <div className="text-xs text-slate-300">
                {isAr ? 'تكلفة المطابقة (وقاية + فحص)' : 'Cost of Conformance'}
              </div>
              <div
                dir="ltr"
                className="mt-1 font-mono text-lg font-bold text-emerald-300"
              >
                ${prevention}k
              </div>
            </div>
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-center">
              <div className="text-xs text-slate-300">
                {isAr
                  ? 'تكلفة عدم المطابقة (إعادة عمل + ضمان)'
                  : 'Cost of Non-Conformance'}
              </div>
              <div
                dir="ltr"
                className="mt-1 font-mono text-lg font-bold text-rose-300"
              >
                ${failureCost}k
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            {isAr
              ? 'القاعدة: الوقاية تفوق الفحص (Prevention over Inspection) — رفع الاستثمار الوقائي يخفض فواتير إعادة العمل والضمان.'
              : 'Prevention over Inspection: investing upfront sharply reduces rework and warranty failure costs.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4 p-5">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(contracts) as ContractKey[]).map((ck) => (
              <button
                key={ck}
                type="button"
                onClick={() => setContract(ck)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  contract === ck
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                }`}
              >
                {contracts[ck].name}
              </button>
            ))}
          </div>
          <div className="space-y-2 rounded-lg border border-slate-700 bg-slate-900/80 p-4 text-sm">
            <div className="font-bold text-emerald-300">
              {contracts[contract].name}
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-slate-300">
              <span>
                <strong>{isAr ? 'مخاطر المشتري: ' : 'Buyer Risk: '}</strong>
                {contracts[contract].buyerRisk}
              </span>
              <span>
                <strong>{isAr ? 'مخاطر البائع: ' : 'Seller Risk: '}</strong>
                {contracts[contract].sellerRisk}
              </span>
            </div>
            <p className="text-xs text-slate-200">
              <strong>{isAr ? 'الأنسب لـ: ' : 'Best Fit: '}</strong>
              {contracts[contract].fit}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
