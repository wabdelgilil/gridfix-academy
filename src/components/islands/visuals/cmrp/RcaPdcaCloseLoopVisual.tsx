import { useId, useState } from 'react';

interface RcaPdcaCloseLoopVisualProps {
  lang?: 'ar' | 'en';
}

type LoopMode = 'closed' | 'broken';

export default function RcaPdcaCloseLoopVisual({
  lang = 'ar',
}: RcaPdcaCloseLoopVisualProps) {
  const [mode, setMode] = useState<LoopMode>('closed');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const ringGradId = `${uid}-ring`;
  const hubGradId = `${uid}-hub`;

  const steps = isAr
    ? [
        {
          id: 'P',
          title: '1. خطط (Plan)',
          detail: 'تحويل السبب الكامن إلى إجراء محدد بمالك وتاريخ استحقاق.',
          target: 'خطة تصحيحية موثّقة',
        },
        {
          id: 'D',
          title: '2. نفّذ (Do)',
          detail: 'تحديث خطة الصيانة في CMMS وإصدار SOP جديدة وتدريب الفنيين.',
          target: 'تطبيق على 12 مضخة مماثلة',
        },
        {
          id: 'C',
          title: '3. تحقّق (Check)',
          detail: 'مراجعة MTBF والاهتزازات بعد 90 يوماً للتأكد من اختفاء العطل.',
          target: 'دليل قياس كمّي',
        },
        {
          id: 'A',
          title: '4. عمّم ومأسس (Act)',
          detail:
            'تثبيت المواصفة الجديدة في سياسة المشتريات ومشاركة الدرس عبر المصنع.',
          target: 'صفر تكرار مستدام',
        },
      ]
    : [
        {
          id: 'P',
          title: '1. Plan',
          detail:
            'Translate the latent root into concrete actions with owner & due date.',
          target: 'Chartered action plan',
        },
        {
          id: 'D',
          title: '2. Do',
          detail:
            'Update CMMS PM job plans, revise SOPs, and train all shift techs.',
          target: 'Rollout to 12 sister pumps',
        },
        {
          id: 'C',
          title: '3. Check',
          detail:
            'Audit MTBF & vibration trend after 90 days to prove elimination.',
          target: 'Verified KPI delta',
        },
        {
          id: 'A',
          title: '4. Act (Standardize)',
          detail:
            'Lock the new spec into procurement policy and share lessons plant-wide.',
          target: 'Zero repeat failures',
        },
      ];

  const isClosed = mode === 'closed';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'دائرة إغلاق التحقيق (PDCA): الفرق بين «تقرير حبيس الدرج» و«تحسين مؤسسي دائم»'
          : 'Closed-Loop PDCA Wheel: Report Filed & Forgotten vs Permanent Systemic Fix'}
      </div>

      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 bg-[#ECE8DF] px-4 py-2.5 dark:border-slate-700/80 dark:bg-slate-900">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {isAr ? 'مصير تقرير RCA:' : 'RCA Outcome:'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('broken')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-[11px] font-bold transition ${
              !isClosed
                ? 'border-rose-800 bg-rose-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr
              ? 'تقرير حبيس الدرج (حلقة مكسورة)'
              : 'Filed & Forgotten (Broken)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('closed')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-[11px] font-bold transition ${
              isClosed
                ? 'border-emerald-800 bg-emerald-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr
              ? 'مأسسة دائمة (حلقة PDCA مغلقة)'
              : 'Institutionalized (Closed PDCA)'}
          </button>
        </div>
      </div>

      <div className="grid gap-4 bg-[#F7F5F0] p-4 sm:grid-cols-12 sm:p-5 dark:bg-slate-950/60">
        {/* Left: Animated Metallic PDCA Wheel SVG */}
        <div className="sm:col-span-6 overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 380 280"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'عجلة PDCA الدوارة توضح الفرق بين الحلقة المغلقة والحلقة المكسورة'
                : 'Rotating PDCA wheel comparing closed-loop institutionalization vs a broken drawer-bound loop'
            }
          >
            <defs>
              <linearGradient
                id={ringGradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor={isClosed ? '#34d399' : '#fb7185'}
                />
                <stop
                  offset="50%"
                  stopColor={isClosed ? '#059669' : '#e11d48'}
                />
                <stop
                  offset="100%"
                  stopColor={isClosed ? '#064e3b' : '#881337'}
                />
              </linearGradient>
              <radialGradient id={hubGradId} cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
            </defs>

            {/* Outer Track Ring */}
            <circle
              cx="190"
              cy="138"
              r="98"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="18"
            />

            {/* Closed loop rotating energy ring vs Broken dead-end arc */}
            {isClosed ? (
              <g
                className="gf-spin motion-reduce:animate-none"
                style={{
                  transformOrigin: '190px 138px',
                  transformBox: 'view-box',
                }}
              >
                <circle
                  cx="190"
                  cy="138"
                  r="98"
                  fill="none"
                  stroke={`url(#${ringGradId})`}
                  strokeWidth="12"
                  strokeDasharray="115 38"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                <path
                  d="M 190 40 A 98 98 0 0 1 288 138"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Dead-end tangent dropping to Dusty Filing Cabinet */}
                <path
                  d="M 288 138 L 326 196"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="5"
                  strokeDasharray="6 4"
                />
                {/* Filing Cabinet Icon (vector, no emoji) */}
                <g transform="translate(306, 198)">
                  <rect
                    x="0"
                    y="0"
                    width="48"
                    height="56"
                    rx="4"
                    fill="#64748b"
                    stroke="#0f172a"
                    strokeWidth="2"
                  />
                  <line
                    x1="6"
                    y1="19"
                    x2="42"
                    y2="19"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <line
                    x1="6"
                    y1="38"
                    x2="42"
                    y2="38"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="18"
                    y="8"
                    width="12"
                    height="4"
                    rx="1"
                    fill="#e2e8f0"
                  />
                  <rect
                    x="18"
                    y="27"
                    width="12"
                    height="4"
                    rx="1"
                    fill="#e2e8f0"
                  />
                  <rect
                    x="18"
                    y="45"
                    width="12"
                    height="4"
                    rx="1"
                    fill="#e2e8f0"
                  />
                  <text
                    x="24"
                    y="70"
                    textAnchor="middle"
                    fill="#991b1b"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    ARCHIVED
                  </text>
                </g>
              </g>
            )}

            {/* 4 Metallic Quadrant Nodes */}
            {[
              { x: 190, y: 40, letter: 'P', label: 'PLAN', color: '#0284c7' },
              { x: 288, y: 138, letter: 'D', label: 'DO', color: '#059669' },
              { x: 190, y: 236, letter: 'C', label: 'CHECK', color: '#d97706' },
              { x: 92, y: 138, letter: 'A', label: 'ACT', color: '#4f46e5' },
            ].map((node) => {
              const active = isClosed || node.letter === 'P';
              return (
                <g key={node.letter} style={{ opacity: active ? 1 : 0.35 }}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="26"
                    fill={active ? node.color : '#94a3b8'}
                    stroke="#0f172a"
                    strokeWidth="2.2"
                  />
                  <text
                    x={node.x}
                    y={node.y - 1}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="14"
                    fontWeight="900"
                    fontFamily="monospace"
                  >
                    {node.letter}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 13}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            {/* Center Hub Status */}
            <circle
              cx="190"
              cy="138"
              r="50"
              fill={`url(#${hubGradId})`}
              stroke={isClosed ? '#34d399' : '#fb7185'}
              strokeWidth="3"
            />
            <text
              x="190"
              y="134"
              textAnchor="middle"
              fill={isClosed ? '#6ee7b7' : '#fda4af'}
              fontSize="11"
              fontWeight="800"
              fontFamily="monospace"
            >
              {isClosed ? 'LOOP CLOSED' : 'LOOP BROKEN'}
            </text>
            <text
              x="190"
              y="151"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="9"
              fontWeight="700"
              fontFamily="monospace"
            >
              {isClosed ? 'NO REPEAT' : 'REPEATS!'}
            </text>
          </svg>
        </div>

        {/* Right: 4 Institutionalization Pillars */}
        <div className="sm:col-span-6 flex flex-col justify-between gap-2">
          <div className="grid gap-2 sm:grid-cols-2">
            {steps.map((s) => {
              const alive = isClosed || s.id === 'P';
              return (
                <div
                  key={s.id}
                  className={`rounded-lg border p-3 text-xs transition ${
                    alive
                      ? 'border-slate-300 bg-[#FBF9F4] dark:border-slate-700 dark:bg-slate-900/90'
                      : 'border-dashed border-rose-300 bg-rose-50/50 opacity-60 dark:border-rose-800 dark:bg-rose-950/20'
                  }`}
                >
                  <div className="font-extrabold text-slate-900 dark:text-slate-100">
                    {s.title}
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                    {s.detail}
                  </p>
                  <div className="mt-2 inline-block rounded bg-[#EFECE4] px-2 py-0.5 text-[10px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    {alive
                      ? s.target
                      : isAr
                        ? 'معطّل — لم يُنفذ!'
                        : 'Skipped — stalled!'}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className={`rounded-lg border px-3.5 py-2.5 text-xs font-bold ${
              isClosed
                ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
            }`}
          >
            {isClosed
              ? isAr
                ? 'الإغلاق الحقيقي يعني أن التغيير وصل إلى CMMS وSOP والمخازن والتدريب — فاختفى العطل من المصنع كله.'
                : 'True closure means the fix lives inside CMMS, SOPs, spares specs, and training — protecting the entire plant.'
              : isAr
                ? 'توقيع المدير على التقرير وأرشفته لا يغيّر شيئاً في الواقع — نفس العطل سيعود في الوردية أو الشهر التالي.'
                : 'An executive signature in a binder changes nothing on the shop floor — the exact failure will return.'}
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'تُقاس جودة برنامج RCA بنسبة الإجراءات التصحيحية المغلقة والمحققة بالبيانات، لا بعدد التقارير المكتوبة.'
          : 'RCA program maturity is measured by verified closed corrective actions — never by the number of PDF reports written.'}
      </figcaption>
    </figure>
  );
}
