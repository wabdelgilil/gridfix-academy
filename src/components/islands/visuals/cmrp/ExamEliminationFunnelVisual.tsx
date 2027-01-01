import { useId, useState } from 'react';

interface ExamEliminationFunnelVisualProps {
  lang?: 'ar' | 'en';
}

const STEPS = [
  {
    step: 0,
    odds: '25%',
    arLabel: 'البداية: 4 خيارات متساوية',
    enLabel: 'Start: 4 Equal Choices',
    arNote: 'التخمين الأعمى يعطيك احتمال 1 من 4 فقط (25%). لا تتسرع قبل الفرز!',
    enNote:
      'Blind guessing gives only 1 in 4 odds (25%). Filter before you pick.',
  },
  {
    step: 1,
    odds: '33%',
    arLabel: 'إقصاء الفخ التفاعلي',
    enLabel: 'Drop Reactive Trap',
    arNote:
      'احذف الخيار الذي يكتفي بإطفاء الحرائق أو لوم الفني أو تأجيل الصيانة بلا تحليل.',
    enNote:
      'Drop the option that only firefights, blames technicians, or defers work blindly.',
  },
  {
    step: 2,
    odds: '50%',
    arLabel: 'إقصاء كلمات التطرف (دائماً/أبداً)',
    enLabel: 'Drop Extreme Words',
    arNote:
      'كلمات مثل ALWAYS / NEVER / ONLY نادراً ما تكون صحيحة في هندسة الموثوقية.',
    enNote:
      'Absolute qualifiers like ALWAYS / NEVER / ONLY rarely reflect sound engineering.',
  },
  {
    step: 3,
    odds: '100%',
    arLabel: 'المطابقة الاستباقية (SMRP)',
    enLabel: 'Proactive SMRP Match',
    arNote:
      'من الخيارين الباقيين، اختر الحل الذي يحمي السلامة أولاً ويعالج الجذر ويقيس بالبيانات.',
    enNote:
      'Between the final two, choose safety first, root cause, and data-backed action.',
  },
];

const OPTIONS = [
  {
    key: 'A',
    arTag: 'لوم الفني',
    enTag: 'Blame tech',
    elimAt: 1,
    color: '#e11d48',
    arText: 'تحذير الفني كتابياً لعدم سماعه صوت المحمل مبكراً.',
    enText: 'Issue a written warning because the tech missed the noise.',
  },
  {
    key: 'B',
    arTag: 'دائماً / أبداً',
    enTag: 'ALWAYS / NEVER',
    elimAt: 2,
    color: '#d97706',
    arText: 'تغيير جميع محامل المصنع دائماً كل شهر بغض النظر عن حالتها.',
    enText: 'ALWAYS replace every bearing monthly regardless of condition.',
  },
  {
    key: 'C',
    arTag: 'حل جزئي',
    enTag: 'Partial fix',
    elimAt: 3,
    color: '#6366f1',
    arText: 'الانتظار حتى يتوقف الخط تماماً ثم إرسال طلب شراء طارئ.',
    enText: 'Wait for a full trip, then expedite an emergency purchase order.',
  },
  {
    key: 'D',
    arTag: 'استباقي (SMRP)',
    enTag: 'Proactive (SMRP)',
    elimAt: 99,
    color: '#059669',
    arText: 'تفعيل تحليل الاهتزاز (CBM) وتخطيط الاستبدال مع مراجعة المحاذاة.',
    enText:
      'Deploy vibration monitoring (CBM), plan the swap, and check alignment.',
  },
];

