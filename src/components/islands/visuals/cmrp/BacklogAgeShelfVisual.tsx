import { useId, useState } from 'react';

interface BacklogAgeShelfVisualProps {
  lang?: 'ar' | 'en';
}

interface TicketSpec {
  x: number;
  y: number;
  rot: number;
  w: number;
  h: number;
  tint: string;
}

const FRESH_HEALTHY: TicketSpec[] = [
  { x: -34, y: 40, rot: -10, w: 30, h: 12, tint: '#ECFDF5' },
  { x: -4, y: 42, rot: 7, w: 32, h: 12, tint: '#D1FAE5' },
  { x: -24, y: 26, rot: 4, w: 34, h: 12, tint: '#FFFFFF' },
  { x: 2, y: 24, rot: -9, w: 28, h: 12, tint: '#A7F3D0' },
  { x: -16, y: 10, rot: -5, w: 32, h: 12, tint: '#ECFDF5' },
  { x: -32, y: 10, rot: 12, w: 26, h: 12, tint: '#FFFFFF' },
  { x: -10, y: -4, rot: 8, w: 30, h: 12, tint: '#D1FAE5' },
];

const FRESH_NEGLECTED: TicketSpec[] = [
  { x: -26, y: 42, rot: -6, w: 30, h: 12, tint: '#ECFDF5' },
  { x: 2, y: 40, rot: 11, w: 28, h: 12, tint: '#D1FAE5' },
];

const AGING_HEALTHY: TicketSpec[] = [
  { x: -24, y: 42, rot: -4, w: 30, h: 12, tint: '#FEF3C7' },
  { x: 0, y: 40, rot: 8, w: 28, h: 12, tint: '#FDE68A' },
];

const AGING_NEGLECTED: TicketSpec[] = [
  { x: -36, y: 42, rot: -8, w: 32, h: 12, tint: '#FEF3C7' },
  { x: -4, y: 42, rot: 6, w: 34, h: 12, tint: '#FDE68A' },
  { x: -28, y: 27, rot: 10, w: 32, h: 12, tint: '#FFFBEB' },
  { x: 0, y: 26, rot: -12, w: 30, h: 12, tint: '#FCD34D' },
  { x: -18, y: 12, rot: -4, w: 34, h: 12, tint: '#FEF3C7' },
  { x: -36, y: 12, rot: 9, w: 26, h: 12, tint: '#FDE68A' },
];

const STALE_HEALTHY: TicketSpec[] = [
  { x: -18, y: 42, rot: -5, w: 28, h: 11, tint: '#FEE2E2' },
];

const STALE_NEGLECTED: TicketSpec[] = [
  { x: -38, y: 43, rot: -9, w: 34, h: 12, tint: '#FECACA' },
  { x: -2, y: 43, rot: 10, w: 36, h: 12, tint: '#FCA5A5' },
  { x: -26, y: 29, rot: 7, w: 36, h: 12, tint: '#FEE2E2' },
  { x: 2, y: 28, rot: -11, w: 30, h: 12, tint: '#F87171' },
  { x: -36, y: 16, rot: -6, w: 34, h: 12, tint: '#FECACA' },
  { x: -4, y: 14, rot: 12, w: 32, h: 12, tint: '#FCA5A5' },
  { x: -24, y: 1, rot: -3, w: 36, h: 12, tint: '#FEE2E2' },
  { x: 2, y: -2, rot: 9, w: 28, h: 12, tint: '#F87171' },
  { x: -32, y: -14, rot: 14, w: 32, h: 12, tint: '#FECACA' },
  { x: -8, y: -22, rot: -18, w: 30, h: 12, tint: '#FEE2E2' },
  // Spilling out over the jar rim!
  { x: -22, y: -44, rot: -26, w: 32, h: 12, tint: '#FCA5A5' },
  { x: 4, y: -42, rot: 22, w: 30, h: 12, tint: '#FECACA' },
];

