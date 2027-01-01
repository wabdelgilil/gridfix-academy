import { useId, useState } from 'react';

interface Iso55000LineOfSightVisualProps {
  lang?: 'ar' | 'en';
}

type BreakMode = 'aligned' | 'policy' | 'samp' | 'amp';

interface StageNode {
  key: 'goals' | 'policy' | 'samp' | 'amp' | 'wo';
  labelAr: string;
  labelEn: string;
  subAr: string;
  subEn: string;
  cx: number;
  color: string;
}

const STAGES: StageNode[] = [
  {
    key: 'goals',
    labelAr: 'أهداف مجلس الإدارة',
    labelEn: 'Boardroom Goals',
    subAr: 'ربحية • نمو • سلامة',
    subEn: 'Profit • Growth • Safety',
    cx: 95,
    color: '#0f172a',
  },
  {
    key: 'policy',
    labelAr: 'سياسة الأصول',
    labelEn: 'Asset Policy',
    subAr: 'المبادئ الحاكمة',
    subEn: 'Governing Principles',
    cx: 252,
    color: '#0369a1',
  },
  {
    key: 'samp',
    labelAr: 'خطة SAMP',
    labelEn: 'SAMP',
    subAr: 'استراتيجية ISO 55000',
    subEn: 'ISO 55000 Strategy',
    cx: 410,
    color: '#059669',
  },
  {
    key: 'amp',
    labelAr: 'خطة إدارة الأصول',
    labelEn: 'Asset Mgmt Plan',
    subAr: 'الموازنات والتكتيكات',
    subEn: 'Budgets & Tactics',
    cx: 568,
    color: '#d97706',
  },
  {
    key: 'wo',
    labelAr: 'أوامر الشغل بالموقع',
    labelEn: 'Shop-Floor WOs',
    subAr: 'تنفيذ الفني اليومي',
    subEn: 'Daily Execution',
    cx: 725,
    color: '#7c3aed',
  },
];

