import { useId, useState } from 'react';

interface JobPackageAnatomyVisualProps {
  lang?: 'ar' | 'en';
}

interface BinderTab {
  id: string;
  num: string;
  shortEn: string;
  titleAr: string;
  titleEn: string;
  color: string;
  code: string;
  lines: string[];
  noteAr: string;
  noteEn: string;
}

const TABS: BinderTab[] = [
  {
    id: 'scope',
    num: '01',
    shortEn: 'SOP',
    titleAr: '1. نطاق العمل والخطوات (SOP)',
    titleEn: '1. Clear Scope & Steps (SOP)',
    color: '#0284c7',
    code: 'SOP-P204-SEAL-R3',
    lines: [
      '1. Isolate suction/discharge; verify zero pressure.',
      '2. Match-mark coupling; record shaft runout.',
      '3. Pull bearing housing & extract failed seal.',
      '4. Fit cartridge seal; hold 0.05 mm runout.',
    ],
    noteAr:
      'معايير القبول المكتوبة تقضي على التباين بين الفنيين وتضمن جودة التركيب من المرة الأولى.',
    noteEn:
      'Written acceptance criteria eliminate craft variation and lock in right-first-time quality.',
  },
  {
    id: 'craft',
    num: '02',
    shortEn: 'HOURS',
    titleAr: '2. التخصصات وتقدير الساعات',
    titleEn: '2. Craft & Hours Estimate',
    color: '#4f46e5',
    code: 'EST: 6.5 MAN-HOURS',
    lines: [
      'Millwright   : 2 Techs × 2.5h = 5.0 hrs',
      'Electrician  : 1 Tech  × 0.5h = 0.5 hrs',
      'Reliability  : 1 Tech  × 1.0h = 1.0 hrs',
      'Outage Window: 3.5 hrs total duration',
    ],
    noteAr:
      'توزيع الساعات لكل حرفة يمكّن المجدول من موازنة طاقة الأسبوع دون تكدّس أو فراغ.',
    noteEn:
      'Hours broken down by trade allow the scheduler to balance weekly capacity cleanly.',
  },
  {
    id: 'loto',
    num: '03',
    shortEn: 'LOTO',
    titleAr: '3. السلامة والعزل (LOTO/PTW)',
    titleEn: '3. LOTO & Safety Permits',
    color: '#e11d48',
    code: 'LOTO-E14 + PTW',
    lines: [
      'MCC-3B / Feeder 14  → LOCK + TAG OUT',
      'Suction HV-204A     → CLOSED & CHAINED',
      'Drain Check Valve   → VERIFY ZERO BAR',
      'PPE: Goggles, Face Shield, Cut Gloves',
    ],
    noteAr:
      'كل نقاط عزل الطاقة ومعدات الوقاية تُحدَّد قبل نزول الفني للموقع بدقيقة واحدة.',
    noteEn:
      'Every isolation point and PPE requirement is verified on paper before crew dispatch.',
  },
  {
    id: 'parts',
    num: '04',
    shortEn: 'KIT',
    titleAr: '4. قطع الغيار المجمّعة (Kitting)',
    titleEn: '4. Reserved Parts & Kitting',
    color: '#d97706',
    code: 'BIN: STG-A04',
    lines: [
      '■ Mech Seal 55mm   PN-88412  (Qty 1)',
      '■ Gasket DN100     PN-22019  (Qty 2)',
      '■ Shaft Sleeve     PN-55104  (Qty 1)',
      '■ O-Ring Viton Kit PN-33008  (Qty 1)',
    ],
    noteAr:
      'القطع محرزة مادياً داخل صندوق موسوم برقم أمر الشغل حتى لا تُستعار لوردية أخرى.',
    noteEn:
      'Parts sit physically tagged inside a staging bin so no other shift can poach them.',
  },
  {
    id: 'tools',
    num: '05',
    shortEn: 'TOOLS',
    titleAr: '5. الأدوات الخاصة والعزوم',
    titleEn: '5. Special Tools & Torque',
    color: '#0d9488',
    code: 'CAL. VALID 2027',
    lines: [
      'Laser Aligner      : #LA-09 (Reserved)',
      'Torque Wrench 100Nm: #TW-14 (Cal. OK)',
      'Hydraulic Puller   : #BP-03 (Staged)',
      'Flange Spec        : 65 Nm Star Pattern',
    ],
    noteAr:
      'حجز مفاتيح العزم المعايرة ومعدات المحاذاة يمنع التوقف المفاجئ والأعطال المبكرة.',
    noteEn:
      'Booking calibrated torque tools and alignment kits stops mid-job delays and infant mortality.',
  },
  {
    id: 'drawings',
    num: '06',
    shortEn: 'DWG',
    titleAr: '6. الرسومات والتغذية الراجعة',
    titleEn: '6. Drawings & Feedback Sheet',
    color: '#334155',
    code: 'P204-XSECT-R4',
    lines: [
      'Cross-section Seal Assembly (Page 2)',
      'P&ID Loop P204-B Isolation Highlighted',
      'ISO 14224 Failure Code Sheet Attached',
      'Feedback: Actual Hrs / Missing Parts',
    ],
    noteAr:
      'ورقة التغذية الراجعة تُغلق الحلقة بين الميدان والمخطط فتتحسن الحزمة مع كل دورة صيانة.',
    noteEn:
      'The feedback sheet closes the field-to-planner loop so repeat packages keep sharpening.',
  },
];

