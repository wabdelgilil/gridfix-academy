import { useId, useState } from 'react';

interface RaciGovernanceVisualProps {
  lang?: 'ar' | 'en';
}

type PitchMode = 'chaos' | 'clear';

interface PlayerNode {
  id: string;
  role: 'A' | 'R' | 'C' | 'I';
  x: number;
  y: number;
  labelAr: string;
  labelEn: string;
  fill: string;
  stroke: string;
}

const CLEAR_PLAYERS: PlayerNode[] = [
  {
    id: 'captain',
    role: 'A',
    x: 150,
    y: 145,
    labelAr: 'كابتن واحد (A)',
    labelEn: '1 Captain (A)',
    fill: '#BE123C',
    stroke: '#881337',
  },
  {
    id: 'r1',
    role: 'R',
    x: 345,
    y: 92,
    labelAr: 'منفذ ميداني (R)',
    labelEn: 'Executor (R)',
    fill: '#0284C7',
    stroke: '#075985',
  },
  {
    id: 'r2',
    role: 'R',
    x: 385,
    y: 196,
    labelAr: 'منفذ ميداني (R)',
    labelEn: 'Executor (R)',
    fill: '#0284C7',
    stroke: '#075985',
  },
  {
    id: 'c1',
    role: 'C',
    x: 560,
    y: 88,
    labelAr: 'مستشار فني (C)',
    labelEn: 'Advisor (C)',
    fill: '#D97706',
    stroke: '#92400E',
  },
  {
    id: 'i1',
    role: 'I',
    x: 618,
    y: 198,
    labelAr: 'مبلَّغ بالنتيجة (I)',
    labelEn: 'Informed (I)',
    fill: '#059669',
    stroke: '#065F46',
  },
];