export default function Iso55000LineOfSightVisual({
  lang = 'ar',
}: Iso55000LineOfSightVisualProps) {
  const isAr = lang === 'ar';
  const [mode, setMode] = useState<BreakMode>('aligned');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const brokenIdx =
    mode === 'aligned' ? -1 : STAGES.findIndex((s) => s.key === mode);
  const beamEndX = brokenIdx === -1 ? 725 : STAGES[brokenIdx].cx;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'منظار خط الرؤية في ISO 55000 — الخيط الذهبي بين المجلس والورشة'
            : 'ISO 55000 Line of Sight — The Optical Alignment Beam'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          ISO 55001 §6.2
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 278"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'شعاع بصري يصل أهداف مجلس الإدارة بأوامر الشغل اليومية عبر SAMP'
              : 'Optical alignment beam linking boardroom goals through SAMP to shop-floor work orders'
          }
        >
          <defs>
            <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#fde047" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id={`${uid}-scatter`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Background drafting grid */}
          <rect x="0" y="0" width="820" height="278" fill="#faf7f0" />
          {[60, 120, 180, 240].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="820"
              y2={y}
              stroke="#e7e5e4"
              strokeWidth="1"
            />
          ))}

          {/* Optical guide rail */}
          <line
            x1="75"
            y1="128"
            x2="745"
            y2="128"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* Active alignment beam up to break point */}
          <polygon
            points={`95,112 ${beamEndX},118 ${beamEndX},138 95,144`}
            fill={`url(#${uid}-beam)`}
            className="transition-all duration-500 motion-reduce:transition-none"
          />
          <line
            x1="95"
            y1="128"
            x2={beamEndX}
            y2="128"
            stroke="#d97706"
            strokeWidth="3.5"
            className="transition-all duration-500 motion-reduce:transition-none"
          />

          {/* Refracted wasted-budget beam when broken */}
          {brokenIdx !== -1 && (
            <g>
              <polygon
                points={`${beamEndX},122 ${beamEndX + 195},34 ${beamEndX + 210},76 ${beamEndX},134`}
                fill={`url(#${uid}-scatter)`}
              />
              <line
                x1={beamEndX}
                y1="128"
                x2={beamEndX + 195}
                y2="52"
                stroke="#e11d48"
                strokeWidth="2.5"
                strokeDasharray="6 5"
              />
              <g transform={`translate(${Math.min(beamEndX + 145, 650)}, 24)`}>
                <rect
                  width="142"
                  height="36"
                  rx="18"
                  fill="#ffe4e6"
                  stroke="#e11d48"
                  strokeWidth="1.5"
                />
                <text
                  x="71"
                  y="22"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#9f1239"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? 'ميزانية مهدرة!' : 'Wasted Budget!'}
                </text>
              </g>
            </g>
          )}

          {/* Telescope source housing at boardroom */}
          <g transform="translate(26, 102)">
            <rect width="46" height="52" rx="8" fill="#0f172a" />
            <circle
              cx="46"
              cy="26"
              r="10"
              fill="#fde047"
              stroke="#b45309"
              strokeWidth="2.5"
            />
          </g>

          {/* Lenses along the optical path */}
          {STAGES.map((stage, idx) => {
            const isBroken = idx === brokenIdx;
            const isAfterBreak = brokenIdx !== -1 && idx > brokenIdx;
            const tilt = isBroken ? -26 : 0;
            const shiftY = isBroken ? 22 : 0;

            return (
              <g
                key={stage.key}
                transform={`translate(${stage.cx}, ${128 + shiftY}) rotate(${tilt})`}
                className="transition-all duration-500 motion-reduce:transition-none"
                opacity={isAfterBreak ? 0.42 : 1}
              >
                {/* Lens stand */}
                <line
                  x1="0"
                  y1="42"
                  x2="0"
                  y2="66"
                  stroke="#64748b"
                  strokeWidth="3"
                />
                <line
                  x1="-18"
                  y1="66"
                  x2="18"
                  y2="66"
                  stroke="#475569"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Optical lens glass */}
                <ellipse
                  cx="0"
                  cy="0"
                  rx="16"
                  ry="44"
                  fill={isBroken ? '#ffe4e6' : '#e0f2fe'}
                  stroke={isBroken ? '#e11d48' : stage.color}
                  strokeWidth="4"
                />
                <ellipse
                  cx="-4"
                  cy="-12"
                  rx="3.5"
                  ry="16"
                  fill="#ffffff"
                  opacity="0.7"
                />

                {/* Step number badge on top */}
                <circle
                  cx="0"
                  cy="-54"
                  r="13"
                  fill={isBroken ? '#e11d48' : stage.color}
                />
                <text
                  x="0"
                  y="-50"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="900"
                  fill="#ffffff"
                  fontFamily="ui-monospace, monospace"
                >
                  {isBroken ? '×' : idx + 1}
                </text>
              </g>
            );
          })}

          {/* Crisp labels beneath stands (outside rotation!) */}
          {STAGES.map((stage, idx) => {
            const isBroken = idx === brokenIdx;
            const isAfterBreak = brokenIdx !== -1 && idx > brokenIdx;
            return (
              <g key={`lbl-${stage.key}`} opacity={isAfterBreak ? 0.48 : 1}>
                <text
                  x={stage.cx}
                  y="228"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill={isBroken ? '#be123c' : '#0f172a'}
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? stage.labelAr : stage.labelEn}
                </text>
                <text
                  x={stage.cx}
                  y="246"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="#475569"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? stage.subAr : stage.subEn}
                </text>
              </g>
            );
          })}

          {/* Target hit indicator at shop floor */}
          {mode === 'aligned' && (
            <g transform="translate(766, 128)">
              <circle
                r="18"
                fill="#dcfce7"
                stroke="#059669"
                strokeWidth="2.5"
              />
              <path
                d="M -7 0 L -2 5 L 8 -6"
                fill="none"
                stroke="#047857"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </svg>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-300/80 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            {(
              [
                ['aligned', isAr ? 'مسار متّسق' : 'Aligned Beam'],
                ['policy', isAr ? 'كسر السياسة' : 'Drop Policy'],
                ['samp', isAr ? 'غياب SAMP' : 'Drop SAMP'],
                ['amp', isAr ? 'انفصال الخطة' : 'Drop AMP'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`rounded-lg border px-3 py-1.5 transition-colors motion-reduce:transition-none ${
                  mode === key
                    ? key === 'aligned'
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-rose-600 bg-rose-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {mode === 'aligned'
              ? isAr
                ? 'كل أمر شغل في الورشة يخدم هدفاً مالياً واضحاً لمجلس الإدارة.'
                : 'Every shop-floor work order traces directly back to a boardroom objective.'
              : mode === 'policy'
                ? isAr
                  ? 'بدون سياسة أصول، تتضارب أولويات المشتريات مع التشغيل والصيانة.'
                  : 'Without an asset policy, procurement, operations, and maintenance pull apart.'
                : mode === 'samp'
                  ? isAr
                    ? 'غياب SAMP يقطع الجسر الاستراتيجي فيعمل المصنع بردود فعل منفصلة.'
                    : 'Dropping the SAMP breaks the strategic bridge into isolated firefighting.'
                  : isAr
                    ? 'بدون خطة إدارة أصول مموّلة، تتحول الأهداف العليا إلى شعارات على الجدران.'
                    : 'Without funded AMPs, executive goals stay trapped as wall posters.'}
          </p>
        </div>
      </div>
    </figure>
  );
}
