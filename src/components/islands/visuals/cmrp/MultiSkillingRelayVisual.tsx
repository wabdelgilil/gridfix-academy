import { useId, useState } from 'react';

interface MultiSkillingRelayVisualProps {
  lang?: 'ar' | 'en';
}

export default function MultiSkillingRelayVisual({
  lang = 'ar',
}: MultiSkillingRelayVisualProps) {
  const [mode, setMode] = useState<'relay' | 'multi'>('relay');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `${uid}-paper`;
  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  // Timeline scale: 0 to 5.0 hrs maps across x = 64 to x = 704 (128px per hour)
  const scaleX = (hrs: number) => 64 + hrs * 128;

  // Single-craft relay segments (total 4.5 hrs = 270 min)
  const relaySegs = [
    {
      start: 0,
      dur: 0.5,
      kind: 'work',
      ar: 'فصل كهرباء',
      en: 'Elec LOTO',
      color: '#0284C7',
    },
    {
      start: 0.5,
      dur: 1.5,
      kind: 'wait',
      ar: 'انتظار 90د',
      en: 'Wait 90m',
      color: '#E11D48',
    },
    {
      start: 2.0,
      dur: 0.8,
      kind: 'work',
      ar: 'تبديل سيل',
      en: 'Swap Seal',
      color: '#0F766E',
    },
    {
      start: 2.8,
      dur: 1.0,
      kind: 'wait',
      ar: 'انتظار 60د',
      en: 'Wait 60m',
      color: '#E11D48',
    },
    {
      start: 3.8,
      dur: 0.7,
      kind: 'work',
      ar: 'معايرة I&C',
      en: 'I&C Cal',
      color: '#7C3AED',
    },
  ];

  // Multi-skilled single craft tech (total 1.6 hrs = 96 min)
  const multiSegs = [
    {
      start: 0,
      dur: 0.45,
      kind: 'work',
      ar: 'فصل آمن',
      en: 'Safe LOTO',
      color: '#059669',
    },
    {
      start: 0.45,
      dur: 0.65,
      kind: 'work',
      ar: 'تبديل سيل',
      en: 'Swap Seal',
      color: '#0D9488',
    },
    {
      start: 1.1,
      dur: 0.5,
      kind: 'work',
      ar: 'معايرة',
      en: 'Calibrate',
      color: '#047857',
    },
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'سباق التتابع مقابل الفني متعدد المهارات: أين تتبخر 2.9 ساعة؟'
            : 'Single-Craft Relay vs. Multi-Skilled Technician: Eliminating 2.9 hrs of Wait'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          4.5 hrs → 1.6 hrs
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 256"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مقارنة زمن إصلاح بين 3 تخصصات منفصلة (4.5 ساعة) وفني متعدد المهارات (1.6 ساعة)'
              : 'Timeline comparing 3-craft relay (4.5 hrs) versus 1 multi-skilled tech (1.6 hrs)'
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFEADE" />
            </linearGradient>
            <pattern
              id={`${uid}-hatch`}
              width="8"
              height="8"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="#F43F5E"
                strokeWidth="2.5"
                opacity="0.35"
              />
            </pattern>
          </defs>

          <rect width="760" height="256" fill={`url(#${bgGradId})`} />

          {/* Hour grid lines */}
          {[0, 1, 2, 3, 4, 5].map((h) => (
            <g key={h}>
              <line
                x1={scaleX(h)}
                y1="38"
                x2={scaleX(h)}
                y2="212"
                stroke="#CBD5E1"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <text
                x={scaleX(h)}
                y="228"
                textAnchor="middle"
                fill="#475569"
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {h}h
              </text>
            </g>
          ))}

          {/* Track 1: 3-Person Single-Craft Relay */}
          <g
            opacity={mode === 'relay' ? 1 : 0.42}
            style={{ transition: 'opacity 300ms ease' }}
          >
            <text
              x="64"
              y="56"
              fill="#9F1239"
              fontSize="11.5"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr
                ? '1) تتابع 3 تخصصات منفصلة (كهربائي ← ميكانيكي ← أجهزة)'
                : '1) 3-Craft Baton Relay (Elec → Mech → I&C)'}
            </text>

            {relaySegs.map((seg, i) => {
              const x = scaleX(seg.start);
              const w = seg.dur * 128;
              const isWait = seg.kind === 'wait';
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y="66"
                    width={w}
                    height="38"
                    rx="6"
                    fill={isWait ? `url(#${uid}-hatch)` : seg.color}
                    stroke={isWait ? '#E11D48' : '#0F172A'}
                    strokeWidth={isWait ? 1.5 : 1}
                    strokeDasharray={isWait ? '4 3' : 'none'}
                  />
                  <text
                    x={x + w / 2}
                    y="89"
                    textAnchor="middle"
                    fill={isWait ? '#9F1239' : '#FFFFFF'}
                    fontSize={w < 75 ? '8.5' : '10'}
                    fontWeight="800"
                    style={arabicTextStyle}
                  >
                    {isAr ? seg.ar : seg.en}
                  </text>
                </g>
              );
            })}

            <text
              x={scaleX(4.5) + 8}
              y="90"
              fill="#9F1239"
              fontSize="12"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              4.5h
            </text>
          </g>

          {/* Divider line */}
          <line
            x1="50"
            y1="126"
            x2="710"
            y2="126"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />

          {/* Track 2: 1 Multi-Skilled Technician */}
          <g
            opacity={mode === 'multi' ? 1 : 0.48}
            style={{ transition: 'opacity 300ms ease' }}
          >
            <text
              x="64"
              y="150"
              fill="#065F46"
              fontSize="11.5"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr
                ? '2) فني واحد متعدد المهارات ومعتمد LOTO (صفر انتظار)'
                : '2) 1 Multi-Skilled Certified Tech (Zero Handoff Wait)'}
            </text>

            {multiSegs.map((seg, i) => {
              const x = scaleX(seg.start);
              const w = seg.dur * 128;
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y="160"
                    width={w}
                    height="38"
                    rx="6"
                    fill={seg.color}
                    stroke="#064E3B"
                    strokeWidth="1.2"
                  />
                  <text
                    x={x + w / 2}
                    y="183"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontWeight="800"
                    style={arabicTextStyle}
                  >
                    {isAr ? seg.ar : seg.en}
                  </text>
                </g>
              );
            })}

            {/* Saved time green arrow bracket */}
            <rect
              x={scaleX(1.6) + 8}
              y="166"
              width={scaleX(4.5) - scaleX(1.6) - 12}
              height="26"
              rx="13"
              fill="#ECFDF5"
              stroke="#059669"
              strokeWidth="1.6"
              strokeDasharray="5 3"
            />
            <text
              x={(scaleX(1.6) + scaleX(4.5)) / 2}
              y="183"
              textAnchor="middle"
              fill="#047857"
              fontSize="10.5"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr
                ? 'وفّرنا 2.9 ساعة توقف (64% أسرع!)'
                : '2.9 hrs Saved (64% Faster!)'}
            </text>
            <text
              x={scaleX(4.5) + 8}
              y="184"
              fill="#047857"
              fontSize="12"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              1.6h
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('relay')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              mode === 'relay'
                ? 'bg-rose-700 text-white shadow-sm'
                : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'تتابع 3 تخصصات (4.5 ساعة)' : '3-Craft Relay (4.5 hrs)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('multi')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              mode === 'multi'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'متعدد المهارات (1.6 ساعة)' : 'Multi-Skilled (1.6 hrs)'}
          </button>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {mode === 'relay'
            ? isAr
              ? 'العمل الفعلي يستغرق 2.0 ساعة فقط، لكن 2.5 ساعة كاملة تضيع في انتظار انتقال الشعلة بين التخصصات الثلاثة!'
              : 'Actual hands-on work takes only 2.0 hrs, yet 2.5 hrs evaporate waiting for handoffs between three narrow crafts.'
            : isAr
              ? 'فني معتمد ومصرح له بعزل المحركات الصغيرة وتنفيذ الميكانيكا والمعايرة البسيطة يرفع زمن المفتاح ويحفظ السلامة الكاملة.'
              : 'One cross-certified technician safely handling minor isolation, seal replacement, and basic calibration eliminates handoff waste without cutting safety.'}
        </figcaption>
      </div>
    </figure>
  );
}
