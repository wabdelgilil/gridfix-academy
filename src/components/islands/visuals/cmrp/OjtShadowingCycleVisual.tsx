import { useId, useState } from 'react';

interface OjtShadowingCycleVisualProps {
  lang?: 'ar' | 'en';
}

interface SplitSpec {
  id: 'balanced' | 'ballroom';
  labelAr: string;
  labelEn: string;
  ojt: number;
  coach: number;
  classPct: number;
  captionAr: string;
  captionEn: string;
}

const SPLITS: SplitSpec[] = [
  {
    id: 'balanced',
    labelAr: 'نموذج 70–20–10 الصناعي',
    labelEn: 'Industrial 70–20–10',
    ojt: 70,
    coach: 20,
    classPct: 10,
    captionAr:
      'الإتقان الصناعي الحقيقي يتشكّل بجانب المعدة: 70% ممارسة عملية (OJT)، 20% توجيه وإشراف زميل خبير، و10% فقط قاعة تدريبية.',
    captionEn:
      'Industrial mastery happens beside live assets: 70% structured On-the-Job practice, 20% peer coaching, and just 10% formal classroom.',
  },
  {
    id: 'ballroom',
    labelAr: 'فخ قاعات الفنادق (مقلوب)',
    labelEn: 'Inverted Hotel-Room Trap',
    ojt: 15,
    coach: 10,
    classPct: 75,
    captionAr:
      'عندما تستهلك المحاضرات 75% من الجهد بلا تطبيق ميداني ولا متابعة مدرب، يتبخر أكثر من نصف المحتوى خلال أسابيع قليلة.',
    captionEn:
      'When 75% of training sits in a hotel ballroom with little shadowing or OJT follow-through, field behavior barely moves.',
  },
];

function arcStrokeDash(pct: number, circumference: number) {
  return (pct / 100) * circumference;
}

export default function OjtShadowingCycleVisual({
  lang = 'ar',
}: OjtShadowingCycleVisualProps) {
  const [splitId, setSplitId] = useState<'balanced' | 'ballroom'>('balanced');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `${uid}-paper`;
  const split = SPLITS.find((s) => s.id === splitId) ?? SPLITS[0];

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const cx = 248;
  const cy = 148;
  const r = 90;
  const C = 2 * Math.PI * r;

  const lenOjt = arcStrokeDash(split.ojt, C);
  const lenCoach = arcStrokeDash(split.coach, C);
  const lenClass = arcStrokeDash(split.classPct, C);

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'حلقة التعلّم 70–20–10: أين يكتسب الفني المهارة الحقيقية؟'
            : '70–20–10 Learning Ring: Where Real Craft Mastery Happens'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          70% OJT • 20% Coach • 10% Class
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 296"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `حلقة تعلم بنسبة ${split.ojt}% تدريب عملي و${split.coach}% توجيه و${split.classPct}% قاعة`
              : `Learning ring showing ${split.ojt}% OJT, ${split.coach}% coaching, ${split.classPct}% classroom`
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFEADE" />
            </linearGradient>
          </defs>

          <rect width="760" height="296" fill={`url(#${bgGradId})`} />

          {/* Background ring track */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="36"
          />

          {/* OJT 70% segment (Emerald) */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#059669"
            strokeWidth="36"
            strokeDasharray={`${lenOjt} ${C}`}
            strokeDashoffset="0"
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{
              transition:
                'stroke-dasharray 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="motion-reduce:transition-none"
          />

          {/* Coaching 20% segment (Sky) */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#0284C7"
            strokeWidth="36"
            strokeDasharray={`${lenCoach} ${C}`}
            strokeDashoffset={-lenOjt}
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{
              transition:
                'stroke-dasharray 420ms cubic-bezier(0.22, 1, 0.36, 1), stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="motion-reduce:transition-none"
          />

          {/* Classroom 10% segment (Amber/Rose) */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={split.id === 'balanced' ? '#D97706' : '#BE123C'}
            strokeWidth="36"
            strokeDasharray={`${lenClass} ${C}`}
            strokeDashoffset={-(lenOjt + lenCoach)}
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{
              transition:
                'stroke-dasharray 420ms cubic-bezier(0.22, 1, 0.36, 1), stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="motion-reduce:transition-none"
          />

          {/* Center readout */}
          <text
            x={cx}
            y={cy - 8}
            textAnchor="middle"
            fill={split.id === 'balanced' ? '#047857' : '#BE123C'}
            fontSize="28"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {split.ojt}%
          </text>
          <text
            x={cx}
            y={cy + 16}
            textAnchor="middle"
            fill="#334155"
            fontSize="11"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isAr ? 'ممارسة عملية (OJT)' : 'Hands-On OJT'}
          </text>

          {/* Right side clear breakdown */}
          <g transform="translate(418, 60)">
            {/* OJT row */}
            <rect x="0" y="0" width="16" height="16" rx="4" fill="#059669" />
            <text
              x="26"
              y="13"
              fill="#0F172A"
              fontSize="12.5"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr
                ? `${split.ojt}% — تدريب على رأس العمل (OJT)`
                : `${split.ojt}% — On-the-Job Practice (OJT)`}
            </text>
            <text
              x="26"
              y="31"
              fill="#475569"
              fontSize="10"
              fontWeight="600"
              style={arabicTextStyle}
            >
              {isAr
                ? 'فك وتركيب ومحاذاة حقيقية بإجراءات قياسية SOP'
                : 'Live alignment, seal swaps & torque under SOPs'}
            </text>

            {/* Coaching row */}
            <rect x="0" y="62" width="16" height="16" rx="4" fill="#0284C7" />
            <text
              x="26"
              y="75"
              fill="#0F172A"
              fontSize="12.5"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr
                ? `${split.coach}% — توجيه ومرافقة خبير (L4)`
                : `${split.coach}% — Coaching & Shadowing (L4)`}
            </text>
            <text
              x="26"
              y="93"
              fill="#475569"
              fontSize="10"
              fontWeight="600"
              style={arabicTextStyle}
            >
              {isAr
                ? 'ملاحظة مباشرة وتصحيح الأخطاء في لحظتها'
                : 'Real-time feedback from a master technician'}
            </text>

            {/* Classroom row */}
            <rect
              x="0"
              y="124"
              width="16"
              height="16"
              rx="4"
              fill={split.id === 'balanced' ? '#D97706' : '#BE123C'}
            />
            <text
              x="26"
              y="137"
              fill="#0F172A"
              fontSize="12.5"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr
                ? `${split.classPct}% — قاعة وشرح نظري`
                : `${split.classPct}% — Formal Classroom`}
            </text>
            <text
              x="26"
              y="155"
              fill="#475569"
              fontSize="10"
              fontWeight="600"
              style={arabicTextStyle}
            >
              {isAr
                ? 'الأساسيات ومعايير السلامة قبل دخول الورشة'
                : 'Foundations & safety theory before the shop floor'}
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          {SPLITS.map((s) => {
            const isSel = s.id === splitId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSplitId(s.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  isSel
                    ? s.id === 'balanced'
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'bg-rose-700 text-white shadow-sm'
                    : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {isAr ? s.labelAr : s.labelEn}
              </button>
            );
          })}
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr ? split.captionAr : split.captionEn}
        </figcaption>
      </div>
    </figure>
  );
}
