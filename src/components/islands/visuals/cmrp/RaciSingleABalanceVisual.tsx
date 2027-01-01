import { useId, useState } from 'react';

interface RaciSingleABalanceVisualProps {
  lang?: 'ar' | 'en';
}

type PatternId = 'healthy' | 'zero-a' | 'two-a' | 'no-r';

interface PatternSpec {
  id: PatternId;
  tiltDeg: number;
  leftTokens: string[];
  rightTokens: string[];
  labelAr: string;
  labelEn: string;
  statusAr: string;
  statusEn: string;
  captionAr: string;
  captionEn: string;
  accent: string;
  bgSoft: string;
}

const PATTERNS: PatternSpec[] = [
  {
    id: 'healthy',
    tiltDeg: 0,
    leftTokens: ['A'],
    rightTokens: ['R', 'R'],
    labelAr: 'سليم (1 A + R)',
    labelEn: 'Healthy (1 A + R)',
    statusAr: 'ميزان مستقر — قرار واضح وتنفيذ فعّال',
    statusEn: 'Balanced — clear decision & real execution',
    captionAr:
      'مساءل واحد فقط (A) في كفة القرار، ومنفّذ واحد أو أكثر (R) في كفة التنفيذ؛ تتساوى السلطة مع القدرة.',
    captionEn:
      'Exactly one Accountable (A) balances one or more Responsible (R) doers — authority matches execution.',
    accent: '#059669',
    bgSoft: '#ECFDF5',
  },
  {
    id: 'zero-a',
    tiltDeg: 14,
    leftTokens: [],
    rightTokens: ['R', 'C'],
    labelAr: 'صفر A (يتيمة)',
    labelEn: 'Zero A (Orphan)',
    statusAr: 'مهمة يتيمة — لا أحد يملك اعتماد النتيجة',
    statusEn: 'Orphan task — nobody owns final sign-off',
    captionAr:
      'منفّذون يعملون بجد لكن بلا صاحب قرار (A) يحسم الأولويات أو يتحمل المساءلة عند التأخير.',
    captionEn:
      'Executors work without any Accountable owner (A) to break deadlocks or accept final accountability.',
    accent: '#D97706',
    bgSoft: '#FFFBEB',
  },
  {
    id: 'two-a',
    tiltDeg: -14,
    leftTokens: ['A', 'A'],
    rightTokens: ['R'],
    labelAr: 'اثنان A (صراع)',
    labelEn: 'Two A (Tug-of-War)',
    statusAr: 'تضارب سلطة — كفة القرار مثقلة برأسين',
    statusEn: 'Power tug-of-war — two heads crush execution',
    captionAr:
      'وجود حرفي A في نفس السطر يعني أوامر متضاربة وتراشقاً باللوم؛ عند وقوع العطل يصبح الجميع أبرياء.',
    captionEn:
      'Two As in one row create conflicting orders and finger-pointing; when trouble hits, nobody is truly accountable.',
    accent: '#BE123C',
    bgSoft: '#FFF1F2',
  },
  {
    id: 'no-r',
    tiltDeg: -11,
    leftTokens: ['A', 'C', 'I'],
    rightTokens: [],
    labelAr: 'صفر R (كلام فقط)',
    labelEn: 'Zero R (No Doers)',
    statusAr: 'لجنة بلا أيدٍ — اجتماعات وتوصيات بدون تنفيذ',
    statusEn: 'Talkers without doers — meetings with zero action',
    captionAr:
      'مساءل ومستشارون ومبلَّغون كثيرون بلا منفّذ واحد (R) يحمل المفتاح وينفذ العمل في الميدان.',
    captionEn:
      'Plenty of reviewers and updates, yet not a single Responsible (R) person picks up the wrench to execute.',
    accent: '#7C3AED',
    bgSoft: '#F5F3FF',
  },
];

