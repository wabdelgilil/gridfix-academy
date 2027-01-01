import { useId, useState } from 'react';

interface SchedulingWeeklyWallboardVisualProps {
  lang?: 'ar' | 'en';
}

interface MagBlock {
  tech: number;
  day: number; // 0..4 (Sun..Thu) or 5 (Overflow)
  span: number; // width in day units
  label: string;
  color: string;
  minMode: '70' | '100' | '120';
}

const TECHS = [
  { name: 'Sami', craft: 'Mech' },
  { name: 'Adel', craft: 'Elec' },
  { name: 'Omar', craft: 'I&C' },
  { name: 'Nour', craft: 'Mech' },
];

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU'];

const BLOCKS: MagBlock[] = [
  // Row 0: Sami (Mech)
  {
    tech: 0,
    day: 0,
    span: 1,
    label: 'P-104 Seal',
    color: '#0369a1',
    minMode: '70',
  },
  {
    tech: 0,
    day: 1,
    span: 1,
    label: 'C-201 Align',
    color: '#0f766e',
    minMode: '70',
  },
  {
    tech: 0,
    day: 2,
    span: 1,
    label: 'V-42 Pack',
    color: '#0369a1',
    minMode: '70',
  },
  {
    tech: 0,
    day: 3,
    span: 1,
    label: 'G-112 Brg',
    color: '#0f766e',
    minMode: '100',
  },
  {
    tech: 0,
    day: 4,
    span: 1,
    label: 'P-108 PM',
    color: '#047857',
    minMode: '100',
  },
  {
    tech: 0,
    day: 5,
    span: 0.9,
    label: 'OT: P-119',
    color: '#be123c',
    minMode: '120',
  },
  // Row 1: Adel (Elec)
  {
    tech: 1,
    day: 0,
    span: 1,
    label: 'M-07 Megger',
    color: '#b45309',
    minMode: '70',
  },
  {
    tech: 1,
    day: 1,
    span: 1,
    label: 'MCC-2 Bus',
    color: '#b45309',
    minMode: '70',
  },
  {
    tech: 1,
    day: 2,
    span: 1,
    label: 'VFD-4 Cal',
    color: '#9a3412',
    minMode: '100',
  },
  {
    tech: 1,
    day: 3,
    span: 1,
    label: 'SWG-1 IR',
    color: '#b45309',
    minMode: '70',
  },
  {
    tech: 1,
    day: 4,
    span: 1,
    label: 'UPS Test',
    color: '#047857',
    minMode: '100',
  },
  {
    tech: 1,
    day: 5,
    span: 0.9,
    label: 'OT: TR-02',
    color: '#be123c',
    minMode: '120',
  },
  // Row 2: Omar (I&C)
  {
    tech: 2,
    day: 0,
    span: 1,
    label: 'PT-14 Loop',
    color: '#4338ca',
    minMode: '70',
  },
  {
    tech: 2,
    day: 1,
    span: 1,
    label: 'FCV-8 Tun',
    color: '#4338ca',
    minMode: '100',
  },
  {
    tech: 2,
    day: 2,
    span: 1,
    label: 'TT-22 Cal',
    color: '#6d28d9',
    minMode: '70',
  },
  {
    tech: 2,
    day: 3,
    span: 1,
    label: 'ESD-3 Chk',
    color: '#4338ca',
    minMode: '70',
  },
  {
    tech: 2,
    day: 4,
    span: 1,
    label: 'PLC Back',
    color: '#047857',
    minMode: '100',
  },
  // Row 3: Nour (Mech)
  {
    tech: 3,
    day: 0,
    span: 1,
    label: 'F-305 Belt',
    color: '#0369a1',
    minMode: '70',
  },
  {
    tech: 3,
    day: 1,
    span: 1,
    label: 'HX-04 Flsh',
    color: '#0f766e',
    minMode: '70',
  },
  {
    tech: 3,
    day: 2,
    span: 1,
    label: 'C-202 Lube',
    color: '#047857',
    minMode: '70',
  },
  {
    tech: 3,
    day: 3,
    span: 1,
    label: 'P-110 Cplg',
    color: '#0369a1',
    minMode: '100',
  },
  {
    tech: 3,
    day: 4,
    span: 1,
    label: 'T-09 Insp',
    color: '#0f766e',
    minMode: '100',
  },
  {
    tech: 3,
    day: 5,
    span: 0.9,
    label: 'OT: AG-05',
    color: '#be123c',
    minMode: '120',
  },
];

