import { useId, useState } from 'react';

interface NetCapacityParkinsonVisualProps {
  lang?: 'ar' | 'en';
}

interface RgbTuple {
  r: number;
  g: number;
  b: number;
}

interface FillerBubbleSpec {
  threshold: number;
  cx: number;
  cy: number;
  en: string;
  ar: string;
  enWidth: number;
  arWidth: number;
  dotDx: number;
  dotDy: number;
}

const MIN_HOURS = 3;
const MAX_HOURS = 8;
const BOX_LEFT_X = 110;
const PX_PER_HOUR = 68;
const CORE_HOUR_MARK_X = BOX_LEFT_X + MIN_HOURS * PX_PER_HOUR; // 314
const FLOOR_Y = 228;
const BALLOON_CENTER_Y = 142;

const EMERALD_LIGHT: RgbTuple = { r: 52, g: 211, b: 153 };
const EMERALD_MID: RgbTuple = { r: 16, g: 185, b: 129 };
const EMERALD_DEEP: RgbTuple = { r: 4, g: 120, b: 87 };

const AMBER_LIGHT: RgbTuple = { r: 253, g: 224, b: 71 };
const AMBER_MID: RgbTuple = { r: 245, g: 158, b: 11 };
const AMBER_DEEP: RgbTuple = { r: 180, g: 83, b: 9 };

const CORAL_LIGHT: RgbTuple = { r: 253, g: 164, b: 175 };
const CORAL_MID: RgbTuple = { r: 244, g: 63, b: 94 };
const CORAL_DEEP: RgbTuple = { r: 190, g: 18, b: 60 };

