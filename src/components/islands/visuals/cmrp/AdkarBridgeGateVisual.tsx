import { useId, useState } from 'react';

interface AdkarBridgeGateVisualProps {
  lang?: 'ar' | 'en';
}

interface Stone {
  key: 'aw' | 'de' | 'kn' | 'ab' | 're';
  letter: string;
  labelAr: string;
  labelEn: string;
  symptomAr: string;
  symptomEn: string;
  remedyAr: string;
  remedyEn: string;
  cx: number;
}

const STONES: Stone[] = [
  {
    key: 'aw',
    letter: 'A',
    labelAr: 'الوعي',
    labelEn: 'Awareness',
    symptomAr: 'لا يرى سبباً حقيقياً للتغيير ويعتقد أن القديم يعمل بلا مشكلة.',
    symptomEn: 'Sees no real reason to change; believes old habits work fine.',
    remedyAr: 'شارك أرقام التوقفات الحقيقية ومخاطر الوضع الراهن بوضوح.',
    remedyEn:
      'Share transparent downtime costs and real risks of standing still.',
    cx: 195,
  },
  {
    key: 'de',
    letter: 'D',
    labelAr: 'الرغبة',
    labelEn: 'Desire',
    symptomAr: 'يفهم الحاجة لكنه غير متحمس: ما المكسب الشخصي لي؟',
    symptomEn: 'Understands why, yet asks: what is in it for me?',
    remedyAr: 'اربط التغيير بتخفيف ضغط الطوارئ الليلية وأمانه المهني.',
    remedyEn: 'Connect the change to fewer night callouts and safer shifts.',
    cx: 302,
  },
  {
    key: 'kn',
    letter: 'K',
    labelAr: 'المعرفة',
    labelEn: 'Knowledge',
    symptomAr: 'مقتنع ومتحمس لكنه لا يعرف خطوات استخدام التابلت أو النظام.',
    symptomEn: 'Willing to try, yet does not know how the new tablet works.',
    remedyAr: 'قدّم دليلاً مبسطاً وتدريباً عملياً قصيراً خطوة بخطوة.',
    remedyEn: 'Deliver concise step-by-step job aids and guided demos.',
    cx: 410,
  },
  {
    key: 'ab',
    letter: 'A',
    labelAr: 'القدرة',
    labelEn: 'Ability',
    symptomAr:
      'فني خبير يرفض التابلت ظاهرياً — الحقيقة هي خوف من الإحراج لا تمرد.',
    symptomEn:
      'Veteran tech avoids the tablet — fear of embarrassment, not rebellion.',
    remedyAr: 'تدريب فردي هادئ يحفظ الكرامة وممارسة آمنة بدون عقاب على الخطأ.',
    remedyEn:
      'Private one-on-one coaching that preserves dignity during practice.',
    cx: 518,
  },
  {
    key: 're',
    letter: 'R',
    labelAr: 'التعزيز',
    labelEn: 'Reinforcement',
    symptomAr: 'يتعلم الجميع ثم ينتكس المصنع للورق بعد شهرين من الإهمال.',
    symptomEn:
      'People adopt briefly, then slide back to paper habits weeks later.',
    remedyAr: 'كافئ السلوك الجديد وأبرز قصص النجاح في كل اجتماع وردية.',
    remedyEn: 'Celebrate daily adherence and tie recognition to the new habit.',
    cx: 625,
  },
];

