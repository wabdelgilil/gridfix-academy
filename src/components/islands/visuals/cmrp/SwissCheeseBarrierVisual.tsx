import { useId, useState } from 'react';

interface SwissCheeseBarrierVisualProps {
  lang?: 'ar' | 'en';
}

const SLICE_DEFS = [
  {
    key: 'moc',
    ar: 'التصميم / MOC',
    en: 'Design / MOC',
    x: 185,
    openHoleY: 132,
    closedHoleY: 84,
  },
  {
    key: 'pm',
    ar: 'التفتيش / PM',
    en: 'PM / Inspection',
    x: 325,
    openHoleY: 132,
    closedHoleY: 176,
  },
  {
    key: 'ptw',
    ar: 'تصريح PTW / JSA',
    en: 'PTW / JSA',
    x: 465,
    openHoleY: 132,
    closedHoleY: 90,
  },
  {
    key: 'loto',
    ar: 'عزل LOTO / PPE',
    en: 'LOTO / PPE',
    x: 605,
    openHoleY: 132,
    closedHoleY: 182,
  },
];

export default function SwissCheeseBarrierVisual({
  lang = 'ar',
}: SwissCheeseBarrierVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [gaps, setGaps] = useState<Record<string, boolean>>({
    moc: true,
    pm: true,
    ptw: true,
    loto: true,
  });

  const allAligned = SLICE_DEFS.every((s) => gaps[s.key]);
  const firstClosedIndex = SLICE_DEFS.findIndex((s) => !gaps[s.key]);
  const arrowEndX = allAligned ? 756 : SLICE_DEFS[firstClosedIndex].x - 6;

  function toggleSlice(key: string) {
    setGaps((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function setPreset(aligned: boolean) {
    setGaps({
      moc: aligned,
      pm: true,
      ptw: true,
      loto: aligned,
    });
  }

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'نموذج الجبن السويسري (James Reason) — كيف تخترق المخاطر خطوط الدفاع؟'
            : "James Reason's Swiss Cheese Model — Hazard Alignment"}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setPreset(true)}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              allAligned
                ? 'border-rose-700 bg-rose-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'اصطفاف الثقوب (حادث)' : 'Aligned Holes (Incident)'}
          </button>
          <button
            type="button"
            onClick={() => setPreset(false)}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !allAligned
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'إغلاق حاجز (منع)' : 'Barrier Closed (Blocked)'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 264"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'أربع شرائح دفاعية تمثل نموذج الجبن السويسري مع سهم خطر يخترقها عند اصطفاف الثقوب'
              : 'Four defensive cheese slices showing a hazard arrow passing through when holes align or stopping when any slice closes'
          }
        >
          <defs>
            <linearGradient
              id={`${uid}-cheese`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Left Hazard Origin */}
          <circle cx="62" cy="132" r="24" fill="#DC2626" opacity="0.18" />
          <polygon points="62,108 82,146 42,146" fill="#DC2626" />
          <text
            x="62"
            y="141"
            textAnchor="middle"
            fontSize="16"
            fontWeight="900"
            fill="#FFFFFF"
          >
            !
          </text>
          <text
            x="62"
            y="174"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#991B1B"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'مصدر الخطر' : 'Hazard'}
          </text>

          {/* Hazard Trajectory Arrow (behind slices visually but visible through holes) */}
          <line
            x1="84"
            y1="132"
            x2={arrowEndX}
            y2="132"
            stroke={allAligned ? '#DC2626' : '#059669'}
            strokeWidth="5"
            strokeLinecap="round"
            style={{ transition: 'x2 260ms ease-out' }}
          />
          <polygon
            points={`${arrowEndX + 10},132 ${arrowEndX - 6},122 ${arrowEndX - 6},142`}
            fill={allAligned ? '#DC2626' : '#059669'}
          />

          {/* 4 Cheese Barrier Slices */}
          {SLICE_DEFS.map((s) => {
            const isOpen = gaps[s.key];
            const holeY = isOpen ? s.openHoleY : s.closedHoleY;
            return (
              <g
                key={s.key}
                onClick={() => toggleSlice(s.key)}
                style={{ cursor: 'pointer' }}
              >
                {/* Perspective Slab */}
                <polygon
                  points={`${s.x - 18},54 ${s.x + 28},38 ${s.x + 28},208 ${s.x - 18},224`}
                  fill={`url(#${uid}-cheese)`}
                  stroke={isOpen ? '#B45309' : '#047857'}
                  strokeWidth={isOpen ? 2 : 3}
                />
                {/* Drifting Hole */}
                <ellipse
                  cx={s.x + 5}
                  cy={holeY}
                  rx="13"
                  ry="20"
                  fill={isOpen ? '#FAF7F0' : '#FFFBEB'}
                  stroke="#92400E"
                  strokeWidth="2"
                  style={{ transition: 'cy 240ms ease-out' }}
                />
                {/* Tiny decorative cheese pores */}
                <circle
                  cx={s.x + 16}
                  cy={isOpen ? 190 : 128}
                  r="4"
                  fill="#B45309"
                  opacity="0.3"
                />
                <text
                  x={s.x + 5}
                  y="246"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill={isOpen ? '#991B1B' : '#047857'}
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? s.ar : s.en}
                </text>
              </g>
            );
          })}

          {/* Right Incident Burst */}
          <g
            opacity={allAligned ? 1 : 0.25}
            style={{ transition: 'opacity 250ms ease' }}
          >
            <circle cx="770" cy="132" r="24" fill="#DC2626" />
            <text
              x="770"
              y="137"
              textAnchor="middle"
              fontSize="10"
              fontWeight="900"
              fill="#FFFFFF"
            >
              {isAr ? 'حادث' : 'EVENT'}
            </text>
          </g>
        </svg>

        <p
          className={`mt-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
            allAligned
              ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200'
              : 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
          }`}
        >
          {allAligned
            ? isAr
              ? 'تحذير: اصطفت الثغرات الكامنة في الطبقات الأربع معاً (غياب MOC + تفتيش ضعيف + تصريح شكلي + تهاون في LOTO) فوصل الخطر مباشرة إلى حادث!'
              : 'Alert: Latent gaps aligned across all four layers (skipped MOC + weak PM + paper PTW + skipped LOTO), letting the hazard pierce straight to an incident.'
            : isAr
              ? 'تم إيقاف الحادث: إغلاق أي شريحة دفاعية واحدة يكسر مسار الخطر. القوة الحقيقية هي وجود طبقات مستقلة لا تعتمد على خطوة واحدة فقط.'
              : 'Incident blocked: closing any single defensive slice breaks the hazard path. True safety relies on independent barriers rather than perfection in one step.'}
        </p>
      </div>
    </figure>
  );
}
