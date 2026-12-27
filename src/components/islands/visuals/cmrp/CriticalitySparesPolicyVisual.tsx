import { useId, useState } from 'react';

interface CriticalitySparesPolicyVisualProps {
  lang?: 'ar' | 'en';
}

type AssetTier = 'A' | 'B' | 'C';

interface TierData {
  nameAr: string;
  nameEn: string;
  shareAr: string;
  shareEn: string;
  tacticAr: string;
  tacticEn: string;
  rightPolicyAr: string;
  rightPolicyEn: string;
  wrongPolicyAr: string;
  wrongPolicyEn: string;
  rightLeadHrs: number;
  wrongLeadHrs: number;
  rightCostUsd: number;
  wrongCostUsd: number;
  cashFrozenPctRight: number;
  cashFrozenPctWrong: number;
  statusRightAr: string;
  statusRightEn: string;
  statusWrongAr: string;
  statusWrongEn: string;
  accent: string;
  badgeCls: string;
}

const TIERS: Record<AssetTier, TierData> = {
  A: {
    nameAr: 'فئة A — حرج للغاية',
    nameEn: 'Tier A — Critical',
    shareAr: '10%–15% من الأصول',
    shareEn: '10%–15% of assets',
    tacticAr: 'مراقبة مشروطة مستمرة (CBM)',
    tacticEn: 'Online Continuous CBM',
    rightPolicyAr: 'قطع تأمينية محجوزة (Insurance Spares)',
    rightPolicyEn: 'Dedicated Insurance Spares',
    wrongPolicyAr: 'بدون تخزين (شراء عند العطل)',
    wrongPolicyEn: 'No Stock (Buy After Failure)',
    rightLeadHrs: 6,
    wrongLeadHrs: 1008, // 6 weeks lead time
    rightCostUsd: 28000,
    wrongCostUsd: 620000,
    cashFrozenPctRight: 45,
    cashFrozenPctWrong: 5,
    statusRightAr:
      'سياسة سليمة: عند رصد اهتزاز حرج على العمود الرئيسي، القطعة التأمينية جاهزة على الرف؛ ينزل التوقف إلى 6 ساعات فقط وتُحمى المنشأة.',
    statusRightEn:
      'Aligned policy: when CBM catches a shaft defect early, the insurance spare sits ready on the shelf — downtime stops at 6 hours.',
    statusWrongAr:
      'خطر كارثي! توفير ثمن قطعة غيار تأمينية ترك المصنع منتظراً 6 أسابيع لشحن دولي — خسارة التوقف تجاوزت 620 ألف دولار!',
    statusWrongEn:
      'Severe exposure! Skipping the insurance spare leaves the plant waiting 6 weeks for overseas freight — downtime loss hits $620,000!',
    accent: '#e11d48',
    badgeCls: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  },
  B: {
    nameAr: 'فئة B — أساسي متوسط',
    nameEn: 'Tier B — Essential',
    shareAr: '30%–40% من الأصول',
    shareEn: '30%–40% of assets',
    tacticAr: 'صيانة وقائية دورية (PM) وفحص شهري',
    tacticEn: 'Periodic PM & Monthly Route',
    rightPolicyAr: 'مخزون قياسي بنظام الحدين (Min/Max)',
    rightPolicyEn: 'Standard Min/Max Reorder',
    wrongPolicyAr: 'تكديس عشوائي أو نفاد متكرر',
    wrongPolicyEn: 'Hoarding or Frequent Stockouts',
    rightLeadHrs: 24,
    wrongLeadHrs: 168,
    rightCostUsd: 14000,
    wrongCostUsd: 78000,
    cashFrozenPctRight: 32,
    cashFrozenPctWrong: 78,
    statusRightAr:
      'توازن ذكي: نقطة إعادة الطلب (Min/Max) توفر المحامل والسيور عند الحاجة بالضبط دون تجميد مبالغ ضخمة في المستودع.',
    statusRightEn:
      'Balanced policy: Min/Max reorder points keep bearings and seals available right on time without bloating warehouse cash.',
    statusWrongAr:
      'سوء إدارة مخزون: إما نفاد مفاجئ يؤخر الإصلاح لأسبوع كامل، أو تكديس قطع غير مستخدمة يجمّد السيولة في الرفوف.',
    statusWrongEn:
      'Imbalanced stock: either unexpected stockouts delay repairs by a week, or excess hoarding traps working capital on dusty shelves.',
    accent: '#d97706',
    badgeCls: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  },
  C: {
    nameAr: 'فئة C — غير حرج',
    nameEn: 'Tier C — Non-Critical',
    shareAr: '~50% من الأصول',
    shareEn: '~50% of assets',
    tacticAr: 'تشغيل مدروس حتى العطل (RTF)',
    tacticEn: 'Deliberate Run-to-Failure (RTF)',
    rightPolicyAr: 'شراء عند الطلب (Free Stock / JIT)',
    rightPolicyEn: 'Free Stock / Buy On Demand (JIT)',
    wrongPolicyAr: 'تخزين قطع تأمينية باهظة لكل مروحة',
    wrongPolicyEn: 'Dedicated Spares for Every Small Asset',
    rightLeadHrs: 4,
    wrongLeadHrs: 4,
    rightCostUsd: 1200,
    wrongCostUsd: 95000,
    cashFrozenPctRight: 8,
    cashFrozenPctWrong: 86,
    statusRightAr:
      'كفاءة اقتصادية: بدلاً من تجميد آلاف الدولارات في رفوف لمراوح ومضخات صغيرة متوفرة بالسوق، تُشترى القطعة فور الحاجة فقط.',
    statusRightEn:
      'Smart capital use: instead of freezing cash on shelves for common low-impact assets, parts are sourced locally on demand.',
    statusWrongAr:
      'إهدار رأس مال! تخزين قطع مخصصة لمعدات فئة C جمّد 86% من ميزانية المخزون في قطع قد تنتهي صلاحيتها قبل استخدامها.',
    statusWrongEn:
      'Capital trap! Dedicated spares for Tier C assets lock up 86% of inventory cash in slow-moving parts that may expire unused.',
    accent: '#059669',
    badgeCls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  },
};

