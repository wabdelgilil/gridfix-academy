import { useId, useState } from 'react';

interface KotterEightStepMountainVisualProps {
  lang?: 'ar' | 'en';
}

interface CampStep {
  n: number;
  x: number;
  y: number;
  phase: 1 | 2 | 3;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
}

const CAMPS: CampStep[] = [
  {
    n: 1,
    x: 88,
    y: 274,
    phase: 1,
    titleAr: 'خلق الإحساس بالإلحاح',
    titleEn: 'Create Urgency',
    summaryAr: 'كسر الاطمئنان الكاذب بأرقام خسائر التوقف ومخاطر المنافسة.',
    summaryEn: 'Break complacency with real downtime loss data.',
  },
  {
    n: 2,
    x: 178,
    y: 244,
    phase: 1,
    titleAr: 'تشكيل التحالف القيادي',
    titleEn: 'Form Guiding Coalition',
    summaryAr: 'دمج الصيانة والتشغيل والسلامة والإمداد في فريق نواة واحد.',
    summaryEn: 'Unite Ops, Maintenance, Safety, and Supply leaders.',
  },
  {
    n: 3,
    x: 272,
    y: 214,
    phase: 1,
    titleAr: 'بناء الرؤية والاستراتيجية',
    titleEn: 'Create a Vision',
    summaryAr: 'هدف بسيط وجذاب يُفهم في دقيقتين داخل كل وردية.',
    summaryEn: 'A clear goal anyone can explain in two minutes.',
  },
  {
    n: 4,
    x: 372,
    y: 184,
    phase: 2,
    titleAr: 'توصيل الرؤية باستمرار',
    titleEn: 'Communicate Vision',
    summaryAr: 'تكرارها في الطوابير الصباحية واللوحات البصرية وقصص الميدان.',
    summaryEn: 'Repeat across shift huddles, boards, and daily walks.',
  },
  {
    n: 5,
    x: 472,
    y: 152,
    phase: 2,
    titleAr: 'تمكين العاملين وإزالة العقبات',
    titleEn: 'Empower Action',
    summaryAr: 'توفير العدد الدقيقة وتبسيط المخازن وحماية من يبلغ عن العيوب.',
    summaryEn: 'Provide tools, remove blockers, and reward defect reporting.',
  },
  {
    n: 6,
    x: 572,
    y: 120,
    phase: 2,
    titleAr: 'تحقيق المكاسب السريعة',
    titleEn: 'Generate Quick Wins',
    summaryAr: 'نصر ملموس خلال 60–90 يوماً يثبت الجدوى ويُضعف المشككين.',
    summaryEn: 'Tangible 60–90 day wins that convert skeptics.',
  },
  {
    n: 7,
    x: 668,
    y: 88,
    phase: 3,
    titleAr: 'ترسيخ المكتسبات والتوسّع',
    titleEn: 'Consolidate Gains',
    summaryAr: 'توسيع النجاح لباقي الخطوط دون إعلان نصر مبكر.',
    summaryEn:
      'Scale proven habits across lines without declaring victory early.',
  },
  {
    n: 8,
    x: 748,
    y: 58,
    phase: 3,
    titleAr: 'تثبيت الثقافة الجديدة',
    titleEn: 'Anchor in Culture',
    summaryAr: 'ربط الترقية والمكافآت بالموثوقية حتى تستمر بعد تغيّر القادة.',
    summaryEn:
      'Tie promotions and rewards to reliability so habits outlast leaders.',
  },
];

const PHASE_COLORS: Record<1 | 2 | 3, string> = {
  1: '#d97706',
  2: '#0284c7',
  3: '#059669',
};

