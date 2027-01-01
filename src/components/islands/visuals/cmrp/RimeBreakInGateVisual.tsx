import { useId, useState } from 'react';

interface RimeBreakInGateVisualProps {
  lang?: 'ar' | 'en';
}

interface IncomingTicket {
  id: string;
  code: string;
  rime: number;
  allowed: boolean;
  labelShortEn: string;
  titleAr: string;
  titleEn: string;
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
    labelShortEn: 'SAFETY / ENV RISK',
    titleAr: 'تسريب غاز/خطر سلامة أو بيئة داهم',
    titleEn: 'Imminent Safety / Environmental Risk',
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
    labelShortEn: 'BOTTLENECK HALT',
    titleAr: 'توقف كامل لمعدة خانقة على خط الإنتاج',
    titleEn: 'Full Stoppage on Bottleneck Asset',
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
    labelShortEn: 'VIP OFFICE REQUEST',
    titleAr: 'طلب عاجل غير إنتاجي من مكتب إداري',
    titleEn: 'Urgent Non-Critical VIP Office Request',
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
    labelShortEn: 'COSMETIC LEAK',
    titleAr: 'ترشيح تجميلي بسيط لا يهدد التشغيل',
    titleEn: 'Cosmetic Minor Seep / Touch-Up',
    stampEn: 'WAIT FOR NEXT WEEK',
    reasonAr:
      'أمر شغل تجميلي لا يستحق تمزيق خطة طاقم مُجهَّز. يدخل قائمة P4 للتخطيط مع العمرة القادمة.',
    reasonEn:
      'Low-risk cosmetic item never justifies disrupting a kitted crew. Route to P4 backlog or outage window.',
    color: '#475569',
  },
];

const DAYS = [
  { key: 'SUN', job: 'PM-102' },
  { key: 'MON', job: 'CBM-204' },
  { key: 'TUE', job: 'WO-408' },
  { key: 'WED', job: 'PM-118' },
  { key: 'THU', job: 'WO-415' },
];

