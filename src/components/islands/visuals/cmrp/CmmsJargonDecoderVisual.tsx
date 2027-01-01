import { useId, useState } from 'react';

interface CmmsJargonDecoderVisualProps {
  lang?: 'ar' | 'en';
}

type TermKey = 'CMMS' | 'WO' | 'CBM' | 'RCM' | 'FMEA' | 'OEE';

interface TermItem {
  key: TermKey;
  color: string;
  fullName: string;
  homeAr: string;
  homeEn: string;
  meaningAr: string;
  meaningEn: string;
  whereAr: string;
  whereEn: string;
}

const TERMS: TermItem[] = [
  {
    key: 'CMMS',
    color: '#0284c7',
    fullName: 'Computerized Maintenance Management System',
    homeAr: 'الملف الطبي الإلكتروني للمعدة',
    homeEn: 'Hospital Medical File',
    meaningAr:
      'برنامج يحفظ سيرة كل ماكينة: كل عطل، وكل كشف، وكل قطعة غيار وتكلفتها حتى نقرر بالأرقام لا بالتخمين.',
    meaningEn:
      'Software storing each machine’s lifetime history — faults, inspections, spare parts, and exact costs.',
    whereAr: 'المحطة 4',
    whereEn: 'Station 4',
  },
  {
    key: 'WO',
    color: '#ea580c',
    fullName: 'Work Order',
    homeAr: 'تذكرة مهمة رسمية',
    homeEn: 'Official To-Do Ticket',
    meaningAr:
      'الإذن المعتمد لتنفيذ أي شغل صيانة داخل CMMS؛ بدونه يضيع وقت الفني وتكلفته خارج السجلات.',
    meaningEn:
      'The formal approved ticket authorizing maintenance work inside CMMS so time and cost are never lost.',
    whereAr: 'المحطة 4',
    whereEn: 'Station 4',
  },
  {
    key: 'CBM',
    color: '#0d9488',
    fullName: 'Condition-Based Maintenance',
    homeAr: 'تحليل دم قبل الجراحة',
    homeEn: 'Blood Test Before Surgery',
    meaningAr:
      'نقرأ إشارات المعدة (اهتزاز، حرارة، زيت، صوت) ولا نفكها إلا عند وجود دليل فعلي على تدهورها.',
    meaningEn:
      'We read early signals (vibration, heat, oil, sound) and open the machine only when evidence demands it.',
    whereAr: 'المحطة 1',
    whereEn: 'Station 1',
  },
  {
    key: 'RCM',
    color: '#2563eb',
    fullName: 'Reliability-Centered Maintenance',
    homeAr: 'خطة فحص وأمان مخصّصة',
    homeEn: 'Tailored Safety Checkup',
    meaningAr:
      'منهج منظم يسأل: ما وظيفة المعدة؟ وكيف تفشل؟ ليختار لكل عطل أنسب تكتيك صيانة يحمي الوظيفة.',
    meaningEn:
      'A structured framework asking what the asset must do and how it fails, picking the right tactic for each mode.',
    whereAr: 'المحطة 2',
    whereEn: 'Station 2',
  },
  {
    key: 'FMEA',
    color: '#d97706',
    fullName: 'Failure Modes & Effects Analysis',
    homeAr: 'فحص: إيه اللي ممكن يبوظ؟',
    homeEn: 'What-Could-Go-Wrong Scan',
    meaningAr:
      'قائمة استباقية تحدد كل طريقة ممكن تتعطل بها المعدة، ومدى خطورة كل عطل، وأيهما يستحق الحماية أولاً.',
    meaningEn:
      'A structured scan listing every way an asset can fail, how severe it is, and which risks need priority.',
    whereAr: 'المحطة 2',
    whereEn: 'Station 2',
  },
  {
    key: 'OEE',
    color: '#16a34a',
    fullName: 'Overall Equipment Effectiveness',
    homeAr: 'تقرير أداء الوردية',
    homeEn: 'Shift Scorecard',
    meaningAr:
      'مقياس واحد يجمع ثلاث حقائق عن خط الإنتاج: هل الخط اشتغل؟ وهل اشتغل بسرعته؟ وهل المنتج سليم؟',
    meaningEn:
      'One scorecard uniting three truths: Availability (running?), Performance (full speed?), and Quality (good units?).',
    whereAr: 'المحطة 3',
    whereEn: 'Station 3',
  },
];

