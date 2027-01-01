import { useId, useState } from 'react';

interface FmeaActionPriorityVisualProps {
  lang?: 'ar' | 'en';
}

type ActionPriority = 'H' | 'M' | 'L';
type DTier = 'good' | 'mid' | 'poor';

const D_TIERS: Record<
  DTier,
  { rep: number; labelAr: string; labelEn: string }
> = {
  good: {
    rep: 2,
    labelAr: 'كشف ممتاز (D = 1–3)',
    labelEn: 'Strong Detection (D = 1–3)',
  },
  mid: {
    rep: 5,
    labelAr: 'كشف متوسط (D = 4–6)',
    labelEn: 'Moderate Detection (D = 4–6)',
  },
  poor: {
    rep: 8,
    labelAr: 'كشف ضعيف (D = 7–10)',
    labelEn: 'Weak Detection (D = 7–10)',
  },
};

const S_BANDS = [
  {
    val: 10,
    label: 'S = 9–10',
    descAr: 'سلامة / كارثي',
    descEn: 'Safety / Fatal',
  },
  { val: 8, label: 'S = 7–8', descAr: 'توقف رئيسي', descEn: 'Major Halt' },
  { val: 5, label: 'S = 4–6', descAr: 'توقف جزئي', descEn: 'Partial Loss' },
  { val: 2, label: 'S = 1–3', descAr: 'أثر بسيط', descEn: 'Minor Effect' },
];

const O_BANDS = [
  { val: 2, label: 'O = 1–3', descAr: 'نادر', descEn: 'Low' },
  { val: 5, label: 'O = 4–5', descAr: 'متوسط', descEn: 'Moderate' },
  { val: 7, label: 'O = 6–7', descAr: 'مرتفع', descEn: 'High' },
  { val: 9, label: 'O = 8–10', descAr: 'متكرر جداً', descEn: 'Very High' },
];

/**
 * Simplified AIAG-VDA (2019) Action Priority matrix.
 */
function computeAP(s: number, o: number, d: number): ActionPriority {
  if (s >= 9) {
    if (o >= 4 || (o >= 2 && d >= 5)) return 'H';
    if (o >= 2 && d >= 2) return 'H';
    return d >= 5 ? 'M' : 'L';
  }
  if (s >= 7) {
    if (o >= 6) return 'H';
    if (o >= 4 && d >= 5) return 'H';
    if (o >= 4 || d >= 7) return 'M';
    return o >= 2 && d >= 5 ? 'M' : 'L';
  }
  if (s >= 4) {
    if (o >= 8) return 'H';
    if (o >= 6 && d >= 5) return 'M';
    if (o >= 4 && d >= 7) return 'M';
    return 'L';
  }
  return o >= 8 && d >= 7 ? 'M' : 'L';
}

const AP_STYLE: Record<ActionPriority, string> = {
  H: 'bg-rose-100 text-rose-900 border-rose-400 hover:bg-rose-200/80 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-700',
  M: 'bg-amber-100 text-amber-900 border-amber-400 hover:bg-amber-200/80 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700',
  L: 'bg-emerald-100 text-emerald-900 border-emerald-400 hover:bg-emerald-200/80 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700',
};

