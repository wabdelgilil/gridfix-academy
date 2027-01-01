import { useId, useState } from 'react';

interface ExamFormulaCheatSheetVisualProps {
  lang?: 'ar' | 'en';
}

type SheetTab = 'risk' | 'reliability' | 'work' | 'cost';

interface FormulaEntry {
  name: string;
  expr: string;
  arCue: string;
  enCue: string;
}

const SHEET_TABS: {
  id: SheetTab;
  arLabel: string;
  enLabel: string;
  accent: string;
  formulas: FormulaEntry[];
  arTrap: string;
  enTrap: string;
}[] = [
  {
    id: 'risk',
    arLabel: 'المخاطر و FMEA',
    enLabel: 'Risk & FMEA',
    accent: '#e11d48',
    formulas: [
      {
        name: 'Risk Score',
        expr: 'Risk = P × C',
        arCue: 'الاحتمال × شدة الأثر (سلامة، بيئة، تشغيل، تكلفة).',
        enCue: 'Probability times consequence severity across EHS and cost.',
      },
      {
        name: 'RPN (FMEA)',
        expr: 'RPN = S × O × D',
        arCue: 'لا تعتمد على RPN وحده؛ شدة السلامة (S=9–10) تتقدم دائماً.',
        enCue: 'Never rank by RPN alone; safety severity (9–10) overrides.',
      },
      {
        name: 'FFI (Failure Finding)',
        expr: 'FFI = 2 × U × MTBF',
        arCue: 'فاصل اختبار أجهزة الحماية الخفية لتحقيق عدم إتاحة U.',
        enCue: 'Proof-test interval for hidden protective devices.',
      },
    ],
    arTrap: 'فخ الامتحان: تساوي RPN لا يعني تساوي الخطر؛ افحص شدة S أولاً.',
    enTrap: 'Exam trap: Equal RPN does not mean equal risk — inspect S first.',
  },
  {
    id: 'reliability',
    arLabel: 'الموثوقية و OEE',
    enLabel: 'Reliability & OEE',
    accent: '#0284c7',
    formulas: [
      {
        name: 'MTBF',
        expr: 'MTBF = Uptime ÷ Failures',
        arCue: 'للأصول القابلة للإصلاح؛ استخدم ساعات التشغيل لا التقويم.',
        enCue: 'Repairable assets — use operating hours, not calendar hours.',
      },
      {
        name: 'MTTR',
        expr: 'MTTR = Repair Time ÷ Failures',
        arCue: 'يقيس زمن الإصلاح الفعلي ويعكس قابلية الصيانة.',
        enCue: 'Average active repair duration measuring maintainability.',
      },
      {
        name: 'Inherent Availability',
        expr: 'Ai = MTBF ÷ (MTBF + MTTR)',
        arCue: 'دائماً أعلى من الإتاحة التشغيلية Ao لأنها تستثني الانتظار.',
        enCue: 'Always ≥ Ao because logistics and admin delays are excluded.',
      },
      {
        name: 'OEE',
        expr: 'OEE = A × P × Q',
        arCue:
          'الفاقد الأكبر يتضاعف لأن العلاقة ضرب لا جمع (المعيار العالمي ≥ 85%).',
        enCue: 'Multiplicative losses — world-class benchmark sits near 85%.',
      },
    ],
    arTrap: 'فخ الامتحان: 90% × 90% × 90% = 72.9% وليس 90%.',
    enTrap: 'Exam trap: 90% × 90% × 90% = 72.9%, not 90%.',
  },
  {
    id: 'work',
    arLabel: 'أولوية العمل (RIME)',
    enLabel: 'Work Priority',
    accent: '#059669',
    formulas: [
      {
        name: 'RIME Score',
        expr: 'RIME = ECR × WCR',
        arCue: 'حرجية المعدة × أهمية أمر الشغل؛ تمنع صراع الإنتاج والصيانة.',
        enCue: 'Equipment criticality × work class removes priority politics.',
      },
    ],
    arTrap: 'فخ الامتحان: عطل بسيط في أصل A قد يتأخر أمام عطل سلامة في أصل B.',
    enTrap:
      'Exam trap: Minor work on Asset A can trail safety work on Asset B.',
  },
  {
    id: 'cost',
    arLabel: 'التكلفة والقيمة',
    enLabel: 'Cost & Value',
    accent: '#d97706',
    formulas: [
      {
        name: 'ERV% (RAV%)',
        expr: 'ERV% = (Annual Maint Cost ÷ RAV) × 100',
        arCue:
          'تكلفة الصيانة السنوية مقسومة على قيمة الاستبدال (العالمي 2–3%).',
        enCue:
          'Annual maintenance cost over Replacement Asset Value (2–3% goal).',
      },
      {
        name: 'LCC',
        expr: 'LCC = CapEx + OpEx + Maint + Downtime + Disposal',
        arCue: 'سعر الشراء الصغير قد يخفي طاقة وأعطالاً مضاعفة طوال العمر.',
        enCue:
          'Low purchase price often hides steep energy and downtime costs.',
      },
    ],
    arTrap: 'فخ الامتحان: لا تختَر أرخص عرض سعر أبداً إذا أهمل الطاقة والتوقف.',
    enTrap:
      'Exam trap: Never select the lowest bid while ignoring downtime/energy.',
  },
];