export default function RaciGovernanceVisual({
  lang = 'ar',
}: RaciGovernanceVisualProps) {
  const [mode, setMode] = useState<PitchMode>('clear');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const paperGradId = `${uid}-paper`;
  const turfGradId = `${uid}-turf`;
  const shadowGradId = `${uid}-shadow`;
  const arrowEmeraldId = `${uid}-arrow-em`;
  const arrowAmberId = `${uid}-arrow-am`;
  const arrowRoseId = `${uid}-arrow-ro`;
  const arrowSkyId = `${uid}-arrow-sk`;

  const isChaos = mode === 'chaos';
  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'تشبيه الملعب: كابتن واحد (A) مقابل فوضى كابتنين'
            : 'Pitch Metaphor: Single Captain (A) vs. Two-Captain Chaos'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {isChaos ? '2 A = Conflict' : '1 A + 2 R + C + I'}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 296"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? isChaos
                ? 'ملعب كرة قدم يوضح فوضى وجود كابتنين يصدران أوامر متعارضة فتسقط الكرة'
                : 'ملعب كرة قدم يوضح كابتن واحد مساءل يوجّه التمريرات بوضوح بين المنفذين والمستشار والمبلَّغ'
              : isChaos
                ? 'Football pitch showing two captains giving conflicting orders and dropping the ball'
                : 'Football pitch showing one accountable captain directing clean passes across R, C, and I roles'
          }
        >
          <defs>
            <linearGradient id={paperGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#F0EADE" />
            </linearGradient>

            <linearGradient id={turfGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isChaos ? '#E2D8C5' : '#D9EAD3'} />
              <stop offset="100%" stopColor={isChaos ? '#D4C7AF' : '#C5E0BA'} />
            </linearGradient>

            <radialGradient id={shadowGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0" />
            </radialGradient>

            <marker
              id={arrowSkyId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#0284C7" />
            </marker>

            <marker
              id={arrowAmberId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#D97706" />
            </marker>

            <marker
              id={arrowEmeraldId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#059669" />
            </marker>

            <marker
              id={arrowRoseId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#BE123C" />
            </marker>
          </defs>

          <style>{`
            @keyframes gfDashFlow {
              from { stroke-dashoffset: 24; }
              to { stroke-dashoffset: 0; }
            }
            .gf-pass-line {
              animation: gfDashFlow 1.6s linear infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .gf-pass-line { animation: none; }
            }
          `}</style>

          {/* Studio sunlit backdrop */}
          <rect width="760" height="296" fill={`url(#${paperGradId})`} />

          {/* Outer pitch shadow */}
          <rect
            x="40"
            y="30"
            width="680"
            height="236"
            rx="18"
            fill="#64748B"
            opacity="0.14"
          />

          {/* Main pitch surface */}
          <rect
            x="36"
            y="24"
            width="688"
            height="236"
            rx="16"
            fill={`url(#${turfGradId})`}
            stroke={isChaos ? '#9A8C72' : '#5B8F56'}
            strokeWidth="2.5"
          />

          {/* Subtle mowed grass stripes */}
          {[0, 1, 2, 3, 4, 5, 6].map((stripe) => (
            <rect
              key={stripe}
              x={38 + stripe * 98}
              y="26"
              width="49"
              height="232"
              fill="#FFFFFF"
              opacity={stripe % 2 === 0 ? 0.14 : 0}
              rx={stripe === 0 ? 14 : 0}
            />
          ))}

          {/* Chalk pitch markings */}
          <g
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            opacity={isChaos ? 0.52 : 0.85}
          >
            <rect x="52" y="38" width="656" height="208" rx="8" />
            <line x1="380" y1="38" x2="380" y2="246" />
            <circle cx="380" cy="142" r="42" />
            <rect x="52" y="88" width="62" height="108" rx="2" />
            <rect x="646" y="88" width="62" height="108" rx="2" />
          </g>
          <circle
            cx="380"
            cy="142"
            r="3.5"
            fill="#FFFFFF"
            opacity={isChaos ? 0.55 : 0.9}
          />

          {isChaos ? (
            <g>
              {/* Conflicting shouting arcs between two captains */}
              <path
                d="M 186 98 Q 275 110 342 138"
                fill="none"
                stroke="#BE123C"
                strokeWidth="2.8"
                strokeDasharray="6 6"
                className="gf-pass-line"
                markerEnd={`url(#${arrowRoseId})`}
              />
              <path
                d="M 186 188 Q 275 178 342 150"
                fill="none"
                stroke="#BE123C"
                strokeWidth="2.8"
                strokeDasharray="6 6"
                className="gf-pass-line"
                markerEnd={`url(#${arrowRoseId})`}
              />

              {/* Two conflicting captain megaphone badges */}
              <g>
                <rect
                  x="220"
                  y="70"
                  width="112"
                  height="24"
                  rx="12"
                  fill="#FFF1F2"
                  stroke="#BE123C"
                  strokeWidth="1.4"
                />
                <text
                  x="276"
                  y="85.5"
                  textAnchor="middle"
                  fill="#9F1239"
                  fontSize="10"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'العب يمين!' : 'Pass Right!'}
                </text>
              </g>
              <g>
                <rect
                  x="220"
                  y="194"
                  width="112"
                  height="24"
                  rx="12"
                  fill="#FFF1F2"
                  stroke="#BE123C"
                  strokeWidth="1.4"
                />
                <text
                  x="276"
                  y="209.5"
                  textAnchor="middle"
                  fill="#9F1239"
                  fontSize="10"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'لأ، العب شمال!' : 'No, Pass Left!'}
                </text>
              </g>

              {/* Captain 1 (Top) */}
              <g transform="translate(154, 96)">
                <ellipse
                  cx="0"
                  cy="24"
                  rx="22"
                  ry="6"
                  fill={`url(#${shadowGradId})`}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="23"
                  fill="#BE123C"
                  stroke="#881337"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="18"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  A
                </text>
                <text
                  x="0"
                  y="38"
                  textAnchor="middle"
                  fill="#881337"
                  fontSize="10"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'كابتن 1 (صيانة)' : 'Captain 1 (Maint)'}
                </text>
              </g>

              {/* Captain 2 (Bottom) */}
              <g transform="translate(154, 192)">
                <ellipse
                  cx="0"
                  cy="24"
                  rx="22"
                  ry="6"
                  fill={`url(#${shadowGradId})`}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="23"
                  fill="#BE123C"
                  stroke="#881337"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="18"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  A
                </text>
                <text
                  x="0"
                  y="38"
                  textAnchor="middle"
                  fill="#881337"
                  fontSize="10"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'كابتن 2 (إنتاج)' : 'Captain 2 (Ops)'}
                </text>
              </g>

              {/* Frozen confused Executor (R) */}
              <g transform="translate(380, 142)">
                <ellipse
                  cx="0"
                  cy="26"
                  rx="24"
                  ry="7"
                  fill={`url(#${shadowGradId})`}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="24"
                  fill="#0284C7"
                  stroke="#075985"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="18"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  R
                </text>
                {/* Dropped ball next to frozen player */}
                <g transform="translate(30, 14)">
                  <circle
                    cx="0"
                    cy="0"
                    r="10"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  <polygon points="0,-5 4,-1 2,4 -2,4 -4,-1" fill="#1E293B" />
                </g>
                {/* Question mark pill */}
                <rect
                  x="-54"
                  y="-46"
                  width="108"
                  height="20"
                  rx="10"
                  fill="#FEF3C7"
                  stroke="#D97706"
                  strokeWidth="1.2"
                />
                <text
                  x="0"
                  y="-32.5"
                  textAnchor="middle"
                  fill="#92400E"
                  fontSize="9.5"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'أسمع كلام مين؟' : 'Which order?'}
                </text>
              </g>

              {/* Goal missed / blame sign on right */}
              <g transform="translate(578, 142)">
                <rect
                  x="-82"
                  y="-42"
                  width="164"
                  height="84"
                  rx="14"
                  fill="#FFFFFF"
                  fillOpacity="0.92"
                  stroke="#BE123C"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <text
                  x="0"
                  y="-12"
                  textAnchor="middle"
                  fill="#9F1239"
                  fontSize="13"
                  fontWeight="900"
                  style={arabicTextStyle}
                >
                  {isAr ? 'سقوط الكرة' : 'DROPPED BALL'}
                </text>
                <text
                  x="0"
                  y="10"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="10"
                  fontWeight="700"
                  style={arabicTextStyle}
                >
                  {isAr ? 'تبادل اللوم وتوقف الشغل' : 'Blame & stalled work'}
                </text>
                <text
                  x="0"
                  y="29"
                  textAnchor="middle"
                  fill="#BE123C"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  A × 2 = ZERO OWNER
                </text>
              </g>
            </g>
          ) : (
            <g>
              {/* Clean animated pass arcs */}
              {/* A -> R1 */}
              <path
                d="M 176 132 Q 252 92 318 92"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.8"
                strokeDasharray="7 5"
                className="gf-pass-line"
                markerEnd={`url(#${arrowSkyId})`}
              />
              {/* A -> R2 */}
              <path
                d="M 176 158 Q 268 196 358 196"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.8"
                strokeDasharray="7 5"
                className="gf-pass-line"
                markerEnd={`url(#${arrowSkyId})`}
              />
              {/* C <-> R1 two-way consultation */}
              <path
                d="M 372 86 Q 452 58 532 82"
                fill="none"
                stroke="#D97706"
                strokeWidth="2.3"
                strokeDasharray="5 5"
                className="gf-pass-line"
                markerStart={`url(#${arrowAmberId})`}
                markerEnd={`url(#${arrowAmberId})`}
              />
              {/* R2 -> I one-way update */}
              <path
                d="M 412 198 Q 504 202 590 198"
                fill="none"
                stroke="#059669"
                strokeWidth="2.3"
                strokeDasharray="5 5"
                className="gf-pass-line"
                markerEnd={`url(#${arrowEmeraldId})`}
              />
              {/* C -> I subtle coordination */}
              <path
                d="M 572 114 Q 604 146 614 172"
                fill="none"
                stroke="#059669"
                strokeWidth="1.6"
                strokeDasharray="3 5"
                opacity="0.6"
                markerEnd={`url(#${arrowEmeraldId})`}
              />

              {/* Small pass type pills */}
              <rect
                x="408"
                y="50"
                width="96"
                height="19"
                rx="9.5"
                fill="#FFFBEB"
                stroke="#D97706"
                strokeWidth="1.1"
              />
              <text
                x="456"
                y="62.5"
                textAnchor="middle"
                fill="#92400E"
                fontSize="8.8"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? 'حوار اتجاهين' : 'Two-way input'}
              </text>

              <rect
                x="452"
                y="186"
                width="102"
                height="19"
                rx="9.5"
                fill="#ECFDF5"
                stroke="#059669"
                strokeWidth="1.1"
              />
              <text
                x="503"
                y="198.5"
                textAnchor="middle"
                fill="#065F46"
                fontSize="8.8"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? 'إبلاغ اتجاه واحد' : 'One-way update'}
              </text>

              {/* Moving ball near Captain */}
              <g transform="translate(216, 114)">
                <circle
                  cx="0"
                  cy="0"
                  r="8"
                  fill="#FFFFFF"
                  stroke="#1E293B"
                  strokeWidth="1.8"
                />
                <polygon points="0,-4 3.5,-1 2,3 -2,3 -3.5,-1" fill="#1E293B" />
              </g>

              {/* Render clear RACI player jerseys */}
              {CLEAR_PLAYERS.map((p) => (
                <g key={p.id} transform={`translate(${p.x}, ${p.y})`}>
                  <ellipse
                    cx="0"
                    cy="25"
                    rx="23"
                    ry="6.5"
                    fill={`url(#${shadowGradId})`}
                  />
                  {p.role === 'A' && (
                    <circle
                      cx="0"
                      cy="0"
                      r="30"
                      fill="none"
                      stroke="#BE123C"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      opacity="0.65"
                    />
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r="23"
                    fill={p.fill}
                    stroke={p.stroke}
                    strokeWidth="2.5"
                  />
                  <text
                    x="0"
                    y="6"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="18"
                    fontWeight="900"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {p.role}
                  </text>
                  <rect
                    x="-54"
                    y="28"
                    width="108"
                    height="19"
                    rx="9.5"
                    fill="#FFFFFF"
                    fillOpacity="0.93"
                    stroke={p.stroke}
                    strokeWidth="1.1"
                  />
                  <text
                    x="0"
                    y="40.5"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="9"
                    fontWeight="800"
                    style={arabicTextStyle}
                  >
                    {isAr ? p.labelAr : p.labelEn}
                  </text>
                </g>
              ))}

              {/* Goal target ring on right */}
              <g transform="translate(676, 142)">
                <rect
                  x="-18"
                  y="-30"
                  width="36"
                  height="60"
                  rx="6"
                  fill="#FFFFFF"
                  fillOpacity="0.65"
                  stroke="#059669"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="-2"
                  textAnchor="middle"
                  fill="#065F46"
                  fontSize="9"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  OK
                </text>
                <text
                  x="0"
                  y="11"
                  textAnchor="middle"
                  fill="#065F46"
                  fontSize="7.5"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'هدف' : 'GOAL'}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('chaos')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                isChaos
                  ? 'bg-rose-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'كابتنان (2 A)' : '2 Captains (2 A)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('clear')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                !isChaos
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'كابتن واحد (1 A)' : '1 Captain (1 A)'}
            </button>
          </div>
          <span
            dir="ltr"
            className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300"
          >
            PMI / SMRP RACI Standard
          </span>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isChaos
            ? isAr
              ? 'قراران متضاربان في نفس اللحظة يشلّان المنفّذ وتضيع المساءلة عند أول عطل.'
              : 'Two conflicting orders freeze the executor and erase accountability the moment a failure hits.'
            : isAr
              ? 'كابتن واحد مساءل (A) يملك القرار النهائي، وعدة منفّذين (R) يستشيرون (C) ثم يبلّغون (I).'
              : 'One accountable captain (A) owns the final call while executors (R) consult (C) and inform (I) cleanly.'}
        </figcaption>
      </div>
    </figure>
  );
}