export default function JobPackageAnatomyVisual({
  lang = 'ar',
}: JobPackageAnatomyVisualProps) {
  const [activeId, setActiveId] = useState<string>('scope');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 3: ملف حزمة العمل الهندسي المفتوح (WO-4312 — Pump P-204B)'
            : 'Plate 3: Flat-Open Engineering Job Package Dossier (WO-4312 — Pump P-204B)'}
        </span>
        <span
          className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
          dir="ltr"
        >
          TAB {active.num} / 06
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 320"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'ملف عمل هندسي مفتوح على صفحتين مع مخطط مقطعي وستة تبويبات ملونة'
              : 'Flat-open engineering binder showing blueprint cross-section and six clickable divider tabs'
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
          <rect width="760" height="320" rx="10" fill={`url(#${gridId})`} />

          {/* Flat-open leather/kraft dossier shadow + cover */}
          <rect
            x="44"
            y="34"
            width="626"
            height="258"
            rx="10"
            fill="#0f172a"
            opacity="0.16"
          />
          <rect
            x="36"
            y="26"
            width="626"
            height="258"
            rx="9"
            fill="#334155"
            stroke="#1e293b"
            strokeWidth="2"
          />

          {/* Left page: Blueprint cross-section schematic */}
          <rect
            x="50"
            y="38"
            width="290"
            height="234"
            rx="4"
            fill="#eef6fb"
            stroke="#93c5fd"
            strokeWidth="1.2"
          />
          {/* Blueprint fine grid */}
          <g stroke="#bfdbfe" strokeWidth="0.6">
            {[76, 114, 152, 190, 228].map((y) => (
              <line key={y} x1="50" y1={y} x2="340" y2={y} />
            ))}
            {[108, 166, 224, 282].map((x) => (
              <line key={x} x1={x} y1="38" x2={x} y2="272" />
            ))}
          </g>
          {/* Brass paperclip at top-left */}
          <path
            d="M 78 24 L 78 52 A 7 7 0 0 0 92 52 L 92 32 A 4 4 0 0 0 84 32 L 84 48"
            fill="none"
            stroke="#b45309"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text
            x="195"
            y="60"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill="#1e3a8a"
            fontFamily="ui-monospace, monospace"
          >
            BLUEPRINT // P-204B SEAL CROSS-SECTION
          </text>

          {/* Technical cutaway outline of pump seal housing */}
          <g transform="translate(195, 142)">
            {/* Centerline dash-dot */}
            <line
              x1="-112"
              y1="0"
              x2="112"
              y2="0"
              stroke="#0284c7"
              strokeWidth="1"
              strokeDasharray="10 3 2 3"
            />
            {/* Casing outline */}
            <rect
              x="-86"
              y="-44"
              width="172"
              height="88"
              rx="4"
              fill="none"
              stroke="#1e3a8a"
              strokeWidth="1.8"
            />
            {/* Rotating shaft */}
            <rect
              x="-106"
              y="-16"
              width="212"
              height="32"
              fill="#dbeafe"
              stroke="#1e3a8a"
              strokeWidth="1.5"
            />
            {/* Cartridge seal faces */}
            <rect
              x="-18"
              y="-36"
              width="12"
              height="20"
              fill="#0284c7"
              opacity="0.85"
            />
            <rect
              x="-18"
              y="16"
              width="12"
              height="20"
              fill="#0284c7"
              opacity="0.85"
            />
            <rect
              x="-2"
              y="-36"
              width="12"
              height="20"
              fill="#0f766e"
              opacity="0.85"
            />
            <rect
              x="-2"
              y="16"
              width="12"
              height="20"
              fill="#0f766e"
              opacity="0.85"
            />
            {/* Dimension arrows */}
            <line
              x1="-18"
              y1="-56"
              x2="10"
              y2="-56"
              stroke="#be123c"
              strokeWidth="1"
            />
            <text
              x="-4"
              y="-60"
              textAnchor="middle"
              fontSize="7.2"
              fontWeight="800"
              fill="#be123c"
              fontFamily="ui-monospace, monospace"
            >
              RUNOUT 0.05mm
            </text>
            <text
              x="0"
              y="60"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="800"
              fill="#1e3a8a"
              fontFamily="ui-monospace, monospace"
            >
              TORQUE: 65 Nm (STAR PATTERN)
            </text>
          </g>

          {/* Angled red rubber-stamp watermark on left page */}
          <g transform="translate(110, 232) rotate(-11)">
            <rect
              x="0"
              y="0"
              width="164"
              height="26"
              rx="4"
              fill="none"
              stroke="#059669"
              strokeWidth="2.2"
              opacity="0.82"
            />
            <text
              x="82"
              y="17"
              textAnchor="middle"
              fontSize="11"
              fontWeight="900"
              fill="#059669"
              letterSpacing="1.5"
              fontFamily="ui-monospace, monospace"
              opacity="0.88"
            >
              VERIFIED — 6/6 RTS
            </text>
          </g>

          {/* Spiral / Ring Binding Center Spine */}
          <rect x="342" y="26" width="18" height="258" fill="#1e293b" />
          {[62, 100, 138, 176, 214, 252].map((ry) => (
            <rect
              key={ry}
              x="332"
              y={ry}
              width="38"
              height="9"
              rx="4.5"
              fill="#94a3b8"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
          ))}

          {/* Right page: Active Ruled Engineering Dossier Sheet */}
          <rect
            x="362"
            y="38"
            width="286"
            height="234"
            rx="4"
            fill="#fffdf8"
            stroke={active.color}
            strokeWidth="2"
          />
          <line
            x1="362"
            y1="82"
            x2="648"
            y2="82"
            stroke={active.color}
            strokeWidth="2.5"
          />
          <text
            x="380"
            y="64"
            fontSize="13"
            fontWeight="900"
            fill={active.color}
            fontFamily="ui-monospace, monospace"
          >
            {`${active.num} // ${active.shortEn}`}
          </text>
          <text
            x="632"
            y="64"
            textAnchor="end"
            fontSize="8.8"
            fontWeight="800"
            fill="#475569"
            fontFamily="ui-monospace, monospace"
          >
            {active.code}
          </text>

          {/* Notebook ruled lines with content */}
          {[0, 1, 2, 3, 4].map((idx) => (
            <line
              key={`rule-${idx}`}
              x1="378"
              y1={116 + idx * 34}
              x2="634"
              y2={116 + idx * 34}
              stroke="#e2e8f0"
              strokeWidth="1.2"
            />
          ))}
          {/* Margin vertical red rule */}
          <line
            x1="392"
            y1="84"
            x2="392"
            y2="270"
            stroke="#fda4af"
            strokeWidth="1"
          />

          {active.lines.map((ln, idx) => (
            <text
              key={ln}
              x="402"
              y={110 + idx * 34}
              fontSize="9.8"
              fontWeight="700"
              fill="#0f172a"
              fontFamily="ui-monospace, monospace"
            >
              {ln}
            </text>
          ))}

          <text
            x="402"
            y="254"
            fontSize="8.4"
            fontWeight="700"
            fill="#047857"
            fontFamily="ui-monospace, monospace"
          >
            PLANNER SIGN-OFF: COMPLETE • WO-4312
          </text>

          {/* 6 Physical Divider Tabs sticking out the right edge of the binder */}
          {TABS.map((t, idx) => {
            const ty = 44 + idx * 38;
            const isAct = t.id === activeId;
            return (
              <g
                key={t.id}
                onClick={() => setActiveId(t.id)}
                className="cursor-pointer"
              >
                <path
                  d={`M ${isAct ? 648 : 656} ${ty} L 722 ${ty} Q 730 ${ty} 730 ${ty + 8} L 730 ${ty + 25} Q 730 ${ty + 33} 722 ${ty + 33} L ${isAct ? 648 : 656} ${ty + 33} Z`}
                  fill={isAct ? t.color : '#e2e8f0'}
                  stroke={isAct ? '#0f172a' : '#94a3b8'}
                  strokeWidth={isAct ? 1.8 : 1.1}
                />
                <text
                  x={isAct ? 690 : 694}
                  y={ty + 20}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="800"
                  fill={isAct ? '#ffffff' : '#1e293b'}
                  fontFamily="ui-monospace, monospace"
                >
                  {`${t.num} ${t.shortEn}`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-300 bg-[#EFECE4] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        <span>
          <strong className="text-slate-900 dark:text-slate-100">
            {isAr ? active.titleAr : active.titleEn}:
          </strong>{' '}
          {isAr ? active.noteAr : active.noteEn}
        </span>
      </figcaption>
    </figure>
  );
}
