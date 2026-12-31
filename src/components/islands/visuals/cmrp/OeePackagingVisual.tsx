import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface OeePackagingVisualProps {
  lang?: 'ar' | 'en';
}

interface LossPin {
  num: number;
  x: number;
  y: number;
  factor: 'availability' | 'performance' | 'quality';
  titleAr: string;
  titleEn: string;
  baselineAr: string;
  baselineEn: string;
  smedAr: string;
  smedEn: string;
}

const LOSS_PINS: LossPin[] = [
  {
    num: 1,
    x: 112,
    y: 66,
    factor: 'availability',
    titleAr: 'الأعطال المفاجئة (المحرك)',
    titleEn: 'Breakdowns (Drive Motor)',
    baselineAr: 'توقف 35 دقيقة/وردية بسبب تآكل المحمل',
    baselineEn: '35 min/shift unplanned bearing trip',
    smedAr: 'مراقبة اهتزاز CBM تمنع العطل المفاجئ',
    smedEn: 'CBM vibration prevents sudden trip',
  },
  {
    num: 2,
    x: 245,
    y: 72,
    factor: 'availability',
    titleAr: 'أزمنة الضبط والتبديل',
    titleEn: 'Setup & Changeover',
    baselineAr: '55 دقيقة لتبديل أدلة الكرتون يدوياً',
    baselineEn: '55 min manual guide changeover',
    smedAr: 'تقنية SMED تخفض التبديل لأقل من 10 دقائق',
    smedEn: 'SMED cuts changeover under 10 min',
  },
  {
    num: 3,
    x: 378,
    y: 96,
    factor: 'performance',
    titleAr: 'التوقفات الدقيقة والانحشار',
    titleEn: 'Idling & Minor Stops',
    baselineAr: 'انحشار كرتون 20 ثانية غير مسجل في الدفتر',
    baselineEn: 'Unlogged 20-sec carton jams at sensor',
    smedAr: 'حساس آلي + ضبط دليل الانزلاق يمنع الانحشار',
    smedEn: 'Auto-log sensor + guide rail fix',
  },
  {
    num: 4,
    x: 495,
    y: 122,
    factor: 'performance',
    titleAr: 'انخفاض سرعة السير',
    titleEn: 'Reduced Speed',
    baselineAr: 'تشغيل عند 1.67 بدل 2.0 قطعة/دقيقة',
    baselineEn: 'Running 1.67 vs 2.0 parts/min ideal',
    smedAr: 'استعادة السرعة التصميمية الكاملة بثقة',
    smedEn: 'Full design speed restored safely',
  },
  {
    num: 5,
    x: 605,
    y: 80,
    factor: 'quality',
    titleAr: 'خردة بدء التشغيل والإحماء',
    titleEn: 'Startup / Warm-up Rejects',
    baselineAr: '18 كرتونة مرفوضة حتى استقرار الحرارة',
    baselineEn: '18 cartons scrapped before heat stabilizes',
    smedAr: 'ضبط حراري قياسي يقلص الخردة لـ 2 فقط',
    smedEn: 'Standardized thermal curve cuts scrap to 2',
  },
  {
    num: 6,
    x: 702,
    y: 185,
    factor: 'quality',
    titleAr: 'عيوب الإنتاج المستمرة',
    titleEn: 'Production Defects',
    baselineAr: '12 كرتونة معيبة بسبب فك لحام متآكل',
    baselineEn: '12 rejects from worn sealing jaw',
    smedAr: 'فحص وقائي للفك وموازنة الضغط (جودة 99.5%)',
    smedEn: 'Preventive jaw inspection (99.5% quality)',
  },
];

const FACTOR_STYLES = {
  availability: {
    pinBg: '#0369a1',
    badgeClass:
      'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200',
  },
  performance: {
    pinBg: '#b45309',
    badgeClass:
      'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200',
  },
  quality: {
    pinBg: '#be123c',
    badgeClass:
      'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200',
  },
};

