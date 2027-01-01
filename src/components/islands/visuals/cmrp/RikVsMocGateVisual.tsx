import { useId, useState } from 'react';

interface RikVsMocGateVisualProps {
  lang?: 'ar' | 'en';
}

export default function RikVsMocGateVisual({
  lang = 'ar',
}: RikVsMocGateVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [mode, setMode] = useState<'rik' | 'moc'>('moc');

  const isRik = mode === 'rik';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'تشبيه محبس الغاز: متى يكفي أمر شغل (RIK) ومتى يُفرض نظام MOC؟'
            : 'Gas Valve Analogy: RIK Fast Track vs Mandatory Full MOC'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('rik')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isRik
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'استبدال مطابق (RIK)' : 'Identical (RIK)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('moc')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !isRik
                ? 'border-rose-700 bg-rose-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr
              ? 'محبس مية بنفس القطر (MOC!)'
              : 'Same-Dia Water Valve (MOC!)'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 245"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مقارنة بصرية بين استبدال صمام غاز مطابق للأصل واستبداله بصمام ماء بنفس القطر'
              : 'Visual comparison between replacing a gas valve in kind versus installing a same-diameter water valve'
          }
        >
          <defs>
            <linearGradient
              id={`${uid}-brass`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <linearGradient
              id={`${uid}-steel`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient
              id={`${uid}-pipe`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="50%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          {/* Left Original Gas Line */}
          <rect
            x="40"
            y="112"
            width="235"
            height="36"
            rx="4"
            fill={`url(#${uid}-pipe)`}
          />
          <text
            x="157"
            y="135"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#F8FAFC"
          >
            NH3 / GAS LINE
          </text>

          {/* Sculpted Brass Original Gas Valve */}
          <g transform="translate(157, 130)">
            {/* Flanges */}
            <rect
              x="-52"
              y="-34"
              width="12"
              height="68"
              rx="2"
              fill={`url(#${uid}-brass)`}
              stroke="#78350F"
            />
            <rect
              x="40"
              y="-34"
              width="12"
              height="68"
              rx="2"
              fill={`url(#${uid}-brass)`}
              stroke="#78350F"
            />
            {/* Body */}
            <rect
              x="-40"
              y="-24"
              width="80"
              height="48"
              rx="10"
              fill={`url(#${uid}-brass)`}
              stroke="#78350F"
              strokeWidth="1.5"
            />
            {/* Stem & Handle */}
            <rect
              x="-8"
              y="-48"
              width="16"
              height="24"
              fill="#B45309"
              stroke="#78350F"
            />
            <rect
              x="-46"
              y="-58"
              width="92"
              height="12"
              rx="6"
              fill="#D97706"
            />
          </g>
          <text
            x="157"
            y="200"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#78350F"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr
              ? 'الأصل: صمام غاز PN40 / PTFE'
              : 'Original: Gas Valve PN40 / PTFE'}
          </text>

          {/* Center Arrow & Gate */}
          <line
            x1="286"
            y1="130"
            x2="514"
            y2="130"
            stroke={isRik ? '#059669' : '#DC2626'}
            strokeWidth="4"
            strokeDasharray={isRik ? undefined : '10 6'}
          />
          <polygon
            points="526,130 508,120 508,140"
            fill={isRik ? '#059669' : '#DC2626'}
          />

          {/* Center Gate Stamp */}
          <g transform="translate(405, 130)">
            <circle
              cx="0"
              cy="0"
              r="38"
              fill={isRik ? '#ECFDF5' : '#FEF2F2'}
              stroke={isRik ? '#059669' : '#DC2626'}
              strokeWidth="3.5"
            />
            {isRik ? (
              <path
                d="M-15 0 L-4 12 L17 -12"
                fill="none"
                stroke="#059669"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M-13 -13 L13 13 M13 -13 L-13 13"
                fill="none"
                stroke="#DC2626"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
          </g>
          <text
            x="405"
            y="64"
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fill={isRik ? '#047857' : '#B91C1C'}
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isRik
              ? isAr
                ? 'RIK — أمر شغل عادي'
                : 'RIK — Normal Work Order'
              : isAr
                ? 'ليس RIK — دورة MOC إلزامية!'
                : 'NOT RIK — FULL MOC REQUIRED!'}
          </text>

          {/* Right Candidate Valve */}
          <rect
            x="545"
            y="112"
            width="235"
            height="36"
            rx="4"
            fill={`url(#${uid}-pipe)`}
          />
          {isRik ? (
            <g transform="translate(662, 130)">
              <rect
                x="-52"
                y="-34"
                width="12"
                height="68"
                rx="2"
                fill={`url(#${uid}-brass)`}
                stroke="#78350F"
              />
              <rect
                x="40"
                y="-34"
                width="12"
                height="68"
                rx="2"
                fill={`url(#${uid}-brass)`}
                stroke="#78350F"
              />
              <rect
                x="-40"
                y="-24"
                width="80"
                height="48"
                rx="10"
                fill={`url(#${uid}-brass)`}
                stroke="#059669"
                strokeWidth="2.5"
              />
              <rect
                x="-8"
                y="-48"
                width="16"
                height="24"
                fill="#B45309"
                stroke="#78350F"
              />
              <rect
                x="-46"
                y="-58"
                width="92"
                height="12"
                rx="6"
                fill="#059669"
              />
            </g>
          ) : (
            <g transform="translate(662, 130)">
              {/* Water butterfly valve (mismatch!) */}
              <rect
                x="-28"
                y="-34"
                width="56"
                height="68"
                rx="8"
                fill={`url(#${uid}-steel)`}
                stroke="#B91C1C"
                strokeWidth="2.5"
              />
              <circle
                cx="0"
                cy="0"
                r="18"
                fill="#38BDF8"
                opacity="0.7"
                stroke="#0369A1"
                strokeWidth="2"
              />
              <line
                x1="0"
                y1="-34"
                x2="0"
                y2="-60"
                stroke="#334155"
                strokeWidth="6"
              />
              <rect
                x="-36"
                y="-64"
                width="72"
                height="10"
                rx="4"
                fill="#DC2626"
              />
              {/* Warning spark droplets */}
              <circle cx="-38" cy="-12" r="5" fill="#EF4444" opacity="0.85" />
              <circle cx="38" cy="14" r="4" fill="#EF4444" opacity="0.85" />
              <circle cx="32" cy="-22" r="3" fill="#F97316" opacity="0.9" />
            </g>
          )}

          <text
            x="662"
            y="200"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill={isRik ? '#047857' : '#B91C1C'}
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isRik
              ? isAr
                ? 'مطابق 100%: PN40 / PTFE'
                : '100% Match: PN40 / PTFE'
              : isAr
                ? 'صمام مياه PN10 / EPDM (خطر تسريب!)'
                : 'Water Valve PN10 / EPDM (Leak Risk!)'}
          </text>
          <text
            x="410"
            y="230"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#475569"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr
              ? 'درس كارثة Flixborough: أي تعديل مؤقت بدون مراجعة MOC يفتح باب الكارثة'
              : 'Flixborough lesson: unreviewed bypasses turn minor swaps into disasters'}
          </text>
        </svg>

        <p className="mt-2 border-t border-slate-300/80 pt-3 text-xs leading-relaxed text-slate-700 dark:border-slate-700/80 dark:text-slate-300">
          {isRik
            ? isAr
              ? 'عندما تطابق القطعة الجديدة الأصل بنسبة 100% في الخامة، ونوع الصمام، ومعدل الضغط، ومانع التسرب، وخصائص التدفق، فهي استبدال مطابق للأصل (RIK) وتُغلق بأمر عمل عادي.'
              : 'When material, valve type, pressure rating, seat elastomer, and flow profile match the original 100%, it is Replacement in Kind (RIK) and executes under a standard Work Order.'
            : isAr
              ? 'تساوي القطر الاسمي لا يعني التطابق أبداً. تركيب صمام ماء بمادة EPDM وضغط PN10 مكان صمام غاز PTFE بضغط PN40 يُعد تغييراً هندسياً صريحاً يحظر تنفيذه قبل دورة MOC كاملة وتحديث مخططات P&ID.'
              : 'Matching pipe diameter never implies equivalence. Swapping an EPDM PN10 water valve onto a PTFE PN40 gas service is an explicit engineering change barred until a full MOC review and P&ID update.'}
        </p>
      </div>
    </figure>
  );
}
