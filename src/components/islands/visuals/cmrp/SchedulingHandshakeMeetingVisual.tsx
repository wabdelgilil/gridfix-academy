import { useId, useState } from 'react';

interface SchedulingHandshakeMeetingVisualProps {
  lang?: 'ar' | 'en';
}

const STEPS = [
  {
    id: 0,
    tag: 'WED',
    titleAr: 'الأربعاء: تحضير القائمة',
    titleEn: 'Wed: Draft Ready List',
    noteAr:
      'يجمع المجدول حزم العمل الجاهزة (RTS) فقط، ويرسل مسودة الأسبوع القادم للإنتاج والمشرفين لمراجعتها مسبقاً.',
    noteEn:
      'The scheduler pulls only RTS-cleared packages and distributes the draft week ahead of time for Ops review.',
  },
  {
    id: 1,
    tag: 'THU',
    titleAr: 'الخميس: اجتماع 30 دقيقة',
    titleEn: 'Thu: 30-Min Joint Meeting',
    noteAr:
      'يجتمع ممثل العمليات ومشرفو الصيانة لحسم نوافذ التوقف، حل التعارضات، والتوقيع المتبادل على خطة الأسبوع.',
    noteEn:
      'Operations and Maintenance supervisors meet for 30 minutes to lock release windows, clear clashes, and commit.',
  },
  {
    id: 2,
    tag: 'FRI',
    titleAr: 'الجمعة: تجميد الجدول',
    titleEn: 'Fri: Frozen Schedule',
    noteAr:
      'يُغلق الجدول الأسبوعي رسمياً ويبدأ المستودع في تجهيز صناديق القطع (Kitting) للأحد دون تعديلات عشوائية.',
    noteEn:
      'The schedule freezes formally; the storeroom stages kits for Sunday so execution begins without churn.',
  },
];

