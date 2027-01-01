import { useId, useState } from 'react';

interface SchedulingAirportBoardVisualProps {
  lang?: 'ar' | 'en';
}

interface FlightRow {
  asset: string;
  windowOn: string;
  windowOff: string;
  crew: string;
  statusOn: string;
  statusOff: string;
}

const ROWS: FlightRow[] = [
  {
    asset: 'PUMP P-104',
    windowOn: 'SUN 08:00–12:00',
    windowOff: 'SUN ??:??–??:??',
    crew: 'T. SAMI',
    statusOn: 'ON TIME',
    statusOff: 'DELAYED',
  },
  {
    asset: 'COMP C-201',
    windowOn: 'MON 09:00–13:00',
    windowOff: 'MON 14:30+ ???',
    crew: 'M. ADEL',
    statusOn: 'LOCKED',
    statusOff: 'NO LOTO',
  },
  {
    asset: 'FAN F-305',
    windowOn: 'TUE 07:30–10:30',
    windowOff: 'TUE — HELD',
    crew: 'K. OMAR',
    statusOn: 'ON TIME',
    statusOff: 'NO PARTS',
  },
  {
    asset: 'VALVE V-42',
    windowOn: 'WED 10:00–12:00',
    windowOff: 'WED — BUMPED',
    crew: 'H. NOUR',
    statusOn: 'CLEARED',
    statusOff: 'CONFLICT',
  },
  {
    asset: 'GEAR G-112',
    windowOn: 'THU 08:00–11:00',
    windowOff: 'THU — CANCEL',
    crew: 'R. FADI',
    statusOn: 'LOCKED',
    statusOff: 'OVERFLOW',
  },
];

