import { useId, useState } from 'react';

interface RcmFfiCalculatorVisualProps {
  lang?: 'ar' | 'en';
}

export default function RcmFfiCalculatorVisual({
  lang = 'ar',
}: RcmFfiCalculatorVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';

  const [mtbfMonths, setMtbfMonths] = useState<number>(120);
  const [targetAvailPct, setTargetAvailPct] = useState<number>(99.0);
  const [faultPosPct, setFaultPosPct] = useState<number>(50); // where hidden failure occurs inside interval [0..100%]

  const targetU = Math.max(0.001, (100 - targetAvailPct) / 100);
  const rawFfi = 2 * targetU * mtbfMonths;
  const roundedDownFfi = Math.max(1, Math.floor(rawFfi));

  // Compare exact exponential vs linear approximation at roundedDownFfi
  const x = roundedDownFfi / mtbfMonths;
  const uLinear = x / 2;
  const uExact = x < 0.0001 ? x / 2 : 1 - (1 - Math.exp(-x)) / x;
  const actualAvailExactPct = (1 - uExact) * 100;

  // Exposed blind window fraction in the visual timeline
  const blindFraction = Math.max(0, Math.min(100, 100 - faultPosPct));

  // Timeline SVG geometry
  const tlLeft = 64;
  const tlRight = 568;
  const tlWidth = tlRight - tlLeft;
  const faultX = tlLeft + (faultPosPct / 100) * tlWidth;
  const faultLabelX = Math.max(115, Math.min(505, faultX));
  const gridId = `${uid}-grid`;
  const arTextStyle = {
    direction: 'rtl' as const,
    unicodeBidi: 'plaintext' as const,
  };
  const svgTextStyle = isAr ? arTextStyle : undefined;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: فهم لماذا يظهر الرقم 2 في معادلة FFI = 2 × U × MTBF بصرياً عبر الخط الزمني للعطل المخفي، ومقارنة التقريب الخطي بالمعادلة الأسية الدقيقة.'
          : 'Learning objective: Visualize why the factor of 2 appears in FFI = 2 × U × MTBF on a hidden-failure timeline and compare the linear vs. exact exponential formula.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Dual Protection Timeline SVG */}
        <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60">
          <svg
            viewBox="0 0 620 205"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'خط زمني مزدوج يوضح وقوع عطل مخفي في جهاز الحماية بين اختباري FFT الدوريين'
                : 'Dual timeline showing hidden device failure between two periodic FFT proof tests'
            }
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
            </defs>

            <rect width="620" height="205" fill={`url(#${gridId})`} rx="6" />

            {/* Title row */}
            <text
              x="24"
              y="26"
              fill="#334155"
              fontSize="10.5"
              fontFamily={isAr ? 'inherit' : 'monospace'}
              fontWeight="800"
              textAnchor={isAr ? 'end' : 'start'}
              style={svgTextStyle}
            >
              {isAr
                ? `فترة اختبار واحدة: 0 إلى ${roundedDownFfi} شهراً (FFI)`
                : `SINGLE TEST INTERVAL: 0 → FFI (${roundedDownFfi} MONTHS)`}
            </text>
            <text
              x="596"
              y="26"
              textAnchor={isAr ? 'start' : 'end'}
              fill="#0f172a"
              fontSize="10"
              fontFamily={isAr ? 'inherit' : 'monospace'}
              fontWeight="700"
              style={svgTextStyle}
            >
              {isAr ? 'متوسط التعرض = FFI ÷ 2' : 'AVERAGE EXPOSED = FFI / 2'}
            </text>

            {/* Track 1: Protective Device State */}
            <text
              x={tlLeft - 10}
              y="72"
              textAnchor={isAr ? 'start' : 'end'}
              fill="#475569"
              fontSize="9.5"
              fontFamily={isAr ? 'inherit' : 'monospace'}
              fontWeight="700"
              style={svgTextStyle}
            >
              {isAr ? 'الجهاز' : 'DEVICE'}
            </text>

            {/* Healthy segment */}
            <rect
              x={tlLeft}
              y="56"
              width={Math.max(4, faultX - tlLeft)}
              height="26"
              rx="4"
              fill="#10b981"
              stroke="#065f46"
              strokeWidth="1.2"
            />
            {/* Exposed hidden-fault segment */}
            <rect
              x={faultX}
              y="56"
              width={Math.max(4, tlRight - faultX)}
              height="26"
              rx="4"
              fill="#ef4444"
              stroke="#991b1b"
              strokeWidth="1.2"
            />

            {/* Segment labels (hide if too narrow) */}
            {faultPosPct >= 22 && (
              <text
                x={(tlLeft + faultX) / 2}
                y="73"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="9.5"
                fontFamily={isAr ? 'inherit' : 'monospace'}
                fontWeight="800"
                style={svgTextStyle}
              >
                {isAr ? 'محمي' : 'PROTECTED'}
              </text>
            )}
            {blindFraction >= 22 && (
              <text
                x={(faultX + tlRight) / 2}
                y="73"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="9.5"
                fontFamily={isAr ? 'inherit' : 'monospace'}
                fontWeight="800"
                style={svgTextStyle}
              >
                {isAr
                  ? `مكشوف (${blindFraction}%)`
                  : blindFraction >= 36
                    ? `BLIND / UNPROTECTED (${blindFraction}%)`
                    : `BLIND (${blindFraction}%)`}
              </text>
            )}

            {/* Track 2: Demand Event Risk Window */}
            <text
              x={tlLeft - 10}
              y="128"
              textAnchor={isAr ? 'start' : 'end'}
              fill="#475569"
              fontSize="9.5"
              fontFamily={isAr ? 'inherit' : 'monospace'}
              fontWeight="700"
              style={svgTextStyle}
            >
              {isAr ? 'الطلب' : 'DEMAND'}
            </text>
            <rect
              x={tlLeft}
              y="112"
              width={tlWidth}
              height="24"
              rx="4"
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="1.1"
            />
            {/* Multiple-failure zone overlay */}
            <rect
              x={faultX}
              y="112"
              width={Math.max(4, tlRight - faultX)}
              height="24"
              rx="4"
              fill="#7f1d1d"
              opacity="0.88"
            />
            {blindFraction >= 26 && (
              <text
                x={(faultX + tlRight) / 2}
                y="128"
                textAnchor="middle"
                fill="#fef2f2"
                fontSize="9.5"
                fontFamily={isAr ? 'inherit' : 'monospace'}
                fontWeight="700"
                style={svgTextStyle}
              >
                {isAr ? 'منطقة عطل مضاعف' : 'MULTIPLE FAILURE ZONE'}
              </text>
            )}
            {faultPosPct >= 26 && (
              <text
                x={(tlLeft + faultX) / 2}
                y="128"
                textAnchor="middle"
                fill="#0f172a"
                fontSize="9.5"
                fontFamily={isAr ? 'inherit' : 'monospace'}
                fontWeight="700"
                style={svgTextStyle}
              >
                {isAr ? 'آمن عند الطلب' : 'SAFE ON DEMAND'}
              </text>
            )}

            {/* Vertical Test Point markers (t=0 and t=FFI) */}
            <line
              x1={tlLeft}
              y1="44"
              x2={tlLeft}
              y2="152"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <circle cx={tlLeft} cy="156" r="5" fill="#0284c7" />
            <text
              x={tlLeft - 6}
              y="174"
              textAnchor={isAr ? 'end' : 'start'}
              fill="#0f172a"
              fontSize="9.5"
              fontFamily={isAr ? 'inherit' : 'monospace'}
              fontWeight="800"
              style={svgTextStyle}
            >
              {isAr ? 'اختبار FFT #1 (t=0)' : 'FFT #1 (t=0)'}
            </text>

            <line
              x1={tlRight}
              y1="44"
              x2={tlRight}
              y2="152"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <circle cx={tlRight} cy="156" r="5" fill="#0284c7" />
            <text
              x={tlRight + 6}
              y="174"
              textAnchor={isAr ? 'start' : 'end'}
              fill="#0f172a"
              fontSize="9.5"
              fontFamily={isAr ? 'inherit' : 'monospace'}
              fontWeight="800"
              style={svgTextStyle}
            >
              {isAr
                ? `اختبار FFT #2 (${roundedDownFfi} ش)`
                : `FFT #2 (${roundedDownFfi} mo)`}
            </text>

            {/* Hidden Failure Occurrence Marker */}
            <line
              x1={faultX}
              y1="46"
              x2={faultX}
              y2="150"
              stroke="#b91c1c"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            <polygon
              points={`${faultX - 6},42 ${faultX + 6},42 ${faultX},52`}
              fill="#dc2626"
            />
            <text
              x={faultLabelX}
              y="194"
              textAnchor="middle"
              fill="#991b1b"
              fontSize="9.5"
              fontFamily={isAr ? 'inherit' : 'monospace'}
              fontWeight="800"
              style={svgTextStyle}
            >
              {isAr
                ? `عطل مخفي (${faultPosPct}% من FFI)`
                : `HIDDEN FAULT (${faultPosPct}% OF FFI)`}
            </text>
          </svg>
        </div>

        {/* Sliders + Compact Readout */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-3 rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/80 lg:col-span-7">
            <div>
              <div className="flex justify-between text-xs font-bold">
                <span>
                  {isAr
                    ? 'متوسط عمر العطل المخفي (MTBF)'
                    : 'Hidden Failure MTBF'}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-sky-700 dark:text-sky-300"
                >
                  {mtbfMonths} mo ({(mtbfMonths / 12).toFixed(1)} yr)
                </span>
              </div>
              <input
                type="range"
                min={24}
                max={240}
                step={12}
                value={mtbfMonths}
                onChange={(e) => setMtbfMonths(Number(e.target.value))}
                className="mt-1 w-full cursor-pointer accent-sky-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold">
                <span>
                  {isAr
                    ? 'الجاهزية المطلوبة (A_req)'
                    : 'Target Availability (A_req)'}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-emerald-700 dark:text-emerald-300"
                >
                  {targetAvailPct.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={90}
                max={99.5}
                step={0.5}
                value={targetAvailPct}
                onChange={(e) => setTargetAvailPct(Number(e.target.value))}
                className="mt-1 w-full cursor-pointer accent-emerald-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold">
                <span>
                  {isAr
                    ? 'لحظة وقوع العطل داخل الفترة'
                    : 'Hidden Failure Timing in Interval'}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-rose-700 dark:text-rose-300"
                >
                  {faultPosPct}%
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={95}
                step={5}
                value={faultPosPct}
                onChange={(e) => setFaultPosPct(Number(e.target.value))}
                className="mt-1 w-full cursor-pointer accent-rose-700"
              />
              <div className="mt-0.5 text-[10.5px] text-slate-600 dark:text-slate-400">
                {isAr
                  ? 'المتوسط الإحصائي للعطل العشوائي يقع عند منتصف الفترة (50%)، ومن هنا جاءت القسمة على 2.'
                  : 'For random failures, the average fault hits at 50% of the interval — producing the factor of 2.'}
              </div>
            </div>
          </div>

          {/* Digital KPI summary box */}
          <div className="flex flex-col justify-between gap-2.5 rounded-lg border border-slate-700 bg-[#0f172a] p-4 text-slate-100 lg:col-span-5">
            <div className="font-mono text-[10px] font-bold tracking-wider text-slate-400">
              {isAr
                ? 'حساب FFI (تقريبي مقابل دقيق)'
                : 'FFI MATH: LINEAR VS EXACT'}
            </div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded border border-slate-700 bg-slate-900/90 p-2.5">
                <div className="text-[10px] text-slate-400">
                  {isAr ? 'FFI الحسابي' : 'Calculated FFI'}
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-sm font-extrabold text-amber-300"
                >
                  {rawFfi.toFixed(2)} mo
                </div>
              </div>
              <div className="rounded border border-emerald-700/70 bg-emerald-950/60 p-2.5">
                <div className="text-[10px] text-emerald-200">
                  {isAr ? 'المعتمد (تقريب للأسفل)' : 'Rounded Down'}
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-sm font-extrabold text-emerald-300"
                >
                  {roundedDownFfi} mo
                </div>
              </div>
            </div>
            <div
              dir="ltr"
              className="space-y-1 rounded border border-slate-700 bg-slate-950 p-2.5 font-mono text-[10px] text-slate-300"
            >
              <div>
                Linear U ≈ FFI / (2×MTBF) = {(uLinear * 100).toFixed(2)}%
              </div>
              <div>Exact U = 1 − (1−e⁻ˣ)/x = {(uExact * 100).toFixed(2)}%</div>
              <div className="font-bold text-sky-300">
                Actual Availability = {actualAvailExactPct.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status footer */}
      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-3 text-xs font-semibold leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
        {isAr ? (
          <>
            عند{' '}
            <span dir="ltr" className="font-mono">
              MTBF = {mtbfMonths} mo
            </span>{' '}
            وجاهزية مطلوبة{' '}
            <span dir="ltr" className="font-mono">
              {targetAvailPct.toFixed(1)}%
            </span>{' '}
            (
            <span dir="ltr" className="font-mono">
              U = {(targetU * 100).toFixed(1)}%
            </span>
            ): تعطينا المعادلة{' '}
            <span dir="ltr" className="font-mono">
              FFI = {rawFfi.toFixed(2)} mo
            </span>
            ، ونقرّب للأسفل إلى{' '}
            <span dir="ltr" className="font-mono">
              {roundedDownFfi} mo
            </span>{' '}
            لتحقيق جاهزية دقيقة قدرها{' '}
            <span dir="ltr" className="font-mono">
              {actualAvailExactPct.toFixed(2)}%
            </span>
            .
          </>
        ) : (
          <>
            At <span className="font-mono">MTBF = {mtbfMonths} mo</span> and
            target availability{' '}
            <span className="font-mono">{targetAvailPct.toFixed(1)}%</span> (
            <span className="font-mono">U = {(targetU * 100).toFixed(1)}%</span>
            ): the formula yields{' '}
            <span className="font-mono">FFI = {rawFfi.toFixed(2)} mo</span>,
            rounded down to{' '}
            <span className="font-mono">{roundedDownFfi} mo</span> for{' '}
            <span className="font-mono">{actualAvailExactPct.toFixed(2)}%</span>{' '}
            exact availability.
          </>
        )}
      </figcaption>
    </figure>
  );
}