export default function FmeaActionPriorityVisual({
  lang = 'ar',
}: FmeaActionPriorityVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [dTier, setDTier] = useState<DTier>('good');
  const [selS, setSelS] = useState(10);
  const [selO, setSelO] = useState(2);

  const dVal = D_TIERS[dTier].rep;
  const selAP = computeAP(selS, selO, dVal);
  const selRpn = selS * selO * dVal;
  const gateDropped = selS >= 9;

  const rpnPct = Math.min(100, Math.max(4, (selRpn / 1000) * 100));
  const gateStripeId = `${uid}-gate-stripe`;
  const gridId = `${uid}-fmea-grid`;

  const verdictColor =
    selAP === 'H' ? '#dc2626' : selAP === 'M' ? '#d97706' : '#059669';
  const verdictBg =
    selAP === 'H' ? '#991b1b' : selAP === 'M' ? '#92400e' : '#065f46';

  const verdictAr =
    selAP === 'H'
      ? 'إجراء هندسي إلزامي فوراً أو مبرر معتمد من الإدارة العليا.'
      : selAP === 'M'
        ? 'يوصى بشدة بجدولة إجراء وقائي أو توثيق سبب الإبقاء على الضوابط الحالية.'
        : 'خطر مقبول ضمن المراقبة الروتينية وتسجيل القراءات في CMMS.';

  const verdictEn =
    selAP === 'H'
      ? 'Mandatory immediate engineering action or executive-approved justification.'
      : selAP === 'M'
        ? 'Strongly recommended preventive action or documented rationale for current controls.'
        : 'Acceptable residual risk under routine CMMS monitoring.';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: استكشاف مصفوفة أولوية الإجراء الحديثة AIAG-VDA (H / M / L) ومقارنتها برقم RPN التقليدي.'
          : 'Learning objective: Explore the modern AIAG-VDA Action Priority (H / M / L) matrix and compare it directly against raw RPN.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Traffic-Gate / Override Balance SVG */}
        <div className="overflow-hidden rounded-xl border border-slate-300 bg-[#F7F5F0] dark:border-slate-700 dark:bg-slate-950/60">
          <svg
            viewBox="0 0 640 128"
            className="block h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? `بوابة التجاوز: S=${selS} × O=${selO} × D=${dVal} = RPN ${selRpn}، والأولوية النهائية AP = ${selAP}`
                : `Override stop-gate: S=${selS} × O=${selO} × D=${dVal} = RPN ${selRpn}, locked Action Priority AP = ${selAP}`
            }
          >
            <defs>
              <pattern
                id={gridId}
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 16 0 L 0 0 0 16"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="0.5"
                  opacity="0.45"
                />
              </pattern>

              <pattern
                id={gateStripeId}
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="8" height="16" fill="#dc2626" />
                <rect x="8" width="8" height="16" fill="#fef2f2" />
              </pattern>
            </defs>

            <rect width="640" height="128" fill={`url(#${gridId})`} />

            {/* Left card: RPN equation illusion */}
            <rect
              x="16"
              y="18"
              width="216"
              height="92"
              rx="10"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.4"
            />
            <text
              x="124"
              y="36"
              textAnchor="middle"
              fill="#475569"
              fontSize="9.5"
              fontWeight="700"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'وهم رقم RPN المنخفض' : 'RAW RPN ILLUSION'}
            </text>
            <text
              x="124"
              y="59"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="12"
              fontWeight="800"
              fontFamily="monospace"
            >
              S={selS} × O={selO} × D={dVal}
            </text>
            <text
              x="124"
              y="77"
              textAnchor="middle"
              fill={selRpn <= 80 ? '#059669' : '#d97706'}
              fontSize="13.5"
              fontWeight="900"
              fontFamily="monospace"
            >
              = RPN {selRpn} {selRpn <= 80 ? '(LOW?)' : ''}
            </text>
            {/* Mini RPN bar */}
            <rect x="34" y="88" width="180" height="8" rx="4" fill="#e2e8f0" />
            <rect
              x="34"
              y="88"
              width={(180 * rpnPct) / 100}
              height="8"
              rx="4"
              fill={selRpn <= 80 ? '#10b981' : '#f59e0b'}
            />

            {/* Connecting rail behind gate */}
            <line
              x1="232"
              y1="74"
              x2="424"
              y2="74"
              stroke={gateDropped ? '#fca5a5' : '#86efac'}
              strokeWidth="4"
              strokeDasharray="6 4"
            />

            {/* Center: Override Traffic-Gate post & arm */}
            <rect
              x="252"
              y="48"
              width="16"
              height="62"
              rx="3"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <rect x="246" y="104" width="28" height="8" rx="2" fill="#1e293b" />

            {/* Animated barrier arm: horizontal locked down when S >= 9, raised up when S < 9 */}
            <g
              style={{
                transformOrigin: '260px 60px',
                transformBox: 'view-box',
                transform: gateDropped ? 'rotate(0deg)' : 'rotate(-42deg)',
                transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="motion-reduce:transition-none"
            >
              <rect
                x="258"
                y="54"
                width="142"
                height="12"
                rx="4"
                fill={`url(#${gateStripeId})`}
                stroke="#7f1d1d"
                strokeWidth="1.2"
              />
            </g>

            {/* Gate pivot hub */}
            <circle
              cx="260"
              cy="60"
              r="9"
              fill={gateDropped ? '#dc2626' : '#059669'}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <circle cx="260" cy="60" r="3" fill="#ffffff" />

            {/* Override badge above gate */}
            <rect
              x="278"
              y="18"
              width="124"
              height="26"
              rx="13"
              fill={gateDropped ? '#991b1b' : '#065f46'}
            />
            <text
              x="340"
              y="34.5"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9.5"
              fontWeight="800"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {gateDropped
                ? isAr
                  ? 'حاجز تجاوز S = 9–10'
                  : 'S=9–10 STOP-GATE'
                : isAr
                  ? 'بوابة التجاوز مفتوحة'
                  : 'GATE OPEN (S < 9)'}
            </text>

            {/* Caption below gate */}
            <text
              x="340"
              y="98"
              textAnchor="middle"
              fill={gateDropped ? '#991b1b' : '#065f46'}
              fontSize="9"
              fontWeight="700"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {gateDropped
                ? isAr
                  ? 'يلغي رقم RPN فوراً'
                  : 'Overrides raw RPN'
                : isAr
                  ? 'تُطبّق مصفوفة AP العادية'
                  : 'Standard AP rule'}
            </text>

            {/* Right card: Locked Action Priority verdict */}
            <rect
              x="424"
              y="18"
              width="200"
              height="92"
              rx="10"
              fill={verdictBg}
              stroke={verdictColor}
              strokeWidth="2"
            />
            <text
              x="524"
              y="38"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="9.5"
              fontWeight="700"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'أولوية الإجراء الملزمة' : 'LOCKED ACTION PRIORITY'}
            </text>
            <text
              x="524"
              y="72"
              textAnchor="middle"
              fill="#fef08a"
              fontSize="26"
              fontWeight="900"
              fontFamily="monospace"
            >
              AP = {selAP}
            </text>
            <text
              x="524"
              y="94"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="10"
              fontWeight="700"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {selAP === 'H'
                ? isAr
                  ? 'أولوية قصوى (High)'
                  : 'High Priority'
                : selAP === 'M'
                  ? isAr
                    ? 'أولوية متوسطة (Medium)'
                    : 'Medium Priority'
                  : isAr
                    ? 'أولوية منخفضة (Low)'
                    : 'Low Priority'}
            </text>
          </svg>
        </div>

        {/* Detection tier selector */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {isAr ? 'مستوى الكشف (Detection):' : 'Detection Tier:'}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(D_TIERS) as DTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setDTier(tier)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                  dTier === tier
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {isAr ? D_TIERS[tier].labelAr : D_TIERS[tier].labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
          {/* Interactive S x O Heatmap with simplified headers */}
          <div className="overflow-x-auto rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
            <table className="w-full min-w-[380px] border-separate border-spacing-1.5 text-center text-xs">
              <thead>
                <tr>
                  <th
                    dir="ltr"
                    className="p-1 text-center text-[11px] font-bold text-slate-700 dark:text-slate-300"
                  >
                    S \ O
                  </th>
                  {O_BANDS.map((o) => (
                    <th
                      key={o.val}
                      className="rounded bg-slate-200/80 px-2 py-1.5 text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <div dir="ltr" className="font-mono">
                        {o.label}
                      </div>
                      <div className="text-[10px] font-medium opacity-85">
                        {isAr ? o.descAr : o.descEn}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {S_BANDS.map((s) => (
                  <tr key={s.val}>
                    <th className="rounded bg-slate-200/80 px-2 py-2 text-start text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      <div dir="ltr" className="font-mono">
                        {s.label}
                      </div>
                      <div className="text-[10px] font-medium opacity-85">
                        {isAr ? s.descAr : s.descEn}
                      </div>
                    </th>
                    {O_BANDS.map((o) => {
                      const ap = computeAP(s.val, o.val, dVal);
                      const cellRpn = s.val * o.val * dVal;
                      const isSelected = selS === s.val && selO === o.val;
                      return (
                        <td key={o.val}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelS(s.val);
                              setSelO(o.val);
                            }}
                            className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-md border px-2 py-2 transition motion-reduce:transition-none ${AP_STYLE[ap]} ${
                              isSelected
                                ? 'ring-2 ring-slate-900 ring-offset-1 dark:ring-white dark:ring-offset-slate-900'
                                : ''
                            }`}
                          >
                            <span className="font-mono text-sm font-extrabold">
                              {ap}
                            </span>
                            <span
                              dir="ltr"
                              className="font-mono text-[10px] opacity-85"
                            >
                              RPN {cellRpn}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right compact KPI + decision card */}
          <div className="space-y-3 lg:col-span-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#0f172a] p-3 text-center text-white">
                <div className="text-[10px] font-semibold text-slate-300">
                  {isAr ? 'أولوية AP' : 'AP VERDICT'}
                </div>
                <div
                  dir="ltr"
                  className={`mt-0.5 font-mono text-xl font-extrabold ${
                    selAP === 'H'
                      ? 'text-rose-400'
                      : selAP === 'M'
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                  }`}
                >
                  {selAP === 'H' ? 'HIGH' : selAP === 'M' ? 'MEDIUM' : 'LOW'}
                </div>
              </div>
              <div className="rounded-lg bg-[#0f172a] p-3 text-center text-white">
                <div className="text-[10px] font-semibold text-slate-300">
                  {isAr ? 'رقم RPN' : 'RAW RPN'}
                </div>
                <div
                  dir="ltr"
                  className="mt-0.5 font-mono text-xl font-extrabold text-white"
                >
                  {selRpn}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-300 bg-white p-4 text-sm leading-relaxed shadow-sm dark:border-slate-700 dark:bg-slate-800/85">
              <div
                dir="ltr"
                className="mb-1.5 font-mono text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                S = {selS} • O = {selO} • D = {dVal}
              </div>
              <p className="!m-0 text-xs leading-relaxed text-slate-800 dark:text-slate-200 sm:text-sm">
                {isAr ? verdictAr : verdictEn}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="border-t border-slate-300 bg-[#E6E2D8]/80 px-5 py-2.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
        {isAr
          ? 'لاحظ صف S = 9–10: يبقى AP = H في معظم الحالات حتى مع انخفاض رقم RPN — وهذا ما يمنع فخ الحدود الرقمية العشوائية.'
          : 'Notice row S = 9–10: AP stays High across nearly every cell even when RPN drops — eliminating arbitrary numerical cutoff traps.'}
      </div>
    </figure>
  );
}