export default function KotterEightStepMountainVisual({
  lang = 'ar',
}: KotterEightStepMountainVisualProps) {
  const isAr = lang === 'ar';
  const [activeIdx, setActiveIdx] = useState(0);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const current = CAMPS[activeIdx];
  const trailPath = CAMPS.map(
    (c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`
  ).join(' ');
  const activePath = CAMPS.slice(0, activeIdx + 1)
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
    .join(' ');

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'رحلة القمة الثمانية — مراحل كوتر في قيادة التغيير'
            : "Kotter's 8-Step Mountain Expedition Trail"}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          {activeIdx + 1} / 8
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 350"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مسار جبل من 8 محطات يمثل خطوات نموذج كوتر الثلاث مراحل'
              : 'Mountain trail with 8 camps grouped into Kotter three phases'
          }
        >
          <defs>
            <linearGradient id={`${uid}-mtn`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d6d3d1" />
              <stop offset="100%" stopColor="#e7e5e4" />
            </linearGradient>
          </defs>

          {/* 3 phase sky/zone tints */}
          <rect
            x="0"
            y="0"
            width="320"
            height="310"
            fill="#fef3c7"
            opacity="0.32"
          />
          <rect
            x="320"
            y="0"
            width="298"
            height="310"
            fill="#e0f2fe"
            opacity="0.34"
          />
          <rect
            x="618"
            y="0"
            width="202"
            height="310"
            fill="#d1fae5"
            opacity="0.35"
          />

          {/* Phase labels at top */}
          <text
            x="160"
            y="26"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="800"
            fill="#b45309"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'تهيئة المناخ (1–3)' : 'Create Climate (1–3)'}
          </text>
          <text
            x="469"
            y="26"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="800"
            fill="#0369a1"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'الإشراك والتمكين (4–6)' : 'Engage & Enable (4–6)'}
          </text>
          <text
            x="719"
            y="26"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="800"
            fill="#047857"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'التثبيت (7–8)' : 'Sustain (7–8)'}
          </text>

          {/* Phase dividers */}
          <line
            x1="320"
            y1="36"
            x2="320"
            y2="310"
            stroke="#cbd5e1"
            strokeDasharray="4 5"
          />
          <line
            x1="618"
            y1="36"
            x2="618"
            y2="310"
            stroke="#cbd5e1"
            strokeDasharray="4 5"
          />

          {/* Layered mountain ridge silhouette */}
          <polygon
            points="0,310 0,296 140,255 310,202 520,136 748,58 820,86 820,310"
            fill={`url(#${uid}-mtn)`}
          />
          <polygon
            points="0,310 190,264 410,196 630,126 748,58 762,72 645,148 440,224 230,310"
            fill="#a8a29e"
            opacity="0.22"
          />

          {/* Base trail */}
          <path
            d={trailPath}
            fill="none"
            stroke="#78716c"
            strokeWidth="3"
            strokeDasharray="6 6"
            opacity="0.55"
          />

          {/* Climbed highlight trail */}
          <path
            d={activePath}
            fill="none"
            stroke={PHASE_COLORS[current.phase]}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Summit snow cap */}
          <polygon
            points="748,58 712,78 730,74 748,84 766,72 780,82"
            fill="#ffffff"
            opacity="0.82"
          />

          {/* Camp markers */}
          {CAMPS.map((camp, idx) => {
            const isActive = idx === activeIdx;
            const isReached = idx <= activeIdx;
            const color = PHASE_COLORS[camp.phase];
            return (
              <g
                key={camp.n}
                onClick={() => setActiveIdx(idx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${camp.n}. ${isAr ? camp.titleAr : camp.titleEn}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
              >
                {/* Flagpole on active camp */}
                {isActive && (
                  <g>
                    <line
                      x1={camp.x}
                      y1={camp.y}
                      x2={camp.x}
                      y2={camp.y - 34}
                      stroke="#1e293b"
                      strokeWidth="2.5"
                    />
                    <polygon
                      points={`${camp.x},${camp.y - 34} ${camp.x + 22},${camp.y - 26} ${camp.x},${camp.y - 18}`}
                      fill={color}
                    />
                  </g>
                )}
                <circle
                  cx={camp.x}
                  cy={camp.y}
                  r={isActive ? 16 : 12.5}
                  fill={isReached ? color : '#faf7f0'}
                  stroke={color}
                  strokeWidth={isActive ? 3 : 2}
                />
                <text
                  x={camp.x}
                  y={camp.y + 4.5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill={isReached ? '#ffffff' : '#334155'}
                >
                  {camp.n}
                </text>
              </g>
            );
          })}

          {/* Hiker indicator sitting slightly above-left of active camp */}
          <g
            transform={`translate(${current.x}, ${current.y - 26})`}
            className="pointer-events-none transition-transform duration-300 motion-reduce:transition-none"
          >
            <circle cx="-12" cy="0" r="4" fill="#0f172a" />
          </g>

          {/* Ground bar */}
          <rect x="0" y="310" width="820" height="40" fill="#e6e2d8" />
          <text
            x="410"
            y="335"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#475569"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr
              ? 'الترتيب إلزامي: القفز فوق الخطوات الأولى يُسقط الرحلة كلها'
              : 'Sequence matters: skipping early steps collapses the climb'}
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black text-slate-900 dark:text-white">
              <span
                dir="ltr"
                className="font-mono text-amber-700 dark:text-amber-400"
              >
                0{current.n}
              </span>{' '}
              — {isAr ? current.titleAr : current.titleEn}
            </p>
            <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">
              {isAr ? current.summaryAr : current.summaryEn}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              disabled={activeIdx === 0}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              {isAr ? 'السابق' : 'Prev'}
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIdx((i) => Math.min(CAMPS.length - 1, i + 1))
              }
              disabled={activeIdx === CAMPS.length - 1}
              className="cursor-pointer rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isAr ? 'التالي' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </figure>
  );
}