export default function SchedulingWeeklyWallboardVisual({
  lang = 'ar',
}: SchedulingWeeklyWallboardVisualProps) {
  const [load, setLoad] = useState<'70' | '100' | '120'>('100');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const boardGradId = `${uid}-board`;

  const visibleBlocks = BLOCKS.filter((b) => {
    if (load === '70') return b.minMode === '70';
    if (load === '100') return b.minMode === '70' || b.minMode === '100';
    return true;
  });

  const fillPct = load === '70' ? 70 : load === '100' ? 100 : 120;
  const barWidth = Math.min(480, Math.round((fillPct / 120) * 480));
  const colW = 104;
  const startX = 114;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 3: لوحة الحائط المغناطيسية الأسبوعية (الأحد ← الخميس)'
            : 'Plate 3: Magnetic Sun → Thu Crew Schedule Wallboard'}
        </span>
        <div
          className="inline-flex rounded-md border border-slate-400/60 bg-[#F7F5F0] p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900"
          role="group"
          aria-label={isAr ? 'مستوى تحميل الجدول' : 'Schedule load level'}
        >
          {(
            [
              {
                id: '70',
                ar: '70% فراغ',
                en: '70% Slack',
                cls: 'bg-amber-600 text-white',
              },
              {
                id: '100',
                ar: '100% بالمر',
                en: '100% Doc Palmer',
                cls: 'bg-emerald-700 text-white',
              },
              {
                id: '120',
                ar: '120% إرهاق',
                en: '120% Overbooked',
                cls: 'bg-rose-700 text-white',
              },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setLoad(opt.id)}
              className={`rounded px-2.5 py-1 transition-colors motion-reduce:transition-none ${
                load === opt.id
                  ? opt.cls
                  : 'text-slate-700 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {isAr ? opt.ar : opt.en}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 302"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'لوحة حائط أسبوعية مغناطيسية تعرض توزيع أوامر الشغل بالاسم على أربعة فنيين من الأحد إلى الخميس مع شريط نسبة التحميل'
              : 'Magnetic weekly schedule wallboard showing named craft assignments across four technicians from Sunday to Thursday with a load fill bar'
          }
        >
          <defs>
            <linearGradient id={boardGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
          </defs>

          {/* Outer aluminum whiteboard frame */}
          <rect x="18" y="14" width="724" height="248" rx="10" fill="#94a3b8" />
          <rect
            x="24"
            y="20"
            width="712"
            height="236"
            rx="6"
            fill={`url(#${boardGradId})`}
          />

          {/* Overflow zone highlight (x = 634..732) */}
          <rect
            x="634"
            y="44"
            width="98"
            height="198"
            rx="4"
            fill={load === '120' ? '#ffe4e6' : '#f8fafc'}
            stroke={load === '120' ? '#e11d48' : '#cbd5e1'}
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text
            x="683"
            y="36"
            textAnchor="middle"
            fill={load === '120' ? '#be123c' : '#64748b'}
            fontSize="9.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            OVERFLOW / OT
          </text>

          {/* Day headers */}
          {DAYS.map((day, idx) => (
            <g key={day}>
              <text
                x={startX + idx * colW + colW / 2}
                y="36"
                textAnchor="middle"
                fill="#1e293b"
                fontSize="10.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {day}
              </text>
              <line
                x1={startX + idx * colW}
                y1="44"
                x2={startX + idx * colW}
                y2="242"
                stroke="#cbd5e1"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Ops release window brackets */}
          <g fill="none" stroke="#0284c7" strokeWidth="1.5">
            <path d="M 118 52 L 118 46 L 214 46 L 214 52" />
            <path d="M 222 52 L 222 46 L 318 46 L 318 52" />
          </g>
          <text
            x="218"
            y="59"
            textAnchor="middle"
            fill="#0369a1"
            fontSize="8"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            [ OPS RELEASE WINDOW ]
          </text>

          {/* Technician lanes */}
          {TECHS.map((tech, r) => {
            const rowY = 66 + r * 44;
            return (
              <g key={tech.name}>
                <line
                  x1="28"
                  y1={rowY}
                  x2="730"
                  y2={rowY}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x="38"
                  y={rowY + 19}
                  fill="#0f172a"
                  fontSize="11.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {tech.name}
                </text>
                <text
                  x="38"
                  y={rowY + 32}
                  fill="#64748b"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {tech.craft}
                </text>
              </g>
            );
          })}

          {/* Magnetic task bars */}
          {visibleBlocks.map((b) => {
            const bx = b.day < 5 ? startX + b.day * colW + 4 : 640;
            const bw = b.day < 5 ? colW * b.span - 8 : 86;
            const by = 66 + b.tech * 44 + 8;
            return (
              <g key={`${b.tech}-${b.day}-${b.label}`}>
                <rect
                  x={bx + 1}
                  y={by + 2}
                  width={bw}
                  height="28"
                  rx="4"
                  fill="#0f172a"
                  opacity="0.16"
                />
                <rect
                  x={bx}
                  y={by}
                  width={bw}
                  height="28"
                  rx="4"
                  fill={b.color}
                />
                {/* Tiny magnet pin */}
                <circle cx={bx + 9} cy={by + 14} r="3" fill="#e2e8f0" />
                <text
                  x={bx + 16}
                  y={by + 17.5}
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {b.label}
                </text>
              </g>
            );
          })}

          {/* Marker tray */}
          <rect x="260" y="256" width="240" height="8" rx="3" fill="#64748b" />
          <rect x="282" y="252" width="46" height="5" rx="2" fill="#0369a1" />
          <rect x="336" y="252" width="46" height="5" rx="2" fill="#047857" />
          <rect x="390" y="252" width="46" height="5" rx="2" fill="#be123c" />

          {/* Bottom live 100% Load Fill Bar */}
          <text
            x="24"
            y="286"
            fill="#1e293b"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            WEEKLY LOAD
          </text>
          <rect x="122" y="274" width="480" height="16" rx="8" fill="#cbd5e1" />
          <rect
            x="122"
            y="274"
            width={barWidth}
            height="16"
            rx="8"
            fill={
              load === '100' ? '#047857' : load === '70' ? '#d97706' : '#be123c'
            }
          />
          {/* 100% marker tick */}
          <line
            x1="522"
            y1="269"
            x2="522"
            y2="295"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <text
            x="522"
            y="268"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            100%
          </text>
          <text
            x="616"
            y="286"
            fill={
              load === '100' ? '#065f46' : load === '70' ? '#92400e' : '#9f1239'
            }
            fontSize="12"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {fillPct}% (
            {load === '70' ? 'SLACK' : load === '100' ? 'TARGET' : 'OVERFLOW'})
          </text>
        </svg>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
        {load === '70'
          ? isAr
            ? 'الفراغات البيضاء على اللوحة (30%) تفتح الباب لتمدد المهام دون إنتاج إضافي — نفس الخسارة التي يحذّر منها قانون باركنسون.'
            : 'The blank 30% magnetic slots invite existing jobs to stretch without extra output — the classic Parkinson’s Law drain.'
          : load === '100'
            ? isAr
              ? 'كل يوم مليء بأعمال جاهزة ومخصصة باسم الفني، ومتناسقة مع نوافذ تسليم العمليات (Ops Window) حتى الخميس.'
              : 'Every day slot is filled with ready work assigned to a named technician and aligned with Operations release windows.'
            : isAr
              ? 'تجاوز 100% يرمي الأوامر الزائدة إلى منطقة العمل الإضافي والتأجيل، فيدمر الالتزام بالجدول ويرفع إرهاق الفنيين.'
              : 'Overbooking past 100% pushes jobs into the red overflow/overtime zone, eroding schedule compliance and burning out the crew.'}
      </figcaption>
    </figure>
  );
}