export default function SchedulingHandshakeMeetingVisual({
  lang = 'ar',
}: SchedulingHandshakeMeetingVisualProps) {
  const [step, setStep] = useState(2);
  const [signed, setSigned] = useState(true);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  const nodes = [
    { cx: 118, cy: 138, label: 'WED PREP', sub: 'RTS Backlog' },
    { cx: 294, cy: 76, label: 'THU 30-MIN', sub: 'Joint Review' },
    { cx: 470, cy: 138, label: 'FRI FREEZE', sub: 'Locked Plan' },
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 4: قوس التنسيق الأسبوعي وختما الاعتماد المتبادل'
            : 'Plate 4: 3-Milestone Coordination Arc & Dual Signature Seal'}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setStep(s.id);
                setSigned(true);
              }}
              className={`rounded px-2.5 py-1 text-[11px] font-bold transition-colors motion-reduce:transition-none ${
                step === s.id && signed
                  ? 'bg-slate-800 text-white dark:bg-sky-600'
                  : 'border border-slate-400/60 bg-[#F7F5F0] text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {s.tag}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSigned((v) => !v)}
            className={`rounded px-2.5 py-1 text-[11px] font-bold transition-colors motion-reduce:transition-none ${
              signed ? 'bg-emerald-700 text-white' : 'bg-rose-700 text-white'
            }`}
          >
            {signed
              ? isAr
                ? 'مُوقَّع من الطرفين'
                : 'Dual Signed'
              : isAr
                ? 'بدون اجتماع'
                : 'Skipped Meeting'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 250"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'قوس تنسيق من ثلاث محطات الأربعاء ثم الخميس ثم الجمعة ينتهي بوثيقة عقد عليها ختما موافقة التشغيل والصيانة'
              : 'Three-milestone coordination arc from Wednesday prep through Thursday meeting to Friday freeze leading to a dual-stamped contract sheet'
          }
        >
          <defs>
            <pattern
              id={gridId}
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 26 0 L 0 0 0 26"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.5"
                opacity="0.5"
              />
            </pattern>
          </defs>

          <rect width="760" height="250" fill={`url(#${gridId})`} />

          {/* Sweeping arc path */}
          <path
            d="M 118 138 Q 294 10 470 138"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="4"
            strokeDasharray={signed ? 'none' : '8 6'}
          />
          {signed && (
            <path
              d={
                step === 0
                  ? 'M 118 138 Q 118 138 118 138'
                  : step === 1
                    ? 'M 118 138 Q 206 74 294 76'
                    : 'M 118 138 Q 294 10 470 138'
              }
              fill="none"
              stroke="#047857"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          {/* Arrow head toward contract sheet */}
          <line
            x1="494"
            y1="138"
            x2="528"
            y2="138"
            stroke={signed ? '#047857' : '#be123c'}
            strokeWidth="3"
          />
          <polygon
            points="526,131 540,138 526,145"
            fill={signed ? '#047857' : '#be123c'}
          />

          {/* 3 Milestone Nodes */}
          {nodes.map((n, idx) => {
            const active = signed && idx <= step;
            return (
              <g key={n.label}>
                <circle
                  cx={n.cx}
                  cy={n.cy}
                  r="24"
                  fill={active ? '#0f172a' : '#e2e8f0'}
                  stroke={active ? '#047857' : '#94a3b8'}
                  strokeWidth="3"
                />
                <text
                  x={n.cx}
                  y={n.cy + 4}
                  textAnchor="middle"
                  fill={active ? '#f8fafc' : '#475569'}
                  fontSize="11"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  0{idx + 1}
                </text>
                <rect
                  x={n.cx - 48}
                  y={n.cy + 32}
                  width="96"
                  height="32"
                  rx="4"
                  fill="#ffffff"
                  stroke={active ? '#047857' : '#cbd5e1'}
                  strokeWidth="1.2"
                />
                <text
                  x={n.cx}
                  y={n.cy + 46}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {n.label}
                </text>
                <text
                  x={n.cx}
                  y={n.cy + 58}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {n.sub}
                </text>
              </g>
            );
          })}

          {/* Parchment Contract Sheet */}
          <rect
            x="548"
            y="30"
            width="184"
            height="192"
            rx="6"
            fill="#0f172a"
            opacity="0.12"
            transform="translate(4,5)"
          />
          <rect
            x="548"
            y="30"
            width="184"
            height="192"
            rx="6"
            fill="#fffdf8"
            stroke="#64748b"
            strokeWidth="1.5"
          />
          <text
            x="640"
            y="54"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="11"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            WEEKLY CONTRACT
          </text>
          <line
            x1="566"
            y1="64"
            x2="714"
            y2="64"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          {[80, 96, 112].map((ly) => (
            <line
              key={ly}
              x1="568"
              y1={ly}
              x2={ly === 112 ? '668' : '708'}
              y2={ly}
              stroke="#cbd5e1"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}

          {/* Dual Rubber Approval Stamps */}
          {signed ? (
            <>
              <g transform="rotate(-8 602 158)">
                <rect
                  x="560"
                  y="142"
                  width="86"
                  height="32"
                  rx="4"
                  fill="none"
                  stroke="#0369a1"
                  strokeWidth="2.5"
                />
                <text
                  x="603"
                  y="156"
                  textAnchor="middle"
                  fill="#0369a1"
                  fontSize="9"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  OPS
                </text>
                <text
                  x="603"
                  y="168"
                  textAnchor="middle"
                  fill="#0369a1"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  SIGN-OFF
                </text>
              </g>
              <g transform="rotate(7 678 184)">
                <rect
                  x="634"
                  y="168"
                  width="86"
                  height="32"
                  rx="4"
                  fill="none"
                  stroke="#047857"
                  strokeWidth="2.5"
                />
                <text
                  x="677"
                  y="182"
                  textAnchor="middle"
                  fill="#047857"
                  fontSize="9"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  MAINT
                </text>
                <text
                  x="677"
                  y="194"
                  textAnchor="middle"
                  fill="#047857"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  SIGN-OFF
                </text>
              </g>
            </>
          ) : (
            <g transform="rotate(-12 640 166)">
              <rect
                x="574"
                y="146"
                width="132"
                height="40"
                rx="4"
                fill="none"
                stroke="#be123c"
                strokeWidth="3"
              />
              <text
                x="640"
                y="164"
                textAnchor="middle"
                fill="#be123c"
                fontSize="11"
                fontWeight="900"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                CONFLICT
              </text>
              <text
                x="640"
                y="179"
                textAnchor="middle"
                fill="#be123c"
                fontSize="9"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                NO OPS ACCESS
              </text>
            </g>
          )}
        </svg>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
        {signed
          ? isAr
            ? `${STEPS[step].titleAr}: ${STEPS[step].noteAr}`
            : `${STEPS[step].titleEn}: ${STEPS[step].noteEn}`
          : isAr
            ? 'عند تجاوز اجتماع الخميس، تصبح خطة الأسبوع قائمة أمنيات من طرف واحد وتتصادم يوم الأحد مع أولويات التشغيل.'
            : 'Skipping Thursday’s joint meeting turns the schedule into a one-sided wish list that collides with Production priorities on Sunday morning.'}
      </figcaption>
    </figure>
  );
}
