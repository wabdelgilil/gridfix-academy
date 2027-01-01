import { useId, useState } from 'react';

interface RimeMatrixHeatmapVisualProps {
  lang?: 'ar' | 'en';
}

interface ExampleTicket {
  ecr: number;
  wcr: number;
  code: string;
  ar: string;
  en: string;
}

const EXAMPLES: ExampleTicket[] = [
  {
    ecr: 10,
    wcr: 10,
    code: 'PSV-01',
    ar: 'صمام أمان الغلاية معطل (خطر انفجار)',
    en: 'Boiler PSV Relief Valve Stuck',
  },
  {
    ecr: 9,
    wcr: 9,
    code: 'BLR-P101',
    ar: 'طلمبة تغذية الغلاية (توقف وشيك)',
    en: 'Main Boiler Feed Pump (Imminent Halt)',
  },
  {
    ecr: 8,
    wcr: 8,
    code: 'PKG-CV04',
    ar: 'صيانة وقائية لسير خط التعبئة',
    en: 'Bottleneck Conveyor PM Route',
  },
  {
    ecr: 6,
    wcr: 6,
    code: 'CHL-V09',
    ar: 'معايرة صمام مياه مبردة مساعدة',
    en: 'Auxiliary Chilled-Water Valve',
  },
  {
    ecr: 2,
    wcr: 3,
    code: 'ADM-AC02',
    ar: 'دهان ولمسة تجميلية لتكييف مكتب',
    en: 'Office AC Cosmetic Paint Touch-Up',
  },
];

function getTier(score: number) {
  if (score >= 75) {
    return {
      key: 'P1',
      fill: '#be123c',
      text: '#ffffff',
      ar: 'P1 طوارئ (75–100)',
      en: 'P1 Emergency (75–100)',
      actionAr: 'تدخل فوري؛ يجوز كسر الجدول الأسبوعي بموافقة موثقة.',
      actionEn:
        'Immediate dispatch; schedule break-in permitted with sign-off.',
    };
  }
  if (score >= 50) {
    return {
      key: 'P2',
      fill: '#d97706',
      text: '#ffffff',
      ar: 'P2 عاجل (50–74)',
      en: 'P2 Urgent (50–74)',
      actionAr: 'أولوية عليا؛ تُدرج في خطة الأسبوع القادم دون تأخير.',
      actionEn: 'Top priority; locked into next week’s frozen schedule.',
    };
  }
  if (score >= 25) {
    return {
      key: 'P3',
      fill: '#0284c7',
      text: '#ffffff',
      ar: 'P3 مجدول (25–49)',
      en: 'P3 Scheduled (25–49)',
      actionAr: 'عمل قياسي مخطط؛ يُجدول خلال 2–4 أسابيع مع حزمة كاملة.',
      actionEn: 'Planned backlog; scheduled within 2–4 weeks with full kit.',
    };
  }
  return {
    key: 'P4',
    fill: '#cbd5e1',
    text: '#1e293b',
    ar: 'P4 مؤجل (1–24)',
    en: 'P4 Backlog / Defer (1–24)',
    actionAr: 'يُؤجل إلى التراكم أو العمرات الكبرى أو فائض ساعات الفريق.',
    actionEn: 'Defer to planned backlog, shutdown windows, or slack capacity.',
  };
}

