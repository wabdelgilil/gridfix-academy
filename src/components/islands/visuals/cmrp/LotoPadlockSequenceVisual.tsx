import { useId, useState } from 'react';

interface LotoPadlockSequenceVisualProps {
  lang?: 'ar' | 'en';
}

const STEPS = [
  {
    num: 1,
    ar: 'إبلاغ',
    en: 'Notify',
    descAr: 'أبلغ جميع المشغلين والمهندسين المتأثرين قبل أي فصل للطاقة.',
    descEn: 'Notify all affected operators and crew before isolating power.',
  },
  {
    num: 2,
    ar: 'إيقاف',
    en: 'Shutdown',
    descAr: 'أوقف المعدة بالطريقة التشغيلية الطبيعية عبر لوحة التحكم.',
    descEn: 'Perform normal controlled shutdown via the operator panel.',
  },
  {
    num: 3,
    ar: 'عزل',
    en: 'Isolate',
    descAr:
      'افصل القاطع الرئيسي وأغلق جميع صمامات التغذية (كهرباء، بخار، هواء).',
    descEn: 'Open main disconnect and close all energy-supply valves.',
  },
  {
    num: 4,
    ar: 'قفل وبطاقة',
    en: 'Lock & Tag',
    descAr:
      'ثبّت مشبك العزل وقفل كل فني شخصي مع بطاقة التعريف (One Person, One Lock).',
    descEn: 'Install multi-hole hasp and personal lock + tag for each worker.',
  },
  {
    num: 5,
    ar: 'تفريغ الكامن',
    en: 'Bleed Energy',
    descAr:
      'فرّغ الطاقة المخزنة: الضغط الهيدروليكي، الهواء المضغوط، المكثفات، والزنبركات.',
    descEn:
      'Release stored hydraulic, pneumatic, capacitive, and spring energy.',
  },
  {
    num: 6,
    ar: 'التحقق 0V',
    en: 'Test Zero',
    descAr:
      'اختبر انعدام الجهد والضغط بنفسك (Test before Touch) قبل لمس أي جزء.',
    descEn:
      'Confirm zero energy state (Test before Touch) before starting work.',
  },
];