function GlassJar({
  cx,
  shelfY,
  glassId,
  tint,
  lidColor,
  tiltDeg,
  tickets,
  countText,
  labelTitle,
  labelRange,
  badgeBg,
  badgeColor,
  cobwebs,
  isAr,
}: {
  cx: number;
  shelfY: number;
  glassId: string;
  tint: string;
  lidColor: string;
  tiltDeg: number;
  tickets: TicketSpec[];
  countText: string;
  labelTitle: string;
  labelRange: string;
  badgeBg: string;
  badgeColor: string;
  cobwebs: boolean;
  isAr: boolean;
}) {
  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  return (
    <g transform={`translate(${cx}, ${shelfY - 58}) rotate(${tiltDeg})`}>
      {/* Soft shelf shadow */}
      <ellipse cx="0" cy="60" rx="58" ry="6" fill="#3B2314" opacity="0.22" />

      {/* Jar interior tint */}
      <rect
        x="-52"
        y="-48"
        width="104"
        height="106"
        rx="20"
        fill={tint}
        fillOpacity="0.22"
      />

      {/* Folded Work Order Tickets inside */}
      {tickets.map((t, i) => (
        <g
          key={i}
          transform={`translate(${t.x + t.w / 2}, ${t.y + t.h / 2}) rotate(${t.rot})`}
        >
          <rect
            x={-t.w / 2}
            y={-t.h / 2}
            width={t.w}
            height={t.h}
            rx="2"
            fill={t.tint}
            stroke="#475569"
            strokeWidth="0.9"
          />
          <line
            x1={-t.w / 2 + 4}
            y1="0"
            x2={t.w / 2 - 4}
            y2="0"
            stroke="#94A3B8"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* Translucent glass body shell */}
      <rect
        x="-52"
        y="-48"
        width="104"
        height="106"
        rx="20"
        fill={`url(#${glassId})`}
        stroke="#64748B"
        strokeWidth="2"
      />

      {/* Left vertical specular gloss highlight */}
      <rect
        x="-42"
        y="-36"
        width="9"
        height="80"
        rx="4.5"
        fill="#FFFFFF"
        opacity="0.52"
      />
      <rect
        x="-28"
        y="-30"
        width="3.5"
        height="54"
        rx="1.75"
        fill="#FFFFFF"
        opacity="0.32"
      />

      {/* Jar neck & lid rim */}
      <rect
        x="-40"
        y="-62"
        width="80"
        height="16"
        rx="5"
        fill={lidColor}
        stroke="#334155"
        strokeWidth="1.5"
        opacity={cobwebs ? 0.55 : 1}
      />

      {/* Optional cobweb strands for neglected >90d jar */}
      {cobwebs && (
        <g stroke="#64748B" strokeWidth="1" fill="none" opacity="0.65">
          <path d="M -52 -32 Q -38 -20, -28 -48" />
          <path d="M -52 -22 Q -32 -12, -18 -48" />
          <path d="M -42 -48 L -52 -18" />
          <path d="M 52 -34 Q 36 -22, 28 -48" />
          <path d="M 40 -48 L 52 -20" />
        </g>
      )}

      {/* Counter medallion attached cleanly on glass front */}
      <rect
        x="-24"
        y="-16"
        width="48"
        height="24"
        rx="12"
        fill={badgeBg}
        stroke={badgeColor}
        strokeWidth="1.6"
      />
      <text
        x="0"
        y="0"
        textAnchor="middle"
        fill={badgeColor}
        fontSize="12.5"
        fontWeight="900"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        {countText}
      </text>

      {/* Brass shelf plaque directly underneath */}
      <g transform={`rotate(${-tiltDeg}) translate(0, 74)`}>
        <rect
          x="-62"
          y="-2"
          width="124"
          height="38"
          rx="6"
          fill="#FAF7F0"
          stroke="#B49B74"
          strokeWidth="1.4"
        />
        <text
          x="0"
          y="14"
          textAnchor="middle"
          fill="#1E293B"
          fontSize="11.5"
          fontWeight="800"
          style={arabicTextStyle}
        >
          {labelTitle}
        </text>
        <text
          x="0"
          y="29"
          textAnchor="middle"
          fill={badgeColor}
          fontSize="10"
          fontWeight="800"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
        >
          {labelRange}
        </text>
      </g>
    </g>
  );
}

export default function BacklogAgeShelfVisual({
  lang = 'ar',
}: BacklogAgeShelfVisualProps) {
  const [mode, setMode] = useState<'healthy' | 'neglected'>('healthy');
  const isAr = lang === 'ar';
  const isHealthy = mode === 'healthy';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const wallGradId = `${uid}-wall`;
  const glassGradId = `${uid}-glass`;
  const oakGradId = `${uid}-oak`;

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex items-center justify-between border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'رف أعمار المتأخرات: برطمانات أوامر الشغل'
            : 'Workshop Aging Shelf: Work Order Backlog Jars'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {isHealthy ? 'Ready Backlog: 3.0 wks' : 'Bloated Backlog: >90d Stale'}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 300"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `رف ورشة يعرض ثلاثة برطمانات زجاجية تمثل عمر أوامر الشغل في حالة ${isHealthy ? 'مصنع منضبط' : 'تراكم مهمل'}`
              : `Workshop oak shelf displaying three glass jars of work order tickets for a ${isHealthy ? 'healthy plant' : 'neglected backlog'}`
          }
        >
          <defs>
            <linearGradient id={wallGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFECE2" />
            </linearGradient>

            <linearGradient id={glassGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#E2E8F0" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.34" />
            </linearGradient>

            <linearGradient id={oakGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B47B48" />
              <stop offset="40%" stopColor="#925A2C" />
              <stop offset="100%" stopColor="#6C3F1C" />
            </linearGradient>
          </defs>

          {/* Cream sunlit workshop wall */}
          <rect width="760" height="300" fill={`url(#${wallGradId})`} />

          {/* Subtle header stamp on wall */}
          <text
            x="380"
            y="34"
            textAnchor="middle"
            fill="#475569"
            fontSize="11.5"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isHealthy
              ? isAr
                ? 'مصنع منضبط: تنقية دورية كل 90 يوماً'
                : 'Healthy Plant: Scrubbed Clean Before Day 90'
              : isAr
                ? 'تراكم مهمل: أوامر شغل متعفنة تشوّه مؤشر التراكم'
                : 'Neglected Backlog: Stale Tickets Distort Capacity'}
          </text>

          {/* Warm oak wooden shelf */}
          <rect
            x="56"
            y="206"
            width="648"
            height="18"
            rx="4"
            fill={`url(#${oakGradId})`}
            stroke="#4A2A12"
            strokeWidth="1.2"
          />
          {/* Shelf shadow & iron brackets */}
          <rect
            x="64"
            y="224"
            width="632"
            height="9"
            fill="#3B2314"
            opacity="0.14"
          />
          <path d="M 110 224 L 128 224 L 110 264 Z" fill="#475569" />
          <path d="M 650 224 L 632 224 L 650 264 Z" fill="#475569" />

          {/* Jar 1: Fresh (0-30d) */}
          <GlassJar
            cx={176}
            shelfY={206}
            glassId={glassGradId}
            tint="#10B981"
            lidColor="#059669"
            tiltDeg={0}
            tickets={isHealthy ? FRESH_HEALTHY : FRESH_NEGLECTED}
            countText={isHealthy ? '72%' : '18%'}
            labelTitle={isAr ? 'طازج (جاهز)' : 'Fresh'}
            labelRange="0 – 30d"
            badgeBg="#ECFDF5"
            badgeColor="#047857"
            cobwebs={false}
            isAr={isAr}
          />

          {/* Jar 2: Aging (31-60d) */}
          <GlassJar
            cx={380}
            shelfY={206}
            glassId={glassGradId}
            tint="#F59E0B"
            lidColor="#D97706"
            tiltDeg={isHealthy ? 0 : -4}
            tickets={isHealthy ? AGING_HEALTHY : AGING_NEGLECTED}
            countText={isHealthy ? '22%' : '34%'}
            labelTitle={isAr ? 'متقادم' : 'Aging'}
            labelRange="31 – 60d"
            badgeBg="#FFFBEB"
            badgeColor="#B45309"
            cobwebs={false}
            isAr={isAr}
          />

          {/* Jar 3: Stale (>90d) */}
          <GlassJar
            cx={584}
            shelfY={206}
            glassId={glassGradId}
            tint="#E11D48"
            lidColor="#BE123C"
            tiltDeg={isHealthy ? 0 : 6}
            tickets={isHealthy ? STALE_HEALTHY : STALE_NEGLECTED}
            countText={isHealthy ? '6%' : '48%'}
            labelTitle={isAr ? 'راكد / مهمل' : 'Stale'}
            labelRange="> 90d"
            badgeBg="#FFF1F2"
            badgeColor="#BE123C"
            cobwebs={!isHealthy}
            isAr={isAr}
          />
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('healthy')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                isHealthy
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'مصنع منضبط' : 'Healthy Plant'}
            </button>
            <button
              type="button"
              onClick={() => setMode('neglected')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                !isHealthy
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'تراكم مهمل' : 'Neglected Backlog'}
            </button>
          </div>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr
            ? 'المخزون الصحي الجاهز يقع بين أسبوعين إلى 4 أسابيع؛ أي أمر شغل يتجاوز 90 يوماً يجب مراجعته وتنقيته أو إلغاؤه فوراً.'
            : 'A healthy ready backlog sits at 2–4 weeks; every work order older than 90 days must be reviewed, re-prioritized, or scrubbed.'}
        </figcaption>
      </div>
    </figure>
  );
}
