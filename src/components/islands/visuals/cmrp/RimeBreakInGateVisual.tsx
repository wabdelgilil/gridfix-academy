import { useId, useState } from 'react';

interface RimeBreakInGateVisualProps {
  lang?: 'ar' | 'en';
}

interface IncomingTicket {
  id: string;
  code: string;
  rime: number;
  allowed: boolean;
  labelShortAr: string;
  labelShortEn: string;
  titleAr: string;
  titleEn: string;
  stampAr: string;
  stampEn: string;
  reasonAr: string;
  reasonEn: string;
  color: string;
}

const TICKETS: IncomingTicket[] = [
  {
    id: 'safety',
    code: 'BRK-01',
    rime: 95,
    allowed: true,
    labelShortAr: 'خطر سلامة / بيئة',
    labelShortEn: 'SAFETY / ENV RISK',
    titleAr: 'تسريب غاز/خطر سلامة أو بيئة داهم',
    titleEn: 'Imminent Safety / Environmental Risk',
    stampAr: 'يُسمح بالكسر',
    stampEn: 'BREAK ALLOWED',
    reasonAr:
      'يُكسر الجدول فوراً لحماية الأرواح والبيئة، ويُوقَّع المحضر من مديري الصيانة والتشغيل.',
    reasonEn:
      'Breaking the frozen week is mandatory to protect people and the environment; document joint sign-off.',
    color: '#be123c',
  },
  {
    id: 'bottleneck',
    code: 'BRK-02',
    rime: 84,
    allowed: true,
    labelShortAr: 'توقف خط خانق',
    labelShortEn: 'BOTTLENECK HALT',
    titleAr: 'توقف كامل لمعدة خانقة على خط الإنتاج',
    titleEn: 'Full Stoppage on Bottleneck Asset',
    stampAr: 'يُسمح بالكسر',
    stampEn: 'BREAK ALLOWED',
    reasonAr:
      'خسارة إنتاج حقيقية ومباشرة تتجاوز 20,000 دولار/ساعة؛ يقتحم الأسبوع مع ترحيل مهمة P3 واضحة.',
    reasonEn:
      'Immediate throughput loss on the plant constraint; authorized break-in displacing one documented P3 job.',
    color: '#d97706',
  },
  {
    id: 'vip',
    code: 'BRK-03',
    rime: 12,
    allowed: false,
    labelShortAr: 'طلب مكتب إداري',
    labelShortEn: 'VIP OFFICE REQUEST',
    titleAr: 'طلب عاجل غير إنتاجي من مكتب إداري',
    titleEn: 'Urgent Non-Critical VIP Office Request',
    stampAr: 'يُرحَّل للقادم',
    stampEn: 'WAIT FOR NEXT WEEK',
    reasonAr:
      'لا خطر على السلامة ولا توقف للإنتاج. يُرفض كسر الجدول ويُرحَّل بمهنية إلى تراكم الأسبوع القادم.',
    reasonEn:
      'No safety risk and no production stoppage. Block the break-in and route politely to next week’s backlog.',
    color: '#0369a1',
  },
  {
    id: 'cosmetic',
    code: 'BRK-04',
    rime: 8,
    allowed: false,
    labelShortAr: 'ترشيح تجميلي بسيط',
    labelShortEn: 'COSMETIC LEAK',
    titleAr: 'ترشيح تجميلي بسيط لا يهدد التشغيل',
    titleEn: 'Cosmetic Minor Seep / Touch-Up',
    stampAr: 'يُرحَّل للقادم',
    stampEn: 'WAIT FOR NEXT WEEK',
    reasonAr:
      'أمر شغل تجميلي لا يستحق تمزيق خطة طاقم مُجهَّز. يدخل قائمة P4 للتخطيط مع العمرة القادمة.',
    reasonEn:
      'Low-risk cosmetic item never justifies disrupting a kitted crew. Route to P4 backlog or outage window.',
    color: '#475569',
  },
];

const DAYS = [
  { key: 'SUN', labelAr: 'الأحد', job: 'PM-102' },
  { key: 'MON', labelAr: 'الإثنين', job: 'CBM-204' },
  { key: 'TUE', labelAr: 'الثلاثاء', job: 'WO-408' },
  { key: 'WED', labelAr: 'الأربعاء', job: 'PM-118' },
  { key: 'THU', labelAr: 'الخميس', job: 'WO-415' },
];

