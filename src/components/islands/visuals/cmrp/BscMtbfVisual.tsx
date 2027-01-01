import { useId, useState } from 'react';

interface BscMtbfVisualProps {
  lang?: 'ar' | 'en';
}

type LegKey = 'financial' | 'customer' | 'internal' | 'learning';

interface LegState {
  financial: boolean;
  customer: boolean;
  internal: boolean;
  learning: boolean;
}

export default function BscMtbfVisual({ lang = 'ar' }: BscMtbfVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';

  const [legs, setLegs] = useState<LegState>({
    financial: true,
    customer: true,
    internal: true,
    learning: true,
  });

  const toggleLeg = (key: LegKey) => {
    setLegs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const setPreset = (preset: 'balanced' | 'cut-training' | 'cost-only') => {
    if (preset === 'balanced') {
      setLegs({
        financial: true,
        customer: true,
        internal: true,
        learning: true,
      });
    } else if (preset === 'cut-training') {
      setLegs({
        financial: true,
        customer: true,
        internal: true,
        learning: false,
      });
    } else {
      setLegs({
        financial: true,
        customer: false,
        internal: false,
        learning: false,
      });
    }
  };

  // Compute physical tilt based on weak corners
  const leftWeak = (!legs.financial ? 1 : 0) + (!legs.internal ? 1 : 0);
  const rightWeak = (!legs.customer ? 1 : 0) + (!legs.learning ? 1 : 0);
  const tiltDeg = (rightWeak - leftWeak) * 11;
  const strongCount = Object.values(legs).filter(Boolean).length;
  const bubbleOffsetX = tiltDeg * 1.45;
  const isBalanced = strongCount === 4;

  const legMeta: Array<{
    key: LegKey;
    labelAr: string;
    labelEn: string;
    metricAr: string;
    metricEn: string;
    color: string;
    x: number;
    y: number;
  }> = [
    {
      key: 'financial',
      labelAr: 'المالي',
      labelEn: 'Financial',
      metricAr: 'Cost % ERV',
      metricEn: 'Cost % ERV',
      color: '#d97706',
      x: 195,
      y: 122,
    },
    {
      key: 'customer',
      labelAr: 'العملاء والإنتاج',
      labelEn: 'Customer / Ops',
      metricAr: 'الإتاحة %',
      metricEn: 'Availability %',
      color: '#0284c7',
      x: 565,
      y: 122,
    },
    {
      key: 'internal',
      labelAr: 'العمليات الداخلية',
      labelEn: 'Internal Processes',
      metricAr: 'الالتزام بالجدول',
      metricEn: 'Schedule Comp.',
      color: '#0d9488',
      x: 195,
      y: 238,
    },
    {
      key: 'learning',
      labelAr: 'التعلم والنمو',
      labelEn: 'Learning & Growth',
      metricAr: 'التدريب والمهارات',
      metricEn: 'Training = 0?',
      color: '#7c3aed',
      x: 565,
      y: 238,
    },
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'طاولة كابلان ونورتون المتوازنة (أبعاد BSC الأربعة)'
            : 'Kaplan & Norton 4-Leg Balanced Table (BSC)'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setPreset('balanced')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isBalanced
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'متوازن (4/4)' : 'Balanced (4/4)'}
          </button>
          <button
            type="button"
            onClick={() => setPreset('cut-training')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              strongCount === 3 && !legs.learning
                ? 'border-amber-700 bg-amber-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'إلغاء التدريب = 0' : 'Cut Training = 0'}
          </button>
          <button
            type="button"
            onClick={() => setPreset('cost-only')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              strongCount === 1 && legs.financial
                ? 'border-rose-700 bg-rose-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'تركيز مالي فقط' : 'Cost-Cut Only'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 320"
          className="mx-auto h-auto w-full max-w-[760px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'بوصلة وطاولة التوازن لأبعاد بطاقة الأداء المتوازن الأربعة'
              : 'Balanced table and compass for the four Balanced Scorecard perspectives'
          }
        >
          <defs>
            <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d6cbb4" />
              <stop offset="50%" stopColor="#f5f0e4" />
              <stop offset="100%" stopColor="#d6cbb4" />
            </linearGradient>
            <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>

          {/* Subtle blueprint baseline */}
          <line
            x1="40"
            y1="286"
            x2="720"
            y2="286"
            stroke="#cbd5e1"
            strokeWidth="2"
          />

          {/* Central Brass Fulcrum Stand */}
          <polygon
            points="350,286 410,286 388,184 372,184"
            fill={`url(#${uid}-brass)`}
            stroke="#78350f"
            strokeWidth="1.5"
          />
          <rect x="332" y="278" width="96" height="10" rx="4" fill="#92400e" />

          {/* Tilting Compass Beam + 4 Legs Assembly */}
          <g
            style={{
              transform: `rotate(${tiltDeg}deg)`,
              transformOrigin: '380px 180px',
              transformBox: 'view-box',
              transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Horizontal connecting legs */}
            <line
              x1="195"
              y1="122"
              x2="380"
              y2="180"
              stroke={legs.financial ? '#d97706' : '#cbd5e1'}
              strokeWidth={legs.financial ? '5' : '2.5'}
              strokeDasharray={legs.financial ? undefined : '6 6'}
            />
            <line
              x1="565"
              y1="122"
              x2="380"
              y2="180"
              stroke={legs.customer ? '#0284c7' : '#cbd5e1'}
              strokeWidth={legs.customer ? '5' : '2.5'}
              strokeDasharray={legs.customer ? undefined : '6 6'}
            />
            <line
              x1="195"
              y1="238"
              x2="380"
              y2="180"
              stroke={legs.internal ? '#0d9488' : '#cbd5e1'}
              strokeWidth={legs.internal ? '5' : '2.5'}
              strokeDasharray={legs.internal ? undefined : '6 6'}
            />
            <line
              x1="565"
              y1="238"
              x2="380"
              y2="180"
              stroke={legs.learning ? '#7c3aed' : '#cbd5e1'}
              strokeWidth={legs.learning ? '5' : '2.5'}
              strokeDasharray={legs.learning ? undefined : '6 6'}
            />

            {/* Main wooden table deck */}
            <rect
              x="255"
              y="156"
              width="250"
              height="48"
              rx="14"
              fill={`url(#${uid}-beam)`}
              stroke="#92400e"
              strokeWidth="2.5"
            />

            {/* Spirit level glass tube inside table deck */}
            <rect
              x="318"
              y="169"
              width="124"
              height="22"
              rx="11"
              fill="#e2e8f0"
              stroke="#475569"
              strokeWidth="1.5"
            />
            {/* Center target ticks */}
            <line
              x1="368"
              y1="169"
              x2="368"
              y2="191"
              stroke="#0f766e"
              strokeWidth="1.5"
            />
            <line
              x1="392"
              y1="169"
              x2="392"
              y2="191"
              stroke="#0f766e"
              strokeWidth="1.5"
            />
            {/* Moving spirit bubble */}
            <circle
              cx={380 + bubbleOffsetX}
              cy="180"
              r="7.5"
              fill={isBalanced ? '#10b981' : '#e11d48'}
              style={{ transition: 'cx 450ms ease-out' }}
            />

            {/* Four Perspective Nodes */}
            {legMeta.map((leg) => {
              const active = legs[leg.key];
              return (
                <g key={leg.key}>
                  <rect
                    x={leg.x - 95}
                    y={leg.y - 34}
                    width="190"
                    height="68"
                    rx="14"
                    fill={active ? '#ffffff' : '#f1f5f9'}
                    stroke={active ? leg.color : '#94a3b8'}
                    strokeWidth={active ? '3' : '2'}
                    strokeDasharray={active ? undefined : '5 5'}
                  />
                  <circle
                    cx={leg.x - 74}
                    cy={leg.y - 10}
                    r="6"
                    fill={active ? leg.color : '#cbd5e1'}
                  />
                  <text
                    x={leg.x + 8}
                    y={leg.y - 6}
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="800"
                    fill={active ? '#0f172a' : '#64748b'}
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {isAr ? leg.labelAr : leg.labelEn}
                  </text>
                  <text
                    x={leg.x}
                    y={leg.y + 18}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={active ? leg.color : '#94a3b8'}
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {active
                      ? isAr
                        ? leg.metricAr
                        : leg.metricEn
                      : isAr
                        ? 'ركن معطّل'
                        : 'WEAK LEG'}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Pivot pin */}
          <circle
            cx="380"
            cy="180"
            r="6"
            fill="#78350f"
            stroke="#fef3c7"
            strokeWidth="2"
          />

          {/* Tilt readout pill bottom center */}
          <rect
            x="295"
            y="293"
            width="170"
            height="22"
            rx="11"
            fill={isBalanced ? '#d1fae5' : '#ffe4e6'}
            stroke={isBalanced ? '#059669' : '#e11d48'}
            strokeWidth="1.5"
          />
          <text
            x="380"
            y="308"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={isBalanced ? '#065f46' : '#9f1239'}
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isBalanced
              ? isAr
                ? 'توازن كامل (0° ميل)'
                : 'Balanced (0° tilt)'
              : isAr
                ? `ميل خطر (${Math.abs(tiltDeg)}°)`
                : `Imbalanced (${Math.abs(tiltDeg)}° tilt)`}
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {legMeta.map((leg) => {
              const active = legs[leg.key];
              return (
                <button
                  key={leg.key}
                  type="button"
                  onClick={() => toggleLeg(leg.key)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
                    active
                      ? 'border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                      : 'border-rose-400 bg-rose-50 text-rose-700 line-through dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                  }`}
                >
                  {isAr ? leg.labelAr : leg.labelEn}
                </button>
              );
            })}
          </div>
          <p className="!m-0 text-xs font-medium text-slate-700 dark:text-slate-300">
            {isBalanced
              ? isAr
                ? 'الأبعاد الأربعة تدعم بعضها بسببية متكاملة من التعلم والنمو صعوداً إلى النتيجة المالية.'
                : 'All four legs carry the load equally from Learning & Growth up to Financial results.'
              : isAr
                ? 'إضعاف أي بُعد يُميل الطاولة فوراً؛ النجاح المالي وحده لا يعوّض انهيار التدريب أو العمليات.'
                : 'Weakening any single leg tilts the entire compass; short-term cost cuts cannot substitute for capability.'}
          </p>
        </div>
      </div>
    </figure>
  );
}