export default function RaciSingleABalanceVisual({
  lang = 'ar',
}: RaciSingleABalanceVisualProps) {
  const [patternId, setPatternId] = useState<PatternId>('healthy');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const paperGradId = `${uid}-paper`;
  const beamGradId = `${uid}-beam`;

  const active = PATTERNS.find((p) => p.id === patternId) ?? PATTERNS[0];

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const pivotX = 380;
  const pivotY = 128;

  const tokenColor = (letter: string) => {
    if (letter === 'A') return { fill: '#BE123C', stroke: '#881337' };
    if (letter === 'R') return { fill: '#0284C7', stroke: '#075985' };
    if (letter === 'C') return { fill: '#D97706', stroke: '#92400E' };
    return { fill: '#059669', stroke: '#065F46' };
  };

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'ميزان المساءلة: تشخيص الأخطاء الثلاثة القاتلة في RACI'
            : 'Scale of Accountability: 3 Classic RACI Anti-Patterns'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          Rule: 1 A + ≥1 R
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 282"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `ميزان يوضح حالة RACI: ${active.statusAr}`
              : `Balance scale illustrating RACI state: ${active.statusEn}`
          }
        >
          <defs>
            <linearGradient id={paperGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFEADE" />
            </linearGradient>

            <linearGradient id={beamGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          <rect width="760" height="282" fill={`url(#${paperGradId})`} />

          {/* Status banner at top */}
          <rect
            x="190"
            y="18"
            width="380"
            height="28"
            rx="14"
            fill={active.bgSoft}
            stroke={active.accent}
            strokeWidth="1.6"
          />
          <text
            x="380"
            y="35.5"
            textAnchor="middle"
            fill={active.accent}
            fontSize="10.5"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isAr ? active.statusAr : active.statusEn}
          </text>

          {/* Pedestal base */}
          <rect x="308" y="242" width="144" height="16" rx="5" fill="#475569" />
          <path
            d={`M ${pivotX - 24} 242 L ${pivotX - 10} ${pivotY + 8} L ${pivotX + 10} ${pivotY + 8} L ${pivotX + 24} 242 Z`}
            fill="#64748B"
            stroke="#334155"
            strokeWidth="1.4"
          />

          {/* Floor line */}
          <line
            x1="64"
            y1="258"
            x2="696"
            y2="258"
            stroke="#CBD5E1"
            strokeWidth="1.6"
          />

          {/* Tilting balance beam */}
          <g
            style={{
              transform: `rotate(${active.tiltDeg}deg)`,
              transformOrigin: `${pivotX}px ${pivotY}px`,
              transformBox: 'view-box',
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="motion-reduce:transition-none"
          >
            <rect
              x="160"
              y={pivotY - 7}
              width="440"
              height="14"
              rx="7"
              fill={`url(#${beamGradId})`}
              stroke="#1E293B"
              strokeWidth="1.2"
            />
            {/* Pivot center dial */}
            <circle
              cx={pivotX}
              cy={pivotY}
              r="14"
              fill="#FFFFFF"
              stroke={active.accent}
              strokeWidth="3.2"
            />
            <circle cx={pivotX} cy={pivotY} r="4.5" fill={active.accent} />

            {/* Left Pan: Authority / Decision */}
            <g transform={`translate(184, ${pivotY + 6})`}>
              <line
                x1="0"
                y1="0"
                x2="-46"
                y2="58"
                stroke="#475569"
                strokeWidth="1.8"
              />
              <line
                x1="0"
                y1="0"
                x2="46"
                y2="58"
                stroke="#475569"
                strokeWidth="1.8"
              />
              <path
                d="M -60 58 Q 0 74 60 58 Z"
                fill="#E2E8F0"
                stroke="#334155"
                strokeWidth="1.8"
              />
              {/* Left tokens */}
              {active.leftTokens.length === 0 ? (
                <text
                  x="0"
                  y="44"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'فارغة!' : 'EMPTY!'}
                </text>
              ) : (
                active.leftTokens.map((letter, idx) => {
                  const total = active.leftTokens.length;
                  const dx = (idx - (total - 1) / 2) * 34;
                  const col = tokenColor(letter);
                  return (
                    <g
                      key={`${letter}-${idx}`}
                      transform={`translate(${dx}, 36)`}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="15"
                        fill={col.fill}
                        stroke={col.stroke}
                        strokeWidth="2"
                      />
                      <text
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="13.5"
                        fontWeight="900"
                        fontFamily="ui-monospace, SFMono-Regular, monospace"
                      >
                        {letter}
                      </text>
                    </g>
                  );
                })
              )}
              <text
                x="0"
                y="88"
                textAnchor="middle"
                fill="#334155"
                fontSize="10"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? 'كفة القرار (A)' : 'Authority (A)'}
              </text>
            </g>

            {/* Right Pan: Execution */}
            <g transform={`translate(576, ${pivotY + 6})`}>
              <line
                x1="0"
                y1="0"
                x2="-46"
                y2="58"
                stroke="#475569"
                strokeWidth="1.8"
              />
              <line
                x1="0"
                y1="0"
                x2="46"
                y2="58"
                stroke="#475569"
                strokeWidth="1.8"
              />
              <path
                d="M -60 58 Q 0 74 60 58 Z"
                fill="#E2E8F0"
                stroke="#334155"
                strokeWidth="1.8"
              />
              {/* Right tokens */}
              {active.rightTokens.length === 0 ? (
                <text
                  x="0"
                  y="44"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? 'بلا منفّذ!' : 'NO DOER!'}
                </text>
              ) : (
                active.rightTokens.map((letter, idx) => {
                  const total = active.rightTokens.length;
                  const dx = (idx - (total - 1) / 2) * 34;
                  const col = tokenColor(letter);
                  return (
                    <g
                      key={`${letter}-${idx}`}
                      transform={`translate(${dx}, 36)`}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="15"
                        fill={col.fill}
                        stroke={col.stroke}
                        strokeWidth="2"
                      />
                      <text
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="13.5"
                        fontWeight="900"
                        fontFamily="ui-monospace, SFMono-Regular, monospace"
                      >
                        {letter}
                      </text>
                    </g>
                  );
                })
              )}
              <text
                x="0"
                y="88"
                textAnchor="middle"
                fill="#334155"
                fontSize="10"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? 'كفة التنفيذ (R)' : 'Execution (R)'}
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          {PATTERNS.map((p) => {
            const isActive = p.id === patternId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPatternId(p.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                  isActive
                    ? 'text-white shadow-sm'
                    : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
                style={isActive ? { backgroundColor: p.accent } : undefined}
              >
                {isAr ? p.labelAr : p.labelEn}
              </button>
            );
          })}
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr ? active.captionAr : active.captionEn}
        </figcaption>
      </div>
    </figure>
  );
}