export default function RimeBreakInGateVisual({
  lang = 'ar',
}: RimeBreakInGateVisualProps) {
  const [selectedId, setSelectedId] = useState<string>('safety');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const armClipId = `${uid}-arm-clip`;
  const active = TICKETS.find((t) => t.id === selectedId) ?? TICKETS[0];

  const rtlTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الهدف: بوابة حماية الجدول الأسبوعي المجمَّد — أي طلب يُسمح له بكسر الأسبوع؟'
            : 'Objective: Weekly frozen-schedule break-in gate — which incoming tickets break the board?'}
        </span>
        <span
          dir={isAr ? 'rtl' : 'ltr'}
          className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] text-amber-300"
        >
          {isAr ? 'الجدول الأسبوعي المجمَّد' : 'SUN → THU FROZEN BOARD'}
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-3 sm:p-4 dark:bg-slate-950/60">
        {/* Ticket selector pills */}
        <div className="mb-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {TICKETS.map((t) => {
            const isSel = t.id === active.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedId(t.id)}
                className={`cursor-pointer rounded-lg border px-3 py-2 text-start text-xs transition-colors motion-reduce:transition-none ${
                  isSel
                    ? t.allowed
                      ? 'border-rose-700 bg-rose-700 text-white shadow-xs'
                      : 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-sky-500'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] font-bold opacity-85"
                  >
                    {t.code}
                  </span>
                  <span
                    dir="ltr"
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      isSel
                        ? 'bg-white/20 text-white'
                        : t.allowed
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    RIME {t.rime}
                  </span>
                </div>
                <div className="mt-1 font-bold leading-snug">
                  {isAr ? t.titleAr : t.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* SVG Magnetic Weekly Board + Mechanical Turnstile Barrier */}
        <svg
          viewBox="0 0 760 296"
          className="h-auto w-full rounded-lg border border-slate-300/90 bg-[#FBF9F5] dark:border-slate-700"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'لوحة الجدول الأسبوعي المغناطيسية مع ذراع بوابة ميكانيكية لفحص الأعمال الدخيلة'
              : 'Magnetic weekly schedule wallboard with mechanical break-in barrier arm'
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
                stroke="#e2ddd2"
                strokeWidth="0.6"
              />
            </pattern>
            <clipPath id={armClipId}>
              <rect x="334" y="106" width="60" height="8" rx="4" />
            </clipPath>
            <marker
              id={`${uid}-arrow-ok`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669" />
            </marker>
            <marker
              id={`${uid}-arrow-wait`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c" />
            </marker>
          </defs>

          <rect width="760" height="296" fill={`url(#${gridId})`} />

          {/* Incoming Ticket Card (Left) */}
          <rect
            x="22"
            y="84"
            width="156"
            height="112"
            rx="8"
            fill="#ffffff"
            stroke={active.color}
            strokeWidth="2.2"
          />
          <rect
            x="22"
            y="84"
            width="156"
            height="28"
            rx="6"
            fill={active.color}
          />
          <text
            x="100"
            y="102"
            textAnchor="middle"
            fill="#ffffff"
            fontSize={isAr ? '11' : '10.5'}
            fontWeight="800"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr ? `طلب وارد • ${active.code}` : `INCOMING • ${active.code}`}
          </text>
          <text
            x="100"
            y="135"
            textAnchor="middle"
            fill="#0f172a"
            fontSize={isAr ? '11.5' : '10.5'}
            fontWeight="800"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr ? active.labelShortAr : active.labelShortEn}
          </text>
          <rect x="47" y="150" width="106" height="30" rx="5" fill="#0f172a" />
          <text
            x="100"
            y="169"
            textAnchor="middle"
            fill={active.allowed ? '#fda4af' : '#7dd3fc'}
            fontSize="12"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            RIME = {active.rime}
          </text>

          {/* Input connector */}
          <line
            x1="178"
            y1="140"
            x2="196"
            y2="140"
            stroke="#334155"
            strokeWidth="2.2"
          />

          {/* Gatekeeper Checkpoint (Center Diamond) */}
          <polygon
            points="258,82 320,140 258,198 196,140"
            fill={active.allowed ? '#ecfdf5' : '#fff1f2'}
            stroke={active.allowed ? '#059669' : '#be123c'}
            strokeWidth="2.4"
          />
          <text
            x="258"
            y="129"
            textAnchor="middle"
            fill="#0f172a"
            fontSize={isAr ? '10.5' : '9.5'}
            fontWeight="800"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr ? 'فحص البوابة' : 'GATE CHECK'}
          </text>
          <text
            x="258"
            y="146"
            textAnchor="middle"
            fill={active.allowed ? '#047857' : '#be123c'}
            fontSize={isAr ? '10.5' : '9.5'}
            fontWeight="800"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr ? 'سلامة / توقف؟' : 'SAFETY / HALT?'}
          </text>
          <text
            x="258"
            y="163"
            textAnchor="middle"
            fill="#475569"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            RIME ≥ 75
          </text>

          {/* Decision Connectors (Behind barrier arm) */}
          <path
            d="M 320 128 L 348 128 L 348 96 L 404 96"
            fill="none"
            stroke={active.allowed ? '#059669' : '#cbd5e1'}
            strokeWidth={active.allowed ? 3 : 1.5}
            strokeDasharray={active.allowed ? undefined : '5 4'}
            markerEnd={active.allowed ? `url(#${uid}-arrow-ok)` : undefined}
          />
          <path
            d="M 320 152 L 348 152 L 348 234 L 404 234"
            fill="none"
            stroke={!active.allowed ? '#be123c' : '#cbd5e1'}
            strokeWidth={!active.allowed ? 3 : 1.5}
            strokeDasharray={!active.allowed ? undefined : '5 4'}
            markerEnd={!active.allowed ? `url(#${uid}-arrow-wait)` : undefined}
          />

          {/* Top Destination: Frozen Weekly Board (Sun -> Thu) */}
          <rect
            x="408"
            y="24"
            width="330"
            height="148"
            rx="9"
            fill="#f8fafc"
            stroke={active.allowed ? '#be123c' : '#64748b'}
            strokeWidth={active.allowed ? 2.4 : 1.5}
          />
          <rect
            x="408"
            y="24"
            width="330"
            height="28"
            rx="7"
            fill={active.allowed ? '#881337' : '#0f172a'}
          />
          <text
            x={isAr ? '724' : '422'}
            y="42"
            textAnchor={isAr ? 'end' : 'start'}
            fill="#f8fafc"
            fontSize={isAr ? '11' : '10'}
            fontWeight="800"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr
              ? 'هذا الأسبوع • الجدول المجمَّد'
              : 'THIS WEEK • FROZEN SCHEDULE (W0)'}
          </text>
          <text
            x={isAr ? '422' : '724'}
            y="42"
            textAnchor={isAr ? 'start' : 'end'}
            fill={active.allowed ? '#fecdd3' : '#86efac'}
            fontSize={isAr ? '10.5' : '9.5'}
            fontWeight="800"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr
              ? active.allowed
                ? 'مُخترَق'
                : 'محمي'
              : active.allowed
                ? 'INTERRUPTED'
                : 'PROTECTED'}
          </text>

          {/* Sun - Thu day cards */}
          {DAYS.map((d, i) => {
            const x = 420 + i * 62;
            const replaced = active.allowed && d.key === 'TUE';
            return (
              <g key={d.key}>
                <rect
                  x={x}
                  y="62"
                  width="56"
                  height="96"
                  rx="5"
                  fill={replaced ? '#ffe4e6' : '#ffffff'}
                  stroke={replaced ? '#be123c' : '#cbd5e1'}
                  strokeWidth={replaced ? 2 : 1.2}
                />
                <rect
                  x={x}
                  y="62"
                  width="56"
                  height="21"
                  rx="4"
                  fill={replaced ? '#be123c' : '#e2e8f0'}
                />
                <text
                  x={x + 28}
                  y="76"
                  textAnchor="middle"
                  fill={replaced ? '#ffffff' : '#334155'}
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily={
                    isAr
                      ? 'ui-sans-serif, system-ui, sans-serif'
                      : 'ui-monospace, SFMono-Regular, monospace'
                  }
                  style={rtlTextStyle}
                >
                  {isAr ? d.labelAr : d.key}
                </text>
                {/* Magnetic pin */}
                <circle
                  cx={x + 28}
                  cy="94"
                  r="4"
                  fill={replaced ? '#be123c' : '#0284c7'}
                />
                <text
                  x={x + 28}
                  y="119"
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {replaced ? active.code : d.job}
                </text>
                <text
                  x={x + 28}
                  y="138"
                  textAnchor="middle"
                  fill={replaced ? '#be123c' : '#64748b'}
                  fontSize={isAr ? '9.5' : '8.5'}
                  fontWeight="700"
                  fontFamily={
                    isAr
                      ? 'ui-sans-serif, system-ui, sans-serif'
                      : 'ui-monospace, SFMono-Regular, monospace'
                  }
                  style={rtlTextStyle}
                >
                  {isAr
                    ? replaced
                      ? 'دخيل'
                      : 'مُجهَّز'
                    : replaced
                      ? 'BREAK-IN'
                      : 'KITTED'}
                </text>
              </g>
            );
          })}

          {/* Bottom Destination: Next Week Backlog Tray */}
          <rect
            x="408"
            y="196"
            width="330"
            height="76"
            rx="9"
            fill={active.allowed ? '#f1f5f9' : '#fff1f2'}
            stroke={active.allowed ? '#94a3b8' : '#be123c'}
            strokeWidth={active.allowed ? 1.4 : 2.4}
          />
          <rect
            x="408"
            y="196"
            width="330"
            height="24"
            rx="6"
            fill={active.allowed ? '#475569' : '#881337'}
          />
          <text
            x={isAr ? '724' : '422'}
            y="212"
            textAnchor={isAr ? 'end' : 'start'}
            fill="#ffffff"
            fontSize={isAr ? '11' : '10'}
            fontWeight="800"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr
              ? 'تراكم الأسبوع القادم (W+1)'
              : 'NEXT WEEK BACKLOG TRAY (W+1 / W+2)'}
          </text>
          <text
            x={isAr ? '724' : '422'}
            y="249"
            textAnchor={isAr ? 'end' : 'start'}
            fill="#334155"
            fontSize={isAr ? '11.5' : '10.2'}
            fontWeight="700"
            fontFamily={
              isAr
                ? 'ui-sans-serif, system-ui, sans-serif'
                : 'ui-monospace, SFMono-Regular, monospace'
            }
            style={rtlTextStyle}
          >
            {isAr
              ? active.allowed
                ? 'رُحِّل أمر WO-408 للتخطيط الأسبوع القادم'
                : `تم تحويل ${active.code} للتجهيز للأسبوع القادم`
              : active.allowed
                ? 'WO-408 DISPLACED → RE-SCHEDULED TO W+1'
                : `${active.code} STAGED CLEANLY → PLAN & KIT FOR W+1`}
          </text>

          {/* Pivoting Mechanical Barrier / Turnstile Arm */}
          <g>
            {/* Floor pedestal base */}
            <rect x="331" y="138" width="22" height="6" rx="2" fill="#1e293b" />
            {/* Housing column */}
            <rect
              x="335"
              y="102"
              width="14"
              height="38"
              rx="4"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            {/* Beacon light atop housing */}
            <circle
              cx="342"
              cy="97"
              r="4.5"
              fill={active.allowed ? '#10b981' : '#e11d48'}
              stroke="#0f172a"
              strokeWidth="1"
            />
            {/* Pivoting striped arm: lifts OPEN (-62deg, emerald) vs drops FLAT (0deg, crimson) */}
            <g
              style={{
                transform: active.allowed ? 'rotate(-62deg)' : 'rotate(0deg)',
                transformOrigin: '342px 110px',
                transformBox: 'view-box',
                transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="motion-reduce:transition-none"
            >
              <rect
                x="334"
                y="106"
                width="60"
                height="8"
                rx="4"
                fill={active.allowed ? '#059669' : '#be123c'}
                stroke="#0f172a"
                strokeWidth="1"
              />
              {/* Crisp diagonal hazard stripes */}
              <g clipPath={`url(#${armClipId})`}>
                {[348, 362, 376, 390].map((sx) => (
                  <path
                    key={sx}
                    d={`M ${sx} 105 L ${sx - 6} 115 L ${sx - 1} 115 L ${sx + 5} 105 Z`}
                    fill="#f8fafc"
                    opacity="0.9"
                  />
                ))}
              </g>
            </g>
            {/* Pivot axle bolt */}
            <circle
              cx="342"
              cy="110"
              r="5.5"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            <circle cx="342" cy="110" r="2.2" fill="#0f172a" />
          </g>

          {/* Tilted Rubber Stamp Decision */}
          <g transform="translate(258, 246) rotate(-6)">
            <rect
              x="-88"
              y="-17"
              width="176"
              height="34"
              rx="4"
              fill={active.allowed ? '#ecfdf5' : '#fff1f2'}
              stroke={active.allowed ? '#059669' : '#be123c'}
              strokeWidth="2.4"
              strokeDasharray="4 2"
            />
            <text
              x="0"
              y="4.5"
              textAnchor="middle"
              fill={active.allowed ? '#047857' : '#be123c'}
              fontSize={isAr ? '13' : '11.5'}
              fontWeight="900"
              fontFamily={
                isAr
                  ? 'ui-sans-serif, system-ui, sans-serif'
                  : 'ui-monospace, SFMono-Regular, monospace'
              }
              letterSpacing={isAr ? '0' : '0.8'}
              style={rtlTextStyle}
            >
              {isAr ? active.stampAr : active.stampEn}
            </text>
          </g>
        </svg>

        {/* Bottom Decision Readout */}
        <div
          className={`mt-3 rounded-lg border p-3.5 text-sm ${
            active.allowed
              ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
              : 'border-rose-300 bg-rose-50/90 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold">
              {isAr ? active.titleAr : active.titleEn}
            </span>
            <span
              dir={isAr ? 'rtl' : 'ltr'}
              className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                active.allowed
                  ? 'bg-emerald-700 text-white'
                  : 'bg-rose-700 text-white'
              }`}
            >
              {isAr
                ? `${active.stampAr} • RIME ${active.rime}`
                : `${active.stampEn} • RIME ${active.rime}`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed">
            {isAr ? active.reasonAr : active.reasonEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