export default function ExamFormulaCheatSheetVisual({
  lang = 'ar',
}: ExamFormulaCheatSheetVisualProps) {
  const isAr = lang === 'ar';
  const [tab, setTab] = useState<SheetTab>('reliability');
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const current = SHEET_TABS.find((t) => t.id === tab) ?? SHEET_TABS[0];
  const svgTextStyle = isAr
    ? { direction: 'rtl' as const, unicodeBidi: 'plaintext' as const }
    : undefined;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'بطاقة الجيب المفتوحة لمعادلات امتحان CMRP العشر'
            : 'Open Pocket Formula Sheet — 10 Core CMRP Equations'}
        </span>
        <span
          dir={isAr ? 'rtl' : 'ltr'}
          className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300"
        >
          {isAr ? (
            <>
              مراجعة <span dir="ltr">60s</span>
            </>
          ) : (
            '60-SEC REVIEW'
          )}
        </span>
      </div>

      {/* Notebook Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-slate-300 bg-[#E9E4D8] px-4 pt-2.5 dark:border-slate-700 dark:bg-slate-800/50">
        {SHEET_TABS.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-t-lg border border-b-0 px-3.5 py-2 text-xs font-bold transition-colors motion-reduce:transition-none ${
                active
                  ? 'border-slate-300 bg-[#FAF7F0] text-slate-900 dark:border-slate-600 dark:bg-slate-950 dark:text-white'
                  : 'border-transparent bg-transparent text-slate-600 hover:bg-[#FAF7F0]/60 dark:text-slate-400'
              }`}
              style={
                active ? { borderTop: `3px solid ${t.accent}` } : undefined
              }
            >
              {isAr ? t.arLabel : t.enLabel}
            </button>
          );
        })}
      </div>

      {/* Ruled Drafting Sheet */}
      <div
        className="grid gap-5 bg-[#FAF7F0] p-5 sm:grid-cols-[1fr_190px] sm:p-6 dark:bg-slate-950/60"
        style={{
          backgroundImage:
            'repeating-linear-gradient(transparent, transparent 27px, rgba(148,163,184,0.16) 28px)',
        }}
      >
        <div className="space-y-3">
          {current.formulas.map((f) => (
            <div
              key={f.name}
              className="rounded-lg border border-slate-300/90 bg-white/90 px-4 py-3 shadow-xs dark:border-slate-700 dark:bg-slate-900/90"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-xs font-extrabold uppercase tracking-wide"
                  style={{ color: current.accent }}
                >
                  {f.name}
                </span>
                <code
                  dir="ltr"
                  className="rounded bg-[#EFECE4] px-2.5 py-1 font-mono text-xs sm:text-sm font-bold text-slate-900 dark:bg-slate-800 dark:text-sky-200"
                >
                  {f.expr}
                </code>
              </div>
              <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                {isAr ? f.arCue : f.enCue}
              </p>
            </div>
          ))}

          <div
            className="rounded-lg border px-3.5 py-2 text-xs font-bold"
            style={{
              borderColor: `${current.accent}55`,
              backgroundColor: `${current.accent}12`,
              color: current.accent,
            }}
          >
            {isAr ? current.arTrap : current.enTrap}
          </div>
        </div>

        {/* Mini Geometric Anchor Illustration per Tab */}
        <div className="flex flex-col items-center justify-center rounded-lg border border-slate-300/80 bg-[#EFECE4]/70 p-3 dark:border-slate-700 dark:bg-slate-900/70">
          <svg
            viewBox="0 0 160 150"
            className="w-full max-w-[165px]"
            style={{ direction: 'ltr' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={`${uid}-ice`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {tab === 'risk' && (
              <g>
                <rect
                  x="20"
                  y="20"
                  width="38"
                  height="34"
                  fill="#fde68a"
                  rx="4"
                />
                <rect
                  x="61"
                  y="20"
                  width="38"
                  height="34"
                  fill="#fb923c"
                  rx="4"
                />
                <rect
                  x="102"
                  y="20"
                  width="38"
                  height="34"
                  fill="#e11d48"
                  rx="4"
                />
                <rect
                  x="20"
                  y="57"
                  width="38"
                  height="34"
                  fill="#86efac"
                  rx="4"
                />
                <rect
                  x="61"
                  y="57"
                  width="38"
                  height="34"
                  fill="#fde68a"
                  rx="4"
                />
                <rect
                  x="102"
                  y="57"
                  width="38"
                  height="34"
                  fill="#fb923c"
                  rx="4"
                />
                <rect
                  x="20"
                  y="94"
                  width="38"
                  height="34"
                  fill="#86efac"
                  rx="4"
                />
                <rect
                  x="61"
                  y="94"
                  width="38"
                  height="34"
                  fill="#86efac"
                  rx="4"
                />
                <rect
                  x="102"
                  y="94"
                  width="38"
                  height="34"
                  fill="#fde68a"
                  rx="4"
                />
                <text
                  x="121"
                  y="42"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#fff"
                  style={svgTextStyle}
                >
                  {isAr ? 'أقصى' : 'MAX'}
                </text>
                <text
                  x="80"
                  y="144"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#475569"
                  style={svgTextStyle}
                >
                  {isAr ? 'مصفوفة P × C' : 'P × C MATRIX'}
                </text>
              </g>
            )}

            {tab === 'reliability' && (
              <g>
                <path
                  d="M 24 102 A 56 56 0 0 1 136 102"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 24 102 A 56 56 0 0 1 128 74"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <line
                  x1="80"
                  y1="102"
                  x2="122"
                  y2="68"
                  stroke="#0f172a"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="80" cy="102" r="5" fill="#0f172a" />
                <text
                  x="80"
                  y="128"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#0369a1"
                >
                  OEE ≥ 85%
                </text>
                <text
                  x="80"
                  y="144"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#475569"
                  style={svgTextStyle}
                >
                  {isAr ? 'دائماً Ai ≥ Ao' : 'Ai ≥ Ao ALWAYS'}
                </text>
              </g>
            )}

            {tab === 'work' && (
              <g>
                <polygon
                  points="80,18 138,118 22,118"
                  fill="#d1fae5"
                  stroke="#059669"
                  strokeWidth="2.5"
                />
                <line
                  x1="51"
                  y1="68"
                  x2="109"
                  y2="68"
                  stroke="#059669"
                  strokeWidth="2"
                />
                <line
                  x1="36"
                  y1="93"
                  x2="124"
                  y2="93"
                  stroke="#059669"
                  strokeWidth="2"
                />
                <text
                  x="80"
                  y="58"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill="#065f46"
                >
                  100
                </text>
                <text
                  x="80"
                  y="85"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#065f46"
                >
                  ECR × WCR
                </text>
                <text
                  x="80"
                  y="110"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#065f46"
                  style={svgTextStyle}
                >
                  {isAr ? 'متراكم' : 'BACKLOG'}
                </text>
                <text
                  x="80"
                  y="140"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#475569"
                  style={svgTextStyle}
                >
                  {isAr ? 'هرم RIME' : 'RIME PYRAMID'}
                </text>
              </g>
            )}

            {tab === 'cost' && (
              <g>
                <line
                  x1="14"
                  y1="54"
                  x2="146"
                  y2="54"
                  stroke="#0284c7"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <polygon
                  points="80,22 104,54 56,54"
                  fill="#e0f2fe"
                  stroke="#0284c7"
                  strokeWidth="1.5"
                />
                <polygon
                  points="56,54 104,54 128,120 32,120"
                  fill={`url(#${uid}-ice)`}
                  opacity="0.88"
                />
                <text
                  x="80"
                  y="48"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#0369a1"
                >
                  CapEx
                </text>
                <text
                  x="80"
                  y="84"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#fff"
                  style={svgTextStyle}
                >
                  {isAr ? 'تشغيل + صيانة' : 'OpEx + Maint'}
                </text>
                <text
                  x="80"
                  y="102"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#fff"
                  style={svgTextStyle}
                >
                  {isAr ? '+ توقف' : '+ Downtime'}
                </text>
                <text
                  x="80"
                  y="140"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#475569"
                  style={svgTextStyle}
                >
                  {isAr ? 'جبل LCC' : 'LCC ICEBERG'}
                </text>
              </g>
            )}
          </svg>
          <span className="mt-1 text-center text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            {isAr ? current.arLabel : current.enLabel}
          </span>
        </div>
      </div>
    </figure>
  );
}