const FILLER_BUBBLES: FillerBubbleSpec[] = [
  {
    threshold: 4,
    cx: 348,
    cy: 112,
    en: 'Slow walk',
    ar: 'مشي بطيء',
    enWidth: 60,
    arWidth: 62,
    dotDx: -18,
    dotDy: 19,
  },
  {
    threshold: 5,
    cx: 414,
    cy: 168,
    en: 'Long chat',
    ar: 'دردشة طويلة',
    enWidth: 62,
    arWidth: 72,
    dotDx: 18,
    dotDy: -19,
  },
  {
    threshold: 6,
    cx: 482,
    cy: 110,
    en: '2nd coffee',
    ar: 'قهوة تانية',
    enWidth: 64,
    arWidth: 66,
    dotDx: -16,
    dotDy: 19,
  },
  {
    threshold: 7,
    cx: 540,
    cy: 170,
    en: '3rd re-check',
    ar: 'إعادة فحص ثالثة',
    enWidth: 74,
    arWidth: 88,
    dotDx: 22,
    dotDy: -19,
  },
  {
    threshold: 8,
    cx: 616,
    cy: 116,
    en: 'Busywork',
    ar: 'شغل شكلي',
    enWidth: 60,
    arWidth: 62,
    dotDx: -14,
    dotDy: 19,
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpColor(a: RgbTuple, b: RgbTuple, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(lerp(a.r, b.r, clamped));
  const g = Math.round(lerp(a.g, b.g, clamped));
  const bl = Math.round(lerp(a.b, b.b, clamped));
  return `rgb(${r}, ${g}, ${bl})`;
}

function rampColor(
  low: RgbTuple,
  mid: RgbTuple,
  high: RgbTuple,
  t: number
): string {
  return t <= 0.5
    ? lerpColor(low, mid, t * 2)
    : lerpColor(mid, high, (t - 0.5) * 2);
}

function formatHours(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function buildBalloonPath(
  leftX: number,
  rightX: number,
  centerY: number,
  halfH: number,
  wallBow: number,
  bulge: number
): string {
  const rCorner = Math.min(34, halfH * 0.62);
  const midX = (leftX + rightX) / 2;
  const topY = centerY - halfH;
  const botY = centerY + halfH;
  const topCrownY = topY - bulge;
  const botBellyY = botY + bulge;
  const rightMidX = rightX + wallBow;
  const leftMidX = leftX - bulge * 0.25;

  return [
    `M ${leftX} ${topY + rCorner}`,
    `C ${leftX} ${topY + rCorner * 0.2}, ${leftX + rCorner * 0.35} ${topY}, ${leftX + rCorner} ${topY}`,
    `C ${lerp(leftX + rCorner, midX, 0.55)} ${topY - bulge * 0.3}, ${lerp(midX, rightX - rCorner, 0.45)} ${topCrownY}, ${rightX - rCorner} ${topY}`,
    `C ${rightX - rCorner * 0.25} ${topY}, ${rightX + wallBow * 0.35} ${topY + rCorner * 0.35}, ${rightMidX} ${centerY}`,
    `C ${rightX + wallBow * 0.35} ${botY - rCorner * 0.35}, ${rightX - rCorner * 0.25} ${botY}, ${rightX - rCorner} ${botY}`,
    `C ${lerp(midX, rightX - rCorner, 0.45)} ${botBellyY}, ${lerp(leftX + rCorner, midX, 0.55)} ${botY + bulge * 0.3}, ${leftX + rCorner} ${botY}`,
    `C ${leftX + rCorner * 0.35} ${botY}, ${leftX} ${botY - rCorner * 0.2}, ${leftX} ${botY - rCorner}`,
    `Q ${leftMidX} ${centerY}, ${leftX} ${topY + rCorner}`,
    'Z',
  ].join(' ');
}

export default function NetCapacityParkinsonVisual({
  lang = 'ar',
}: NetCapacityParkinsonVisualProps) {
  const [hours, setHours] = useState(5);

  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const wallPaperGradId = `${uid}-paper`;
  const glassGradId = `${uid}-glass`;
  const brassGradId = `${uid}-brass`;
  const walnutGradId = `${uid}-walnut`;
  const balloonGradId = `${uid}-balloon`;
  const coreGradId = `${uid}-core`;
  const glassClipId = `${uid}-glass-clip`;
  const balloonClipId = `${uid}-balloon-clip`;

  const tension = (hours - MIN_HOURS) / (MAX_HOURS - MIN_HOURS);
  const extraHours = hours - MIN_HOURS;
  const isTight = extraHours <= 0.001;

  const boxRightX = BOX_LEFT_X + hours * PX_PER_HOUR;
  const wallBow = tension * 9;
  const halfH = 48 + tension * 15;
  const bulge = tension * 8;
  const balloonPath = buildBalloonPath(
    BOX_LEFT_X + 1,
    boxRightX - 1,
    BALLOON_CENTER_Y,
    halfH,
    wallBow,
    bulge
  );

  const balloonLight = rampColor(
    EMERALD_LIGHT,
    AMBER_LIGHT,
    CORAL_LIGHT,
    tension
  );
  const balloonMid = rampColor(EMERALD_MID, AMBER_MID, CORAL_MID, tension);
  const balloonDeep = rampColor(EMERALD_DEEP, AMBER_DEEP, CORAL_DEEP, tension);
  const accentStroke = rampColor(
    { r: 5, g: 150, b: 105 },
    { r: 217, g: 119, b: 6 },
    { r: 190, g: 18, b: 60 },
    tension
  );

  // Core medallion stays anchored at the fixed 3-hour center so it visibly never grows or drifts.
  const coreCx = (BOX_LEFT_X + CORE_HOUR_MARK_X) / 2; // 212
  const coreCy = BALLOON_CENTER_Y;
  const coreW = 148;
  const coreH = 66;
  const coreX = coreCx - coreW / 2; // 138
  const coreY = coreCy - coreH / 2; // 109

  const gaugeCx = boxRightX + 42;
  const gaugeCy = 86;
  const gaugeAngleDeg = -65 + tension * 130;

  const hoursLabel = formatHours(hours);
  const extraLabel = formatHours(extraHours);

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const ticks = Array.from({ length: 9 }, (_, i) => i);

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex items-center justify-between border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'قانون باركنسون: بالون المهمة داخل صندوق الوقت'
            : "Parkinson's Law: The Task Balloon Inside a Time Box"}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {hoursLabel}h / 3h real work
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 290"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `رسم توضيحي لقانون باركنسون يظهر مهمة فعلية ثابتة مدتها 3 ساعات تتمدد داخل صندوق زجاجي عرضه ${hoursLabel} ساعة`
              : `Editorial illustration of Parkinson's Law showing a fixed 3-hour core task inflating to fill a ${hoursLabel}-hour glass time box`
          }
        >
          <defs>
            <linearGradient id={wallPaperGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="78%" stopColor="#F5F1E6" />
              <stop offset="100%" stopColor="#ECE6D8" />
            </linearGradient>

            <linearGradient id={glassGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#e2edf2" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#d7e3e8" stopOpacity="0.34" />
            </linearGradient>

            <linearGradient id={brassGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5b6472" />
              <stop offset="28%" stopColor="#8f98a6" />
              <stop offset="58%" stopColor="#475569" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id={walnutGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="45%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            <radialGradient
              id={balloonGradId}
              cx="34%"
              cy="28%"
              r="72%"
              fx="28%"
              fy="22%"
            >
              <stop offset="0%" stopColor={balloonLight} />
              <stop offset="58%" stopColor={balloonMid} />
              <stop offset="100%" stopColor={balloonDeep} />
            </radialGradient>

            <linearGradient id={coreGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ecfdf5" />
            </linearGradient>

            <clipPath id={glassClipId}>
              <rect
                x={BOX_LEFT_X}
                y="60"
                width={Math.max(0, boxRightX - BOX_LEFT_X)}
                height="164"
                rx="3"
              />
            </clipPath>

            <clipPath id={balloonClipId}>
              <path d={balloonPath} />
            </clipPath>
          </defs>

          {/* Sunlit studio backdrop */}
          <rect width="760" height="290" fill={`url(#${wallPaperGradId})`} />

          {/* Floor plane & studio horizon */}
          <rect x="0" y={FLOOR_Y} width="760" height="62" fill="#EAE3D3" />
          <line
            x1="0"
            y1={FLOOR_Y}
            x2="760"
            y2={FLOOR_Y}
            stroke="#CBC2AE"
            strokeWidth="1.2"
          />

          {/* Soft ambient sunlit rays on back wall */}
          <polygon
            points="48,0 245,0 380,228 110,228"
            fill="#FFFFFF"
            opacity="0.34"
          />

          {/* Recessed steel floor track rail for sliding clamp */}
          <rect
            x="84"
            y={FLOOR_Y - 1}
            width="612"
            height="9"
            rx="4.5"
            fill="#D4CCB9"
            stroke="#B6AD98"
            strokeWidth="1"
          />
          <line
            x1="92"
            y1={FLOOR_Y + 3.5}
            x2="688"
            y2={FLOOR_Y + 3.5}
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Etched floor ruler ticks (0h .. 8h) */}
          {ticks.map((h) => {
            const tx = BOX_LEFT_X + h * PX_PER_HOUR;
            const isCoreMark = h === MIN_HOURS;
            const isInside = h <= hours;
            return (
              <g key={h}>
                <line
                  x1={tx}
                  y1={FLOOR_Y + 9}
                  x2={tx}
                  y2={isCoreMark ? FLOOR_Y + 20 : FLOOR_Y + 15}
                  stroke={isCoreMark ? '#047857' : '#64748B'}
                  strokeWidth={isCoreMark ? '2' : '1.2'}
                  opacity={isInside || isCoreMark ? 1 : 0.45}
                />
                <text
                  x={tx}
                  y={FLOOR_Y + 33}
                  textAnchor="middle"
                  fill={isCoreMark ? '#047857' : '#475569'}
                  fontSize="10.5"
                  fontWeight={isCoreMark ? '800' : '600'}
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                  opacity={isInside || isCoreMark ? 1 : 0.55}
                >
                  {h}h
                </text>
              </g>
            );
          })}

          {/* Subtle unstretched runway ghost frame (3h..8h) */}
          {hours < MAX_HOURS && (
            <rect
              x={boxRightX}
              y="60"
              width={BOX_LEFT_X + MAX_HOURS * PX_PER_HOUR - boxRightX}
              height="164"
              fill="none"
              stroke="#B8AF9C"
              strokeWidth="1"
              strokeDasharray="4 6"
              opacity="0.45"
            />
          )}

          {/* Soft floor shadow cast by the glass box and balloon */}
          <ellipse
            cx={(BOX_LEFT_X + boxRightX) / 2}
            cy={FLOOR_Y + 2}
            rx={Math.max(88, (boxRightX - BOX_LEFT_X) * 0.48)}
            ry={7 + tension * 2}
            fill="#64748B"
            opacity={0.14 + tension * 0.08}
          />

          {/* Dimension mark above the box */}
          {isTight ? (
            <g>
              <line
                x1={BOX_LEFT_X + 6}
                y1="34"
                x2={CORE_HOUR_MARK_X - 6}
                y2="34"
                stroke="#047857"
                strokeWidth="1.6"
              />
              <path
                d={`M ${BOX_LEFT_X + 12} 29.5 L ${BOX_LEFT_X + 5} 34 L ${BOX_LEFT_X + 12} 38.5`}
                fill="none"
                stroke="#047857"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={`M ${CORE_HOUR_MARK_X - 12} 29.5 L ${CORE_HOUR_MARK_X - 5} 34 L ${CORE_HOUR_MARK_X - 12} 38.5`}
                fill="none"
                stroke="#047857"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x={(BOX_LEFT_X + CORE_HOUR_MARK_X) / 2 - 58}
                y="22"
                width="116"
                height="20"
                rx="10"
                fill="#ECFDF5"
                stroke="#10B981"
                strokeWidth="1.2"
              />
              <text
                x={(BOX_LEFT_X + CORE_HOUR_MARK_X) / 2}
                y="35.5"
                textAnchor="middle"
                fill="#065F46"
                fontSize="10"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? '3 س شغل صافي فقط' : '3h EXACT FIT'}
              </text>
            </g>
          ) : (
            <g>
              {/* Small emerald anchor line over the real work */}
              <line
                x1={BOX_LEFT_X + 6}
                y1="34"
                x2={CORE_HOUR_MARK_X - 6}
                y2="34"
                stroke="#047857"
                strokeWidth="1.4"
                opacity="0.7"
              />
              <text
                x={(BOX_LEFT_X + CORE_HOUR_MARK_X) / 2}
                y="27"
                textAnchor="middle"
                fill="#047857"
                fontSize="9.5"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? 'الأساس 3 س' : '3h CORE'}
              </text>

              {/* Double-arrow dimension mark for extra slack */}
              <line
                x1={CORE_HOUR_MARK_X + 6}
                y1="34"
                x2={boxRightX - 6}
                y2="34"
                stroke={accentStroke}
                strokeWidth="1.8"
              />
              <path
                d={`M ${CORE_HOUR_MARK_X + 12} 29.5 L ${CORE_HOUR_MARK_X + 5} 34 L ${CORE_HOUR_MARK_X + 12} 38.5`}
                fill="none"
                stroke={accentStroke}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={`M ${boxRightX - 12} 29.5 L ${boxRightX - 5} 34 L ${boxRightX - 12} 38.5`}
                fill="none"
                stroke={accentStroke}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x={(CORE_HOUR_MARK_X + boxRightX) / 2 - 58}
                y="12"
                width="116"
                height="19"
                rx="9.5"
                fill="#FFFBEB"
                stroke={accentStroke}
                strokeWidth="1.2"
              />
              <text
                x={(CORE_HOUR_MARK_X + boxRightX) / 2}
                y="25"
                textAnchor="middle"
                fill={accentStroke}
                fontSize="9.5"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr
                  ? `+${extraLabel} س فراغ زائد`
                  : `+${extraLabel}h EXTRA SLACK`}
              </text>
            </g>
          )}

          {/* Back transparent glass enclosure */}
          <rect
            x={BOX_LEFT_X}
            y="60"
            width={boxRightX - BOX_LEFT_X}
            height="164"
            fill={`url(#${glassGradId})`}
            stroke="#94A3B8"
            strokeWidth="1"
            strokeOpacity="0.65"
          />

          {/* Glass enclosure diagonal specular shine */}
          <g clipPath={`url(#${glassClipId})`} opacity="0.55">
            <polygon
              points={`${BOX_LEFT_X + 18},60 ${BOX_LEFT_X + 56},60 ${BOX_LEFT_X - 16},224 ${BOX_LEFT_X - 54},224`}
              fill="#FFFFFF"
            />
            <polygon
              points={`${BOX_LEFT_X + 70},60 ${BOX_LEFT_X + 82},60 ${BOX_LEFT_X + 10},224 ${BOX_LEFT_X - 2},224`}
              fill="#FFFFFF"
            />
          </g>

          {/* Inflatable organic task balloon */}
          <g>
            {/* Subtle contact shadow right inside the glass floor */}
            <ellipse
              cx={(BOX_LEFT_X + boxRightX) / 2}
              cy={BALLOON_CENTER_Y + halfH + bulge * 0.5 + 11}
              rx={Math.max(76, (boxRightX - BOX_LEFT_X) * 0.42)}
              ry={5.5}
              fill="#334155"
              opacity={0.14}
            />

            {/* Main 3D radial-shaded balloon */}
            <path
              d={balloonPath}
              fill={`url(#${balloonGradId})`}
              stroke={balloonDeep}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Inner specular highlight crescent & elastic seams */}
            <g clipPath={`url(#${balloonClipId})`}>
              {/* Top-left glossy highlight arc */}
              <path
                d={`M ${BOX_LEFT_X + 24} ${BALLOON_CENTER_Y - halfH + 14} Q ${(BOX_LEFT_X + boxRightX) * 0.42} ${BALLOON_CENTER_Y - halfH - 2 + bulge * 0.2}, ${boxRightX - 36} ${BALLOON_CENTER_Y - halfH + 16}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.34"
              />
              {/* Bottom subtle bounce rim */}
              <path
                d={`M ${BOX_LEFT_X + 34} ${BALLOON_CENTER_Y + halfH - 11} Q ${(BOX_LEFT_X + boxRightX) / 2} ${BALLOON_CENTER_Y + halfH + bulge * 0.45 - 6}, ${boxRightX - 30} ${BALLOON_CENTER_Y + halfH - 11}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.22"
              />
              {/* Vertical elastic seam arcs across stretched air */}
              {[0.55, 0.72, 0.88].map((frac, idx) => {
                if (extraHours < (idx + 1) * 1.1) return null;
                const sx =
                  CORE_HOUR_MARK_X + (boxRightX - CORE_HOUR_MARK_X) * frac;
                return (
                  <path
                    key={frac}
                    d={`M ${sx} ${BALLOON_CENTER_Y - halfH - 4} Q ${sx + 12 + tension * 8} ${BALLOON_CENTER_Y}, ${sx} ${BALLOON_CENTER_Y + halfH + 4}`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    strokeDasharray="3 5"
                    opacity={0.28}
                  />
                );
              })}
            </g>

            {/* Dotted reference line at 3h proving real work never moved */}
            {!isTight && (
              <line
                x1={CORE_HOUR_MARK_X}
                y1="46"
                x2={CORE_HOUR_MARK_X}
                y2={FLOOR_Y - 2}
                stroke="#047857"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.72"
              />
            )}

            {/* Solid unmoving Real Work Core Medallion (ALWAYS fixed 3h width!) */}
            <g>
              <rect
                x={coreX}
                y={coreY + 3}
                width={coreW}
                height={coreH}
                rx="18"
                fill="#064E3B"
                opacity="0.18"
              />
              <rect
                x={coreX}
                y={coreY}
                width={coreW}
                height={coreH}
                rx="18"
                fill={`url(#${coreGradId})`}
                stroke="#047857"
                strokeWidth="2.8"
              />
              {/* Crisp minimal vector wrench badge */}
              <circle cx={coreX + 26} cy={coreCy} r="13" fill="#D1FAE5" />
              <g
                transform={`translate(${coreX + 26}, ${coreCy}) rotate(-45)`}
                fill="none"
                stroke="#047857"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="-6" y1="0" x2="3" y2="0" />
                <path d="M 3 -3.8 A 4.4 4.4 0 1 1 3 3.8 L 5.2 1.2 L 5.2 -1.2 Z" />
              </g>
              <text
                x={coreX + 46}
                y={coreCy - 5}
                fill="#047857"
                fontSize="10"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? 'العمل الفعلي' : 'REAL WORK'}
              </text>
              <text
                x={coreX + 46}
                y={coreCy + 14}
                fill="#064E3B"
                fontSize="17"
                fontWeight="900"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                3h JOB
              </text>
            </g>

            {/* Playful filler air bubbles inside the stretched zone */}
            {FILLER_BUBBLES.map((bubble) => {
              if (hours < bubble.threshold) return null;
              const pillW = isAr ? bubble.arWidth : bubble.enWidth;
              const pillH = 22;
              return (
                <g key={bubble.en}>
                  <circle
                    cx={bubble.cx + bubble.dotDx}
                    cy={bubble.cy + bubble.dotDy}
                    r="3.2"
                    fill="#FFFFFF"
                    opacity="0.72"
                  />
                  <rect
                    x={bubble.cx - pillW / 2}
                    y={bubble.cy - pillH / 2}
                    width={pillW}
                    height={pillH}
                    rx="11"
                    fill="#FFFFFF"
                    fillOpacity="0.93"
                    stroke={balloonDeep}
                    strokeWidth="1.2"
                  />
                  <text
                    x={bubble.cx}
                    y={bubble.cy + 3.5}
                    textAnchor="middle"
                    fill="#1E293B"
                    fontSize={isAr ? '9.5' : '9'}
                    fontWeight="800"
                    style={arabicTextStyle}
                  >
                    {isAr ? bubble.ar : bubble.en}
                  </text>
                </g>
              );
            })}

            {/* Right-wall bulge stress ticks when pressure is high */}
            {hours >= 6.5 && (
              <g
                stroke={balloonDeep}
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity={0.7}
              >
                <line
                  x1={boxRightX + wallBow + 18}
                  y1={BALLOON_CENTER_Y - 14}
                  x2={boxRightX + wallBow + 26}
                  y2={BALLOON_CENTER_Y - 20}
                />
                <line
                  x1={boxRightX + wallBow + 20}
                  y1={BALLOON_CENTER_Y}
                  x2={boxRightX + wallBow + 29}
                  y2={BALLOON_CENTER_Y}
                />
                <line
                  x1={boxRightX + wallBow + 18}
                  y1={BALLOON_CENTER_Y + 14}
                  x2={boxRightX + wallBow + 26}
                  y2={BALLOON_CENTER_Y + 20}
                />
              </g>
            )}
          </g>

          {/* Left fixed brushed brass/slate pillar */}
          <g>
            <rect
              x="96"
              y="54"
              width="14"
              height="174"
              rx="2"
              fill={`url(#${brassGradId})`}
              stroke="#1E293B"
              strokeWidth="1"
            />
            <rect x="92" y="48" width="22" height="7" rx="2.5" fill="#334155" />
            <rect
              x="86"
              y="220"
              width="32"
              height="14"
              rx="3"
              fill="#475569"
              stroke="#1E293B"
              strokeWidth="1"
            />
            <circle cx="103" cy="68" r="2.2" fill="#CBD5E1" />
            <circle cx="103" cy="142" r="2.2" fill="#CBD5E1" />
            <circle cx="103" cy="212" r="2.2" fill="#CBD5E1" />
          </g>

          {/* Right sliding clamp bracket with subtle elastic wall bow */}
          <g>
            {/* Flexible inner wall strip that bows subtly outward at high hours */}
            <path
              d={`M ${boxRightX} 54 L ${boxRightX + 13} 54 L ${boxRightX + 13} 228 L ${boxRightX} 228 Q ${boxRightX + wallBow} ${BALLOON_CENTER_Y}, ${boxRightX} 54 Z`}
              fill={`url(#${brassGradId})`}
              stroke="#1E293B"
              strokeWidth="1"
            />
            {/* Top clamp cap */}
            <rect
              x={boxRightX - 3}
              y="48"
              width="20"
              height="7"
              rx="2.5"
              fill="#334155"
            />
            {/* Walnut clamp block with brass rivets */}
            <rect
              x={boxRightX + 13}
              y="114"
              width="13"
              height="56"
              rx="4"
              fill={`url(#${walnutGradId})`}
              stroke="#451A03"
              strokeWidth="1"
            />
            <circle cx={boxRightX + 19.5} cy="123" r="2.2" fill="#FDE68A" />
            <circle cx={boxRightX + 19.5} cy="161" r="2.2" fill="#FDE68A" />

            {/* Pull handle grip */}
            <rect
              x={boxRightX + 26}
              y="132"
              width="10"
              height="20"
              rx="3"
              fill="#94A3B8"
              stroke="#334155"
              strokeWidth="1"
            />
            <line
              x1={boxRightX + 29.5}
              y1="135"
              x2={boxRightX + 29.5}
              y2="149"
              stroke="#475569"
              strokeWidth="1"
            />
            <line
              x1={boxRightX + 32.5}
              y1="135"
              x2={boxRightX + 32.5}
              y2="149"
              stroke="#475569"
              strokeWidth="1"
            />

            {/* Sliding carriage foot & steel rollers */}
            <rect
              x={boxRightX - 4}
              y="220"
              width="28"
              height="14"
              rx="3"
              fill="#475569"
              stroke="#1E293B"
              strokeWidth="1"
            />
            <circle
              cx={boxRightX + 3}
              cy="232"
              r="3.2"
              fill="#CBD5E1"
              stroke="#334155"
              strokeWidth="1"
            />
            <circle
              cx={boxRightX + 17}
              cy="232"
              r="3.2"
              fill="#CBD5E1"
              stroke="#334155"
              strokeWidth="1"
            />

            {/* Mini elastic pressure gauge mounted on the sliding wall */}
            <line
              x1={boxRightX + 13}
              y1="86"
              x2={gaugeCx - 16}
              y2="86"
              stroke="#475569"
              strokeWidth="3"
            />
            <circle
              cx={gaugeCx}
              cy={gaugeCy}
              r="18"
              fill="#FFFFFF"
              stroke="#334155"
              strokeWidth="2.4"
            />
            {/* Color arc ticks on gauge */}
            <path
              d={`M ${gaugeCx - 11.5} ${gaugeCy - 5.5} A 13 13 0 0 1 ${gaugeCx - 3} ${gaugeCy - 12.6}`}
              fill="none"
              stroke="#10B981"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d={`M ${gaugeCx - 2} ${gaugeCy - 12.8} A 13 13 0 0 1 ${gaugeCx + 6} ${gaugeCy - 11.5}`}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d={`M ${gaugeCx + 7} ${gaugeCy - 10.8} A 13 13 0 0 1 ${gaugeCx + 11.8} ${gaugeCy - 5}`}
              fill="none"
              stroke="#E11D48"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Gauge needle */}
            <g
              transform={`translate(${gaugeCx}, ${gaugeCy}) rotate(${gaugeAngleDeg})`}
            >
              <line
                x1="0"
                y1="2"
                x2="0"
                y2="-12"
                stroke="#1E293B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
            <circle cx={gaugeCx} cy={gaugeCy} r="2.6" fill="#334155" />
            <text
              x={gaugeCx}
              y={gaugeCy + 11.5}
              textAnchor="middle"
              fill="#64748B"
              fontSize="6.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              PSI
            </text>
          </g>
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex min-w-[210px] flex-1 items-center gap-3 text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="whitespace-nowrap">
              {isAr ? 'الوقت المتاح:' : 'Time Box Given:'}
            </span>
            <input
              type="range"
              min={MIN_HOURS}
              max={MAX_HOURS}
              step={0.5}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              aria-label={
                isAr ? 'الوقت المتاح بالساعات' : 'Time box given in hours'
              }
              className="h-2 flex-1 cursor-pointer accent-emerald-700 dark:accent-emerald-500"
            />
            <span
              dir="ltr"
              className="min-w-[44px] text-right font-mono text-sm font-black text-slate-900 dark:text-white"
            >
              {hoursLabel} h
            </span>
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHours(MIN_HOURS)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                isTight
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'قاعدة 100% (3 س)' : '100% Rule (3h)'}
            </button>
            <button
              type="button"
              onClick={() => setHours(MAX_HOURS)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                hours === MAX_HOURS
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'فراغ 70% (8 س)' : '70% Slack (8h)'}
            </button>
          </div>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isTight ? (
            isAr ? (
              <>
                نفس تبديل مانع التسرب ذي الـ{' '}
                <span dir="ltr" className="font-mono font-bold">
                  3 h
                </span>{' '}
                — تركيز كامل وصفر ساعات مهدورة.
              </>
            ) : (
              'Same 3-hour seal swap — crisp, focused, zero wasted hours.'
            )
          ) : isAr ? (
            <>
              نفس تبديل مانع التسرب ذي الـ{' '}
              <span dir="ltr" className="font-mono font-bold">
                3 h
              </span>{' '}
              — تمدد ليملأ{' '}
              <span dir="ltr" className="font-mono font-bold">
                {hoursLabel} h
              </span>{' '}
              دون أي إنتاجية إضافية.
            </>
          ) : (
            `Same 3-hour seal swap — stretched to fill ${hoursLabel} h with zero extra output.`
          )}
        </figcaption>
      </div>
    </figure>
  );
}
