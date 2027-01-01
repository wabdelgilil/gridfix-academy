import { useId, useState } from 'react';

interface SkillsGapRadarVisualProps {
  lang?: 'ar' | 'en';
}

interface ProfileSpec {
  id: 'rookie' | 'reactive' | 'worldclass';
  labelAr: string;
  labelEn: string;
  current: number[]; // 6 skills, 1..4
  required: number[];
  captionAr: string;
  captionEn: string;
  accent: string;
}

const AXES = [
  { id: 'align', ar: 'الليزر', en: 'Laser Align' },
  { id: 'vib', ar: 'الاهتزازات', en: 'Vibration' },
  { id: 'loto', ar: 'عزل LOTO', en: 'LOTO' },
  { id: 'hyd', ar: 'الهيدروليكا', en: 'Hydraulics' },
  { id: 'seals', ar: 'موانع التسرب', en: 'Seals' },
  { id: 'cmms', ar: 'بيانات CMMS', en: 'CMMS' },
];

const PROFILES: ProfileSpec[] = [
  {
    id: 'reactive',
    labelAr: 'مصنع تفاعلي',
    labelEn: 'Reactive Crew',
    current: [1.8, 1.3, 3.0, 2.8, 2.2, 1.6],
    required: [3, 3, 4, 3, 3, 3],
    captionAr:
      'الفجوة الأكبر في الاهتزازات والليزر وبيانات CMMS؛ توجيه الميزانية هناك يمنح أعلى عائد بدل إعادة تدريب الهيدروليكا المكتملة.',
    captionEn:
      'Largest gaps sit in Vibration, Laser Alignment, and CMMS discipline; focus budget there instead of retraining Hydraulics.',
    accent: '#D97706',
  },
  {
    id: 'rookie',
    labelAr: 'فريق تعيين جديد',
    labelEn: 'New-Hire Crew',
    current: [1.2, 1.0, 2.0, 1.8, 1.4, 1.5],
    required: [3, 3, 4, 3, 3, 3],
    captionAr:
      'فجوة حرجة شاملة وخاصة في عزل الطاقة (LOTO)؛ يجب حظر العمل المنفرد وتكثيف الإشراف حتى يتجاوزوا المستوى 3.',
    captionEn:
      'Severe broad gap led by LOTO safety; restrict solo dispatch and assign structured OJT mentors until L3 is verified.',
    accent: '#BE123C',
  },
  {
    id: 'worldclass',
    labelAr: 'فريق عالمي',
    labelEn: 'Mature Crew',
    current: [3.6, 3.2, 4.0, 3.4, 3.5, 3.3],
    required: [3, 3, 4, 3, 3, 3],
    captionAr:
      'المهارات الفعلية تغطي أو تتجاوز المضلع المطلوب بالكامل؛ يتحول التركيز من سد الفجوات إلى تدريب الصف الثاني (L4 Coaches).',
    captionEn:
      'Actual capability covers or exceeds the required polygon; shift investment toward developing L4 peer coaches.',
    accent: '#059669',
  },
];

function polarPoint(
  cx: number,
  cy: number,
  radius: number,
  index: number,
  total: number
): [number, number] {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
}

