import { useId, useState } from 'react';

interface CmmsMedicalFileVisualProps {
  lang?: 'ar' | 'en';
}

export default function CmmsMedicalFileVisual({
  lang = 'ar',
}: CmmsMedicalFileVisualProps) {
  const [mode, setMode] = useState<'cmms' | 'whatsapp'>('cmms');
  const isAr = lang === 'ar';
  const isCmms = mode === 'cmms';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const metalGrad = `${uid}-metal`;
  const casingGrad = `${uid}-casing`;
  const chartGrad = `${uid}-chart`;
  const skidGrad = `${uid}-skid`;
  const screenGrad = `${uid}-screen`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.3 — تشبيه الملف الطبي: سجل CMMS الموثّق مقابل الصيانة الشفهية بالواتساب'
            : 'FIG 4.3 — Medical Chart Analogy: Structured CMMS History vs Informal Messaging'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('whatsapp')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !isCmms
                ? 'border-rose-800 bg-rose-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'واتساب وذاكرة شخصية' : 'Verbal / Chat Only'}
          </button>
          <button
            type="button"
            onClick={() => setMode('cmms')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isCmms
                ? 'border-emerald-800 bg-emerald-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'ملف CMMS كامل' : 'Full CMMS Record'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 760 256"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقارنة بين ملف طبي إلكتروني موثّق للطلمبة P-104 وتشخيص أعمى بدون سجل'
                : 'Comparison between a documented CMMS medical chart for Pump P-104 and blind troubleshooting with no history'
            }
          >
            <defs>
              <linearGradient id={chartGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient id={screenGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient
                id={metalGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id={casingGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isCmms ? '#38bdf8' : '#fb7185'} />
                <stop offset="55%" stopColor={isCmms ? '#0369a1' : '#e11d48'} />
                <stop
                  offset="100%"
                  stopColor={isCmms ? '#0c4a6e' : '#881337'}
                />
              </linearGradient>
              <linearGradient id={skidGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            {/* Subtle drafting grid */}
            {Array.from({ length: 19 }).map((_, i) => (
              <line
                key={`vg-${i}`}
                x1={i * 42}
                y1={0}
                x2={i * 42}
                y2={256}
                stroke="#cbd5e1"
                strokeWidth="0.6"
                strokeDasharray="3 4"
                opacity="0.55"
              />
            ))}

            {/* LEFT: Asset Medical Clipboard / Folder */}
            <g>
              {/* Backing board */}
              <rect
                x={34}
                y={28}
                width={316}
                height={204}
                rx={12}
                fill={isCmms ? '#1e3a5f' : '#4c0519'}
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Paper sheet */}
              <rect
                x={46}
                y={40}
                width={292}
                height={180}
                rx={6}
                fill={`url(#${chartGrad})`}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              {/* Metallic top clip */}
              <rect
                x={142}
                y={18}
                width={100}
                height={26}
                rx={6}
                fill={`url(#${metalGrad})`}
                stroke="#334155"
                strokeWidth="1.5"
              />
              <circle cx={192} cy={31} r={5} fill="#0f172a" />

              {/* Header bar */}
              <rect
                x={60}
                y={54}
                width={264}
                height={26}
                rx={4}
                fill="#0f172a"
              />
              <text
                x={72}
                y={71}
                fontFamily="monospace"
                fontSize="11"
                fontWeight="700"
                fill={isCmms ? '#6ee7b7' : '#fda4af'}
              >
                {isCmms ? 'ASSET CHART: P-104' : 'NO RECORD: P-104'}
              </text>
              <text
                x={312}
                y={71}
                textAnchor="end"
                fontFamily="monospace"
                fontSize="10"
                fontWeight="700"
                fill="#cbd5e1"
              >
                {isCmms ? 'REV 2026' : 'BLIND'}
              </text>

              {/* Vitals sparkline monitor */}
              <rect
                x={60}
                y={90}
                width={264}
                height={62}
                rx={6}
                fill={`url(#${screenGrad})`}
                stroke="#475569"
                strokeWidth="1.2"
              />
              {isCmms ? (
                <polyline
                  points="72,126 98,126 110,112 122,136 134,122 158,122 172,108 184,132 198,120 226,120 240,114 252,128 266,120 310,120"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <>
                  <polyline
                    points="72,122 108,122 124,98 136,144 150,104 176,122 214,122"
                    fill="none"
                    stroke="#fb7185"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                  />
                  <text
                    x={268}
                    y={128}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="24"
                    fontWeight="800"
                    fill="#fb7185"
                  >
                    ???
                  </text>
                </>
              )}

              {/* History pill entries */}
              {[
                {
                  y: 164,
                  id: 'WO-39104',
                  tag: isCmms ? 'SEAL • LEK • $640' : 'CHAT: "fixed pump"',
                  ok: isCmms,
                },
                {
                  y: 189,
                  id: 'WO-40819',
                  tag: isCmms ? 'BRG • WEC • 5.5 h' : 'NO COST • NO CODE',
                  ok: isCmms,
                },
              ].map((row) => (
                <g key={row.id}>
                  <rect
                    x={60}
                    y={row.y}
                    width={264}
                    height={20}
                    rx={4}
                    fill={row.ok ? '#ecfdf5' : '#fff1f2'}
                    stroke={row.ok ? '#10b981' : '#f43f5e'}
                    strokeWidth="1"
                  />
                  <text
                    x={70}
                    y={row.y + 13.5}
                    fontFamily="monospace"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={row.ok ? '#065f46' : '#9f1239'}
                  >
                    {row.ok ? `${row.id}  →  ${row.tag}` : `—  →  ${row.tag}`}
                  </text>
                </g>
              ))}
            </g>

            {/* Center Telemetry Link Pipe */}
            <line
              x1={352}
              y1={134}
              x2={426}
              y2={134}
              stroke={isCmms ? '#059669' : '#e11d48'}
              strokeWidth="4"
              strokeDasharray={isCmms ? '8 5' : '3 7'}
            />
            <circle
              cx={389}
              cy={134}
              r={15}
              fill={isCmms ? '#059669' : '#be123c'}
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            <text
              x={389}
              y={138}
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="11"
              fontWeight="800"
              fill="#ffffff"
            >
              {isCmms ? 'OK' : 'X'}
            </text>

            {/* RIGHT: 3D Pump P-104 Unit on Common Skid */}
            <g>
              {/* Baseplate / Skid (top surface at y = 202) */}
              <rect
                x={430}
                y={202}
                width={296}
                height={18}
                rx={3}
                fill={`url(#${skidGrad})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {/* Skid anchor bolts */}
              {[444, 578, 712].map((bx) => (
                <circle
                  key={`sb-${bx}`}
                  cx={bx}
                  cy={211}
                  r={3.2}
                  fill="#cbd5e1"
                />
              ))}

              {/* Pump legs seated flush on y=202 */}
              <rect
                x={478}
                y={168}
                width={20}
                height={34}
                fill="#475569"
                stroke="#1e293b"
                strokeWidth="1.2"
              />
              <rect
                x={538}
                y={168}
                width={20}
                height={34}
                fill="#475569"
                stroke="#1e293b"
                strokeWidth="1.2"
              />

              {/* Pump Volute Casing (horizontal suction IN on left, vertical discharge OUT on top) */}
              {/* Horizontal Suction Nozzle (IN at shaft cy=142) */}
              <rect
                x={426}
                y={128}
                width={52}
                height={28}
                rx={2}
                fill={`url(#${metalGrad})`}
                stroke="#334155"
                strokeWidth="1.2"
              />
              <rect
                x={420}
                y={118}
                width={10}
                height={48}
                rx={2}
                fill="#334155"
              />
              <text
                x={448}
                y={146}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="9"
                fontWeight="700"
                fill="#0f172a"
              >
                IN
              </text>

              {/* Vertical Discharge Nozzle (OUT top of volute) */}
              <rect
                x={502}
                y={58}
                width={32}
                height={46}
                rx={2}
                fill={`url(#${metalGrad})`}
                stroke="#334155"
                strokeWidth="1.2"
              />
              <rect
                x={492}
                y={50}
                width={52}
                height={10}
                rx={2}
                fill="#334155"
              />
              <text
                x={518}
                y={84}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="9"
                fontWeight="700"
                fill="#0f172a"
              >
                OUT
              </text>

              {/* Main Volute Circle */}
              <circle
                cx={518}
                cy={142}
                r={44}
                fill={`url(#${casingGrad})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              <circle cx={518} cy={142} r={22} fill="#0f172a" opacity="0.28" />
              {/* Rotating Impeller Eye (spin anchored at center with transformBox view-box) */}
              <g
                className="gf-spin motion-reduce:animate-none"
                style={{
                  transformOrigin: '518px 142px',
                  transformBox: 'view-box',
                }}
              >
                <circle cx={518} cy={142} r={14} fill="#e2e8f0" />
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <line
                    key={`bl-${deg}`}
                    x1={518}
                    y1={142}
                    x2={518 + Math.cos((deg * Math.PI) / 180) * 12}
                    y2={142 + Math.sin((deg * Math.PI) / 180) * 12}
                    stroke="#334155"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                ))}
                <circle cx={518} cy={142} r={4} fill="#0f172a" />
              </g>

              {/* Shaft passing horizontally at cy = 142 */}
              <rect
                x={560}
                y={136}
                width={52}
                height={12}
                fill={`url(#${metalGrad})`}
                stroke="#334155"
                strokeWidth="1"
              />
              {/* Coupling guard */}
              <rect
                x={574}
                y={126}
                width={24}
                height={32}
                rx={3}
                fill="#f59e0b"
                stroke="#78350f"
                strokeWidth="1.2"
              />

              {/* Motor Body seated flush on skid y = 202 */}
              <rect
                x={612}
                y={104}
                width={98}
                height={76}
                rx={8}
                fill={`url(#${metalGrad})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              {/* Cooling fins */}
              {[116, 128, 140, 152, 164].map((fy) => (
                <line
                  key={`fin-${fy}`}
                  x1={622}
                  y1={fy}
                  x2={700}
                  y2={fy}
                  stroke="#334155"
                  strokeWidth="2.2"
                />
              ))}
              {/* Motor feet touching skid top y = 202 */}
              <rect
                x={620}
                y={180}
                width={20}
                height={22}
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1"
              />
              <rect
                x={682}
                y={180}
                width={20}
                height={22}
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1"
              />

              {/* Asset nameplate badge */}
              <rect
                x={584}
                y={50}
                width={126}
                height={32}
                rx={5}
                fill="#0f172a"
                stroke={isCmms ? '#10b981' : '#f43f5e'}
                strokeWidth="1.5"
              />
              <text
                x={647}
                y={64}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10"
                fontWeight="700"
                fill="#e2e8f0"
              >
                PUMP P-104
              </text>
              <text
                x={647}
                y={76}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="9"
                fontWeight="700"
                fill={isCmms ? '#6ee7b7' : '#fda4af'}
              >
                {isCmms ? 'DIAGNOSIS READY' : 'REPEAT FAILURE'}
              </text>
            </g>
          </svg>
        </div>

        {/* High-contrast KPI Readout Strip */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'معدل MTBF المحسوب' : 'Calculated MTBF'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isCmms ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {isCmms ? '2,140 h' : 'N/A'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'معدل MTTR الفعلي' : 'True MTTR'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isCmms ? 'text-sky-300' : 'text-rose-300'
              }`}
            >
              {isCmms ? '5.5 h' : 'Unknown'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'رؤية تكلفة المعدة' : 'Cost Visibility'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isCmms ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              {isCmms ? '$4,820 / yr' : 'Hidden'}
            </div>
          </div>
        </div>

        <p className="!mb-0 mt-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          {isCmms
            ? isAr
              ? 'بوجود الملف الطبي الكامل في CMMS، يرى مهندس الموثوقية فوراً أن مانع التسرب يتكرر كل 2,140 ساعة، فيتحرك لمعالجة السبب الجذري (المحاذاة أو نظام التبريد) بدلاً من تكرار الإصلاح الأعمى.'
              : 'With a complete CMMS medical chart, the reliability engineer immediately sees the mechanical seal fails every 2,140 hours and fixes the root cause instead of repeating blind swaps.'
            : isAr
              ? 'الاعتماد على رسائل الواتساب والمكالمات يشبه إجراء جراحة بدون ملف طبي: تختفي التكلفة الحقيقية، ويعجز الفريق عن تمييز المعدة المزمنة، وتتحول الصيانة إلى تخمين متكرر.'
              : 'Relying on chat messages and memory is like performing surgery with no medical chart: true costs vanish, chronic bad actors stay invisible, and maintenance becomes guesswork.'}
        </p>
      </div>
    </figure>
  );
}