export default function OeePackagingVisual({
  lang = 'ar',
}: OeePackagingVisualProps) {
  const [scenario, setScenario] = useState<'current' | 'smed'>('current');
  const isAr = lang === 'ar';
  const isSmed = scenario === 'smed';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const availability = isSmed ? 90.0 : 80.0;
  const performance = isSmed ? 95.0 : 83.3;
  const quality = isSmed ? 99.5 : 95.0;
  const oee =
    (availability / 100) * (performance / 100) * (quality / 100) * 100;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
        <span className="text-xs font-bold text-slate-800 dark:text-sky-200">
          {isAr
            ? 'مقطع هندسي ثلاثي الأبعاد لخط تغليف: مواقع الخسائر الست الكبرى'
            : '3D Cutaway Packaging Line: Physical Sites of the Six Big Losses'}
        </span>

        <div className="flex rounded-lg border border-slate-400/60 bg-white/80 p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setScenario('current')}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              !isSmed
                ? 'bg-orange-600 text-white'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'الخط المرجعي (63.3%)' : 'Baseline (63.3%)'}
          </button>
          <button
            type="button"
            onClick={() => setScenario('smed')}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              isSmed
                ? 'bg-emerald-600 text-white'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'بعد SMED وCBM (85.1%)' : 'After SMED + CBM (85.1%)'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 dark:bg-slate-950/60 sm:p-5">
        {/* 3D Cutaway Packaging Line SVG */}
        <div className="overflow-x-auto rounded-lg border border-slate-300 bg-[#FAF8F4] p-2 dark:border-slate-700 dark:bg-slate-900/90">
          <svg
            viewBox="0 0 800 280"
            className="h-auto w-full min-w-[640px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقطع ثلاثي الأبعاد لخط تغليف يوضح مواقع الخسائر الست الكبرى'
                : '3D cutaway packaging line showing the Six Big Losses'
            }
          >
            <defs>
              <pattern
                id={`${uid}-grid`}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
              </pattern>
              <linearGradient
                id={`${uid}-steel`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={`${uid}-skid`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient
                id={`${uid}-belt`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient
                id={`${uid}-box`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f5d0a9" />
                <stop offset="55%" stopColor="#d99a5b" />
                <stop offset="100%" stopColor="#a4642a" />
              </linearGradient>
              <linearGradient
                id={`${uid}-heat`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor={isSmed ? '#10b981' : '#f97316'}
                  stopOpacity="0.9"
                />
                <stop
                  offset="100%"
                  stopColor={isSmed ? '#047857' : '#b91c1c'}
                  stopOpacity="0.95"
                />
              </linearGradient>
            </defs>

            {/* Engineering grid background */}
            <rect width="800" height="280" fill={`url(#${uid}-grid)`} />

            {/* Continuous steel baseplate / skid at y = 236 */}
            <polygon
              points="30,236 770,236 780,248 20,248"
              fill={`url(#${uid}-skid)`}
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <rect
              x="20"
              y="248"
              width="760"
              height="8"
              fill="#0f172a"
              opacity="0.85"
            />

            {/* Main drive motor (reused 3D RibbedMotorUnitSvg) seated flush on skid y=236 */}
            <svg
              x="30"
              y="127"
              width="165"
              height="130"
              viewBox="0 0 380 300"
              overflow="visible"
            >
              <RibbedMotorUnitSvg
                failed={!isSmed}
                label="Packaging Line Drive Motor"
                className="h-full w-full"
              />
            </svg>

            {/* Conveyor frame legs anchored tightly on skid y=236 */}
            {[206, 360, 520, 680].map((lx) => (
              <rect
                key={lx}
                x={lx}
                y="182"
                width="14"
                height="54"
                fill={`url(#${uid}-steel)`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />
            ))}

            {/* Conveyor side rail & belt */}
            <rect
              x="185"
              y="162"
              width="555"
              height="24"
              rx="4"
              fill={`url(#${uid}-belt)`}
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            {/* Drive & tail rollers with fixed view-box spin */}
            {[200, 725].map((rx) => (
              <g
                key={rx}
                className={isSmed ? 'gf-spin-fast' : 'gf-spin'}
                style={{
                  transformOrigin: `${rx}px 174px`,
                  transformBox: 'view-box',
                }}
              >
                <circle
                  cx={rx}
                  cy="174"
                  r="10"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <line
                  x1={rx - 7}
                  y1="174"
                  x2={rx + 7}
                  y2="174"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
              </g>
            ))}

            {/* Belt directional dashed motion line */}
            <line
              x1="218"
              y1="174"
              x2="708"
              y2="174"
              stroke={isSmed ? '#6ee7b7' : '#fdba74'}
              strokeWidth="2"
              strokeDasharray="10 10"
              opacity="0.7"
            />

            {/* Station A: Changeover / Mold Guide Gantry */}
            <rect
              x="212"
              y="88"
              width="74"
              height="74"
              rx="4"
              fill="none"
              stroke="#334155"
              strokeWidth="6"
            />
            <rect
              x="206"
              y="82"
              width="86"
              height="16"
              rx="3"
              fill={`url(#${uid}-steel)`}
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            {/* Setup timer light */}
            <rect
              x="222"
              y="98"
              width="54"
              height="18"
              rx="3"
              fill="#0f172a"
              stroke="#475569"
              strokeWidth="1.2"
            />
            <text
              x="249"
              y="110"
              textAnchor="middle"
              fill={isSmed ? '#6ee7b7' : '#fda4af'}
              fontSize="9.5"
              fontWeight="800"
              fontFamily="ui-monospace, monospace"
            >
              {isSmed ? '9m SMED' : '55m SET'}
            </text>

            {/* Station B: Minor Stop Sensor Bridge */}
            <rect
              x="362"
              y="112"
              width="32"
              height="50"
              rx="3"
              fill={`url(#${uid}-steel)`}
              stroke="#0f172a"
              strokeWidth="1.6"
            />
            <circle
              cx="378"
              cy="128"
              r="6"
              fill={isSmed ? '#10b981' : '#f59e0b'}
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            {/* Optical beam */}
            <line
              x1="378"
              y1="134"
              x2="378"
              y2="162"
              stroke={isSmed ? '#10b981' : '#f59e0b'}
              strokeWidth="2"
              strokeDasharray="3 3"
            />

            {/* Station C: Thermal Sealing Head */}
            <rect
              x="560"
              y="94"
              width="90"
              height="68"
              rx="5"
              fill={`url(#${uid}-steel)`}
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <rect
              x="574"
              y="110"
              width="62"
              height="24"
              rx="3"
              fill={`url(#${uid}-heat)`}
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            <text
              x="605"
              y="125"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9"
              fontWeight="800"
              fontFamily="ui-monospace, monospace"
            >
              {isSmed ? '185°C OK' : 'DRIFT!'}
            </text>
            {/* Press platen */}
            <rect
              x="582"
              y="142"
              width="46"
              height="12"
              rx="2"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="1.4"
            />

            {/* Cartons moving along belt */}
            {[
              { x: 230, tilted: false, scrap: false },
              { x: 318, tilted: !isSmed, scrap: false },
              { x: 425, tilted: false, scrap: false },
              { x: 505, tilted: false, scrap: false },
              { x: 668, tilted: false, scrap: false },
            ].map((c, idx) => (
              <g
                key={idx}
                transform={c.tilted ? `rotate(-14 ${c.x + 18} 150)` : undefined}
              >
                <rect
                  x={c.x}
                  y="130"
                  width="36"
                  height="32"
                  rx="2"
                  fill={`url(#${uid}-box)`}
                  stroke="#78350f"
                  strokeWidth="1.6"
                />
                <line
                  x1={c.x}
                  y1="141"
                  x2={c.x + 36}
                  y2="141"
                  stroke="#92400e"
                  strokeWidth="1.2"
                />
                <rect
                  x={c.x + 14}
                  y="130"
                  width="8"
                  height="11"
                  fill="#fef3c7"
                  opacity="0.7"
                />
              </g>
            ))}

            {/* Reject chute & scrap bin anchored on skid y=236 */}
            <path
              d="M 650 186 L 686 210 L 672 210 L 642 186 Z"
              fill="#64748b"
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            <rect
              x="678"
              y="206"
              width="52"
              height="30"
              rx="2"
              fill={isSmed ? '#cbd5e1' : '#fecdd3'}
              stroke={isSmed ? '#475569' : '#be123c'}
              strokeWidth="1.8"
            />
            <text
              x="704"
              y="224"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="9"
              fontWeight="800"
              fontFamily="ui-monospace, monospace"
            >
              {isSmed ? '3 SCRAP' : '30 SCRAP'}
            </text>

            {/* Good outfeed arrow */}
            <g>
              <line
                x1="744"
                y1="146"
                x2="782"
                y2="146"
                stroke="#059669"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <polygon points="782,146 772,140 772,152" fill="#059669" />
              <text
                x="763"
                y="132"
                textAnchor="middle"
                fill="#065f46"
                fontSize="10"
                fontWeight="800"
                fontFamily="ui-monospace, monospace"
              >
                {isSmed ? 'GOOD' : 'OUT'}
              </text>
            </g>

            {/* Numbered Callout Pins 1..6 (Arabic/English text sits cleanly in HTML cards below) */}
            {LOSS_PINS.map((pin) => {
              const st = FACTOR_STYLES[pin.factor];
              return (
                <g key={pin.num}>
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r="13"
                    fill={st.pinBg}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pin.x}
                    y={pin.y + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="12"
                    fontWeight="800"
                    fontFamily="ui-monospace, monospace"
                  >
                    {pin.num}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* High-Contrast #0f172a KPI Strip */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الإتاحة (A)' : 'AVAILABILITY'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-xl font-extrabold text-sky-400"
            >
              {availability.toFixed(1)}%
            </div>
            <p className="mt-0.5 text-[11px] text-slate-200">
              {isSmed
                ? isAr
                  ? '405 ÷ 450 دقيقة مخططة'
                  : '405 ÷ 450 planned min'
                : isAr
                  ? '360 ÷ 450 دقيقة مخططة'
                  : '360 ÷ 450 planned min'}
            </p>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الأداء (P)' : 'PERFORMANCE'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-xl font-extrabold text-amber-400"
            >
              {performance.toFixed(1)}%
            </div>
            <p className="mt-0.5 text-[11px] text-slate-200">
              {isSmed
                ? isAr
                  ? 'القضاء على الانحشار والبطء'
                  : 'Jams & slow speed cleared'
                : isAr
                  ? '600 ÷ 720 قطعة نظرية'
                  : '600 ÷ 720 theoretical'}
            </p>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الجودة (Q)' : 'QUALITY'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-xl font-extrabold text-rose-400"
            >
              {quality.toFixed(1)}%
            </div>
            <p className="mt-0.5 text-[11px] text-slate-200">
              {isSmed
                ? isAr
                  ? '3 فقط معيب أثناء الضبط'
                  : 'Only 3 rejects total'
                : isAr
                  ? '570 سليمة ÷ 600 منتجة'
                  : '570 good ÷ 600 total'}
            </p>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الهدف العالمي ≥ 85%' : 'WORLD-CLASS ≥ 85%'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-xl font-extrabold ${
                isSmed ? 'text-emerald-300' : 'text-orange-300'
              }`}
            >
              {oee.toFixed(1)}% OEE
            </div>
            <p className="mt-0.5 text-[11px] text-slate-200">
              {isSmed
                ? isAr
                  ? 'تجاوزت عتبة النخبة العالمية'
                  : 'World-Class threshold met'
                : isAr
                  ? 'أقل من المعيار العالمي (85%)'
                  : 'Below 85% benchmark'}
            </p>
          </div>
        </div>

        {/* Clean Responsive HTML Legend Cards for Pins 1..6 */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {LOSS_PINS.map((pin) => {
            const st = FACTOR_STYLES[pin.factor];
            return (
              <div
                key={pin.num}
                className="flex items-start gap-2.5 rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-extrabold ${st.badgeClass}`}
                >
                  {pin.num}
                </span>
                <div className="min-w-0 text-xs">
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? pin.titleAr : pin.titleEn}
                  </div>
                  <p className="mt-0.5 leading-relaxed text-slate-600 dark:text-slate-300">
                    {isSmed
                      ? isAr
                        ? pin.smedAr
                        : pin.smedEn
                      : isAr
                        ? pin.baselineAr
                        : pin.baselineEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