export default function SkillsGapRadarVisual({
  lang = 'ar',
}: SkillsGapRadarVisualProps) {
  const [profileId, setProfileId] = useState<ProfileSpec['id']>('reactive');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `${uid}-paper`;
  const profile = PROFILES.find((p) => p.id === profileId) ?? PROFILES[0];

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const cx = 300;
  const cy = 152;
  const maxR = 104;
  const levels = [1, 2, 3, 4];

  const toPoly = (vals: number[]) =>
    vals
      .map((v, i) => {
        const [px, py] = polarPoint(cx, cy, (v / 4) * maxR, i, AXES.length);
        return `${px.toFixed(1)},${py.toFixed(1)}`;
      })
      .join(' ');

  const gapCount = profile.required.filter(
    (req, i) => req - profile.current[i] >= 0.8
  ).length;
  const totalGap = profile.required
    .reduce((acc, req, i) => acc + Math.max(0, req - profile.current[i]), 0)
    .toFixed(1);

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'رادار الفجوة المهارية: أين تُصرف ميزانية التدريب بدون هدر؟'
            : 'Skills Gap Radar: Pinpointing Where Training Budget Hits Zero Waste'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          Scale: L1 → L4
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 304"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `مخطط رادار الفجوة المهارية لفريق ${profile.labelAr}`
              : `Skills gap radar chart for ${profile.labelEn}`
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFEADE" />
            </linearGradient>
          </defs>

          <rect width="760" height="304" fill={`url(#${bgGradId})`} />

          {/* Concentric radar grid hexagons */}
          {levels.map((lv) => {
            const pts = AXES.map((_, i) =>
              polarPoint(cx, cy, (lv / 4) * maxR, i, AXES.length)
                .map((n) => n.toFixed(1))
                .join(',')
            ).join(' ');
            return (
              <polygon
                key={lv}
                points={pts}
                fill={lv === 4 ? '#FFFFFF' : 'none'}
                fillOpacity={lv === 4 ? 0.55 : 0}
                stroke="#CBD5E1"
                strokeWidth="1"
              />
            );
          })}

          {/* Spokes & axis labels */}
          {AXES.map((axis, i) => {
            const [ox, oy] = polarPoint(cx, cy, maxR, i, AXES.length);
            const [lx, ly] = polarPoint(cx, cy, maxR + 26, i, AXES.length);
            const gap = Math.max(0, profile.required[i] - profile.current[i]);
            return (
              <g key={axis.id}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={ox}
                  y2={oy}
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />
                <text
                  x={lx}
                  y={ly + 4}
                  textAnchor="middle"
                  fill={gap >= 1.2 ? '#BE123C' : '#334155'}
                  fontSize="11"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? axis.ar : axis.en}
                </text>
              </g>
            );
          })}

          {/* Required polygon (dashed teal) */}
          <polygon
            points={toPoly(profile.required)}
            fill="#0D9488"
            fillOpacity="0.10"
            stroke="#0F766E"
            strokeWidth="2.4"
            strokeDasharray="6 4"
          />

          {/* Current team polygon */}
          <polygon
            points={toPoly(profile.current)}
            fill={profile.accent}
            fillOpacity="0.28"
            stroke={profile.accent}
            strokeWidth="2.6"
            style={{ transition: 'all 350ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            className="motion-reduce:transition-none"
          />

          {/* Dots at vertices */}
          {profile.current.map((val, i) => {
            const [dx, dy] = polarPoint(
              cx,
              cy,
              (val / 4) * maxR,
              i,
              AXES.length
            );
            const gap = profile.required[i] - val;
            return (
              <circle
                key={AXES[i].id}
                cx={dx}
                cy={dy}
                r={gap >= 1.2 ? 5.5 : 4.2}
                fill={gap >= 1.2 ? '#BE123C' : profile.accent}
                stroke="#FFFFFF"
                strokeWidth="1.6"
              />
            );
          })}

          {/* Center scale hint */}
          <text
            x={cx + 6}
            y={cy - maxR * 0.5 + 4}
            fill="#64748B"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            L2
          </text>
          <text
            x={cx + 6}
            y={cy - maxR * 0.75 + 4}
            fill="#64748B"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            L3
          </text>

          {/* Right-hand clean legend & gap summary (not a heavy card grid) */}
          <g transform="translate(515, 58)">
            <text
              x="0"
              y="0"
              fill="#0F172A"
              fontSize="12"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr ? 'مفتاح القراءة الهندسية' : 'Radar Legend'}
            </text>

            <line
              x1="0"
              y1="24"
              x2="28"
              y2="24"
              stroke="#0F766E"
              strokeWidth="2.5"
              strokeDasharray="5 3"
            />
            <text
              x="36"
              y="28"
              fill="#0F766E"
              fontSize="10.5"
              fontWeight="700"
              style={arabicTextStyle}
            >
              {isAr ? 'المستوى المطلوب للوظيفة' : 'Required Job Level'}
            </text>

            <rect
              x="0"
              y="44"
              width="28"
              height="12"
              rx="3"
              fill={profile.accent}
              fillOpacity="0.45"
              stroke={profile.accent}
              strokeWidth="1.5"
            />
            <text
              x="36"
              y="54"
              fill="#334155"
              fontSize="10.5"
              fontWeight="700"
              style={arabicTextStyle}
            >
              {isAr ? 'مستوى الفريق الفعلي' : 'Current Team Level'}
            </text>

            <line
              x1="0"
              y1="82"
              x2="195"
              y2="82"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />

            <text
              x="0"
              y="108"
              fill="#475569"
              fontSize="10"
              fontWeight="700"
              style={arabicTextStyle}
            >
              {isAr ? 'مجموع الفجوات (نقطة)' : 'Total Gap Points'}
            </text>
            <text
              x="0"
              y="136"
              fill={profile.accent}
              fontSize="26"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              {totalGap}
            </text>

            <text
              x="0"
              y="164"
              fill="#475569"
              fontSize="10"
              fontWeight="700"
              style={arabicTextStyle}
            >
              {isAr
                ? 'مهارات تحتاج تدريب أولوية:'
                : 'Priority skills to train:'}
            </text>
            <text
              x="0"
              y="186"
              fill="#0F172A"
              fontSize="13"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              {gapCount} / {AXES.length}
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          {PROFILES.map((p) => {
            const isSel = p.id === profileId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setProfileId(p.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                  isSel
                    ? 'text-white shadow-sm'
                    : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
                style={isSel ? { backgroundColor: p.accent } : undefined}
              >
                {isAr ? p.labelAr : p.labelEn}
              </button>
            );
          })}
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr ? profile.captionAr : profile.captionEn}
        </figcaption>
      </div>
    </figure>
  );
}
