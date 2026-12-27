import { useId, useState } from 'react';

interface CriticalityPlantVisualProps {
  lang?: 'ar' | 'en';
}

export default function CriticalityPlantVisual({
  lang = 'ar',
}: CriticalityPlantVisualProps) {
  const [hasStandby, setHasStandby] = useState(false);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const pidGridId = `${uid}-pid-grid`;

  const liveStatus = isAr
    ? hasStandby
      ? 'الوضع الآن: خط البسترة HX-201 محمي بمسارين متوازيين (P-101A + P-101B) — عطل مضخة واحدة لا يوقف الإنتاج فتنزل الفئة إلى B.'
      : 'الوضع الآن: المضخة P-101A تعمل بمفردها (SPOF) بلا مسار احتياطي — أي عطل فيها يوقف المبادل الحراري HX-201 فوراً فتبقى فئة A.'
    : hasStandby
      ? 'Live state: Pasteurization line HX-201 is protected by two parallel paths (P-101A + P-101B) — a single pump failure never stops output, dropping the tier to B.'
      : 'Live state: Pump P-101A runs solo (SPOF) with zero backup — any trip halts heat exchanger HX-201 immediately, keeping it Tier A.';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: إثبات أن الحرجية صفة سياق التشغيل على مخطط P&ID وليست صفة المعدن أو فاتورة الشراء.'
          : 'Learning objective: Show on a real P&ID that criticality belongs to operating context, never to steel or purchase price.'}
      </div>

      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 bg-[#E9E6DD] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/50">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            {isAr
              ? 'خط البسترة الحرج (HX-201) — نفس المضخة، سياق مختلف'
              : 'Critical Pasteurization Line (HX-201) — Same Pump, Different Context'}
          </h4>
        </div>

        <div className="flex rounded-lg border border-slate-300 bg-white/80 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-950/60">
          <button
            type="button"
            onClick={() => setHasStandby(false)}
            className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors ${
              !hasStandby
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {isAr ? 'بدون بديل (SPOF)' : 'No Standby (SPOF)'}
          </button>
          <button
            type="button"
            onClick={() => setHasStandby(true)}
            className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors ${
              hasStandby
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {isAr ? 'مع بديل مركب (1+1)' : 'Installed Standby (1+1)'}
          </button>
        </div>
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-12">
        {/* P&ID Schematic on warm drafting sheet */}
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-4 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
          <div
            className="mb-2 flex items-center justify-between font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            dir="ltr"
          >
            <span>P&amp;ID // LINE-PST-04</span>
            <span
              className={
                hasStandby
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }
            >
              {hasStandby ? 'MODE: 1+1 REDUNDANT' : 'MODE: SINGLE POINT'}
            </span>
          </div>

          <svg
            viewBox="0 0 560 220"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label="Pasteurization Line P&ID Schematic"
          >
            <defs>
              <pattern
                id={pidGridId}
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
            <rect width="560" height="220" fill={`url(#${pidGridId})`} rx="6" />

            {/* Tank */}
            <rect
              x="20"
              y="72"
              width="64"
              height="80"
              rx="6"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <rect
              x="24"
              y="102"
              width="56"
              height="46"
              rx="3"
              fill="#0284c7"
              opacity="0.7"
            />
            <text
              x="52"
              y="94"
              fill="#f8fafc"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
              textAnchor="middle"
            >
              TK-101
            </text>

            {/* Main pipe from tank */}
            <line
              x1="84"
              y1="112"
              x2="155"
              y2="112"
              stroke="#0284c7"
              strokeWidth="4"
            />

            {/* Branch A (Top / Main) */}
            <path
              d="M 155 112 L 155 62 L 245 62"
              fill="none"
              stroke={hasStandby ? '#0284c7' : '#dc2626'}
              strokeWidth="4"
            />
            <circle
              cx="280"
              cy="62"
              r="24"
              fill="#ffffff"
              stroke={hasStandby ? '#0284c7' : '#dc2626'}
              strokeWidth="3"
            />
            <polygon
              points="272,50 296,62 272,74"
              fill={hasStandby ? '#0284c7' : '#dc2626'}
            />
            <text
              x="280"
              y="28"
              fill="#1e293b"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
              textAnchor="middle"
            >
              P-101A (ACTIVE)
            </text>
            <path
              d="M 304 62 L 405 62 L 405 112"
              fill="none"
              stroke={hasStandby ? '#0284c7' : '#dc2626'}
              strokeWidth="4"
            />

            {/* Branch B (Standby) */}
            <path
              d="M 155 112 L 155 164 L 245 164"
              fill="none"
              stroke={hasStandby ? '#059669' : '#94a3b8'}
              strokeWidth={hasStandby ? '4' : '2'}
              strokeDasharray={hasStandby ? undefined : '6 5'}
            />
            <circle
              cx="280"
              cy="164"
              r="24"
              fill="#ffffff"
              stroke={hasStandby ? '#059669' : '#94a3b8'}
              strokeWidth={hasStandby ? '3' : '1.5'}
              strokeDasharray={hasStandby ? undefined : '5 4'}
            />
            {hasStandby ? (
              <>
                <polygon points="272,152 296,164 272,176" fill="#059669" />
                <text
                  x="280"
                  y="204"
                  fill="#047857"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  P-101B (STANDBY READY)
                </text>
              </>
            ) : (
              <text
                x="280"
                y="168"
                fill="#64748b"
                fontSize="10"
                fontFamily="monospace"
                textAnchor="middle"
              >
                NO BACKUP
              </text>
            )}
            <path
              d="M 304 164 L 405 164 L 405 112"
              fill="none"
              stroke={hasStandby ? '#059669' : '#94a3b8'}
              strokeWidth={hasStandby ? '4' : '2'}
              strokeDasharray={hasStandby ? undefined : '6 5'}
            />

            {/* Heat Exchanger */}
            <line
              x1="405"
              y1="112"
              x2="455"
              y2="112"
              stroke="#0284c7"
              strokeWidth="4"
            />
            <rect
              x="455"
              y="74"
              width="84"
              height="76"
              rx="6"
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <path
              d="M 467 96 L 527 96 L 467 112 L 527 112 L 467 128 L 527 128"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.4"
            />
            <text
              x="497"
              y="168"
              fill="#334155"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
              textAnchor="middle"
            >
              HX-201 LINE
            </text>
          </svg>
        </div>

        {/* Compact matte telemetry readout */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-700 bg-[#111317] p-4 text-slate-100 lg:col-span-5">
          <div>
            <div className="font-mono text-xs text-slate-400">
              {isAr ? 'التصنيف الناتج للمضخة P-101A' : 'RESULTING TIER'}
            </div>
            <div className="mt-2 flex items-center gap-3">
              <span
                className={`rounded-md border px-3 py-1 font-mono text-lg font-extrabold ${
                  hasStandby
                    ? 'border-amber-500/40 bg-amber-500/20 text-amber-300'
                    : 'border-rose-500/40 bg-rose-500/20 text-rose-300'
                }`}
              >
                {hasStandby ? 'TIER B' : 'TIER A'}
              </span>
              <span className="text-sm font-semibold text-slate-200">
                {hasStandby
                  ? isAr
                    ? 'أصل أساسي ببديل'
                    : 'Essential with Standby'
                  : isAr
                    ? 'نقطة فشل مفردة'
                    : 'Single Point of Failure'}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-slate-800 pt-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">
                {isAr ? 'تكتيك الصيانة:' : 'Maintenance Tactic:'}
              </span>
              <span className="font-semibold text-white">
                {hasStandby
                  ? isAr
                    ? 'PM دوري + فحص شهري'
                    : 'Periodic PM + Route'
                  : isAr
                    ? 'CBM مستمر'
                    : 'Online CBM'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">
                {isAr ? 'سياسة المخزون:' : 'Spares Policy:'}
              </span>
              <span className="font-semibold text-white">
                {hasStandby
                  ? isAr
                    ? 'مخزون قياسي (Min/Max)'
                    : 'Standard Min/Max'
                  : isAr
                    ? 'قطع تأمينية (Insurance)'
                    : 'Insurance Spares'}
              </span>
            </div>
          </div>

          <div className="rounded-md border border-slate-800 bg-slate-900/90 p-3 text-xs leading-relaxed text-slate-300">
            {isAr
              ? 'القاعدة: الحرجية تُقاس بعواقب التوقف الفعلي على الخط، لا بمواصفات المعدة الفردية.'
              : 'Rule: Criticality is measured by line-stoppage consequence, never by standalone nameplate specs.'}
          </div>
        </div>
      </div>

      {/* Live physical status line */}
      <div
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${
          hasStandby
            ? 'border-emerald-300 bg-emerald-100/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
            : 'border-rose-300 bg-rose-100/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
        }`}
      >
        {liveStatus}
      </div>
    </figure>
  );
}