export default function AdkarBridgeGateVisual({
  lang = 'ar',
}: AdkarBridgeGateVisualProps) {
  const isAr = lang === 'ar';
  const [missingKey, setMissingKey] = useState<Stone['key']>('ab');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const missingIdx = STONES.findIndex((s) => s.key === missingKey);
  const missingStone = STONES[missingIdx];
  const stopX = missingIdx === 0 ? 112 : STONES[missingIdx - 1].cx;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'جسر أحجار ADKAR — اكتشف الحجر المفقود قبل فرض العقوبة'
            : 'ADKAR Stepping-Stones Bridge — Spot the Missing Stone'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          A → D → K → A → R
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 310"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'خمسة أحجار عبور فوق نهر تمثل حلقات ADKAR الخمس'
              : 'Five stepping-stones across a river representing ADKAR'
          }
        >
          <defs>
            <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>

          {/* Warm sky */}
          <rect x="0" y="0" width="820" height="205" fill="#fef9ee" />

          {/* Flowing river */}
          <rect
            x="128"
            y="205"
            width="564"
            height="105"
            fill={`url(#${uid}-water)`}
          />
          {[225, 250, 276].map((ry, i) => (
            <line
              key={ry}
              x1={155 + i * 24}
              y1={ry}
              x2={275 + i * 30}
              y2={ry}
              stroke="#e0f2fe"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.65"
            />
          ))}
          {[232, 264].map((ry, i) => (
            <line
              key={`r-${ry}`}
              x1={470 + i * 35}
              y1={ry}
              x2={590 + i * 28}
              y2={ry}
              stroke="#e0f2fe"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          ))}

          {/* Left bank: Old Habit */}
          <path d="M 0 185 L 128 185 L 145 310 L 0 310 Z" fill="#d6d3d1" />
          <path d="M 0 185 L 128 185 L 130 198 L 0 198 Z" fill="#a8a29e" />
          <text
            x="64"
            y="246"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#44403c"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'العادة القديمة' : 'Old Habit'}
          </text>

          {/* Right bank: New Habit */}
          <path d="M 692 185 L 820 185 L 820 310 L 675 310 Z" fill="#bbf7d0" />
          <path d="M 692 185 L 820 185 L 820 198 L 690 198 Z" fill="#10b981" />
          <text
            x="756"
            y="246"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#065f46"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'ثقافة جديدة' : 'New Habit'}
          </text>

          {/* Stepping stones */}
          {STONES.map((stone) => {
            const isMissing = stone.key === missingKey;
            return (
              <g
                key={stone.key}
                onClick={() => setMissingKey(stone.key)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${stone.letter} ${isAr ? stone.labelAr : stone.labelEn}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setMissingKey(stone.key);
                  }
                }}
              >
                {isMissing ? (
                  <g>
                    <ellipse
                      cx={stone.cx}
                      cy="202"
                      rx="38"
                      ry="13"
                      fill="#fef2f2"
                      stroke="#e11d48"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                    />
                    <text
                      x={stone.cx}
                      y="207"
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="900"
                      fill="#e11d48"
                    >
                      ?
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect
                      x={stone.cx - 30}
                      y="206"
                      width="60"
                      height="32"
                      rx="6"
                      fill="#64748b"
                      opacity="0.35"
                    />
                    <ellipse
                      cx={stone.cx}
                      cy="198"
                      rx="38"
                      ry="15"
                      fill="#f5f5f4"
                      stroke="#475569"
                      strokeWidth="2.5"
                    />
                    <text
                      x={stone.cx}
                      y="204"
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="900"
                      fill="#0f172a"
                    >
                      {stone.letter}
                    </text>
                  </g>
                )}
                <text
                  x={stone.cx}
                  y="258"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill={isMissing ? '#be123c' : '#f8fafc'}
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? stone.labelAr : stone.labelEn}
                </text>
              </g>
            );
          })}

          {/* Blocked technician marker standing before the missing stone */}
          <g
            transform={`translate(${stopX}, 148)`}
            className="transition-transform duration-300 motion-reduce:transition-none"
          >
            <circle cx="0" cy="-12" r="10" fill="#1e293b" />
            <rect x="-8" y="0" width="16" height="28" rx="6" fill="#0284c7" />
            <line
              x1="0"
              y1="28"
              x2="-5"
              y2="40"
              stroke="#1e293b"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="28"
              x2="5"
              y2="40"
              stroke="#1e293b"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>

          {/* Gap callout arrow */}
          <path
            d={`M ${missingStone.cx} 135 L ${missingStone.cx} 174`}
            stroke="#e11d48"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon
            points={`${missingStone.cx},180 ${missingStone.cx - 6},168 ${missingStone.cx + 6},168`}
            fill="#e11d48"
          />
          <text
            x={missingStone.cx}
            y="124"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="800"
            fill="#9f1239"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'الفجوة الموقِفة' : 'Missing Stone'}
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
          {STONES.map((stone) => {
            const active = stone.key === missingKey;
            return (
              <button
                key={stone.key}
                type="button"
                onClick={() => setMissingKey(stone.key)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition ${
                  active
                    ? 'border-rose-700 bg-rose-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <span className="font-mono">{stone.letter}</span> —{' '}
                {isAr ? stone.labelAr : stone.labelEn}
              </button>
            );
          })}
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          <strong>{isAr ? 'التشخيص:' : 'Diagnosis:'}</strong>{' '}
          {isAr ? missingStone.symptomAr : missingStone.symptomEn}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-emerald-800 dark:text-emerald-300">
          <strong>{isAr ? 'العلاج القيادي:' : 'Coaching Remedy:'}</strong>{' '}
          {isAr ? missingStone.remedyAr : missingStone.remedyEn}
        </p>
      </div>
    </figure>
  );
}
