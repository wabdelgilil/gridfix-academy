import { useId, useState } from 'react';

interface OdrFiveSensesRadarVisualProps {
  lang?: 'ar' | 'en';
}

interface SenseItem {
  id: 'look' | 'listen' | 'feel' | 'smell' | 'gauge';
  x: number;
  y: number;
  anchorX: number;
  anchorY: number;
  labelAr: string;
  labelEn: string;
  healthyAr: string;
  healthyEn: string;
  alertAr: string;
  alertEn: string;
}

const SENSES: SenseItem[] = [
  {
    id: 'look',
    x: 138,
    y: 92,
    anchorX: 300,
    anchorY: 168,
    labelAr: 'النظر',
    labelEn: 'Look',
    healthyAr: 'لا تسريب زيت أو ماء، ولون الزيت صافي.',
    healthyEn: 'Zero leaks, clear sight-glass oil color.',
    alertAr: 'قطرات زيت داكنة قرب مانع التسرب قبل العطل بأيام.',
    alertEn: 'Dark oil weep at the seal days before failure.',
  },
  {
    id: 'listen',
    x: 682,
    y: 92,
    anchorX: 465,
    anchorY: 175,
    labelAr: 'السمع',
    labelEn: 'Listen',
    healthyAr: 'صوت دوران هادئ ومنتظم بلا صفير.',
    healthyEn: 'Steady hum with zero bearing whine.',
    alertAr: 'صفير معدني متقطع من كرسي المحمل.',
    alertEn: 'Intermittent metallic whine at bearing housing.',
  },
  {
    id: 'feel',
    x: 688,
    y: 230,
    anchorX: 465,
    anchorY: 206,
    labelAr: 'اللمس (حذر)',
    labelEn: 'Feel (Safely)',
    healthyAr: 'حرارة طبيعية واهتزاز سلس في الغلاف الخارجي.',
    healthyEn: 'Normal casing warmth and smooth vibration.',
    alertAr: 'ارتفاع ملحوظ في حرارة المحمل ورجفة غير معتادة.',
    alertEn: 'Noticeable bearing heat spike and rough vibration.',
  },
  {
    id: 'smell',
    x: 132,
    y: 234,
    anchorX: 382,
    anchorY: 196,
    labelAr: 'الشم',
    labelEn: 'Smell',
    healthyAr: 'لا رائحة احتراق شحم أو مطاط أو عزل.',
    healthyEn: 'No burnt grease, belt, or insulation odor.',
    alertAr: 'رائحة احتراق خفيفة تشير لاحتكاك أو سخونة زائدة.',
    alertEn: 'Faint burning odor signaling friction or overheating.',
  },
  {
    id: 'gauge',
    x: 410,
    y: 52,
    anchorX: 410,
    anchorY: 108,
    labelAr: 'قراءة العداد',
    labelEn: 'Gauge Check',
    healthyAr: 'مؤشر الضغط داخل النطاق الأخضر المرسوم.',
    healthyEn: 'Discharge needle steady inside green zone.',
    alertAr: 'المؤشر انزلق للنطاق الأصفر/الأحمر — إبلاغ فوري.',
    alertEn: 'Needle drifting into amber/red — report immediately.',
  },
];

