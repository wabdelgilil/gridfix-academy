import { useId, useState } from 'react';

interface ChangeCultureJCurveVisualProps {
  lang?: 'ar' | 'en';
}

interface CurvePoint {
  x: number;
  y: number;
}

const WITH_WINS_PTS: CurvePoint[] = [
  { x: 75, y: 162 },
  { x: 185, y: 196 },
  { x: 270, y: 214 },
  { x: 370, y: 182 },
  { x: 485, y: 132 },
  { x: 615, y: 92 },
  { x: 748, y: 66 },
];

const NO_WINS_PTS: CurvePoint[] = [
  { x: 75, y: 162 },
  { x: 190, y: 224 },
  { x: 295, y: 268 },
  { x: 425, y: 262 },
  { x: 540, y: 238 },
  { x: 650, y: 198 },
  { x: 748, y: 174 },
];

function buildSmoothPath(pts: CurvePoint[]): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function sampleCurve(pts: CurvePoint[], t: number): CurvePoint {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (pts.length - 1);
  const idx = Math.min(pts.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  const p0 = pts[idx];
  const p1 = pts[idx + 1];
  const smooth = localT * localT * (3 - 2 * localT);
  return {
    x: p0.x + (p1.x - p0.x) * localT,
    y: p0.y + (p1.y - p0.y) * smooth,
  };
}

export default function ChangeCultureJCurveVisual({
  lang = 'ar',
}: ChangeCultureJCurveVisualProps) {
  const isAr = lang === 'ar';
  const [month, setMonth] = useState(4);
  const [withQuickWins, setWithQuickWins] = useState(true);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const activePts = withQuickWins ? WITH_WINS_PTS : NO_WINS_PTS;
  const t = month / 18;
  const marker = sampleCurve(activePts, t);

  const mainPath = buildSmoothPath(activePts);
  const ghostPath = buildSmoothPath(
    withQuickWins ? NO_WINS_PTS : WITH_WINS_PTS
  );
  const areaPath = `${mainPath} L 748 292 L 75 292 Z`;

  const stageNote = (() => {
    if (month <= 2) {
      return isAr
        ? 'بداية التحول: تكاليف تدريب وتنظيف تراكمات قبل ظهور أي وفر مالي.'
        : 'Kickoff: Training and backlog cleanup spend occur before savings appear.';
    }
    if (month <= 6) {
      return withQuickWins
        ? isAr
          ? 'وادي اليأس (أخف بفضل المكاسب السريعة): نصر واضح خلال 60–90 يوماً يحمي صبر الإدارة.'
          : 'Shallow Valley: A tangible 60–90 day Quick Win keeps leadership confident.'
        : isAr
          ? 'وادي اليأس العميق: غياب المكاسب السريعة يدفع الإدارة لوقف المشروع وإعلان فشله.'
          : 'Deep Valley of Despair: Without Quick Wins, leadership quits right here.';
    }
    if (month <= 11) {
      return withQuickWins
        ? isAr
          ? 'نقطة التعادل الصاعدة: الأصول تتنفس، والأعطال الطارئة تتراجع بوضوح.'
          : 'Break-even Climb: Assets stabilize and reactive breakdowns drop steadily.'
        : isAr
          ? 'تعافٍ بطيء جداً: المشروع بالكاد يعود لخط الأساس بعد استنزاف الثقة.'
          : 'Sluggish Recovery: The initiative struggles to regain baseline trust.';
    }
    return withQuickWins
      ? isAr
        ? 'أداء عالمي مستدام: ثقافة الموثوقية تعوّض الاستثمار أضعافاً.'
        : 'World-Class Performance: Reliability culture multiplies returns.'
      : isAr
        ? 'ركود قرب خط الأساس: غياب الزخم منع الوصول لمستوى العالمية.'
        : 'Stalled Near Baseline: Lost momentum prevents reaching world-class output.';
  })();

  const deltaLabel = (() => {
    const deltaPct = Math.round(((162 - marker.y) / 96) * 100);
    return `${deltaPct >= 0 ? '+' : ''}${deltaPct}%`;
  })();

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'منحنى التحول المالي (J-Curve) — كيف تنجو من وادي اليأس؟'
            : 'The J-Curve of Change — Surviving the Valley of Despair'}
        </span>
        <div className="flex rounded-lg border border-slate-300 bg-[#FAF7F0] p-0.5 dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setWithQuickWins(true)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
              withQuickWins
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'بمكاسب سريعة' : 'With Quick Wins'}
          </button>
          <button
            type="button"
            onClick={() => setWithQuickWins(false)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
              !withQuickWins
                ? 'bg-rose-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'بدون مكاسب' : 'No Quick Wins'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 340"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'منحنى التحول المالي J-Curve يوضح وادي اليأس والصعود للأداء العالمي'
              : 'J-Curve landscape showing the valley of despair and climb to world-class performance'
          }
        >
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#faf7f0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}-area-ok`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.03" />
            </linearGradient>
            <linearGradient id={`${uid}-area-bad`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e11d48" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#e11d48" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          <rect
            x="0"
            y="0"
            width="820"
            height="340"
            fill={`url(#${uid}-sky)`}
          />

          {/* Sun disc */}
          <circle cx="725" cy="58" r="28" fill="#fcd34d" opacity="0.45" />
          <circle cx="725" cy="58" r="16" fill="#f59e0b" opacity="0.55" />

          {/* Horizon baseline */}
          <line
            x1="62"
            y1="162"
            x2="770"
            y2="162"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <text
            x="66"
            y="152"
            fontSize="11"
            fontWeight="700"
            fill="#475569"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'خط الأساس الحالي' : 'Current Baseline'}
          </text>

          {/* Subtle vertical timeline ticks */}
          {[0, 3, 6, 9, 12, 18].map((m) => {
            const tx = 75 + (m / 18) * 673;
            return (
              <g key={m}>
                <line
                  x1={tx}
                  y1="292"
                  x2={tx}
                  y2="299"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
                <text
                  x={tx}
                  y="318"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#64748b"
                >
                  {isAr ? `ش ${m}` : `M${m}`}
                </text>
              </g>
            );
          })}

          {/* Baseline floor */}
          <line
            x1="62"
            y1="292"
            x2="770"
            y2="292"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />

          {/* Ghost comparison path */}
          <path
            d={ghostPath}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2.5"
            strokeDasharray="5 6"
            opacity="0.55"
          />

          {/* Active filled landscape */}
          <path
            d={areaPath}
            fill={`url(#${uid}-${withQuickWins ? 'area-ok' : 'area-bad'})`}
          />

          {/* Active glowing trail */}
          <path
            d={mainPath}
            fill="none"
            stroke={withQuickWins ? '#059669' : '#e11d48'}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.22"
          />
          <path
            d={mainPath}
            fill="none"
            stroke={withQuickWins ? '#047857' : '#be123c'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Quit zone marker */}
          <g transform="translate(295, 268)">
            <circle r="7" fill="#fef2f2" stroke="#e11d48" strokeWidth="2.2" />
            <line
              x1="0"
              y1="9"
              x2="0"
              y2="22"
              stroke="#e11d48"
              strokeWidth="1.4"
              strokeDasharray="2 2"
            />
          </g>
          <text
            x="295"
            y="286"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#9f1239"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'نقطة الاستسلام' : 'Quitters Zone'}
          </text>

          {/* Quick Win flag on emerald curve */}
          <g transform="translate(185, 196)">
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-36"
              stroke="#0f766e"
              strokeWidth="2"
            />
            <polygon points="0,-36 22,-29 0,-21" fill="#10b981" />
          </g>
          <text
            x="185"
            y="148"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#065f46"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'مكسب سريع 90 يوماً' : '90-Day Win'}
          </text>

          {/* World-Class destination flag */}
          <text
            x="724"
            y="42"
            textAnchor="end"
            fontSize="11.5"
            fontWeight="800"
            fill="#065f46"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'أداء عالمي' : 'World-Class'}
          </text>

          {/* Active position marker */}
          <g
            transform={`translate(${marker.x}, ${marker.y})`}
            className="transition-transform duration-200 motion-reduce:transition-none"
          >
            <circle
              r="14"
              fill={withQuickWins ? '#10b981' : '#f43f5e'}
              opacity="0.22"
            />
            <circle
              r="7.5"
              fill="#ffffff"
              stroke={withQuickWins ? '#047857' : '#be123c'}
              strokeWidth="3"
            />
          </g>
        </svg>

        <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-3 dark:border-slate-800">
          <div className="flex min-w-[200px] flex-1 items-center gap-3">
            <label
              htmlFor={`${uid}-month`}
              className="whitespace-nowrap text-xs font-bold text-slate-700 dark:text-slate-300"
            >
              {isAr ? 'الزمن:' : 'Month:'}{' '}
              <span
                dir="ltr"
                className="font-mono text-emerald-700 dark:text-emerald-400"
              >
                M{month}
              </span>
            </label>
            <input
              id={`${uid}-month`}
              type="range"
              min={0}
              max={18}
              step={1}
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="w-full accent-emerald-700"
            />
          </div>
          <span
            dir="ltr"
            className={`rounded-full px-3 py-1 font-mono text-xs font-black ${
              withQuickWins
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
            }`}
          >
            {deltaLabel}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {stageNote}
        </p>
      </div>
    </figure>
  );
}