export default function CriticalitySparesPolicyVisual({
  lang = 'ar',
}: CriticalitySparesPolicyVisualProps) {
  const [tier, setTier] = useState<AssetTier>('A');
  const [aligned, setAligned] = useState(true);
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const rackMetalId = `${uid}-rack`;
  const crateId = `${uid}-crate`;
  const gridId = `${uid}-grid`;

  const data = TIERS[tier];
  const activeLeadHrs = aligned ? data.rightLeadHrs : data.wrongLeadHrs;
  const activeCostUsd = aligned ? data.rightCostUsd : data.wrongCostUsd;
  const cashPct = aligned ? data.cashFrozenPctRight : data.cashFrozenPctWrong;
  const riskBarPct = aligned
    ? tier === 'A'
      ? 18
      : tier === 'B'
        ? 22
        : 10
    : tier === 'A'
      ? 96
      : tier === 'B'
        ? 68
        : 76;

  const crateCount = aligned
    ? tier === 'A'
      ? 3
      : tier === 'B'
        ? 2
        : 0
    : tier === 'A'
      ? 0
      : 4;

  const statusLine = isAr
    ? aligned
      ? data.statusRightAr
      : data.statusWrongAr
    : aligned
      ? data.statusRightEn
      : data.statusWrongEn;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: مقارنة أثر مطابقة سياسة قطع الغيار مع فئة الحرجية (A / B / C) على زمن التوقف ورأس المال المجمّد.'
          : 'Learning objective: Compare how aligning vs. mismatching spares policy with asset tier (A / B / C) shifts downtime and trapped cash.'}
      </div>

      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 bg-[#E9E6DD] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="flex rounded-lg border border-slate-300 bg-white/80 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-950/60">
          {(['A', 'B', 'C'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTier(t)}
              className={`cursor-pointer rounded-md px-3 py-1.5 transition ${
                tier === t
                  ? t === 'A'
                    ? 'bg-rose-600 text-white'
                    : t === 'B'
                      ? 'bg-amber-600 text-white'
                      : 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {isAr ? `فئة ${t}` : `Tier ${t}`}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setAligned((prev) => !prev)}
          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
            aligned
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-500'
              : 'border-rose-600 bg-rose-600 text-white hover:bg-rose-500'
          }`}
        >
          {aligned
            ? isAr
              ? 'محاكاة سياسة خاطئة'
              : 'Simulate Wrong Policy'
            : isAr
              ? 'العودة للسياسة الصحيحة'
              : 'Restore Optimal Policy'}
        </button>
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-12">
        {/* 3D Warehouse Rack SVG on warm drafting paper */}
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-4 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-6">
          <div
            className="mb-2 flex items-center justify-between font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            dir="ltr"
          >
            <span>BAY-{tier}01 // SPARES RACK</span>
            <span
              className={
                aligned
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }
            >
              {aligned ? 'POLICY: ALIGNED' : 'POLICY: MISMATCHED'}
            </span>
          </div>

          <svg
            viewBox="0 0 420 215"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={`Warehouse rack for Tier ${tier} spares`}
          >
            <defs>
              <pattern
                id={gridId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(100,116,139,0.14)"
                  strokeWidth="0.7"
                />
              </pattern>
              <linearGradient
                id={rackMetalId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={crateId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="30%" stopColor={data.accent} />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            <rect width="420" height="215" rx="8" fill={`url(#${gridId})`} />

            <ellipse
              cx="210"
              cy="192"
              rx="168"
              ry="10"
              fill="rgba(15,23,42,0.18)"
            />

            {/* Rack frame */}
            <rect
              x="54"
              y="28"
              width="12"
              height="162"
              fill={`url(#${rackMetalId})`}
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <rect
              x="354"
              y="28"
              width="12"
              height="162"
              fill={`url(#${rackMetalId})`}
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <rect
              x="54"
              y="104"
              width="312"
              height="10"
              fill={`url(#${rackMetalId})`}
              stroke="#0f172a"
              strokeWidth="1"
            />
            <rect
              x="54"
              y="180"
              width="312"
              height="10"
              fill={`url(#${rackMetalId})`}
              stroke="#0f172a"
              strokeWidth="1"
            />

            {/* 3D spare crates */}
            {crateCount === 0 ? (
              <g>
                <rect
                  x="110"
                  y="50"
                  width="200"
                  height="42"
                  rx="4"
                  fill="none"
                  stroke={aligned ? '#059669' : '#dc2626'}
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                />
                <text
                  x="210"
                  y="75"
                  fill={aligned ? '#047857' : '#b91c1c'}
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {aligned ? 'JIT / BUY ON DEMAND' : 'STOCKOUT — EMPTY SHELF!'}
                </text>
              </g>
            ) : (
              Array.from({ length: crateCount }, (_, i) => {
                const bx = 78 + i * 68;
                return (
                  <g key={i}>
                    <polygon
                      points={`${bx},58 ${bx + 12},48 ${bx + 62},48 ${bx + 50},58`}
                      fill="#e2e8f0"
                      stroke="#0f172a"
                      strokeWidth="1"
                    />
                    <rect
                      x={bx}
                      y="58"
                      width="50"
                      height="46"
                      rx="2"
                      fill={`url(#${crateId})`}
                      stroke="#0f172a"
                      strokeWidth="1.4"
                    />
                    <polygon
                      points={`${bx + 50},58 ${bx + 62},48 ${bx + 62},94 ${bx + 50},104`}
                      fill="#0f172a"
                      opacity="0.55"
                    />
                    <text
                      x={bx + 25}
                      y="85"
                      fill="#ffffff"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {tier === 'A' ? 'INS' : tier === 'B' ? 'MIN' : 'OVER'}
                    </text>
                  </g>
                );
              })
            )}

            {/* Lower shelf: Lead time dial */}
            <g transform="translate(116, 144)">
              <circle
                cx="0"
                cy="0"
                r="26"
                fill="#111317"
                stroke={aligned ? '#10b981' : '#ef4444'}
                strokeWidth="3"
              />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-17"
                stroke="#f8fafc"
                strokeWidth="2.5"
                strokeLinecap="round"
                className={!aligned && tier === 'A' ? 'gf-spin-fast' : ''}
                style={{
                  transformBox: 'view-box',
                  transformOrigin: '0px 0px',
                }}
              />
              <circle cx="0" cy="0" r="3.5" fill="#f59e0b" />
              <text
                x="44"
                y="-6"
                fill="#475569"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
              >
                LEAD / REPAIR TIME
              </text>
              <text
                x="44"
                y="14"
                fill={aligned ? '#047857' : '#b91c1c'}
                fontSize="16"
                fontFamily="monospace"
                fontWeight="800"
              >
                {activeLeadHrs >= 48
                  ? `${Math.round(activeLeadHrs / 24)} DAYS (${activeLeadHrs}h)`
                  : `${activeLeadHrs} HOURS`}
              </text>
            </g>
          </svg>
        </div>

        {/* Compact matte telemetry readout screen */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-700 bg-[#111317] p-4 text-slate-100 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-md border px-2.5 py-1 text-xs font-extrabold ${data.badgeCls}`}
              >
                {isAr ? data.nameAr : data.nameEn}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {isAr ? data.shareAr : data.shareEn}
              </span>
            </div>

            <div className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">
                  {isAr ? 'تكتيك الصيانة:' : 'Maintenance Tactic:'}
                </span>
                <span className="font-semibold text-white">
                  {isAr ? data.tacticAr : data.tacticEn}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">
                  {isAr ? 'السياسة الحالية:' : 'Active Policy:'}
                </span>
                <span
                  className={`font-bold ${
                    aligned ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {isAr
                    ? aligned
                      ? data.rightPolicyAr
                      : data.wrongPolicyAr
                    : aligned
                      ? data.rightPolicyEn
                      : data.wrongPolicyEn}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">
                  {isAr
                    ? 'التكلفة التقديرية للحادث:'
                    : 'Estimated Event Impact:'}
                </span>
                <span
                  dir="ltr"
                  className={`font-mono text-base font-extrabold ${
                    aligned ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  ${activeCostUsd.toLocaleString('en-US')}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-800 pt-3 text-[11px]">
            <div>
              <div className="mb-1 flex justify-between font-semibold">
                <span className="text-slate-400">
                  {isAr
                    ? 'رأس المال المجمّد في المخزن'
                    : 'Working Capital Frozen'}
                </span>
                <span dir="ltr" className="font-mono text-white">
                  {cashPct}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    cashPct > 65 ? 'bg-amber-500' : 'bg-sky-500'
                  }`}
                  style={{ width: `${cashPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between font-semibold">
                <span className="text-slate-400">
                  {isAr
                    ? 'مؤشر خطر التوقف الطويل'
                    : 'Extended Downtime Exposure'}
                </span>
                <span dir="ltr" className="font-mono text-white">
                  {riskBarPct}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    riskBarPct > 60 ? 'bg-rose-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${riskBarPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live physical status line */}
      <div
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${
          aligned
            ? 'border-emerald-300 bg-emerald-100/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
            : 'border-rose-300 bg-rose-100/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
        }`}
      >
        {statusLine}
      </div>
    </figure>
  );
}