export default function LotoPadlockSequenceVisual({
  lang = 'ar',
}: LotoPadlockSequenceVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [step, setStep] = useState(4);

  const breakerOpen = step >= 3;
  const lockApplied = step >= 4;
  const energyBled = step >= 5;
  const verifiedZero = step >= 6;
  const current = STEPS[step - 1];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'صندوق عزل الطاقة LOTO — الخطوات الست الإلزامية'
            : '6-Step LOTO Energy Isolation Lockbox'}
        </span>
        <div className="flex flex-wrap gap-1">
          {STEPS.map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
                step === s.num
                  ? 'border-rose-700 bg-rose-700 text-white'
                  : s.num < step
                    ? 'border-emerald-700 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                    : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {s.num}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 262"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'رسم تفاعلي للقاطع الكهربائي وقفل LOTO الأحمر ومؤشر تفريغ الطاقة والتحقق من انعدام الجهد'
              : 'Interactive breaker switch, red LOTO padlock, stored energy gauge, and Test-for-Zero indicator'
          }
        >
          <defs>
            <linearGradient
              id={`${uid}-lockBody`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient
              id={`${uid}-metal`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>

          {/* Left: Yellow Breaker Panel */}
          <rect
            x="48"
            y="26"
            width="210"
            height="172"
            rx="12"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="2.5"
          />
          <rect
            x="68"
            y="46"
            width="170"
            height="132"
            rx="8"
            fill="#FEF9C3"
            stroke="#CA8A04"
            strokeWidth="1.5"
          />
          <text
            x="153"
            y="68"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#713F12"
          >
            11kV DISCONNECT
          </text>
          {/* Switch Slot */}
          <rect x="135" y="80" width="36" height="84" rx="8" fill="#1E293B" />
          {/* Lever */}
          <rect
            x="120"
            y={breakerOpen ? 128 : 88}
            width="66"
            height="24"
            rx="6"
            fill={breakerOpen ? '#059669' : '#DC2626'}
            stroke="#0F172A"
            strokeWidth="2"
            style={{ transition: 'y 220ms ease-out' }}
          />
          <text
            x="153"
            y="188"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill={breakerOpen ? '#047857' : '#B91C1C'}
          >
            {breakerOpen ? 'OFF / ISOLATED' : 'ON / ENERGIZED'}
          </text>

          {/* Center: Red LOTO Padlock + Multi-Hole Hasp */}
          <g
            opacity={lockApplied ? 1 : 0.25}
            style={{ transition: 'opacity 250ms ease' }}
            transform="translate(410, 112)"
          >
            {/* Steel Hasp */}
            <path
              d="M-32 -28 C-32 -66 32 -66 32 -28 L18 -20 C18 -46 -18 -46 -18 -20 Z"
              fill={`url(#${uid}-metal)`}
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Shackle */}
            <path
              d="M-24 -6 L-24 -26 C-24 -44 24 -44 24 -26 L24 -6"
              fill="none"
              stroke={`url(#${uid}-metal)`}
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Lock Body */}
            <rect
              x="-44"
              y="-6"
              width="88"
              height="76"
              rx="10"
              fill={`url(#${uid}-lockBody)`}
              stroke="#7F1D1D"
              strokeWidth="2.5"
            />
            <rect x="-34" y="8" width="68" height="24" rx="4" fill="#FEF2F2" />
            <text
              x="0"
              y="24"
              textAnchor="middle"
              fontSize="11"
              fontWeight="900"
              fill="#991B1B"
            >
              DANGER
            </text>
            <text
              x="0"
              y="52"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill="#FEE2E2"
            >
              LOTO
            </text>
          </g>
          <text
            x="410"
            y="206"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={lockApplied ? '#991B1B' : '#64748B'}
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'قفل شخصي لكل فني' : 'One Person, One Lock'}
          </text>

          {/* Right: Stored Energy Gauge + Zero Voltage Meter */}
          <rect
            x="556"
            y="26"
            width="216"
            height="172"
            rx="12"
            fill="#0F172A"
            stroke="#334155"
            strokeWidth="2"
          />
          <text
            x="664"
            y="50"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#CBD5E1"
          >
            STORED ENERGY / TEST
          </text>
          {/* Pressure dial */}
          <circle
            cx="620"
            cy="118"
            r="38"
            fill="#1E293B"
            stroke="#64748B"
            strokeWidth="2"
          />
          <line
            x1="620"
            y1="118"
            x2={energyBled ? '592' : '646'}
            y2={energyBled ? '136' : '94'}
            stroke={energyBled ? '#10B981' : '#EF4444'}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="620" cy="118" r="5" fill="#F8FAFC" />
          <text
            x="620"
            y="174"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={energyBled ? '#34D399' : '#FCA5A5'}
          >
            {energyBled ? '0 bar' : '8.5 bar'}
          </text>

          {/* Voltage readout */}
          <rect
            x="676"
            y="84"
            width="78"
            height="68"
            rx="8"
            fill={verifiedZero ? '#064E3B' : '#450A0A'}
            stroke={verifiedZero ? '#10B981' : '#EF4444'}
            strokeWidth="2"
          />
          <text
            x="715"
            y="114"
            textAnchor="middle"
            fontSize="17"
            fontWeight="900"
            fill={verifiedZero ? '#6EE7B7' : '#FCA5A5'}
          >
            {verifiedZero ? '0 V' : '11kV'}
          </text>
          <text
            x="715"
            y="138"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#E2E8F0"
          >
            {verifiedZero ? 'VERIFIED' : 'UNCHECKED'}
          </text>

          {/* Step timeline bar */}
          <line
            x1="70"
            y1="238"
            x2="750"
            y2="238"
            stroke="#CBD5E1"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="70"
            y1="238"
            x2={70 + ((step - 1) / 5) * 680}
            y2="238"
            stroke={verifiedZero ? '#059669' : '#DC2626'}
            strokeWidth="4"
            strokeLinecap="round"
          />
          {STEPS.map((s, idx) => {
            const cx = 70 + (idx / 5) * 680;
            const active = s.num === step;
            const passed = s.num < step;
            return (
              <g
                key={s.num}
                onClick={() => setStep(s.num)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={cx}
                  cy="238"
                  r={active ? 11 : 8}
                  fill={passed ? '#059669' : active ? '#DC2626' : '#FAF7F0'}
                  stroke={passed || active ? '#0F172A' : '#94A3B8'}
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y="242"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill={passed || active ? '#FFFFFF' : '#475569'}
                >
                  {s.num}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-2 border-t border-slate-300/80 pt-3 text-xs dark:border-slate-700/80">
          <div className="font-bold text-slate-900 dark:text-slate-100">
            {isAr
              ? `الخطوة ${current.num} من 6 — ${current.ar}`
              : `Step ${current.num} of 6 — ${current.en}`}
          </div>
          <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
            {isAr ? current.descAr : current.descEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
