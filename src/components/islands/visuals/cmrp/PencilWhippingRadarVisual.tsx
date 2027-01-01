import { useId, useState } from 'react';

interface PencilWhippingRadarVisualProps {
  lang?: 'ar' | 'en';
}

export default function PencilWhippingRadarVisual({
  lang = 'ar',
}: PencilWhippingRadarVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';
  const [mode, setMode] = useState<'whip' | 'real'>('whip');
  const isWhip = mode === 'whip';

  const wavePath = isWhip
    ? 'M 470 250 L 492 250 L 504 202 L 516 292 L 528 190 L 542 296 L 556 205 L 570 288 L 584 198 L 598 294 L 612 204 L 626 286 L 642 212 L 656 280 L 672 230 L 686 266 L 702 246 L 760 250'
    : 'M 470 250 Q 495 238 520 250 T 570 250 T 620 250 T 670 250 T 720 250 T 760 250';

  const rows = isWhip
    ? [
        { id: 'PM-101', val: 'OK' },
        { id: 'PM-102', val: 'OK' },
        { id: 'PM-103', val: 'OK' },
        { id: 'PM-104', val: 'OK' },
        { id: 'PM-105', val: 'OK' },
      ]
    : [
        { id: 'PM-101', val: '2.1 mm/s' },
        { id: 'PM-102', val: '48°C' },
        { id: 'PM-103', val: 'Oil Clean' },
        { id: 'PM-104', val: '4.2 bar' },
        { id: 'PM-105', val: 'Seal Dry' },
      ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'لغز التأشير الشكلي: التزام PM = 98% مع انفجار الأعطال!'
            : 'The Pencil-Whipping Paradox: PM = 98% vs. Rising Breakdowns!'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('whip')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isWhip
                ? 'border-rose-700 bg-rose-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'تأشير شكلي (30 ثانية)' : 'Pencil Whipping (0:30)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('real')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !isWhip
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'فحص حقيقي RCM (45 دقيقة)' : 'Real RCM Check (45:00)'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 325"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مقارنة بين حافظة أوامر شغل مختومة شكلياً ومضخة تهتز وتتعطل فعلياً'
              : 'Clipboard with rushed identical green stamps beside a shaking failing pump with vibration spikes'
          }
        >
          <defs>
            <linearGradient id={`${uid}-pump`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isWhip ? '#fb7185' : '#34d399'} />
              <stop offset="100%" stopColor={isWhip ? '#be123c' : '#047857'} />
            </linearGradient>
            <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>

          {/* Dividing dashed editorial line */}
          <line
            x1="418"
            y1="22"
            x2="418"
            y2="305"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* LEFT: Wooden Clipboard Scene */}
          <g>
            {/* Board backing */}
            <rect
              x="76"
              y="32"
              width="274"
              height="274"
              rx="16"
              fill="#b4834e"
              stroke="#78350f"
              strokeWidth="2.5"
            />
            {/* Cream checklist sheet */}
            <rect
              x="92"
              y="54"
              width="242"
              height="234"
              rx="6"
              fill="#fffdf8"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            {/* Brass clip */}
            <rect
              x="166"
              y="22"
              width="94"
              height="36"
              rx="8"
              fill={`url(#${uid}-metal)`}
              stroke="#334155"
              strokeWidth="2"
            />
            <circle cx="213" cy="36" r="6" fill="#475569" />

            {/* Checklist header */}
            <text
              x="213"
              y="84"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill="#334155"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isWhip
                ? isAr
                  ? 'نموذج PM — زمن الإغلاق: 00:30'
                  : 'PM Sheet — Closed in 0:30'
                : isAr
                  ? 'فحص RCM — زمن التنفيذ: 45:00'
                  : 'RCM Sheet — Done in 45:00'}
            </text>
            <line
              x1="108"
              y1="94"
              x2="318"
              y2="94"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />

            {/* Checklist rows */}
            {rows.map((r, i) => {
              const y = 122 + i * 33;
              return (
                <g key={r.id}>
                  <text
                    x="114"
                    y={y}
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#475569"
                  >
                    {r.id}
                  </text>
                  <line
                    x1="168"
                    y1={y + 4}
                    x2="270"
                    y2={y + 4}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  {/* Green check circle */}
                  <circle
                    cx="296"
                    cy={y - 4}
                    r="11"
                    fill={isWhip ? '#dcfce7' : '#d1fae5'}
                    stroke={isWhip ? '#22c55e' : '#059669'}
                    strokeWidth="2"
                  />
                  <path
                    d={`M 290 ${y - 4} L 294 ${y} L 302 ${y - 9}`}
                    fill="none"
                    stroke={isWhip ? '#16a34a' : '#047857'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x="220"
                    y={y}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={isWhip ? '#16a34a' : '#0369a1'}
                  >
                    {r.val}
                  </text>
                </g>
              );
            })}

            {/* Ribbon stamp overlay */}
            <g transform="rotate(-10 213 215)">
              <rect
                x="118"
                y="194"
                width="190"
                height="40"
                rx="8"
                fill={isWhip ? '#16a34a' : '#0f766e'}
                fillOpacity="0.16"
                stroke={isWhip ? '#15803d' : '#0f766e'}
                strokeWidth="3"
              />
              <text
                x="213"
                y="220"
                textAnchor="middle"
                fontSize="15"
                fontWeight="900"
                fill={isWhip ? '#14532d' : '#134e4a'}
              >
                {isWhip ? 'PM = 98% (FAKE)' : 'PM = 94% (REAL)'}
              </text>
            </g>
          </g>

          {/* RIGHT: Failing Pump & Vibration Waveform */}
          <g>
            {/* Status header pill */}
            <rect
              x="474"
              y="26"
              width="274"
              height="28"
              rx="14"
              fill={isWhip ? '#ffe4e6' : '#d1fae5'}
              stroke={isWhip ? '#e11d48' : '#059669'}
              strokeWidth="2"
            />
            <text
              x="611"
              y="44"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill={isWhip ? '#9f1239' : '#065f46'}
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isWhip
                ? isAr
                  ? 'الواقع: 3 أعطال مفاجئة بالشهر!'
                  : 'Reality: 3 Breakdowns / month!'
                : isAr
                  ? 'الواقع: صفر أعطال غير مخططة'
                  : 'Reality: 0 Unplanned Failures'}
            </text>

            {/* Skid baseplate */}
            <rect
              x="510"
              y="162"
              width="202"
              height="16"
              rx="3"
              fill="#334155"
            />

            {/* Pump vibration lines when failing */}
            {isWhip && (
              <g stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round">
                <path d="M 546 112 Q 538 124 546 136" fill="none" />
                <path d="M 538 106 Q 526 124 538 142" fill="none" />
                <path d="M 678 112 Q 686 124 678 136" fill="none" />
                <path d="M 686 106 Q 698 124 686 142" fill="none" />
              </g>
            )}

            {/* Pump housing (IN horizontal at eye, OUT vertical top) */}
            <g>
              {/* Discharge nozzle OUT (vertical from top volute) */}
              <rect
                x="600"
                y="72"
                width="24"
                height="28"
                fill={`url(#${uid}-metal)`}
                stroke="#334155"
                strokeWidth="1.5"
              />
              <rect
                x="594"
                y="68"
                width="36"
                height="6"
                rx="2"
                fill="#475569"
              />
              {/* Suction pipe IN (horizontal at center eye) */}
              <rect
                x="536"
                y="112"
                width="44"
                height="24"
                fill={`url(#${uid}-metal)`}
                stroke="#334155"
                strokeWidth="1.5"
              />
              <rect
                x="532"
                y="106"
                width="6"
                height="36"
                rx="2"
                fill="#475569"
              />
              {/* Volute casing */}
              <circle
                cx="612"
                cy="124"
                r="34"
                fill={`url(#${uid}-pump)`}
                stroke={isWhip ? '#881337' : '#064e3b'}
                strokeWidth="2.5"
              />
              <circle cx="612" cy="124" r="14" fill="#0f172a" opacity="0.25" />
              <circle cx="612" cy="124" r="7" fill="#f8fafc" />
              {/* Mounting legs touching skid at y=162 */}
              <rect x="590" y="150" width="12" height="12" fill="#475569" />
              <rect x="622" y="150" width="12" height="12" fill="#475569" />
            </g>

            {/* Vibration chart window */}
            <rect
              x="466"
              y="190"
              width="298"
              height="112"
              rx="10"
              fill="#f1f5f9"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            {/* Red alarm threshold line */}
            <line
              x1="470"
              y1="216"
              x2="760"
              y2="216"
              stroke="#e11d48"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <text
              x="756"
              y="211"
              textAnchor="end"
              fontSize="9.5"
              fontWeight="700"
              fill="#be123c"
            >
              ALARM 4.5 mm/s
            </text>
            {/* Live waveform path */}
            <path
              d={wavePath}
              fill="none"
              stroke={isWhip ? '#e11d48' : '#059669'}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        <div className="mt-3 border-t border-slate-200 pt-2.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
          {isWhip
            ? isAr
              ? 'تشخيص امتحان CMRP: مؤشر قيادي مرتفع جداً مع تدهور مؤشر تأخيري يعني إغلاقاً ورقياً (Pencil Whipping) أو مهام PM غير مبنية على RCM.'
              : 'Classic CMRP exam diagnosis: sky-high PM compliance paired with rising breakdowns signals pencil whipping or non-value-added PMs.'
            : isAr
              ? 'عندما يسجل الفني قراءات فعلية مبنية على أنماط الفشل الحقيقية، ينخفض الالتزام الورقي قليلاً لكن الأعطال تختفي فعلياً.'
              : 'Real RCM-based measurements take real time, yet eliminate surprise breakdowns and stabilize vibration below alarm limits.'}
        </div>
      </div>
    </figure>
  );
}