function SenseIcon({ id, alert }: { id: SenseItem['id']; alert: boolean }) {
  const c = alert ? '#be123c' : '#0f766e';
  switch (id) {
    case 'look':
      return (
        <g>
          <path
            d="M-12 0 Q0 -9 12 0 Q0 9 -12 0 Z"
            fill="none"
            stroke={c}
            strokeWidth="2.2"
          />
          <circle r="3.5" fill={c} />
        </g>
      );
    case 'listen':
      return (
        <g>
          <path
            d="M-6 5 L-6 -5 M0 8 L0 -8 M6 5 L6 -5"
            stroke={c}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      );
    case 'feel':
      return (
        <g>
          <path
            d="M-9 2 L-4 -5 L1 5 L6 -6 L10 2"
            fill="none"
            stroke={c}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'smell':
      return (
        <g>
          <path
            d="M-6 7 Q-9 0 -5 -7 M0 7 Q-3 0 1 -7 M6 7 Q3 0 7 -7"
            fill="none"
            stroke={c}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      );
    case 'gauge':
      return (
        <g>
          <circle r="10" fill="none" stroke={c} strokeWidth="2.2" />
          <line
            x1="0"
            y1="0"
            x2={alert ? 6 : -5}
            y2="-5"
            stroke={c}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      );
  }
}

export default function OdrFiveSensesRadarVisual({
  lang = 'ar',
}: OdrFiveSensesRadarVisualProps) {
  const isAr = lang === 'ar';
  const [anomaly, setAnomaly] = useState(true);
  const [selected, setSelected] = useState<SenseItem['id']>('look');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const activeSense = SENSES.find((s) => s.id === selected) ?? SENSES[0];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الموثوقية بقيادة المشغل (ODR) — الحواس الخمس خط الدفاع الأول'
            : "ODR Five-Senses Radar — The Operator's First Line of Defense"}
        </span>
        <div className="flex rounded-lg border border-slate-300 bg-[#FAF7F0] p-0.5 dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setAnomaly(false)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
              !anomaly
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'تشغيل سليم' : 'Healthy'}
          </button>
          <button
            type="button"
            onClick={() => setAnomaly(true)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
              anomaly
                ? 'bg-rose-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'إنذار مبكر' : 'Early Anomaly'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 340"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مضخة طاردة مركزية محاطة بخمس مؤشرات لحواس المشغل في ODR'
              : 'Centrifugal pump surrounded by five ODR operator sense indicators'
          }
        >
          <defs>
            <linearGradient id={`${uid}-pump`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id={`${uid}-motor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </linearGradient>
          </defs>

          {/* Ground shadow */}
          <ellipse
            cx="410"
            cy="278"
            rx="195"
            ry="12"
            fill="#0f172a"
            opacity="0.14"
          />

          {/* Baseplate skid */}
          <rect x="235" y="248" width="350" height="22" rx="4" fill="#475569" />
          <rect x="235" y="248" width="350" height="5" rx="2" fill="#94a3b8" />

          {/* Horizontal suction pipe IN */}
          <rect x="242" y="182" width="58" height="26" fill="#94a3b8" />
          <rect x="236" y="176" width="10" height="38" rx="2" fill="#334155" />
          <text
            x="218"
            y="200"
            textAnchor="end"
            fontSize="11"
            fontWeight="800"
            fill="#475569"
          >
            IN
          </text>

          {/* Vertical discharge pipe OUT */}
          <rect x="396" y="108" width="28" height="54" fill="#94a3b8" />
          <rect x="390" y="104" width="40" height="10" rx="2" fill="#334155" />
          <text
            x="410"
            y="96"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#475569"
          >
            OUT
          </text>

          {/* Pump volute casing */}
          <circle cx="348" cy="195" r="46" fill={`url(#${uid}-pump)`} />
          <circle cx="348" cy="195" r="24" fill="#0f172a" opacity="0.35" />
          {/* Rotating impeller blades */}
          <g
            className="gf-spin motion-reduce:animate-none"
            style={{ transformBox: 'view-box', transformOrigin: '348px 195px' }}
          >
            <line
              x1="348"
              y1="176"
              x2="348"
              y2="214"
              stroke="#cbd5e1"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="329"
              y1="195"
              x2="367"
              y2="195"
              stroke="#cbd5e1"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="348" cy="195" r="6" fill="#e2e8f0" />
          </g>

          {/* Pump feet */}
          <rect x="322" y="232" width="52" height="16" fill="#334155" />

          {/* Bearing housing & shaft */}
          <rect x="390" y="186" width="60" height="18" fill="#cbd5e1" />
          <rect x="444" y="176" width="38" height="38" rx="4" fill="#64748b" />
          <rect x="448" y="214" width="30" height="34" fill="#334155" />

          {/* Motor unit */}
          <rect
            x="488"
            y="156"
            width="84"
            height="78"
            rx="8"
            fill={`url(#${uid}-motor)`}
          />
          {[170, 184, 198, 212].map((fy) => (
            <line
              key={fy}
              x1="498"
              y1={fy}
              x2="562"
              y2={fy}
              stroke="#0c4a6e"
              strokeWidth="3"
            />
          ))}
          <rect x="502" y="234" width="56" height="14" fill="#1e293b" />

          {/* Early anomaly drop & heat halo */}
          {anomaly && (
            <g>
              <circle cx="394" cy="212" r="5" fill="#7c2d12" opacity="0.85" />
              <circle cx="463" cy="195" r="24" fill="#ef4444" opacity="0.18" />
            </g>
          )}

          {/* Callout lines and 5 sense medallions */}
          {SENSES.map((sense) => {
            const isSel = sense.id === selected;
            const ringColor = anomaly ? '#e11d48' : '#0d9488';
            return (
              <g
                key={sense.id}
                onClick={() => setSelected(sense.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={isAr ? sense.labelAr : sense.labelEn}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(sense.id);
                  }
                }}
              >
                <line
                  x1={sense.x}
                  y1={sense.y}
                  x2={sense.anchorX}
                  y2={sense.anchorY}
                  stroke={isSel ? ringColor : '#94a3b8'}
                  strokeWidth={isSel ? 2.5 : 1.5}
                  strokeDasharray="4 4"
                />
                <circle
                  cx={sense.x}
                  cy={sense.y}
                  r={isSel ? 28 : 24}
                  fill="#ffffff"
                  stroke={ringColor}
                  strokeWidth={isSel ? 3.5 : 2}
                />
                <g transform={`translate(${sense.x}, ${sense.y})`}>
                  <SenseIcon id={sense.id} alert={anomaly} />
                </g>
                <text
                  x={sense.x}
                  y={sense.y + 42}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill="#1e293b"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? sense.labelAr : sense.labelEn}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
          <p className="text-sm font-black text-slate-900 dark:text-white">
            {isAr ? activeSense.labelAr : activeSense.labelEn}
          </p>
          <p className="mt-0.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {anomaly
              ? isAr
                ? activeSense.alertAr
                : activeSense.alertEn
              : isAr
                ? activeSense.healthyAr
                : activeSense.healthyEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