export default function SchedulingAirportBoardVisual({
  lang = 'ar',
}: SchedulingAirportBoardVisualProps) {
  const [mode, setMode] = useState<'contract' | 'chaos'>('contract');
  const isAr = lang === 'ar';
  const locked = mode === 'contract';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const frameGradId = `${uid}-frame`;
  const glassGradId = `${uid}-glass`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 1: لوحة رحلات الصيانة — عقد مُغلق مقابل فوضى الارتجال'
            : 'Plate 1: Maintenance Departure Board — Locked Contract vs. Ad-Hoc Chaos'}
        </span>
        <div
          className="inline-flex rounded-md border border-slate-400/60 bg-[#F7F5F0] p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900"
          role="group"
          aria-label={isAr ? 'وضع لوحة الجدول' : 'Schedule board mode'}
        >
          <button
            type="button"
            onClick={() => setMode('contract')}
            className={`rounded px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              locked
                ? 'bg-emerald-700 text-white'
                : 'text-slate-700 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? 'عقد مُغلق' : 'Locked Contract'}
          </button>
          <button
            type="button"
            onClick={() => setMode('chaos')}
            className={`rounded px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              !locked
                ? 'bg-rose-700 text-white'
                : 'text-slate-700 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? 'فوضى ارتجالية' : 'Ad-Hoc Chaos'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 318"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'لوحة إقلاع مطار تعرض خمس نوافذ صيانة أسبوعية بين حالة العقد المغلق وحالة التأخير والفوضى'
              : 'Split-flap airport departure board showing five weekly maintenance windows switching between locked contract and delayed chaos'
          }
        >
          <defs>
            <pattern
              id={gridId}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.5"
                opacity="0.45"
              />
            </pattern>
            <linearGradient id={frameGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id={glassGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.0" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          <rect width="760" height="318" fill={`url(#${gridId})`} />

          {/* Suspension ceiling rods */}
          <rect x="132" y="0" width="8" height="34" fill="#64748b" />
          <rect x="620" y="0" width="8" height="34" fill="#64748b" />
          <rect x="122" y="26" width="28" height="8" rx="2" fill="#475569" />
          <rect x="610" y="26" width="28" height="8" rx="2" fill="#475569" />

          {/* Brushed aluminum outer bezel */}
          <rect
            x="40"
            y="34"
            width="680"
            height="256"
            rx="12"
            fill={`url(#${frameGradId})`}
          />
          <rect x="48" y="42" width="664" height="240" rx="8" fill="#0f172a" />

          {/* Subtle corner rivets */}
          {[
            [58, 52],
            [702, 52],
            [58, 272],
            [702, 272],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="2.5"
              fill="#475569"
            />
          ))}

          {/* Header bar inside board */}
          <rect x="62" y="54" width="636" height="34" rx="4" fill="#1e293b" />
          <circle cx="84" cy="71" r="6" fill={locked ? '#10b981' : '#f43f5e'} />
          <text
            x="100"
            y="75"
            fill="#f8fafc"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            letterSpacing="1.2"
          >
            {locked
              ? 'WEEKLY DEPARTURES // LOCKED CONTRACT'
              : 'WEEKLY DEPARTURES // UNSCHEDULED CHAOS'}
          </text>
          <text
            x="682"
            y="75"
            textAnchor="end"
            fill={locked ? '#6ee7b7' : '#fda4af'}
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {locked ? 'GATE: ON SCHEDULE' : 'GATE: DISRUPTED'}
          </text>

          {/* Column labels */}
          <g
            fill="#cbd5e1"
            fontSize="10"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            letterSpacing="1"
          >
            <text x="80" y="106">
              ASSET
            </text>
            <text x="225" y="106">
              OPS WINDOW
            </text>
            <text x="415" y="106">
              ASSIGNED CREW
            </text>
            <text x="556" y="106">
              STATUS
            </text>
          </g>

          {/* Split-flap rows */}
          {ROWS.map((row, i) => {
            const y = 116 + i * 32;
            const winText = locked ? row.windowOn : row.windowOff;
            const statusText = locked ? row.statusOn : row.statusOff;
            const isDanger = !locked;
            return (
              <g key={row.asset}>
                {/* Tile 1: Asset */}
                <rect
                  x="70"
                  y={y}
                  width="142"
                  height="25"
                  rx="3"
                  fill="#1e293b"
                />
                <line
                  x1="70"
                  y1={y + 12.5}
                  x2="212"
                  y2={y + 12.5}
                  stroke="#020617"
                  strokeWidth="1"
                />
                <text
                  x="80"
                  y={y + 16.5}
                  fill="#fbbf24"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {row.asset}
                </text>

                {/* Tile 2: Window */}
                <rect
                  x="218"
                  y={y}
                  width="184"
                  height="25"
                  rx="3"
                  fill="#1e293b"
                />
                <line
                  x1="218"
                  y1={y + 12.5}
                  x2="402"
                  y2={y + 12.5}
                  stroke="#020617"
                  strokeWidth="1"
                />
                <text
                  x="228"
                  y={y + 16.5}
                  fill={locked ? '#f1f5f9' : '#fca5a5'}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {winText}
                </text>

                {/* Tile 3: Crew */}
                <rect
                  x="408"
                  y={y}
                  width="134"
                  height="25"
                  rx="3"
                  fill="#1e293b"
                />
                <line
                  x1="408"
                  y1={y + 12.5}
                  x2="542"
                  y2={y + 12.5}
                  stroke="#020617"
                  strokeWidth="1"
                />
                <text
                  x="418"
                  y={y + 16.5}
                  fill="#e2e8f0"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {row.crew}
                </text>

                {/* Tile 4: Status flap */}
                <rect
                  x="548"
                  y={y}
                  width="142"
                  height="25"
                  rx="3"
                  fill={isDanger ? '#7f1d1d' : '#064e3b'}
                />
                <line
                  x1="548"
                  y1={y + 12.5}
                  x2="690"
                  y2={y + 12.5}
                  stroke="#020617"
                  strokeWidth="1"
                />
                <circle
                  cx="562"
                  cy={y + 12.5}
                  r="3.2"
                  fill={isDanger ? '#fb7185' : '#34d399'}
                />
                <text
                  x="574"
                  y={y + 16.5}
                  fill={isDanger ? '#ffe4e6' : '#d1fae5'}
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {statusText}
                </text>
              </g>
            );
          })}

          {/* Subtle glass sheen */}
          <rect
            x="48"
            y="42"
            width="664"
            height="240"
            rx="8"
            fill={`url(#${glassGradId})`}
            pointerEvents="none"
          />

          {/* Bottom status footnote inside frame */}
          <text
            x="380"
            y="306"
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontWeight="600"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {locked
              ? '5 / 5 WINDOWS HONORED  ·  OPS ISOLATES ON TIME  ·  NAMED OWNERSHIP'
              : '0 / 5 WINDOWS SECURED  ·  WAIT TIMES MULTIPLY  ·  ZERO ACCOUNTABILITY'}
          </text>
        </svg>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
        {locked
          ? isAr
            ? 'تماماً كجدول إقلاع المطار: كل نافذة صيانة معلنة مسبقاً باليوم والساعة واسم الفني المسؤول، فتنفّذ العمليات العزل في وقته وتسلّم الصيانة المعدة كما اتُّفق.'
            : 'Like an airline departure board, every maintenance window is published in advance with exact times and a named technician so Operations isolates on cue and Maintenance returns the asset on schedule.'
          : isAr
            ? 'حين تُترك المواعيد غامضة أو تُغيَّر ارتجالياً، تتراكم التأخيرات مثل صالة مطار فقدت لوحة مواعيدها: لا عزل جاهز، ولا قطع مسحوبة، ولا محاسبة واضحة.'
            : 'When windows stay vague or change ad hoc, delays cascade like an airport terminal with no departure board: no isolation ready, no staged parts, and no clear ownership.'}
      </figcaption>
    </figure>
  );
}