export default function CmmsJargonDecoderVisual({
  lang = 'ar',
}: CmmsJargonDecoderVisualProps) {
  const isAr = lang === 'ar';
  const [selected, setSelected] = useState<TermKey>('CMMS');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const active = TERMS.find((t) => t.key === selected) ?? TERMS[0];

  const renderHomeIcon = () => {
    switch (active.key) {
      case 'CMMS':
        return (
          <g transform="translate(462, 56)">
            <rect
              x="18"
              y="14"
              width="96"
              height="114"
              rx="10"
              fill="#e0f2fe"
              stroke="#0284c7"
              strokeWidth="2.5"
            />
            <rect x="38" y="6" width="56" height="18" rx="6" fill="#0284c7" />
            <rect
              x="34"
              y="42"
              width="64"
              height="72"
              rx="4"
              fill="#ffffff"
              stroke="#bae6fd"
              strokeWidth="1.5"
            />
            {/* Medical cross */}
            <rect x="61" y="50" width="10" height="24" rx="2" fill="#dc2626" />
            <rect x="54" y="57" width="24" height="10" rx="2" fill="#dc2626" />
            {/* Chart rows */}
            <line
              x1="44"
              y1="86"
              x2="88"
              y2="86"
              stroke="#64748b"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="44"
              y1="96"
              x2="78"
              y2="96"
              stroke="#94a3b8"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="44"
              y1="106"
              x2="84"
              y2="106"
              stroke="#94a3b8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        );
      case 'WO':
        return (
          <g transform="translate(460, 62)">
            {/* Notched ticket */}
            <path
              d="M 14 22 L 118 22 L 118 52 A 10 10 0 0 0 118 72 L 118 102 L 14 102 L 14 72 A 10 10 0 0 0 14 52 Z"
              fill="#fff7ed"
              stroke="#ea580c"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line
              x1="42"
              y1="22"
              x2="42"
              y2="102"
              stroke="#fdba74"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <rect x="52" y="40" width="44" height="5" rx="2.5" fill="#9a3412" />
            <rect x="52" y="54" width="34" height="4" rx="2" fill="#fb923c" />
            <rect x="52" y="66" width="40" height="4" rx="2" fill="#fdba74" />
            {/* Approved green stamp */}
            <circle
              cx="96"
              cy="84"
              r="14"
              fill="#dcfce7"
              stroke="#16a34a"
              strokeWidth="2.2"
            />
            <path
              d="M 89 84 L 94 89 L 103 79"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      case 'CBM':
        return (
          <g transform="translate(464, 54)">
            {/* Test tube */}
            <rect
              x="34"
              y="18"
              width="28"
              height="92"
              rx="14"
              fill="#ffffff"
              stroke="#0d9488"
              strokeWidth="2.5"
            />
            <rect x="28" y="14" width="40" height="10" rx="5" fill="#0d9488" />
            <path
              d="M 36 74 Q 48 68 60 74 L 60 96 A 12 12 0 0 1 36 96 Z"
              fill="#14b8a6"
            />
            {/* Heartbeat wave card */}
            <rect
              x="70"
              y="40"
              width="54"
              height="48"
              rx="8"
              fill="#ecfdf5"
              stroke="#0d9488"
              strokeWidth="2"
            />
            <path
              d="M 76 66 L 86 66 L 91 52 L 97 78 L 103 58 L 108 66 L 118 66"
              fill="none"
              stroke="#0f766e"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      case 'RCM':
        return (
          <g transform="translate(464, 56)">
            <path
              d="M 64 12 L 108 26 L 108 64 C 108 92 88 112 64 124 C 40 112 20 92 20 64 L 20 26 Z"
              fill="#dbeafe"
              stroke="#2563eb"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <rect
              x="44"
              y="40"
              width="40"
              height="52"
              rx="4"
              fill="#ffffff"
              stroke="#93c5fd"
              strokeWidth="1.5"
            />
            {[54, 68, 82].map((cy) => (
              <g key={cy}>
                <path
                  d={`M 50 ${cy} L 53 ${cy + 3} L 58 ${cy - 3}`}
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="64"
                  y1={cy}
                  x2="78"
                  y2={cy}
                  stroke="#475569"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </g>
        );
      case 'FMEA':
        return (
          <g transform="translate(462, 56)">
            {/* Gear */}
            <circle
              cx="54"
              cy="64"
              r="24"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="3"
            />
            <circle
              cx="54"
              cy="64"
              r="10"
              fill="#FAF7F0"
              stroke="#d97706"
              strokeWidth="2.5"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <rect
                  key={deg}
                  x={54 + Math.cos(rad) * 24 - 4}
                  y={64 + Math.sin(rad) * 24 - 4}
                  width="8"
                  height="8"
                  rx="1.5"
                  fill="#d97706"
                />
              );
            })}
            {/* Magnifying glass */}
            <circle
              cx="78"
              cy="56"
              r="24"
              fill="#ffffff"
              fillOpacity="0.55"
              stroke="#0f172a"
              strokeWidth="4"
            />
            <line
              x1="95"
              y1="74"
              x2="114"
              y2="96"
              stroke="#0f172a"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 78 44 L 78 60"
              stroke="#dc2626"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="78" cy="66" r="2.2" fill="#dc2626" />
          </g>
        );
      case 'OEE':
        return (
          <g transform="translate(462, 56)">
            <circle
              cx="66"
              cy="66"
              r="50"
              fill="#f0fdf4"
              stroke="#bbf7d0"
              strokeWidth="2"
            />
            {/* 3 concentric scorecard rings */}
            <circle
              cx="66"
              cy="66"
              r="42"
              fill="none"
              stroke="#16a34a"
              strokeWidth="7"
              strokeDasharray="210 54"
              strokeLinecap="round"
            />
            <circle
              cx="66"
              cy="66"
              r="30"
              fill="none"
              stroke="#0284c7"
              strokeWidth="7"
              strokeDasharray="152 38"
              strokeLinecap="round"
            />
            <circle
              cx="66"
              cy="66"
              r="18"
              fill="none"
              stroke="#d97706"
              strokeWidth="7"
              strokeDasharray="96 20"
              strokeLinecap="round"
            />
            <text
              x="66"
              y="70"
              textAnchor="middle"
              fontSize="11"
              fontWeight="900"
              fill="#0f172a"
            >
              A·P·Q
            </text>
          </g>
        );
    }
  };

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'فك شفرة المصطلحات: من اختصار المصنع إلى معناه في بيتك'
            : 'Beginner Jargon Decoder: Plant Acronym → Everyday Equivalent'}
        </span>
        <span
          className="rounded px-2 py-0.5 text-[11px] font-bold text-white"
          style={{ backgroundColor: active.color }}
        >
          {isAr ? active.whereAr : active.whereEn}
        </span>
      </div>

      {/* Term Selector Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-300/80 bg-[#F4F1EA] px-4 py-2.5 dark:border-slate-700 dark:bg-slate-900/80">
        {TERMS.map((t) => {
          const isSelected = t.key === selected;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setSelected(t.key)}
              dir="ltr"
              className={`cursor-pointer rounded-full border px-3.5 py-1 font-mono text-xs font-extrabold transition motion-reduce:transition-none ${
                isSelected
                  ? 'border-transparent text-white shadow-sm'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
              style={isSelected ? { backgroundColor: t.color } : undefined}
            >
              {t.key}
            </button>
          );
        })}
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300/80 bg-white/90 p-2 dark:border-slate-700 dark:bg-slate-900">
          <svg
            viewBox="0 0 680 236"
            className="mx-auto block h-auto w-full max-w-[680px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={`${active.key} translated to ${active.homeEn}`}
          >
            <defs>
              <linearGradient
                id={`${uid}-bridge`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor={active.color} />
                <stop offset="100%" stopColor="#0f766e" />
              </linearGradient>
            </defs>

            {/* Left Medallion: Technical Acronym */}
            <g>
              <rect
                x="38"
                y="46"
                width="196"
                height="144"
                rx="24"
                fill="#f8fafc"
                stroke={active.color}
                strokeWidth="3"
              />
              <text
                x="136"
                y="124"
                textAnchor="middle"
                fontSize="44"
                fontWeight="900"
                fill={active.color}
                fontFamily="monospace"
              >
                {active.key}
              </text>
              <text
                x="136"
                y="162"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#475569"
              >
                {isAr ? 'مصطلح هندسي' : 'PLANT ACRONYM'}
              </text>
            </g>

            {/* Center Curved Translation Bridge */}
            <path
              d="M 244 118 C 304 82, 376 154, 438 118"
              fill="none"
              stroke={`url(#${uid}-bridge)`}
              strokeWidth="4.5"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
            <polygon points="434,110 448,118 434,126" fill="#0f766e" />
            <circle
              cx="340"
              cy="118"
              r="18"
              fill="#FAF7F0"
              stroke={active.color}
              strokeWidth="2.2"
            />
            <text
              x="340"
              y="123"
              textAnchor="middle"
              fontSize="14"
              fontWeight="900"
              fill={active.color}
            >
              =
            </text>

            {/* Right Medallion: Everyday Home Equivalent */}
            <rect
              x="448"
              y="38"
              width="160"
              height="160"
              rx="24"
              fill="#FAF7F0"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            {renderHomeIcon()}
            <text
              x="528"
              y="218"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="800"
              fill="#0f172a"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? active.homeAr : active.homeEn}
            </text>
          </svg>
        </div>

        {/* Single-line crisp explanation */}
        <div
          className="mt-4 rounded-lg border-s-4 bg-white p-3.5 shadow-sm dark:bg-slate-900"
          style={{ borderColor: active.color }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isAr ? active.homeAr : active.homeEn}
            </span>
            <span
              dir="ltr"
              className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400"
            >
              {active.fullName}
            </span>
          </div>
          <p className="!mb-0 !mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {isAr ? active.meaningAr : active.meaningEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