export default function RimeMatrixHeatmapVisual({
  lang = 'ar',
}: RimeMatrixHeatmapVisualProps) {
  const [selected, setSelected] = useState<{ ecr: number; wcr: number }>({
    ecr: 9,
    wcr: 9,
  });
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  const score = selected.ecr * selected.wcr;
  const tier = getTier(score);
  const matchedExample = EXAMPLES.find(
    (ex) => ex.ecr === selected.ecr && ex.wcr === selected.wcr
  );

  const cellW = 54;
  const cellH = 30;
  const originX = 112;
  const originY = 42;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الهدف: استكشاف مصفوفة RIME الحرارية (10×10) وفئات الأولوية الأربع من 1 إلى 100'
            : 'Objective: Explore the 10×10 RIME priority heatmap across the four score bands (1–100)'}
        </span>
        <span
          dir="ltr"
          className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] text-sky-200"
        >
          RIME = ECR × WCR
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-3 sm:p-4 dark:bg-slate-950/60">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
          {/* SVG 10x10 Heatmap */}
          <svg
            viewBox="0 0 680 388"
            className="h-auto w-full rounded-lg border border-slate-300/90 bg-[#FBF9F5] dark:border-slate-700"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مصفوفة حرارية تفاعلية لحساب مؤشر RIME بضرب حرجية الأصل في فئة العمل'
                : 'Interactive 10x10 RIME priority heatmap multiplying ECR by WCR'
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
                  stroke="#e7e2d6"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>

            <rect width="680" height="388" fill={`url(#${gridId})`} />

            {/* Top X-axis label */}
            <text
              x={originX + 5 * cellW}
              y="22"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              WORK CLASS RATING (WCR: 1 → 10)
            </text>

            {/* Left Y-axis label */}
            <text
              x="24"
              y={originY + 5 * cellH}
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              transform={`rotate(-90 24 ${originY + 5 * cellH})`}
            >
              EQUIPMENT CRITICALITY (ECR: 1 → 10)
            </text>

            {/* WCR Column headers */}
            {Array.from({ length: 10 }, (_, idx) => idx + 1).map((wcr) => (
              <text
                key={`h-${wcr}`}
                x={originX + (wcr - 1) * cellW + cellW / 2}
                y={originY - 7}
                textAnchor="middle"
                fill={selected.wcr === wcr ? '#0f172a' : '#475569'}
                fontSize="11"
                fontWeight={selected.wcr === wcr ? '900' : '700'}
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {wcr}
              </text>
            ))}

            {/* 10x10 Matrix Rows (ECR 10 at top down to 1 at bottom) */}
            {Array.from({ length: 10 }, (_, r) => 10 - r).map((ecr, rowIdx) => (
              <g key={`row-${ecr}`}>
                <text
                  x={originX - 16}
                  y={originY + rowIdx * cellH + cellH / 2 + 4}
                  textAnchor="end"
                  fill={selected.ecr === ecr ? '#0f172a' : '#475569'}
                  fontSize="11"
                  fontWeight={selected.ecr === ecr ? '900' : '700'}
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {ecr}
                </text>
                {Array.from({ length: 10 }, (_, c) => c + 1).map(
                  (wcr, colIdx) => {
                    const val = ecr * wcr;
                    const cellTier = getTier(val);
                    const isSelected =
                      selected.ecr === ecr && selected.wcr === wcr;
                    const hasExample = EXAMPLES.some(
                      (ex) => ex.ecr === ecr && ex.wcr === wcr
                    );
                    const x = originX + colIdx * cellW;
                    const y = originY + rowIdx * cellH;

                    return (
                      <g
                        key={`${ecr}-${wcr}`}
                        onClick={() => setSelected({ ecr, wcr })}
                        role="button"
                        tabIndex={0}
                        aria-label={`ECR ${ecr} × WCR ${wcr} = RIME ${val}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelected({ ecr, wcr });
                          }
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        <rect
                          x={x + 1.5}
                          y={y + 1.5}
                          width={cellW - 3}
                          height={cellH - 3}
                          rx="4"
                          fill={cellTier.fill}
                          stroke={
                            isSelected
                              ? '#0f172a'
                              : hasExample
                                ? '#fef08a'
                                : 'transparent'
                          }
                          strokeWidth={isSelected ? 2.6 : hasExample ? 1.8 : 0}
                        />
                        <text
                          x={x + cellW / 2}
                          y={y + cellH / 2 + 4}
                          textAnchor="middle"
                          fill={cellTier.text}
                          fontSize="11"
                          fontWeight={isSelected || hasExample ? '900' : '700'}
                          fontFamily="ui-monospace, SFMono-Regular, monospace"
                        >
                          {val}
                        </text>
                        {hasExample && (
                          <circle
                            cx={x + cellW - 7}
                            cy={y + 7}
                            r="3"
                            fill="#fef08a"
                            stroke="#0f172a"
                            strokeWidth="0.8"
                          />
                        )}
                      </g>
                    );
                  }
                )}
              </g>
            ))}

            {/* Color legend strip inside SVG footer */}
            {[
              { x: 112, w: 128, c: '#be123c', label: 'P1: 75–100 EMERG' },
              { x: 250, w: 122, c: '#d97706', label: 'P2: 50–74 URGENT' },
              { x: 382, w: 126, c: '#0284c7', label: 'P3: 25–49 SCHED' },
              {
                x: 518,
                w: 132,
                c: '#cbd5e1',
                label: 'P4: 1–24 DEFER',
                dark: true,
              },
            ].map((lg) => (
              <g key={lg.label}>
                <rect
                  x={lg.x}
                  y="354"
                  width={lg.w}
                  height="22"
                  rx="4"
                  fill={lg.c}
                />
                <text
                  x={lg.x + lg.w / 2}
                  y="368.5"
                  textAnchor="middle"
                  fill={lg.dark ? '#0f172a' : '#ffffff'}
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {lg.label}
                </text>
              </g>
            ))}
          </svg>

          {/* Right Inspection Desk Panel */}
          <div className="flex flex-col justify-between gap-3">
            <div className="rounded-xl bg-[#0f172a] p-4 text-slate-100">
              <div className="text-[11px] font-bold text-slate-300">
                {isAr ? 'الخلية المختارة' : 'Selected Cell'}
              </div>
              <div
                dir="ltr"
                className="mt-1 font-mono text-3xl font-black text-white"
              >
                {score}
                <span className="ml-1 text-sm font-semibold text-slate-300">
                  / 100
                </span>
              </div>
              <div dir="ltr" className="mt-1 font-mono text-xs text-sky-300">
                ECR {selected.ecr} × WCR {selected.wcr} = {score}
              </div>

              <div
                className="mt-3 rounded-md px-2.5 py-1.5 text-center text-xs font-bold"
                style={{ backgroundColor: tier.fill, color: tier.text }}
              >
                {isAr ? tier.ar : tier.en}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200">
                {isAr ? tier.actionAr : tier.actionEn}
              </p>

              {matchedExample && (
                <div className="mt-3 rounded-md border border-amber-400/50 bg-amber-500/15 px-2.5 py-2 text-[11px] text-amber-100">
                  <div dir="ltr" className="font-mono font-bold text-amber-300">
                    {matchedExample.code}
                  </div>
                  <div className="mt-0.5">
                    {isAr ? matchedExample.ar : matchedExample.en}
                  </div>
                </div>
              )}
            </div>

            {/* Quick plant example pins */}
            <div className="rounded-xl border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <div className="mb-2 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                {isAr ? 'بطاقات مرجعية من المصنع:' : 'Plant Ticket Presets:'}
              </div>
              <div className="flex flex-col gap-1.5">
                {EXAMPLES.map((ex) => {
                  const active =
                    selected.ecr === ex.ecr && selected.wcr === ex.wcr;
                  return (
                    <button
                      key={ex.code}
                      type="button"
                      onClick={() => setSelected({ ecr: ex.ecr, wcr: ex.wcr })}
                      className={`flex cursor-pointer items-center justify-between rounded-md border px-2.5 py-1.5 text-start text-[11px] transition-colors motion-reduce:transition-none ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-400 dark:bg-sky-900/60'
                          : 'border-slate-200 bg-[#F7F5F0] text-slate-800 hover:bg-slate-200/70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span className="truncate font-semibold">
                        {isAr ? ex.ar : ex.en}
                      </span>
                      <span
                        dir="ltr"
                        className={`ms-2 shrink-0 font-mono text-[10px] font-bold ${active ? 'text-amber-300' : 'text-slate-600 dark:text-slate-300'}`}
                      >
                        {ex.ecr * ex.wcr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