export default function ExamEliminationFunnelVisual({
  lang = 'ar',
}: ExamEliminationFunnelVisualProps) {
  const isAr = lang === 'ar';
  const [step, setStep] = useState(0);
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const currentStep = STEPS[step];

  const getBlockPos = (optKey: string, elimAt: number) => {
    const eliminated = step >= elimAt;
    if (eliminated) {
      if (optKey === 'A') return { x: 96, y: 118, opacity: 0.32, scale: 0.88 };
      if (optKey === 'B') return { x: 540, y: 148, opacity: 0.32, scale: 0.88 };
      return { x: 540, y: 205, opacity: 0.35, scale: 0.88 };
    }
    if (optKey === 'D' && step === 3) {
      return { x: 340, y: 266, opacity: 1, scale: 1.08 };
    }
    const base: Record<string, { x: number; y: number }> = {
      A: { x: 256, y: 80 },
      B: { x: 312, y: 80 },
      C: { x: 368, y: 80 },
      D: { x: 424, y: 80 },
    };
    const dropOffset = step === 0 ? 0 : step === 1 ? 30 : step === 2 ? 70 : 120;
    const xTighten =
      step === 0
        ? base[optKey].x
        : optKey === 'B'
          ? 295
          : optKey === 'C'
            ? step === 1
              ? 340
              : 308
            : optKey === 'D'
              ? step === 1
                ? 385
                : 372
              : base[optKey].x;
    return {
      x: xTighten,
      y: base[optKey].y + dropOffset,
      opacity: 1,
      scale: 1,
    };
  };

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'قمع الإقصاء الذكي — كيف تقفز احتمالك من 25% إلى 100%'
            : '4-Choice Elimination Funnel — Odds from 25% to 100%'}
        </span>
        <span
          dir="ltr"
          className={`rounded px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
            step === 3
              ? 'bg-emerald-600 text-white'
              : 'bg-[#FAF7F0] text-slate-800 border border-slate-300 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          ODDS: {currentStep.odds}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-6 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 680 315"
          className="mx-auto block w-full max-w-2xl"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'قمع تصفية الإجابات الأربع من 25% إلى 100%'
              : 'Physical funnel filtering 4 answer blocks A, B, C, D down to the proactive winner'
          }
        >
          <defs>
            <linearGradient
              id={`${uid}-glass`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#f8fafc" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id={`${uid}-cup`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d1fae5" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </linearGradient>
          </defs>

          {/* Funnel Rim */}
          <ellipse
            cx="340"
            cy="52"
            rx="132"
            ry="12"
            fill="#e2e8f0"
            stroke="#64748b"
            strokeWidth="2"
          />

          {/* Main Glass Funnel Body */}
          <path
            d="M 208 52 L 306 206 L 306 236 L 374 236 L 374 206 L 472 52 Z"
            fill={`url(#${uid}-glass)`}
            stroke="#475569"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Filter Sieve Rings */}
          <line
            x1="238"
            y1="100"
            x2="442"
            y2="100"
            stroke={step >= 1 ? '#e11d48' : '#94a3b8'}
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <line
            x1="272"
            y1="152"
            x2="408"
            y2="152"
            stroke={step >= 2 ? '#d97706' : '#94a3b8'}
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          {/* Side Reject Chutes */}
          <path
            d="M 228 106 L 136 124"
            fill="none"
            stroke="#e11d48"
            strokeWidth="3"
            strokeDasharray="5 4"
            opacity={step >= 1 ? 0.85 : 0.25}
          />
          <path
            d="M 424 146 L 494 152"
            fill="none"
            stroke="#d97706"
            strokeWidth="3"
            strokeDasharray="5 4"
            opacity={step >= 2 ? 0.85 : 0.25}
          />
          <path
            d="M 392 194 L 494 208"
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeDasharray="5 4"
            opacity={step >= 3 ? 0.85 : 0.25}
          />

          {/* Left/Right Reject Labels */}
          <text
            x="96"
            y="84"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#be123c"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'مصيدة التفاعلية' : 'REACTIVE TRAP'}
          </text>
          <text
            x="558"
            y="122"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#b45309"
          >
            ALWAYS / NEVER
          </text>

          {/* Winner Beaker at Bottom */}
          <path
            d="M 278 242 L 288 296 L 392 296 L 402 242"
            fill={step === 3 ? `url(#${uid}-cup)` : '#f1f5f9'}
            stroke={step === 3 ? '#059669' : '#64748b'}
            strokeWidth="2.5"
          />
          <text
            x="340"
            y="290"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill={step === 3 ? '#065f46' : '#475569'}
          >
            {step === 3 ? 'PROACTIVE • 100%' : `${currentStep.odds} ODDS`}
          </text>

          {/* Moving Answer Blocks A, B, C, D */}
          {OPTIONS.map((opt) => {
            const pos = getBlockPos(opt.key, opt.elimAt);
            const eliminated = step >= opt.elimAt;
            return (
              <g
                key={opt.key}
                transform={`translate(${pos.x}, ${pos.y}) scale(${pos.scale})`}
                style={{
                  opacity: pos.opacity,
                  transition: 'transform 500ms ease, opacity 400ms ease',
                }}
                className="motion-reduce:transition-none"
              >
                <rect
                  x="-21"
                  y="-17"
                  width="42"
                  height="34"
                  rx="8"
                  fill={eliminated ? '#e2e8f0' : opt.color}
                  stroke={eliminated ? '#94a3b8' : '#0f172a'}
                  strokeWidth="1.8"
                />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="800"
                  fill={eliminated ? '#64748b' : '#ffffff'}
                >
                  {opt.key}
                </text>
                {eliminated && (
                  <line
                    x1="-14"
                    y1="-11"
                    x2="14"
                    y2="11"
                    stroke="#dc2626"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Step Scrubber */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          {STEPS.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStep(s.step)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                step === s.step
                  ? 'bg-slate-900 text-white dark:bg-sky-600'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <span dir="ltr" className="me-1 font-mono opacity-80">
                {s.odds}
              </span>
              {isAr ? s.arLabel : s.enLabel}
            </button>
          ))}
        </div>

        {/* Concise Scenario Strip */}
        <div className="mt-3 rounded-lg border border-slate-300/80 bg-[#EFECE4] px-4 py-2.5 text-center text-xs sm:text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          {isAr ? currentStep.arNote : currentStep.enNote}
        </div>

        {/* Active Options Readout */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {OPTIONS.map((opt) => {
            const elim = step >= opt.elimAt;
            const win = step === 3 && opt.key === 'D';
            return (
              <div
                key={opt.key}
                className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs transition-all motion-reduce:transition-none ${
                  elim
                    ? 'border-slate-200 bg-slate-100/80 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500'
                    : win
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100'
                      : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: elim ? '#94a3b8' : opt.color }}
                >
                  {opt.key}
                </span>
                <div>
                  <span className="font-bold">
                    {isAr ? opt.arTag : opt.enTag}:{' '}
                  </span>
                  {isAr ? opt.arText : opt.enText}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
