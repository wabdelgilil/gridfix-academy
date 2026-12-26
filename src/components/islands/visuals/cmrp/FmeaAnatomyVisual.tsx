import { useState } from 'react';

interface FmeaAnatomyVisualProps {
  lang?: 'ar' | 'en';
}

type LayerKey = 'cause' | 'mode' | 'effect';

export default function FmeaAnatomyVisual({
  lang = 'ar',
}: FmeaAnatomyVisualProps) {
  const [layer, setLayer] = useState<LayerKey>('mode');
  const [trapCase, setTrapCase] = useState<'leak' | 'valve'>('valve');
  const isAr = lang === 'ar';

  const layers: Record<
    LayerKey,
    {
      label: string;
      color: string;
      title: string;
      body: string;
      example: string;
    }
  > = isAr
    ? {
        cause: {
          label: '1. السبب (لماذا حدث؟)',
          color: '#1482DB',
          title: 'سبب الفشل — الجذر الفيزيائي',
          body: 'دي الغلطة أو الظرف اللي بدأ المشكلة من تحت لتحت — زي شحم ملوّث، أو عمود غير متحاذي، أو حمل زيادة.',
          example: 'مثال: عدم محاذاة عمود الطلمبة بمقدار 0.35 مم.',
        },
        mode: {
          label: '2. النمط (إيه اللي باظ؟)',
          color: '#D9480F',
          title: 'نمط الفشل — المظهر الفيزيائي',
          body: 'ده وصف إزاي القطعة نفسها تعطّلت فعلياً قدام عينك — مش اسم المشغّل ولا نتيجة توقف الخط.',
          example: 'مثال: تلف وتقشّر كراسي المحمل / احتراق ملفات الموتور.',
        },
        effect: {
          label: '3. الأثر (إيه اللي حصل بعدين؟)',
          color: '#7c3aed',
          title: 'أثر الفشل — 3 مستويات متتالية',
          body: 'محلي (سخونة المحمل) ← نظامي (توقف الطلمبة) ← نهائي (توقف خط الإنتاج بخسارة 50,000 دولار/ساعة).',
          example: 'مثال: توقف الخط بالكامل وتأخر تسليم طلبية العميل.',
        },
      }
    : {
        cause: {
          label: '1. Cause (Why?)',
          color: '#1482DB',
          title: 'Failure Cause — The Physical Root',
          body: 'The condition or error that triggered the failure — dirty grease, shaft misalignment, or overload.',
          example: 'Example: 0.35 mm pump shaft misalignment.',
        },
        mode: {
          label: '2. Mode (What broke?)',
          color: '#D9480F',
          title: 'Failure Mode — The Physical Appearance',
          body: 'How the component physically failed — not operator blame and not the line stoppage outcome.',
          example: 'Example: bearing raceway spalling / burnt motor windings.',
        },
        effect: {
          label: '3. Effect (What happened next?)',
          color: '#7c3aed',
          title: 'Failure Effect — 3 Escalating Levels',
          body: 'Local (hot bearing) → System (pump stops) → End (line halted at $50,000/hr loss).',
          example: 'Example: full line shutdown and missed customer delivery.',
        },
      };

  const active = layers[layer];
  const isValve = trapCase === 'valve';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
          {isAr
            ? 'FIG 2.2 // تشريح العطل + فخ رقم RPN'
            : 'FIG 2.2 // Failure Anatomy & The RPN Trap'}
        </div>
        <div className="text-sm font-bold sm:text-base">
          {isAr
            ? 'فرّق بين السبب والنمط والأثر — وجرّب بنفسك فخ الرقم الخادع'
            : 'Separate Cause, Mode, and Effect — then test the deceptive RPN number'}
        </div>
      </div>

      {/* Part 1: Cause -> Mode -> Effect Chain */}
      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          {(['cause', 'mode', 'effect'] as const).map((key) => {
            const selected = layer === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setLayer(key)}
                className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-bold transition ${
                  selected
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
                style={
                  selected ? { backgroundColor: layers[key].color } : undefined
                }
              >
                {layers[key].label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="rounded-md border border-slate-300 bg-[#F8F6F1] p-3 shadow-inner dark:border-slate-700 dark:bg-[#11151d]">
            <svg
              width="420"
              height="145"
              viewBox="0 0 420 145"
              className="mx-auto h-auto w-full max-w-[420px]"
              style={{ direction: 'ltr' }}
              aria-label="FMEA Cause Mode Effect diagram"
            >
              <defs>
                <linearGradient id="fma-blue" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#1482DB" />
                  <stop offset="100%" stopColor="#08467d" />
                </linearGradient>
                <linearGradient
                  id="fma-orange"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#fdba74" />
                  <stop offset="50%" stopColor="#D9480F" />
                  <stop offset="100%" stopColor="#7c2d12" />
                </linearGradient>
                <linearGradient
                  id="fma-purple"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#c4b5fd" />
                  <stop offset="50%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#4c1d95" />
                </linearGradient>
              </defs>

              {/* Connecting Arrows */}
              <path
                d="M 122 72 H 150"
                stroke="#475569"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <polygon points="150,65 162,72 150,79" fill="#475569" />
              <path
                d="M 268 72 H 296"
                stroke="#475569"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <polygon points="296,65 308,72 296,79" fill="#475569" />

              {/* Node 1: Cause */}
              <g
                opacity={layer === 'cause' ? 1 : 0.42}
                style={{ transition: 'opacity 0.25s ease' }}
              >
                <rect
                  x="14"
                  y="28"
                  width="108"
                  height="90"
                  rx="10"
                  fill="url(#fma-blue)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <circle cx="68" cy="58" r="14" fill="rgba(255,255,255,0.2)" />
                <line
                  x1="56"
                  y1="54"
                  x2="80"
                  y2="54"
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <line
                  x1="56"
                  y1="63"
                  x2="80"
                  y2="63"
                  stroke="#fef08a"
                  strokeWidth="3"
                />
                <text
                  x="68"
                  y="92"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  CAUSE
                </text>
                <text
                  x="68"
                  y="106"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#dbeafe"
                >
                  Misalignment
                </text>
              </g>

              {/* Node 2: Mode */}
              <g
                opacity={layer === 'mode' ? 1 : 0.42}
                style={{ transition: 'opacity 0.25s ease' }}
              >
                <rect
                  x="162"
                  y="28"
                  width="108"
                  height="90"
                  rx="10"
                  fill="url(#fma-orange)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <circle
                  cx="216"
                  cy="58"
                  r="15"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <path
                  d="M 207 49 L 225 67"
                  stroke="#fef08a"
                  strokeWidth="2.8"
                />
                <text
                  x="216"
                  y="92"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  MODE
                </text>
                <text
                  x="216"
                  y="106"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#ffedd5"
                >
                  Bearing Failure
                </text>
              </g>

              {/* Node 3: Effect */}
              <g
                opacity={layer === 'effect' ? 1 : 0.42}
                style={{ transition: 'opacity 0.25s ease' }}
              >
                <rect
                  x="308"
                  y="28"
                  width="100"
                  height="90"
                  rx="10"
                  fill="url(#fma-purple)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <rect
                  x="336"
                  y="46"
                  width="44"
                  height="24"
                  rx="3"
                  fill="rgba(255,255,255,0.2)"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                />
                <path
                  d="M 344 58 H 372"
                  stroke="#fca5a5"
                  strokeWidth="2.5"
                  strokeDasharray="3 3"
                />
                <text
                  x="358"
                  y="92"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  EFFECT
                </text>
                <text
                  x="358"
                  y="106"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#ede9fe"
                >
                  Line Stopped!
                </text>
              </g>
            </svg>
          </div>

          <div
            className="rounded-md border-s-4 bg-white p-4 dark:bg-slate-800/80"
            style={{ borderColor: active.color }}
          >
            <div className="text-xs font-bold" style={{ color: active.color }}>
              {active.title}
            </div>
            <p className="!mb-2 !mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {active.body}
            </p>
            <div className="rounded bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
              {active.example}
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Interactive RPN Trap Toggle */}
      <div className="border-t border-slate-300 bg-[#E9E5DC]/70 p-5 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {isAr
              ? 'اختبر نفسك: لو معاك وقت تصلح واحدة فقط دلوقتي، تختار مين؟'
              : 'Quick trap test: you can fix only ONE right now — which one?'}
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTrapCase('leak')}
              className={`cursor-pointer rounded border px-3 py-1 text-xs font-bold transition ${
                !isValve
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-400 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {isAr ? 'تسريب زيت (RPN = 180)' : 'Oil Leak (RPN = 180)'}
            </button>
            <button
              type="button"
              onClick={() => setTrapCase('valve')}
              className={`cursor-pointer rounded border px-3 py-1 text-xs font-bold transition ${
                isValve
                  ? 'border-[#dc2626] bg-[#dc2626] text-white'
                  : 'border-slate-400 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {isAr ? 'صمام غلاية (RPN = 60)' : 'Boiler Valve (RPN = 60)'}
            </button>
          </div>
        </div>

        <div
          className={`rounded-md border-s-4 bg-white p-4 text-sm leading-relaxed dark:bg-slate-900/80 ${
            isValve ? 'border-[#dc2626]' : 'border-amber-600'
          }`}
        >
          {isValve ? (
            <>
              <div className="font-bold text-[#dc2626] dark:text-rose-400">
                {isAr
                  ? 'القرار الصح: صمام أمان الغلاية أولاً! (S = 10 × O = 2 × D = 3 = 60)'
                  : 'Right Priority: Boiler Safety Valve FIRST! (S=10 × O=2 × D=3 = 60)'}
              </div>
              <p className="!mb-0 !mt-1 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                {isAr
                  ? 'رغم إن RPN بتاعه أصغر (60)، الشدة 10 معناها انفجار قاتل! في FMEA بنفرز الجدول حسب أعلى شدة (9 أو 10) قبل ما نبص على حاصل الضرب.'
                  : 'Even though its RPN is only 60, Severity 10 means a fatal explosion! Always sort FMEA by Severity 9–10 before looking at the total RPN.'}
              </p>
            </>
          ) : (
            <>
              <div className="font-bold text-amber-700 dark:text-amber-400">
                {isAr
                  ? 'خلي بالك — ده فخ الرقم الخادع! (S = 3 × O = 10 × D = 6 = 180)'
                  : 'Watch out — that is the RPN trap! (S=3 × O=10 × D=6 = 180)'}
              </div>
              <p className="!mb-0 !mt-1 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                {isAr
                  ? 'تسريب الزيت البسيط متكرر جداً فرفع الرقم لـ 180، لكن شدته 3 فقط (لا يقتل ولا يوقف المصنع). تأجيل صمام الغلاية علشانه غلطة كارثية!'
                  : 'Frequent minor leaks inflate the product to 180, yet Severity is only 3. Postponing a deadly boiler valve for it is a dangerous mistake.'}
              </p>
            </>
          )}
        </div>
      </div>
    </figure>
  );
}
