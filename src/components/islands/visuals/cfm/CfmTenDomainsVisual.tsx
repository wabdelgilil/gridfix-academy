import { useState } from 'react';

interface CfmTenDomainsVisualProps {
  lang?: 'ar' | 'en';
}

const DOMAINS = [
  {
    code: 'A',
    ar: 'القيادة والاستراتيجية',
    en: 'Leadership & Strategy',
    st: '8',
  },
  { code: 'B', ar: 'عمليات المنشأة', en: 'Facility Operations', st: '1 & 4' },
  { code: 'C', ar: 'إدارة المخاطر', en: 'Risk Management', st: '5 & 6' },
  { code: 'D', ar: 'الماليات والأعمال', en: 'Finance & Business', st: '3' },
  { code: 'E', ar: 'الاستدامة', en: 'Sustainability', st: '7' },
  { code: 'F', ar: 'التواصل', en: 'Communication', st: '8' },
  { code: 'G', ar: 'الجودة', en: 'Quality', st: '10' },
  { code: 'H', ar: 'العقارات', en: 'Real Estate', st: '2' },
  { code: 'I', ar: 'تقنية المعلومات والبيانات', en: 'FM Tech & Data', st: '9' },
  { code: 'J', ar: 'إدارة المشاريع', en: 'Project Management', st: '12' },
];

export default function CfmTenDomainsVisual({
  lang = 'ar',
}: CfmTenDomainsVisualProps) {
  const [selectedCode, setSelectedCode] = useState<string>('B');
  const isAr = lang === 'ar';
  const current = DOMAINS.find((d) => d.code === selectedCode) ?? DOMAINS[0];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'IFMA REV 01-2026 // 10 مجالات متساوية الوزن (10 أسئلة × 10 = 100)'
            : 'IFMA REV 01-2026 // 10 EQUAL DOMAINS (10 Qs × 10 = 100)'}
        </span>
        <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-300">
          10% / DOMAIN
        </span>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {DOMAINS.map((d) => (
            <button
              key={d.code}
              type="button"
              onClick={() => setSelectedCode(d.code)}
              className={`rounded-lg border py-2.5 font-mono text-sm font-bold transition-colors ${
                selectedCode === d.code
                  ? 'border-sky-500 bg-sky-600 text-white'
                  : 'border-slate-700 bg-[#111720] text-slate-300 hover:border-slate-500'
              }`}
            >
              {d.code}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-sky-500/35 bg-sky-500/10 p-4">
          <div>
            <div className="font-mono text-xs font-bold text-sky-300">
              DOMAIN {current.code} // 10 SCORED QUESTIONS
            </div>
            <div className="mt-1 text-lg font-bold text-white">
              {isAr ? current.ar : current.en}
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0d1218] px-4 py-2 text-center">
            <div className="font-mono text-xs text-slate-400">
              {isAr ? 'المحطة بالمنهج' : 'CURRICULUM STATION'}
            </div>
            <div className="font-mono text-lg font-bold text-amber-400">
              {isAr ? `محطة ${current.st}` : `Station ${current.st}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