export default function RimeBreakInGateVisual({
  lang = 'ar',
}: RimeBreakInGateVisualProps) {
  const [selectedId, setSelectedId] = useState<string>('safety');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const active = TICKETS.find((t) => t.id === selectedId) ?? TICKETS[0];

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
          dir="ltr"
          className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] text-amber-300"
        >
          SUN → THU FROZEN BOARD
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

        {/* SVG Magnetic Weekly Board + Gate Stamp */}
        <svg
          viewBox="0 0 760 296"
          className="h-auto w-full rounded-lg border border-slate-300/90 bg-[#FBF9F5] dark:border-slate-700"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'لوحة الجدول الأسبوعي المغناطيسية مع بوابة فحص الأعمال الدخيلة'
              : 'Magnetic weekly schedule wallboard with break-in gatekeeper stamp'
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
            <marker
              id={`${uid}-arrow-ok`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c" />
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
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e" />
            </marker>
          </defs>

          <rect width="760" height="296" fill={`url(#${gridId})`} />

          {/* Incoming Ticket Card (Left) */}
          <rect
            x="24"
            y="84"
            width="166"
            height="112"
            rx="8"
            fill="#ffffff"
            stroke={active.color}
            strokeWidth="2.2"
          />
          <rect
            x="24"
            y="84"
            width="166"
            height="28"
            rx="6"
            fill={active.color}
          />
          <text
            x="107"
            y="102"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            INCOMING • {active.code}
          </text>
          <text
            x="107"
            y="134"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {active.labelShortEn}
          </text>
          <rect x="54" y="150" width="106" height="30" rx="5" fill="#0f172a" />
          <text
            x="107"
            y="169"
            textAnchor="middle"
            fill={active.allowed ? '#fda4af' : '#7dd3fc'}
            fontSize="12"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            RIME = {active.rime}
          </text>

          {/* Gatekeeper Checkpoint (Center) */}
          <polygon
            points="276,82 344,140 276,198 208,140"
            fill={active.allowed ? '#fff1f2' : '#f0fdfa'}
            stroke={active.allowed ? '#be123c' : '#0f766e'}
            strokeWidth="2.4"
          />
          <text
            x="276"
            y="130"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            GATE CHECK
          </text>
          <text
            x="276"
            y="146"
            textAnchor="middle"
            fill={active.allowed ? '#be123c' : '#0f766e'}
            fontSize="9"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            SAFETY / HALT?
          </text>
          <text
            x="276"
            y="162"
            textAnchor="middle"
            fill="#475569"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            RIME ≥ 75
          </text>

          {/* Input connector */}
          <line
            x1="190"
            y1="140"
            x2="206"
            y2="140"
            stroke="#334155"
            strokeWidth="2.2"
          />

          {/* Top Destination: Frozen Weekly Board (Sun -> Thu) */}
          <rect
            x="398"
            y="24"
            width="338"
            height="148"
            rx="9"
            fill="#f8fafc"
            stroke={active.allowed ? '#be123c' : '#64748b'}
            strokeWidth={active.allowed ? 2.4 : 1.5}
          />
          <rect
            x="398"
            y="24"
            width="338"
            height="28"
            rx="7"
            fill={active.allowed ? '#881337' : '#0f172a'}
          />
          <text
            x="414"
            y="42"
            fill="#f8fafc"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            THIS WEEK • FROZEN SCHEDULE (W0)
          </text>
          <text
            x="722"
            y="42"
            textAnchor="end"
            fill={active.allowed ? '#fecdd3' : '#86efac'}
            fontSize="9"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {active.allowed ? 'INTERRUPTED' : 'PROTECTED'}
          </text>

          {/* Sun - Thu day cards */}
          {DAYS.map((d, i) => {
            const x = 410 + i * 64;
            const replaced = active.allowed && d.key === 'TUE';
            return (
              <g key={d.key}>
                <rect
                  x={x}
                  y="62"
                  width="58"
                  height="96"
                  rx="5"
                  fill={replaced ? '#ffe4e6' : '#ffffff'}
                  stroke={replaced ? '#be123c' : '#cbd5e1'}
                  strokeWidth={replaced ? 2 : 1.2}
                />
                <rect
                  x={x}
                  y="62"
                  width="58"
                  height="20"
                  rx="4"
                  fill={replaced ? '#be123c' : '#e2e8f0'}
                />
                <text
                  x={x + 29}
                  y="75.5"
                  textAnchor="middle"
                  fill={replaced ? '#ffffff' : '#334155'}
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {d.key}
                </text>
                {/* Magnetic pin */}
                <circle
                  cx={x + 29}
                  cy="93"
                  r="4"
                  fill={replaced ? '#be123c' : '#0284c7'}
                />
                <text
                  x={x + 29}
                  y="118"
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="9"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {replaced ? active.code : d.job}
                </text>
                <text
                  x={x + 29}
                  y="136"
                  textAnchor="middle"
                  fill={replaced ? '#be123c' : '#64748b'}
                  fontSize="7.8"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {replaced ? 'BREAK-IN' : 'KITTED'}
                </text>
              </g>
            );
          })}

          {/* Bottom Destination: Next Week Backlog Tray */}
          <rect
            x="398"
            y="196"
            width="338"
            height="76"
            rx="9"
            fill={active.allowed ? '#f1f5f9' : '#ecfdf5'}
            stroke={active.allowed ? '#94a3b8' : '#0f766e'}
            strokeWidth={active.allowed ? 1.4 : 2.4}
          />
          <rect
            x="398"
            y="196"
            width="338"
            height="24"
            rx="6"
            fill={active.allowed ? '#475569' : '#0f766e'}
          />
          <text
            x="414"
            y="212"
            fill="#ffffff"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            NEXT WEEK BACKLOG TRAY (W+1 / W+2)
          </text>
          <text
            x="414"
            y="246"
            fill="#334155"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {active.allowed
              ? 'WO-408 DISPLACED → RE-SCHEDULED TO W+1'
              : `${active.code} STAGED CLEANLY → PLAN & KIT FOR W+1`}
          </text>

          {/* Decision Connectors */}
          <path
            d="M 344 128 L 370 128 L 370 98 L 394 98"
            fill="none"
            stroke={active.allowed ? '#be123c' : '#cbd5e1'}
            strokeWidth={active.allowed ? 3 : 1.5}
            strokeDasharray={active.allowed ? undefined : '5 4'}
            markerEnd={active.allowed ? `url(#${uid}-arrow-ok)` : undefined}
          />
          <path
            d="M 344 152 L 370 152 L 370 234 L 394 234"
            fill="none"
            stroke={!active.allowed ? '#0f766e' : '#cbd5e1'}
            strokeWidth={!active.allowed ? 3 : 1.5}
            strokeDasharray={!active.allowed ? undefined : '5 4'}
            markerEnd={!active.allowed ? `url(#${uid}-arrow-wait)` : undefined}
          />

          {/* Tilted Rubber Stamp Decision */}
          <g transform="translate(276, 246) rotate(-6)">
            <rect
              x="-88"
              y="-17"
              width="176"
              height="34"
              rx="4"
              fill={active.allowed ? '#fff1f2' : '#ecfdf5'}
              stroke={active.allowed ? '#be123c' : '#0f766e'}
              strokeWidth="2.4"
              strokeDasharray="4 2"
            />
            <text
              x="0"
              y="4.5"
              textAnchor="middle"
              fill={active.allowed ? '#be123c' : '#0f766e'}
              fontSize="11.5"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              letterSpacing="0.8"
            >
              {active.stampEn}
            </text>
          </g>
        </svg>

        {/* Bottom Decision Readout */}
        <div
          className={`mt-3 rounded-lg border p-3.5 text-sm ${
            active.allowed
              ? 'border-rose-300 bg-rose-50/90 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
              : 'border-emerald-300 bg-emerald-50/90 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold">
              {isAr ? active.titleAr : active.titleEn}
            </span>
            <span
              dir="ltr"
              className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                active.allowed
                  ? 'bg-rose-700 text-white'
                  : 'bg-emerald-700 text-white'
              }`}
            >
              {active.stampEn} • RIME {active.rime}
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
