import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface CriticalityVsPriorityVisualProps {
  lang?: 'ar' | 'en';
}

type UrgencyLevel = 'low' | 'medium' | 'high';

export default function CriticalityVsPriorityVisual({
  lang = 'ar',
}: CriticalityVsPriorityVisualProps) {
  const [urgency, setUrgency] = useState<UrgencyLevel>('high');
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const oilId = `${uid}-oil`;

  const urgencyScore = urgency === 'low' ? 1 : urgency === 'medium' ? 3 : 5;
  const assetCriticality = 1; // Tier C fixed value on RIME scale
  const rimeScore = assetCriticality * urgencyScore;
  const priorityCode =
    urgency === 'high' ? 'P1' : urgency === 'medium' ? 'P2' : 'P3';

  const puddleRx = urgency === 'low' ? 0 : urgency === 'medium' ? 42 : 96;
  const puddleRy = urgency === 'low' ? 0 : urgency === 'medium' ? 10 : 18;
  const needleAngle = urgency === 'low' ? -68 : urgency === 'medium' ? 0 : 72;

  const statusLine = isAr
    ? urgency === 'low'
      ? 'الوضع الآن: المضخة تصنف كفئة C (لوحة معدنية ثابتة)، والتآكل البسيط بلا تسرب أو خطر — أمر الشغل يبقى P3 ضمن خطة الأسبوع.'
      : urgency === 'medium'
        ? 'الوضع الآن: بدأ تنقيط زيت محدود بجانب القاعدة — فئة المضخة لم تتغير (C)، لكن الإلحاح رفع أمر الشغل إلى P2 لمعالجته خلال 48 ساعة.'
        : 'الوضع الآن: تسرب زيت نشط على الممر الرئيسي يهدد بانزلاق الفنيين — قفز أمر الشغل فوراً إلى P1 (طارئ اليوم)، بينما ظلت المضخة فئة C ثابتة في السجل.'
    : urgency === 'low'
      ? 'Live state: Drainage pump carries a fixed Tier C nameplate and minor routine wear — work order stays at P3 inside the weekly schedule.'
      : urgency === 'medium'
        ? 'Live state: A slow oil drip forms near the baseplate — pump tier remains C while rising urgency elevates the work order to P2 (48h).'
        : 'Live state: Active oil spill spreads across the main walkway creating a slip hazard — work order jumps immediately to P1 (today) while the pump stays Tier C in CMMS.';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single learning objective line */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: شاهد كيف تبقى لوحة حرجية الأصل (فئة C) ثابتة على المعدة بينما تقفز أولوية أمر الشغل (P3 ← P1) بسبب الإلحاح اللحظي.'
          : 'Learning objective: See how the asset Tier C nameplate stays bolted on the machine while dynamic work order priority jumps from P3 to P1.'}
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-12 lg:items-center">
        {/* Main Drafting Scene: Fixed Tier C Motor + Walkway Oil Spill + Priority Dial */}
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
          <svg
            viewBox="0 0 540 230"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label="Tier C pump on walkway with dynamic oil spill and RIME priority dial"
          >
            <defs>
              <pattern
                id={gridId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(100,116,139,0.14)"
                  strokeWidth="0.7"
                />
              </pattern>
              <radialGradient id={oilId} cx="45%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="55%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
            </defs>

            <rect width="540" height="230" fill={`url(#${gridId})`} rx="6" />

            {/* Concrete walkway floor */}
            <rect
              x="16"
              y="162"
              width="350"
              height="48"
              rx="4"
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            {/* Yellow safety walkway stripes */}
            {[28, 86, 144, 202, 260, 318].map((x) => (
              <rect
                key={x}
                x={x}
                y="165"
                width="34"
                height="5"
                fill={urgency === 'high' ? '#dc2626' : '#f59e0b'}
                opacity="0.85"
              />
            ))}
            <text
              x="28"
              y="202"
              fill="#334155"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              MAIN TECHNICIAN WALKWAY
            </text>

            {/* Expanding physical oil puddle */}
            {puddleRx > 0 && (
              <ellipse
                cx="196"
                cy="186"
                rx={puddleRx}
                ry={puddleRy}
                fill={`url(#${oilId})`}
                stroke={urgency === 'high' ? '#ef4444' : '#d97706'}
                strokeWidth="1.5"
                style={{ transition: 'rx 320ms ease, ry 320ms ease' }}
              />
            )}

            {/* Oil drip stream from seal */}
            {urgency !== 'low' && (
              <line
                x1="168"
                y1="142"
                x2="168"
                y2="180"
                stroke="#451a03"
                strokeWidth={urgency === 'high' ? '3.5' : '2'}
                strokeDasharray="6 5"
                className="gf-smoke-rise"
              />
            )}

            {/* Fixed bolted TIER C nameplate */}
            <g transform="translate(22, 22)">
              <rect
                x="0"
                y="0"
                width="132"
                height="44"
                rx="4"
                fill="#065f46"
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              <circle cx="8" cy="8" r="2.2" fill="#cbd5e1" />
              <circle cx="124" cy="8" r="2.2" fill="#cbd5e1" />
              <circle cx="8" cy="36" r="2.2" fill="#cbd5e1" />
              <circle cx="124" cy="36" r="2.2" fill="#cbd5e1" />
              <text
                x="66"
                y="18"
                textAnchor="middle"
                fill="#a7f3d0"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                CMMS STATIC TIER
              </text>
              <text
                x="66"
                y="34"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="13"
                fontFamily="monospace"
                fontWeight="800"
              >
                TIER C (FIXED)
              </text>
            </g>

            {/* Right compact matte SCADA dial for Dynamic Priority */}
            <g transform="translate(384, 22)">
              <rect
                x="0"
                y="0"
                width="140"
                height="186"
                rx="8"
                fill="#111317"
                stroke="#334155"
                strokeWidth="1.8"
              />
              <text
                x="70"
                y="22"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
              >
                WO PRIORITY (RIME)
              </text>

              <path
                d="M 28 96 A 42 42 0 1 1 112 96"
                fill="none"
                stroke="#334155"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M 28 96 A 42 42 0 0 1 58 56"
                fill="none"
                stroke="#10b981"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M 58 56 A 42 42 0 0 1 82 56"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="8"
              />
              <path
                d="M 82 56 A 42 42 0 0 1 112 96"
                fill="none"
                stroke="#ef4444"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <g
                transform={`translate(70,96) rotate(${needleAngle})`}
                style={{ transition: 'transform 320ms ease-out' }}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-33"
                  stroke="#f8fafc"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="5" fill="#f59e0b" />
              </g>

              <text
                x="70"
                y="122"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="8.5"
                fontFamily="monospace"
              >
                C({assetCriticality}) × U({urgencyScore}) = {rimeScore}
              </text>

              <rect
                x="18"
                y="134"
                width="104"
                height="36"
                rx="6"
                fill={
                  urgency === 'high'
                    ? '#7f1d1d'
                    : urgency === 'medium'
                      ? '#78350f'
                      : '#064e3b'
                }
                stroke={
                  urgency === 'high'
                    ? '#ef4444'
                    : urgency === 'medium'
                      ? '#f59e0b'
                      : '#10b981'
                }
                strokeWidth="1.6"
              />
              <text
                x="70"
                y="157"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14"
                fontFamily="monospace"
                fontWeight="800"
              >
                {priorityCode}{' '}
                {urgency === 'high'
                  ? 'URGENT'
                  : urgency === 'medium'
                    ? 'NEXT'
                    : 'PLAN'}
              </text>
            </g>

            {/* Small drainage pump positioned above walkway */}
            <foreignObject x="78" y="68" width="160" height="105">
              <RibbedMotorUnitSvg
                failed={urgency === 'high'}
                label="Drainage Pump P-304"
                className="h-auto w-36"
              />
            </foreignObject>
          </svg>
        </div>

        {/* Urgency Controls */}
        <div className="space-y-2.5 lg:col-span-4">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {isAr
              ? 'حالة الإلحاح اللحظي (Urgency):'
              : 'Active Condition (Urgency):'}
          </div>
          {(
            [
              {
                key: 'low',
                titleAr: 'تآكل عادي (لا تسرب)',
                titleEn: 'Normal wear (no leak)',
                descAr: 'المضخة تعمل بأمان — أمر الشغل P3 روتيني.',
                descEn: 'Safe walkway — routine P3 backlog.',
                cls: 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200',
              },
              {
                key: 'medium',
                titleAr: 'تنقيط زيت بطيء',
                titleEn: 'Slow oil drip',
                descAr: 'بداية اتساخ حول القاعدة — أمر الشغل P2 خلال 48 ساعة.',
                descEn: 'Minor puddle starting — P2 within 48 hours.',
                cls: 'border-amber-600 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200',
              },
              {
                key: 'high',
                titleAr: 'تسرب زيت على الممر الرئيسي',
                titleEn: 'Active spill on walkway',
                descAr: 'خطر انزلاق فوري للفنيين — قفزة فورية إلى P1 اليوم.',
                descEn: 'Immediate slip hazard — instant jump to P1 today.',
                cls: 'border-rose-600 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200',
              },
            ] as const
          ).map((item) => {
            const active = urgency === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setUrgency(item.key)}
                className={`w-full cursor-pointer rounded-lg border p-3 text-start transition ${
                  active
                    ? `border-s-4 ${item.cls}`
                    : 'border-slate-300 bg-white/70 hover:bg-white dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300'
                }`}
              >
                <div className="text-xs font-bold">
                  {isAr ? item.titleAr : item.titleEn}
                </div>
                <div className="mt-0.5 text-[11px] opacity-85">
                  {isAr ? item.descAr : item.descEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live physical status line */}
      <div
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${
          urgency === 'high'
            ? 'border-rose-300 bg-rose-100/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : urgency === 'medium'
              ? 'border-amber-300 bg-amber-100/70 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
              : 'border-slate-300 bg-[#E6E2D8] text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'
        }`}
      >
        {statusLine}
      </div>
    </figure>
  );
}
