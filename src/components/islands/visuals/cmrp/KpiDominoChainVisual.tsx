import { useState } from 'react';

interface KpiDominoChainVisualProps {
  lang?: 'ar' | 'en';
}

export default function KpiDominoChainVisual({
  lang = 'ar',
}: KpiDominoChainVisualProps) {
  const isAr = lang === 'ar';
  const [state, setState] = useState<'ready' | 'tipped' | 'removed'>('tipped');

  const dominoes = [
    {
      num: '1',
      labelAr: 'خطة عمل',
      labelEn: 'Job Plan',
      color: '#0d9488',
      dark: '#0f766e',
      x: 112,
    },
    {
      num: '2',
      labelAr: 'التزام جدول',
      labelEn: 'Schedule',
      color: '#0284c7',
      dark: '#0369a1',
      x: 248,
    },
    {
      num: '3',
      labelAr: 'CBM / PM',
      labelEn: 'CBM / PM',
      color: '#2563eb',
      dark: '#1d4ed8',
      x: 384,
    },
    {
      num: '4',
      labelAr: 'أعطال أقل',
      labelEn: 'Less Fail',
      color: '#d97706',
      dark: '#b45309',
      x: 520,
    },
    {
      num: '5',
      labelAr: 'ربح وسلامة',
      labelEn: 'Profit/Safe',
      color: '#059669',
      dark: '#047857',
      x: 656,
    },
  ];

  const getRotation = (idx: number) => {
    if (state === 'ready') return 0;
    if (state === 'tipped') {
      // Smooth cascading angles
      return [28, 32, 34, 36, 40][idx];
    }
    // removed: #1 is missing, #2..#5 stand disconnected
    return 0;
  };

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'سلسلة الدومينو السببية: من القيادي إلى النتيجة النهائية'
            : 'Leading → Lagging Domino Chain'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setState('tipped')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              state === 'tipped'
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'إسقاط القطعة 1' : 'Tip #1 (Leading)'}
          </button>
          <button
            type="button"
            onClick={() => setState('removed')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              state === 'removed'
                ? 'border-rose-700 bg-rose-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'حذف القطعة 1 ومطاردة 5' : 'Pull #1 (Chase #5)'}
          </button>
          <button
            type="button"
            onClick={() => setState('ready')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              state === 'ready'
                ? 'border-slate-700 bg-slate-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'إعادة الوقوف' : 'Reset'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 265"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'خمس قطع دومينو توضح أن تحريك خطة العمل القيادية يسقط السلسلة كلها وصولاً إلى الربح والسلامة'
              : 'Five standing dominoes proving tipping Leading #1 drives the full chain to Profit & Safety'
          }
        >
          {/* Warm tabletop horizon */}
          <rect x="28" y="218" width="764" height="14" rx="5" fill="#d6cbb4" />
          <line
            x1="28"
            y1="218"
            x2="792"
            y2="218"
            stroke="#92400e"
            strokeWidth="2"
          />

          {/* Causal arc when tipped */}
          {state === 'tipped' && (
            <path
              d="M 112 68 Q 410 14 700 72"
              fill="none"
              stroke="#059669"
              strokeWidth="3"
              strokeDasharray="6 6"
            />
          )}

          {/* Top outcome ribbon */}
          {state === 'tipped' && (
            <g>
              <rect
                x="594"
                y="26"
                width="174"
                height="28"
                rx="14"
                fill="#059669"
              />
              <text
                x="681"
                y="44"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#ffffff"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : undefined
                }
              >
                {isAr ? 'تحققت النتيجة تلقائياً' : 'Value Unlocked!'}
              </text>
            </g>
          )}

          {state === 'removed' && (
            <g>
              <rect
                x="576"
                y="26"
                width="210"
                height="28"
                rx="14"
                fill="#ffe4e6"
                stroke="#e11d48"
                strokeWidth="2"
              />
              <text
                x="681"
                y="44"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#9f1239"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : undefined
                }
              >
                {isAr
                  ? 'مطاردة #5 بلا سبب = مستحيل!'
                  : 'Chasing #5 Alone Fails!'}
              </text>
            </g>
          )}

          {/* 5 Physical Dominoes */}
          {dominoes.map((d, idx) => {
            const isMissing = state === 'removed' && idx === 0;
            const rot = getRotation(idx);
            const pivotX = d.x + 26;
            const pivotY = 218;

            if (isMissing) {
              return (
                <g key={d.num}>
                  <rect
                    x={d.x - 26}
                    y="88"
                    width="52"
                    height="130"
                    rx="8"
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                  <text
                    x={d.x}
                    y="156"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill="#be123c"
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {isAr ? 'مفقودة' : 'MISSING'}
                  </text>
                </g>
              );
            }

            return (
              <g
                key={d.num}
                style={{
                  transform: `rotate(${rot}deg)`,
                  transformOrigin: `${pivotX}px ${pivotY}px`,
                  transformBox: 'view-box',
                  transition: `transform ${380 + idx * 90}ms cubic-bezier(0.22, 1, 0.36, 1) ${state === 'tipped' ? idx * 80 : 0}ms`,
                }}
              >
                {/* 3D side thickness */}
                <rect
                  x={d.x - 20}
                  y="88"
                  width="52"
                  height="130"
                  rx="8"
                  fill={d.dark}
                />
                {/* Main front face */}
                <rect
                  x={d.x - 26}
                  y="88"
                  width="52"
                  height="130"
                  rx="8"
                  fill={d.color}
                  stroke="#ffffff"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
                {/* Domino divider bar */}
                <line
                  x1={d.x - 16}
                  y1="142"
                  x2={d.x + 16}
                  y2="142"
                  stroke="#ffffff"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                />
                {/* Number top */}
                <text
                  x={d.x}
                  y="124"
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="900"
                  fill="#ffffff"
                >
                  {d.num}
                </text>
                {/* Label bottom */}
                <text
                  x={d.x}
                  y="174"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill="#ffffff"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? d.labelAr : d.labelEn}
                </text>
              </g>
            );
          })}

          {/* Bottom phase span labels */}
          <rect x="82" y="238" width="330" height="20" rx="10" fill="#ccfbf1" />
          <text
            x="247"
            y="252"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#0f766e"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'مؤشرات قيادية (أفعال اليوم)' : 'LEADING (TODAY’S ACTIONS)'}
          </text>
          <rect
            x="490"
            y="238"
            width="222"
            height="20"
            rx="10"
            fill="#ffe4e6"
          />
          <text
            x="601"
            y="252"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#9f1239"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'مؤشرات تأخيرية (النتائج)' : 'LAGGING (OUTCOMES)'}
          </text>
        </svg>

        <div className="mt-3 border-t border-slate-200 pt-2.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
          {state === 'removed'
            ? isAr
              ? 'إدارة الأرباح والسلامة بالصراخ على القطعة #5 دون إصلاح التخطيط (القطعة #1) تُبقي السلسلة متجمدة.'
              : 'Demanding profit and safety at domino #5 without building upstream job plans (#1) leaves the whole chain frozen.'
            : isAr
              ? 'تحسين جودة خطة العمل اليوم يدفع تلقائياً كل القطع التالية نحو أعطال أقل وربح وسلامة مستدامين.'
              : 'Fixing domino #1 (good job planning) triggers a causal cascade through execution all the way to profit and safety.'}
        </div>
      </div>
    </figure>
  );
}
