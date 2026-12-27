import { useId, useState } from 'react';

interface WeibullEtaSurvivalVisualProps {
  lang?: 'ar' | 'en';
}

interface AssetPreset {
  id: 'brake' | 'bearing' | 'valve';
  labelAr: string;
  labelEn: string;
  beta: number;
  eta: number;
  partSpecAr: string;
  partSpecEn: string;
  noteAr: string;
  noteEn: string;
}

const PRESETS: AssetPreset[] = [
  {
    id: 'brake',
    labelAr: 'بطانات فرامل السيور',
    labelEn: 'Conveyor Brake Linings',
    beta: 3.8,
    eta: 5000,
    partSpecAr: 'قرص مهوّى + بطانة احتكاك ميكانيكية (تآكل منتظم)',
    partSpecEn: 'Vented rotor + friction pad lining (regular wear-out)',
    noteAr:
      'تآكل ميكانيكي منضبط (β = 3.8): نجاة عالية جداً حتى ~2,750 ساعة (عمر B10)، ثم هبوط حاد حول العمر المميز η = 5,000 ساعة.',
    noteEn:
      'Tight mechanical wear-out (β = 3.8): high survival until ~2,750h (B10 life), then a sharp drop around characteristic life η = 5,000h.',
  },
  {
    id: 'bearing',
    labelAr: 'محامل مضخة طرد مركزي',
    labelEn: 'Centrifugal Pump Bearings',
    beta: 1.8,
    eta: 8000,
    partSpecAr: 'مقطع رولمان بلي صناعي وقفص نحاسي (إجهاد تدريجي)',
    partSpecEn: 'Industrial ball bearing & brass cage (gradual fatigue)',
    noteAr:
      'إجهاد وتآكل تدريجي (β = 1.8): المنحنى ينحدر بنعومة، لذا المراقبة بالاهتزاز (CBM) أدق من الاستبدال المبكر.',
    noteEn:
      'Gradual fatigue wear (β = 1.8): survival declines smoothly, making vibration CBM smarter than early blanket replacement.',
  },
  {
    id: 'valve',
    labelAr: 'صمام تحكم إلكتروني',
    labelEn: 'Electronic Control Valve',
    beta: 1.0,
    eta: 6000,
    partSpecAr: 'صمام بفلنجات ومشغّل ووحدة تحكم ذكية (أعطال عشوائية)',
    partSpecEn: 'Flanged valve, actuator & smart controller (random failure)',
    noteAr:
      'فشل عشوائي أسي (β = 1.0): يبدأ التناقص من الساعة الأولى بدون منطقة أمان مسطحة، وعند t = η ينجو دائماً 36.8% فقط.',
    noteEn:
      'Exponential random failure (β = 1.0): survival drops from hour zero with no flat safe zone; at t = η, exactly 36.8% still survive.',
  },
];

function BrakeDisc3DSvg({
  uid,
  isAr,
  beta,
  eta,
  b10Hours,
}: {
  uid: string;
  isAr: boolean;
  beta: number;
  eta: number;
  b10Hours: number;
}) {
  const rotorId = `${uid}-brake-rotor`;
  const rotorDepthId = `${uid}-brake-depth`;
  const hubId = `${uid}-brake-hub`;
  const caliperId = `${uid}-brake-caliper`;
  const caliperSideId = `${uid}-brake-caliper-side`;
  const padId = `${uid}-brake-pad`;
  const boltId = `${uid}-brake-bolt`;
  const heatGlowId = `${uid}-brake-heat`;

  const cx = 128;
  const cy = 92;
  const holeAngles = [0, 60, 120, 180, 240, 300];
  const lugAngles = [0, 72, 144, 216, 288];

  const isInfant = beta < 1;
  const isRandom = beta >= 1 && beta <= 2;
  const isWearOut = beta > 2;

  // Pad thickness is mathematically coupled to the safe B10 / eta margin
  const b10Ratio = Math.min(1, Math.max(0.08, b10Hours / eta));
  const padWidth = 5 + b10Ratio * 10;

  // Life bar geometry scaled from 0 to 10,000h
  const barX = 16;
  const barW = 248;
  const barY = 194;
  const etaW = Math.min(barW, Math.max(18, (eta / 10000) * barW));
  const b10W = Math.min(etaW, Math.max(4, (b10Hours / 10000) * barW));
  const beltStart = Math.max(0, b10W - 8);
  const beltW = Math.min(etaW - beltStart, 16);

  const caliperStops = isInfant
    ? ['#fb923c', '#ea580c', '#991b1b', '#450a0a']
    : isRandom
      ? ['#fde047', '#d97706', '#92400e', '#451a03']
      : ['#38bdf8', '#0284c7', '#0f766e', '#042f2e'];

  const padStops = isInfant
    ? ['#f87171', '#dc2626', '#7f1d1d']
    : isRandom
      ? ['#fbbf24', '#b45309', '#78350f']
      : ['#34d399', '#0d9488', '#115e59'];

  const badgeText = isInfant
    ? 'EARLY DEFECT'
    : isRandom
      ? 'RANDOM WEAR'
      : 'WEAR-OUT';
  const badgeColor = isInfant ? '#fca5a5' : isRandom ? '#fde68a' : '#6ee7b7';
  const badgeBg = isInfant ? '#7f1d1d' : isRandom ? '#78350f' : '#064e3b';

  const rotorSpinClass = isInfant
    ? 'gf-spin'
    : isRandom
      ? 'gf-spin'
      : 'gf-spin-fast';

  return (
    <svg
      viewBox="0 0 280 218"
      className="h-auto w-full max-w-[270px]"
      style={{ direction: 'ltr' }}
      role="img"
      aria-label={
        isAr
          ? 'رسم ثلاثي الأبعاد لقرص فرامل مهوّى يتفاعل حياً مع بيتا وإيتا وB10'
          : '3D vented steel brake disc reacting live to beta, eta and B10'
      }
    >
      <defs>
        <radialGradient id={rotorId} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="32%" stopColor="#cbd5e1" />
          <stop
            offset="68%"
            stopColor={isInfant ? '#fca5a5' : isRandom ? '#fcd34d' : '#64748b'}
          />
          <stop
            offset="100%"
            stopColor={isInfant ? '#7f1d1d' : isRandom ? '#78350f' : '#334155'}
          />
        </radialGradient>
        <linearGradient id={rotorDepthId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <radialGradient id={hubId} cx="40%" cy="36%" r="64%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="55%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>
        <linearGradient id={caliperId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={caliperStops[0]} />
          <stop offset="32%" stopColor={caliperStops[1]} />
          <stop offset="78%" stopColor={caliperStops[2]} />
          <stop offset="100%" stopColor={caliperStops[3]} />
        </linearGradient>
        <linearGradient id={caliperSideId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={caliperStops[2]} />
          <stop offset="100%" stopColor={caliperStops[3]} />
        </linearGradient>
        <linearGradient id={padId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={padStops[0]} />
          <stop offset="50%" stopColor={padStops[1]} />
          <stop offset="100%" stopColor={padStops[2]} />
        </linearGradient>
        <radialGradient id={boltId} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="60%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#334155" />
        </radialGradient>
        <radialGradient id={heatGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="35%" stopColor="#ef4444" stopOpacity="0" />
          <stop offset="72%" stopColor="#f97316" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Main animated assembly (slight wobble on infant mortality) */}
      <g className={isInfant ? 'gf-wobble' : undefined}>
        {/* Ground shadow */}
        <ellipse cx="140" cy="171" rx="92" ry="8" fill="rgba(0,0,0,0.55)" />

        {/* Uneven friction/heat halo when beta < 1 */}
        {isInfant && (
          <ellipse
            cx={cx + 8}
            cy={cy}
            rx="88"
            ry="82"
            fill={`url(#${heatGlowId})`}
            className="gf-pulse-heat"
          />
        )}

        {/* Stationary vented rear rim for 3D depth */}
        <circle
          cx={cx + 6}
          cy={cy + 3}
          r="68"
          fill={`url(#${rotorDepthId})`}
          stroke="#0f172a"
          strokeWidth="1.4"
        />
        {[-38, -26, -14, -2, 10, 22, 34].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + 68 * Math.cos(rad);
          const y1 = cy + 68 * Math.sin(rad);
          const x2 = cx + 6 + 68 * Math.cos(rad);
          const y2 = cy + 3 + 68 * Math.sin(rad);
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#0f172a"
              strokeWidth="2.4"
            />
          );
        })}

        {/* Rotating vented brake disc assembly */}
        <g className={rotorSpinClass}>
          <circle
            cx={cx}
            cy={cy}
            r="68"
            fill={`url(#${rotorId})`}
            stroke={isWearOut ? '#0d9488' : isRandom ? '#b45309' : '#dc2626'}
            strokeWidth="1.8"
          />
          <circle
            cx={cx}
            cy={cy}
            r="60"
            fill="none"
            stroke="#334155"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r="49"
            fill="none"
            stroke="#f8fafc"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r="38"
            fill="none"
            stroke="#334155"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />

          {/* Cross-drilled cooling holes & machined slots */}
          {holeAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const r1 = 42;
            const r2 = 51;
            const r3 = 60;
            const slotRad = ((deg + 30) * Math.PI) / 180;
            return (
              <g key={deg}>
                {[r1, r2, r3].map((r, idx) => (
                  <circle
                    key={idx}
                    cx={cx + r * Math.cos(rad + idx * 0.08)}
                    cy={cy + r * Math.sin(rad + idx * 0.08)}
                    r="2.7"
                    fill="#0f172a"
                    stroke="#94a3b8"
                    strokeWidth="0.6"
                  />
                ))}
                <line
                  x1={cx + 40 * Math.cos(slotRad)}
                  y1={cy + 40 * Math.sin(slotRad)}
                  x2={cx + 62 * Math.cos(slotRad + 0.14)}
                  y2={cy + 62 * Math.sin(slotRad + 0.14)}
                  stroke="#1e293b"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          {/* Central rotor hat / hub */}
          <circle
            cx={cx}
            cy={cy}
            r="27"
            fill={`url(#${hubId})`}
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <circle
            cx={cx}
            cy={cy}
            r="24"
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* 5 Lug bolts */}
          {lugAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const bx = cx + 18 * Math.cos(rad);
            const by = cy + 18 * Math.sin(rad);
            return (
              <g key={deg}>
                <circle
                  cx={bx}
                  cy={by}
                  r="4"
                  fill={`url(#${boltId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <circle cx={bx} cy={by} r="1.3" fill="#334155" />
              </g>
            );
          })}

          {/* Center axle bore */}
          <circle
            cx={cx}
            cy={cy}
            r="8.5"
            fill="#090d14"
            stroke="#64748b"
            strokeWidth="1.6"
          />
          <circle
            cx={cx}
            cy={cy}
            r="5.5"
            fill="none"
            stroke="#334155"
            strokeWidth="0.8"
          />
        </g>

        {/* Stationary cast shadow under caliper */}
        <path
          d="M164 41 Q198 69 198 92 Q198 118 164 145 L158 139 Q184 114 184 92 Q184 71 158 47 Z"
          fill="rgba(0,0,0,0.42)"
        />

        {/* Visible Friction Brake Pad Lining — thickness linked to B10 / eta */}
        <path
          d={`M174 55 L${174 + padWidth} 52 Q${198 + padWidth} 92 ${174 + padWidth} 132 L174 129 Q192 92 174 55 Z`}
          fill={`url(#${padId})`}
          stroke={isWearOut ? '#042f2e' : '#451a03'}
          strokeWidth="1.2"
          style={{ transition: 'd 260ms ease-out' }}
        />

        {/* 3D Sculpted Caliper Body reacting to beta */}
        <path
          d="M185 41 Q208 35 222 54 Q234 92 222 130 Q208 149 185 143 L179 133 Q200 122 201 92 Q200 62 179 51 Z"
          fill={`url(#${caliperId})`}
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        <path
          d="M210 47 Q223 58 227 92 Q223 126 210 137 L218 132 Q233 92 218 52 Z"
          fill={`url(#${caliperSideId})`}
        />
        <rect
          x="202"
          y="77"
          width="13"
          height="30"
          rx="4"
          fill={isInfant ? '#7f1d1d' : isRandom ? '#78350f' : '#0f766e'}
          stroke={isInfant ? '#fca5a5' : isRandom ? '#fde68a' : '#99f6e4'}
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <circle
          cx="202"
          cy="58"
          r="4"
          fill={`url(#${boltId})`}
          stroke="#0f172a"
          strokeWidth="1"
        />
        <circle
          cx="202"
          cy="126"
          r="4"
          fill={`url(#${boltId})`}
          stroke="#0f172a"
          strokeWidth="1"
        />
        <rect
          x="198"
          y="33"
          width="7"
          height="8"
          rx="1.5"
          fill={`url(#${boltId})`}
          stroke="#0f172a"
          strokeWidth="0.9"
        />
        <path
          d="M189 47 Q202 43 213 57"
          fill="none"
          stroke="#f8fafc"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Callout pointer to friction pad with live B10 thickness tag */}
        <line
          x1={178 + padWidth * 0.55}
          y1="136"
          x2="196"
          y2="156"
          stroke={padStops[0]}
          strokeWidth="1.1"
          strokeDasharray="2 2"
        />
        <text
          x="199"
          y="159"
          fontSize="7.6"
          fontWeight="700"
          fill={badgeColor}
          fontFamily="monospace"
        >
          PAD {Math.round(b10Ratio * 100)}%
        </text>
      </g>

      {/* Top Labels */}
      <text
        x="14"
        y="17"
        fontSize="8.2"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        VENTED ROTOR
      </text>
      <rect
        x="184"
        y="6"
        width="82"
        height="16"
        rx="4"
        fill={badgeBg}
        stroke={badgeColor}
        strokeOpacity="0.7"
        strokeWidth="0.9"
      />
      <text
        x="225"
        y="16.8"
        textAnchor="middle"
        fontSize="7.4"
        fontWeight="700"
        fill={badgeColor}
        fontFamily="monospace"
      >
        {badgeText}
      </text>

      {/* Built-in Dynamic Life Scale (0 to 10,000h) reacting to η and B10 */}
      <text
        x={barX}
        y="188"
        fontSize="7.3"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        LIFE η: {eta.toLocaleString()}h
      </text>
      <text
        x={barX + barW}
        y="188"
        textAnchor="end"
        fontSize="7.3"
        fontWeight="700"
        fill="#5eead4"
        fontFamily="monospace"
      >
        B10: {Math.round(b10Hours).toLocaleString()}h
      </text>
      <rect
        x={barX}
        y={barY}
        width={barW}
        height="8"
        rx="4"
        fill="#1e293b"
        stroke="#334155"
        strokeWidth="0.8"
      />
      <rect
        x={barX}
        y={barY}
        width={etaW}
        height="8"
        rx="4"
        fill={isInfant ? '#7f1d1d' : isRandom ? '#78350f' : '#1e3a5f'}
        style={{ transition: 'width 240ms ease-out' }}
      />
      {/* Highlight narrow B10 replacement belt when wear-out */}
      {isWearOut && (
        <rect
          x={barX + beltStart}
          y={barY - 1}
          width={Math.max(8, beltW)}
          height="10"
          rx="2.5"
          fill="#14b8a6"
          fillOpacity="0.45"
          stroke="#5eead4"
          strokeWidth="0.9"
          style={{ transition: 'x 240ms ease-out, width 240ms ease-out' }}
        />
      )}
      <rect
        x={barX}
        y={barY}
        width={b10W}
        height="8"
        rx="4"
        fill={isInfant ? '#f97316' : isRandom ? '#f59e0b' : '#2dd4bf'}
        style={{ transition: 'width 240ms ease-out' }}
      />
      <line
        x1={barX + etaW}
        y1={barY - 2}
        x2={barX + etaW}
        y2={barY + 10}
        stroke="#fb7185"
        strokeWidth="2"
      />
      <text
        x={barX}
        y="212"
        fontSize="6.8"
        fill="#64748b"
        fontFamily="monospace"
      >
        0h
      </text>
      <text
        x={barX + barW}
        y="212"
        textAnchor="end"
        fontSize="6.8"
        fill="#64748b"
        fontFamily="monospace"
      >
        10,000h
      </text>
    </svg>
  );
}

function BallBearing3DSvg({
  uid,
  isAr,
  beta,
  eta,
  b10Hours,
}: {
  uid: string;
  isAr: boolean;
  beta: number;
  eta: number;
  b10Hours: number;
}) {
  const outerRaceId = `${uid}-brg-outer`;
  const innerRaceId = `${uid}-brg-inner`;
  const grooveId = `${uid}-brg-groove`;
  const cageId = `${uid}-brg-cage`;
  const ballId = `${uid}-brg-ball`;
  const boreId = `${uid}-brg-bore`;

  const cx = 140;
  const cy = 90;
  const ballAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  const isInfant = beta < 1;
  const isGradual = beta >= 1 && beta < 2.2;
  const isWearOut = beta >= 2.2;

  const badgeText = isInfant ? 'EARLY FAULT' : isGradual ? 'FATIGUE' : 'STABLE';
  const badgeColor = isInfant ? '#fca5a5' : isGradual ? '#fde68a' : '#6ee7b7';
  const badgeBg = isInfant ? '#7f1d1d' : isGradual ? '#78350f' : '#064e3b';

  const cageStops = isInfant
    ? ['#fb923c', '#ea580c', '#9a3412', '#431407']
    : isGradual
      ? ['#fde68a', '#f59e0b', '#b45309', '#78350f']
      : ['#a7f3d0', '#14b8a6', '#0f766e', '#115e59'];

  // Outer life arc circumference (radius = 77)
  const arcR = 76;
  const arcCirc = 2 * Math.PI * arcR;
  const etaArcLen = Math.min(
    arcCirc,
    Math.max(arcCirc * 0.08, (eta / 10000) * arcCirc)
  );
  const b10ArcLen = Math.min(
    etaArcLen,
    Math.max(arcCirc * 0.02, (b10Hours / 10000) * arcCirc)
  );

  // Bottom bar geometry
  const barX = 16;
  const barW = 248;
  const barY = 194;
  const etaW = Math.min(barW, Math.max(18, (eta / 10000) * barW));
  const b10W = Math.min(etaW, Math.max(4, (b10Hours / 10000) * barW));

  return (
    <svg
      viewBox="0 0 280 218"
      className="h-auto w-full max-w-[270px]"
      style={{ direction: 'ltr' }}
      role="img"
      aria-label={
        isAr
          ? 'مقطع ثلاثي الأبعاد لرولمان بلي صناعي يتفاعل حياً مع بيتا وإيتا وB10'
          : '3D industrial ball bearing reacting live to beta, eta and B10'
      }
    >
      <defs>
        <linearGradient id={outerRaceId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="28%" stopColor="#94a3b8" />
          <stop offset="60%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={innerRaceId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="35%" stopColor="#cbd5e1" />
          <stop offset="72%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <radialGradient id={grooveId} cx="50%" cy="50%" r="55%">
          <stop offset="48%" stopColor="#0f172a" />
          <stop
            offset="78%"
            stopColor={isInfant ? '#7f1d1d' : isGradual ? '#451a03' : '#1e293b'}
          />
          <stop
            offset="100%"
            stopColor={isInfant ? '#dc2626' : isGradual ? '#92400e' : '#334155'}
          />
        </radialGradient>
        <linearGradient id={cageId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={cageStops[0]} />
          <stop offset="42%" stopColor={cageStops[1]} />
          <stop offset="78%" stopColor={cageStops[2]} />
          <stop offset="100%" stopColor={cageStops[3]} />
        </linearGradient>
        <radialGradient id={ballId} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="26%" stopColor="#e2e8f0" />
          <stop offset="62%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>
        <radialGradient id={boreId} cx="45%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#090d14" />
          <stop offset="75%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#475569" />
        </radialGradient>
      </defs>

      {/* Outer life-span progress arc around bearing */}
      <circle
        cx={cx}
        cy={cy}
        r={arcR}
        fill="none"
        stroke="#1e293b"
        strokeWidth="3.5"
      />
      <circle
        cx={cx}
        cy={cy}
        r={arcR}
        fill="none"
        stroke="#fb7185"
        strokeOpacity="0.65"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={`${etaArcLen} ${arcCirc}`}
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{ transition: 'stroke-dasharray 260ms ease-out' }}
      />
      <circle
        cx={cx}
        cy={cy}
        r={arcR}
        fill="none"
        stroke={isInfant ? '#f97316' : isGradual ? '#f59e0b' : '#2dd4bf'}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={`${b10ArcLen} ${arcCirc}`}
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{ transition: 'stroke-dasharray 260ms ease-out' }}
      />

      {/* Main bearing assembly (wobbles on beta < 1) */}
      <g className={isInfant ? 'gf-wobble' : undefined}>
        {/* Ground elliptical shadow */}
        <ellipse cx="140" cy="171" rx="82" ry="8" fill="rgba(0,0,0,0.55)" />

        {/* 3D depth rim behind outer race */}
        <circle
          cx={cx + 4}
          cy={cy + 3}
          r="67"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="1.5"
        />

        {/* Outer steel race */}
        <circle
          cx={cx}
          cy={cy}
          r="67"
          fill={`url(#${outerRaceId})`}
          stroke={isWearOut ? '#2dd4bf' : isInfant ? '#ef4444' : '#0f172a'}
          strokeWidth="1.8"
        />
        <circle
          cx={cx}
          cy={cy}
          r="64"
          fill="none"
          stroke={isWearOut ? '#a7f3d0' : '#f8fafc'}
          strokeOpacity={isWearOut ? '0.6' : '0.45'}
          strokeWidth="1.2"
        />

        {/* Recessed raceway channel */}
        <circle
          cx={cx}
          cy={cy}
          r="54"
          fill={`url(#${grooveId})`}
          stroke={isInfant ? '#f97316' : '#334155'}
          strokeWidth="1.3"
        />

        {/* Thermal raceway glow when beta < 1 */}
        {isInfant && (
          <circle
            cx={cx}
            cy={cy}
            r="44"
            fill="none"
            stroke="#ef4444"
            strokeWidth="12"
            strokeOpacity="0.45"
            className="gf-pulse-heat"
          />
        )}

        {/* Rotating retainer cage + 8 chrome steel balls */}
        <g className={isWearOut ? 'gf-spin-fast' : 'gf-spin'}>
          <circle cx={cx} cy={cy} r="54" fill="none" stroke="none" />

          <circle
            cx={cx}
            cy={cy}
            r="43"
            fill="none"
            stroke={`url(#${cageId})`}
            strokeWidth="8.5"
          />
          <circle
            cx={cx}
            cy={cy}
            r="47"
            fill="none"
            stroke={cageStops[3]}
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r="39"
            fill="none"
            stroke={cageStops[0]}
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />

          {ballAngles.map((deg) => {
            const rivetRad = ((deg + 22.5) * Math.PI) / 180;
            return (
              <circle
                key={`r-${deg}`}
                cx={cx + 43 * Math.cos(rivetRad)}
                cy={cy + 43 * Math.sin(rivetRad)}
                r="2"
                fill={cageStops[3]}
                stroke={cageStops[0]}
                strokeWidth="0.6"
              />
            );
          })}

          {ballAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const bx = cx + 43 * Math.cos(rad);
            const by = cy + 43 * Math.sin(rad);
            return (
              <g key={`b-${deg}`}>
                <circle
                  cx={bx}
                  cy={by}
                  r="9.5"
                  fill={`url(#${ballId})`}
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <circle
                  cx={bx - 3.1}
                  cy={by - 3.1}
                  r="2.4"
                  fill={isWearOut ? '#ecfeff' : '#ffffff'}
                  fillOpacity="0.88"
                />
              </g>
            );
          })}
        </g>

        {/* Inner steel race */}
        <circle
          cx={cx}
          cy={cy}
          r="31"
          fill={`url(#${innerRaceId})`}
          stroke={isInfant ? '#f97316' : '#0f172a'}
          strokeWidth={isInfant ? '2' : '1.6'}
        />
        <circle
          cx={cx}
          cy={cy}
          r="28"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="1"
        />

        {/* Early mounting defect crack mark on inner race when beta < 1 */}
        {isInfant && (
          <g>
            <path
              d={`M${cx + 18} ${cy - 10} L${cx + 24} ${cy - 13} L${cx + 22} ${cy - 18} L${cx + 29} ${cy - 20}`}
              fill="none"
              stroke="#ef4444"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="gf-pulse-heat"
            />
            <circle
              cx={cx + 24}
              cy={cy - 15}
              r="7"
              fill="none"
              stroke="#fca5a5"
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />
          </g>
        )}

        {/* Shaft bore */}
        <circle
          cx={cx}
          cy={cy}
          r="18"
          fill={`url(#${boreId})`}
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        <rect x={cx - 3} y={cy - 20} width="6" height="4" fill="#090d14" />

        {/* Stationary top-left metallic sheen */}
        <path
          d="M88 52 A61 61 0 0 1 160 33"
          fill="none"
          stroke={isWearOut ? '#99f6e4' : '#ffffff'}
          strokeOpacity={isWearOut ? '0.52' : '0.32'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* Top Labels */}
      <text
        x="14"
        y="17"
        fontSize="8"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        BEARING 6208
      </text>
      <rect
        x="184"
        y="6"
        width="82"
        height="16"
        rx="4"
        fill={badgeBg}
        stroke={badgeColor}
        strokeOpacity="0.7"
        strokeWidth="0.9"
      />
      <text
        x="225"
        y="16.8"
        textAnchor="middle"
        fontSize="7.4"
        fontWeight="700"
        fill={badgeColor}
        fontFamily="monospace"
      >
        {badgeText}
      </text>

      {/* Built-in Dynamic Life Scale */}
      <text
        x={barX}
        y="188"
        fontSize="7.3"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        LIFE η: {eta.toLocaleString()}h
      </text>
      <text
        x={barX + barW}
        y="188"
        textAnchor="end"
        fontSize="7.3"
        fontWeight="700"
        fill="#5eead4"
        fontFamily="monospace"
      >
        B10: {Math.round(b10Hours).toLocaleString()}h
      </text>
      <rect
        x={barX}
        y={barY}
        width={barW}
        height="8"
        rx="4"
        fill="#1e293b"
        stroke="#334155"
        strokeWidth="0.8"
      />
      <rect
        x={barX}
        y={barY}
        width={etaW}
        height="8"
        rx="4"
        fill={isInfant ? '#7f1d1d' : isGradual ? '#78350f' : '#1e3a5f'}
        style={{ transition: 'width 240ms ease-out' }}
      />
      <rect
        x={barX}
        y={barY}
        width={b10W}
        height="8"
        rx="4"
        fill={isInfant ? '#f97316' : isGradual ? '#f59e0b' : '#2dd4bf'}
        style={{ transition: 'width 240ms ease-out' }}
      />
      <line
        x1={barX + etaW}
        y1={barY - 2}
        x2={barX + etaW}
        y2={barY + 10}
        stroke="#fb7185"
        strokeWidth="2"
      />
      <text
        x={barX}
        y="212"
        fontSize="6.8"
        fill="#64748b"
        fontFamily="monospace"
      >
        0h
      </text>
      <text
        x={barX + barW}
        y="212"
        textAnchor="end"
        fontSize="6.8"
        fill="#64748b"
        fontFamily="monospace"
      >
        10,000h
      </text>
    </svg>
  );
}

function ControlValve3DSvg({
  uid,
  isAr,
  beta,
  eta,
  b10Hours,
}: {
  uid: string;
  isAr: boolean;
  beta: number;
  eta: number;
  b10Hours: number;
}) {
  const bodyId = `${uid}-vlv-body`;
  const flangeId = `${uid}-vlv-flange`;
  const domeId = `${uid}-vlv-dome`;
  const stemId = `${uid}-vlv-stem`;
  const ctrlId = `${uid}-vlv-ctrl`;

  const isInfant = beta < 1;
  const isRandom = beta >= 1 && beta <= 2;
  const isWearOut = beta > 2;

  const ledPingColor = isInfant ? '#f87171' : isRandom ? '#fbbf24' : '#34d399';
  const ledCoreColor = isInfant ? '#ef4444' : isRandom ? '#f59e0b' : '#10b981';
  const ledPingClass = isInfant ? 'gf-beacon-ping-alert' : 'gf-beacon-ping';

  const lcdBg = isInfant ? '#450a0a' : isRandom ? '#451a03' : '#064e3b';
  const lcdBorder = isInfant ? '#f87171' : isRandom ? '#fbbf24' : '#34d399';
  const lcdText = isInfant
    ? 'EARLY FAULT'
    : isRandom
      ? 'RANDOM RISK'
      : 'WEAR-OUT OK';
  const lcdTextColor = isInfant ? '#fecaca' : isRandom ? '#fde68a' : '#a7f3d0';

  const domeStops = isInfant
    ? ['#fb923c', '#ea580c', '#991b1b', '#450a0a']
    : isRandom
      ? ['#fde047', '#d97706', '#92400e', '#451a03']
      : ['#38bdf8', '#0284c7', '#0c4a6e', '#082f49'];

  // Gauge needle angle reacts to beta & B10/eta
  const b10Ratio = Math.min(1, Math.max(0.05, b10Hours / eta));
  const needleAngle = isInfant ? 28 : isRandom ? -10 : -55 + b10Ratio * 95;

  // Stem wear band height grows when beta > 2 (wear-out visible on valve stem)
  const stemWearH = Math.round(b10Ratio * 18);

  // Bottom bar geometry
  const barX = 16;
  const barW = 248;
  const barY = 194;
  const etaW = Math.min(barW, Math.max(18, (eta / 10000) * barW));
  const b10W = Math.min(etaW, Math.max(4, (b10Hours / 10000) * barW));

  return (
    <svg
      viewBox="0 0 280 218"
      className="h-auto w-full max-w-[270px]"
      style={{ direction: 'ltr' }}
      role="img"
      aria-label={
        isAr
          ? 'صمام تحكم إلكتروني ثلاثي الأبعاد يتفاعل حياً مع بيتا وإيتا وB10'
          : '3D electronic control valve reacting live to beta, eta and B10'
      }
    >
      <defs>
        <linearGradient id={bodyId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="30%" stopColor="#475569" />
          <stop offset="75%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={flangeId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="45%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={domeId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={domeStops[0]} />
          <stop offset="35%" stopColor={domeStops[1]} />
          <stop offset="78%" stopColor={domeStops[2]} />
          <stop offset="100%" stopColor={domeStops[3]} />
        </linearGradient>
        <linearGradient id={stemId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="40%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={ctrlId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Ground elliptical shadow */}
      <ellipse cx="140" cy="173" rx="100" ry="8" fill="rgba(0,0,0,0.55)" />

      {/* Left & Right pipe necks */}
      <rect
        x="48"
        y="119"
        width="44"
        height="28"
        fill={`url(#${bodyId})`}
        stroke="#0f172a"
        strokeWidth="1.4"
      />
      <rect
        x="188"
        y="119"
        width="44"
        height="28"
        fill={`url(#${bodyId})`}
        stroke="#0f172a"
        strokeWidth="1.4"
      />

      {/* Left flange + gasket + bolts */}
      <rect
        x="38"
        y="105"
        width="16"
        height="56"
        rx="2.5"
        fill={`url(#${flangeId})`}
        stroke="#0f172a"
        strokeWidth="1.5"
      />
      <line
        x1="36"
        y1="109"
        x2="36"
        y2="157"
        stroke="#d97706"
        strokeWidth="2.4"
      />
      {[112, 126, 140, 154].map((by) => (
        <rect
          key={`lb-${by}`}
          x="32"
          y={by - 2.5}
          width="8"
          height="5"
          rx="1"
          fill="#cbd5e1"
          stroke="#0f172a"
          strokeWidth="0.8"
        />
      ))}

      {/* Right flange + gasket + bolts */}
      <rect
        x="226"
        y="105"
        width="16"
        height="56"
        rx="2.5"
        fill={`url(#${flangeId})`}
        stroke="#0f172a"
        strokeWidth="1.5"
      />
      <line
        x1="244"
        y1="109"
        x2="244"
        y2="157"
        stroke="#d97706"
        strokeWidth="2.4"
      />
      {[112, 126, 140, 154].map((by) => (
        <rect
          key={`rb-${by}`}
          x="240"
          y={by - 2.5}
          width="8"
          height="5"
          rx="1"
          fill="#cbd5e1"
          stroke="#0f172a"
          strokeWidth="0.8"
        />
      ))}

      {/* Chamfered cast globe valve body */}
      <path
        d="M84 117 Q100 103 140 103 Q180 103 196 117 L196 149 Q178 164 140 164 Q102 164 84 149 Z"
        fill={`url(#${bodyId})`}
        stroke="#0f172a"
        strokeWidth="1.8"
      />
      <path
        d="M96 119 Q140 109 184 119"
        fill="none"
        stroke="#cbd5e1"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M122 138 L154 138 M148 132 L156 138 L148 144"
        fill="none"
        stroke={isInfant ? '#f87171' : isRandom ? '#fbbf24' : '#38bdf8'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bolted bonnet flange */}
      <rect
        x="104"
        y="95"
        width="72"
        height="11"
        rx="2"
        fill={`url(#${flangeId})`}
        stroke="#0f172a"
        strokeWidth="1.4"
      />
      {[112, 128, 152, 168].map((bx) => (
        <rect
          key={`bn-${bx}`}
          x={bx - 3}
          y="91"
          width="6"
          height="5"
          rx="1"
          fill="#e2e8f0"
          stroke="#0f172a"
          strokeWidth="0.8"
        />
      ))}

      {/* Twin yoke support legs */}
      <path
        d="M118 95 L112 60 L122 60 L126 95 Z"
        fill={`url(#${bodyId})`}
        stroke="#0f172a"
        strokeWidth="1.2"
      />
      <path
        d="M162 95 L168 60 L158 60 L154 95 Z"
        fill={`url(#${bodyId})`}
        stroke="#0f172a"
        strokeWidth="1.2"
      />

      {/* Central polished chrome valve stem + live wear indicator */}
      <rect
        x="136"
        y="58"
        width="8"
        height="34"
        fill={`url(#${stemId})`}
        stroke="#0f172a"
        strokeWidth="1"
      />
      {isWearOut && (
        <rect
          x="135"
          y={85 - stemWearH}
          width="10"
          height={stemWearH}
          rx="1"
          fill="#14b8a6"
          fillOpacity="0.65"
          stroke="#99f6e4"
          strokeWidth="0.7"
          style={{ transition: 'y 240ms ease-out, height 240ms ease-out' }}
        />
      )}
      <rect
        x="131"
        y="85"
        width="18"
        height="10"
        rx="1.5"
        fill={`url(#${flangeId})`}
        stroke="#0f172a"
        strokeWidth="1.1"
      />

      {/* Actuator domed top housing */}
      <path
        d="M94 50 Q94 23 140 23 Q186 23 186 50 Z"
        fill={`url(#${domeId})`}
        stroke="#0f172a"
        strokeWidth="1.5"
      />
      <path
        d="M108 40 Q120 29 144 29"
        fill="none"
        stroke="#f8fafc"
        strokeOpacity="0.55"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <rect
        x="134"
        y="15"
        width="12"
        height="8"
        rx="2"
        fill={`url(#${flangeId})`}
        stroke="#0f172a"
        strokeWidth="1.1"
      />
      <rect
        x="88"
        y="48"
        width="104"
        height="9"
        rx="2"
        fill={`url(#${flangeId})`}
        stroke="#0f172a"
        strokeWidth="1.3"
      />
      {[96, 114, 140, 166, 184].map((bx) => (
        <circle key={`ac-${bx}`} cx={bx} cy="52.5" r="2" fill="#0f172a" />
      ))}
      <path
        d="M98 57 Q140 65 182 57 Z"
        fill={domeStops[2]}
        stroke="#0f172a"
        strokeWidth="1.1"
      />

      {/* Mini Analog Pressure Gauge (left side) */}
      <line
        x1="92"
        y1="80"
        x2="112"
        y2="80"
        stroke="#94a3b8"
        strokeWidth="3.2"
      />
      <circle
        cx="80"
        cy="80"
        r="15.5"
        fill={`url(#${flangeId})`}
        stroke="#0f172a"
        strokeWidth="1.4"
      />
      <circle cx="80" cy="80" r="12" fill="#f8fafc" />
      <path
        d="M84 71 A9.5 9.5 0 0 1 89 83"
        fill="none"
        stroke="#e11d48"
        strokeWidth="2.2"
      />
      {/* B10 tick on gauge */}
      <circle cx="86" cy="74" r="1.4" fill="#0d9488" />
      {/* Animated needle — wobbles on beta < 1, steady on random, smooth on wear-out */}
      <g className={isInfant ? 'gf-wobble' : undefined}>
        <g
          transform={`rotate(${needleAngle} 80 80)`}
          style={{ transition: 'transform 280ms ease-out' }}
        >
          <line
            x1="80"
            y1="80"
            x2="80"
            y2="70"
            stroke="#0f172a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      </g>
      <circle cx="80" cy="80" r="2.1" fill={ledCoreColor} />

      {/* Electronic Smart Positioner Box (right side) */}
      <line
        x1="164"
        y1="78"
        x2="175"
        y2="78"
        stroke="#64748b"
        strokeWidth="4"
      />
      <rect
        x="173"
        y="61"
        width="76"
        height="36"
        rx="4"
        fill={`url(#${ctrlId})`}
        stroke={lcdBorder}
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      {/* Backlit LCD status screen reacting to beta */}
      <rect
        x="178"
        y="67"
        width="52"
        height="13"
        rx="2"
        fill={lcdBg}
        stroke={lcdBorder}
        strokeWidth="0.9"
      />
      <text
        x="204"
        y="76"
        textAnchor="middle"
        fontSize="5.8"
        fontWeight="700"
        fill={lcdTextColor}
        fontFamily="monospace"
      >
        {lcdText}
      </text>
      {/* Pulsing status LED */}
      <circle
        cx="239"
        cy="73.5"
        r="5.5"
        fill={ledPingColor}
        opacity="0.5"
        className={ledPingClass}
      />
      <circle
        cx="239"
        cy="73.5"
        r="3"
        fill={ledCoreColor}
        stroke="#ffffff"
        strokeWidth="0.8"
      />
      <text
        x="211"
        y="91"
        textAnchor="middle"
        fontSize="5.8"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        4-20mA • η={eta.toLocaleString()}
      </text>

      {/* Top label */}
      <text
        x="14"
        y="17"
        fontSize="8.2"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        CONTROL VALVE
      </text>

      {/* Built-in Dynamic Life Scale */}
      <text
        x={barX}
        y="188"
        fontSize="7.3"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        LIFE η: {eta.toLocaleString()}h
      </text>
      <text
        x={barX + barW}
        y="188"
        textAnchor="end"
        fontSize="7.3"
        fontWeight="700"
        fill="#5eead4"
        fontFamily="monospace"
      >
        B10: {Math.round(b10Hours).toLocaleString()}h
      </text>
      <rect
        x={barX}
        y={barY}
        width={barW}
        height="8"
        rx="4"
        fill="#1e293b"
        stroke="#334155"
        strokeWidth="0.8"
      />
      <rect
        x={barX}
        y={barY}
        width={etaW}
        height="8"
        rx="4"
        fill={isInfant ? '#7f1d1d' : isRandom ? '#78350f' : '#1e3a5f'}
        style={{ transition: 'width 240ms ease-out' }}
      />
      <rect
        x={barX}
        y={barY}
        width={b10W}
        height="8"
        rx="4"
        fill={isInfant ? '#f97316' : isRandom ? '#f59e0b' : '#2dd4bf'}
        style={{ transition: 'width 240ms ease-out' }}
      />
      <line
        x1={barX + etaW}
        y1={barY - 2}
        x2={barX + etaW}
        y2={barY + 10}
        stroke="#fb7185"
        strokeWidth="2"
      />
      <text
        x={barX}
        y="212"
        fontSize="6.8"
        fill="#64748b"
        fontFamily="monospace"
      >
        0h
      </text>
      <text
        x={barX + barW}
        y="212"
        textAnchor="end"
        fontSize="6.8"
        fill="#64748b"
        fontFamily="monospace"
      >
        10,000h
      </text>
    </svg>
  );
}

function FixedEtaColumnsSvg({ uid }: { uid: string }) {
  const aliveGradId = `${uid}-col-alive`;
  const failedGradId = `${uid}-col-failed`;
  const bezelGradId = `${uid}-col-bezel`;
  const gridLineGradId = `${uid}-col-bg`;

  const trackTop = 18;
  const trackBottom = 112;
  const trackH = trackBottom - trackTop;
  const aliveH = trackH * 0.368;
  const failedH = trackH * 0.632;

  return (
    <svg
      viewBox="0 0 180 132"
      className="h-auto w-full max-w-[180px]"
      style={{ direction: 'ltr' }}
      role="img"
      aria-label="Fixed comparison at characteristic life eta: 36.8 percent alive and 63.2 percent failed"
    >
      <defs>
        <linearGradient id={aliveGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="45%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={failedGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e11d48" />
          <stop offset="45%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
        <linearGradient id={bezelGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d14" />
        </linearGradient>
        <linearGradient id={gridLineGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#090d14" />
        </linearGradient>
      </defs>

      {/* Recessed SCADA chamber */}
      <rect
        x="8"
        y="6"
        width="164"
        height="120"
        rx="6"
        fill={`url(#${gridLineGradId})`}
        stroke="#2a3342"
        strokeWidth="1.2"
      />

      {/* Horizontal reference lines (25%, 50%, 75%) */}
      {[0.25, 0.5, 0.75].map((tick) => {
        const y = trackBottom - trackH * tick;
        return (
          <line
            key={tick}
            x1="18"
            y1={y}
            x2="162"
            y2={y}
            stroke="#334155"
            strokeWidth="0.8"
            strokeDasharray="3 3"
          />
        );
      })}

      {/* Left track: Alive 36.8% */}
      <rect
        x="30"
        y={trackTop}
        width="44"
        height={trackH}
        rx="4"
        fill={`url(#${bezelGradId})`}
        stroke="#334155"
        strokeWidth="1"
      />
      <rect
        x="32"
        y={trackBottom - aliveH}
        width="40"
        height={aliveH}
        rx="3"
        fill={`url(#${aliveGradId})`}
      />
      {/* Glossy top cap */}
      <line
        x1="34"
        y1={trackBottom - aliveH + 2}
        x2="70"
        y2={trackBottom - aliveH + 2}
        stroke="#d1fae5"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <text
        x="52"
        y={trackBottom - aliveH - 6}
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#34d399"
        fontFamily="monospace"
      >
        36.8%
      </text>
      <text
        x="52"
        y="123"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        ALIVE
      </text>

      {/* Right track: Failed 63.2% */}
      <rect
        x="106"
        y={trackTop}
        width="44"
        height={trackH}
        rx="4"
        fill={`url(#${bezelGradId})`}
        stroke="#334155"
        strokeWidth="1"
      />
      <rect
        x="108"
        y={trackBottom - failedH}
        width="40"
        height={failedH}
        rx="3"
        fill={`url(#${failedGradId})`}
      />
      {/* Glossy top cap */}
      <line
        x1="110"
        y1={trackBottom - failedH + 2}
        x2="146"
        y2={trackBottom - failedH + 2}
        stroke="#ffe4e6"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <text
        x="128"
        y={trackBottom - failedH - 6}
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#fb7185"
        fontFamily="monospace"
      >
        63.2%
      </text>
      <text
        x="128"
        y="123"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        FAILED
      </text>

      {/* Baseline */}
      <line
        x1="18"
        y1={trackBottom}
        x2="162"
        y2={trackBottom}
        stroke="#64748b"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function PadlockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3 w-3 shrink-0"
      style={{ direction: 'ltr' }}
      aria-hidden="true"
    >
      <path
        d="M5 7V5a3 3 0 0 1 6 0v2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="3" y="7" width="10" height="7" rx="1.8" fill="currentColor" />
    </svg>
  );
}

export default function WeibullEtaSurvivalVisual({
  lang = 'ar',
}: WeibullEtaSurvivalVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [beta, setBeta] = useState(3.8);
  const [eta, setEta] = useState(5000);
  const [activePreset, setActivePreset] = useState<
    'brake' | 'bearing' | 'valve' | 'custom'
  >('brake');
  const [displayedAsset, setDisplayedAsset] = useState<
    'brake' | 'bearing' | 'valve'
  >('brake');
  const isAr = lang === 'ar';
  const isCustom = activePreset === 'custom';

  const maxT = 10000;
  const plotLeft = 56;
  const plotRight = 540;
  const plotTop = 26;
  const plotBottom = 216;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;

  const toX = (t: number) => plotLeft + (t / maxT) * plotW;
  const toY = (r: number) => plotBottom - r * plotH;

  const reliabilityAt = (t: number) => Math.exp(-Math.pow(t / eta, beta));

  const rPoints: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const t = (i / 100) * maxT;
    const x = toX(t);
    const y = toY(reliabilityAt(t));
    rPoints.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const rPath = rPoints.join(' ');
  const areaPath = `${rPath} L${plotRight},${plotBottom} L${plotLeft},${plotBottom} Z`;

  const b10Hours = eta * Math.pow(-Math.log(0.9), 1 / beta);
  const etaX = toX(eta);
  const etaY = toY(Math.exp(-1));
  const b10X = toX(Math.min(b10Hours, maxT));
  const b10Y = toY(0.9);

  const areaGradId = `${uid}-area-grad`;
  const curveGradId = `${uid}-curve-grad`;
  const bezelGradId = `${uid}-bezel-grad`;
  const etaBadgeX = etaX + 148 > plotRight ? etaX - 148 : etaX + 12;
  const b10BadgeX = b10X + 114 > plotRight ? b10X - 114 : b10X + 10;

  const selectedPresetObj = PRESETS.find((p) => p.id === activePreset);
  const displayedAssetObj =
    PRESETS.find((p) => p.id === displayedAsset) ?? PRESETS[0];
  const behaviorBadge =
    beta < 1
      ? isAr
        ? 'وفيات الرضع (β < 1)'
        : 'Infant Mortality (β < 1)'
      : beta === 1
        ? isAr
          ? 'فشل عشوائي (β = 1)'
          : 'Random Failure (β = 1)'
        : isAr
          ? 'تآكل مرتبط بالعمر (β > 1)'
          : 'Age Wear-Out (β > 1)';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 2.4B // سر العمر المميز إيتا (η) ونقطة الـ 63.2% الثابتة'
              : 'FIG 2.4B // Characteristic Life (η) & The Fixed 63.2% Law'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'غيّر بيتا (β) وشاهد كيف يمر منحنى البقاء دائماً من نفس النقطة عند t = η!'
              : 'Change Beta (β) and watch the survival curve always lock onto 36.8% alive (63.2% failed) at t = η!'}
          </div>
        </div>
        <span className="rounded border border-slate-400/40 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 dark:border-slate-600 dark:bg-slate-950/70 dark:text-sky-300">
          {behaviorBadge}
        </span>
      </div>

      {/* Clear single-goal banner */}
      <div className="border-b border-sky-200 bg-sky-50/90 px-5 py-2.5 text-xs font-semibold leading-relaxed text-sky-950 sm:text-[13px] dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-100">
        {isAr ? (
          <>
            <span className="font-black text-[#0c5ba0] dark:text-sky-300">
              الهدف من الرسم:{' '}
            </span>
            مهما غيّرت{' '}
            <span dir="ltr" className="font-mono font-bold">
              β
            </span>{' '}
            أو{' '}
            <span dir="ltr" className="font-mono font-bold">
              η
            </span>
            ، تظل نسبة الفشل عند العمر المميز{' '}
            <span dir="ltr" className="font-mono font-bold">
              η
            </span>{' '}
            ثابتة دائماً (
            <span
              dir="ltr"
              className="font-mono font-bold text-rose-700 dark:text-rose-300"
            >
              63.2%
            </span>{' '}
            تعطل /{' '}
            <span
              dir="ltr"
              className="font-mono font-bold text-emerald-700 dark:text-emerald-300"
            >
              36.8%
            </span>{' '}
            نجاة) — الذي يتغيّر فعلاً هو{' '}
            <span className="font-black text-teal-800 dark:text-teal-300">
              عمر الأمان{' '}
              <span dir="ltr" className="font-mono">
                B10
              </span>
            </span>
            !
          </>
        ) : (
          <>
            <span className="font-black text-[#0c5ba0] dark:text-sky-300">
              Goal:{' '}
            </span>
            No matter how you change{' '}
            <span className="font-mono font-bold">β</span> or{' '}
            <span className="font-mono font-bold">η</span>, the failure rate at
            characteristic life <span className="font-mono font-bold">η</span>{' '}
            is always fixed (
            <span className="font-mono font-bold text-rose-700 dark:text-rose-300">
              63.2%
            </span>{' '}
            failed /{' '}
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
              36.8%
            </span>{' '}
            surviving) — what actually shifts is your{' '}
            <span className="font-black text-teal-800 dark:text-teal-300">
              safe <span className="font-mono">B10</span> life
            </span>
            !
          </>
        )}
      </div>

      {/* Quick Numeric Presets */}
      <div className="grid grid-cols-1 border-b border-slate-300 sm:grid-cols-3 dark:border-slate-700">
        {PRESETS.map((p) => {
          const isActive = activePreset === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActivePreset(p.id);
                setDisplayedAsset(p.id);
                setBeta(p.beta);
                setEta(p.eta);
              }}
              className={`cursor-pointer border-b-2 px-3 py-2.5 text-center text-xs font-bold transition ${
                isActive
                  ? 'border-[#1482DB] bg-white text-slate-900 shadow-inner dark:bg-slate-800 dark:text-white'
                  : 'border-transparent bg-[#E9E5DC]/70 text-slate-600 hover:bg-white/60 dark:bg-slate-900/60 dark:text-slate-400'
              }`}
            >
              <span className="block">{isAr ? p.labelAr : p.labelEn}</span>
              <span
                dir="ltr"
                className="font-mono text-[11px] text-[#0c5ba0] dark:text-sky-400"
              >
                β = {p.beta.toFixed(1)} • η = {p.eta.toLocaleString()}h
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-5">
        {/* Selected Asset 3D Showcase Card (Switches ONLY via preset buttons) */}
        <div className="mb-4 overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/80">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F4F1EA] px-4 py-2 dark:border-slate-700 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black text-slate-900 sm:text-sm dark:text-white">
                {isAr ? displayedAssetObj.labelAr : displayedAssetObj.labelEn}
              </span>
              {isCustom && (
                <span className="rounded-full border border-amber-400/70 bg-amber-100 px-2 py-0.5 text-[10.5px] font-bold text-amber-900 dark:border-amber-500/50 dark:bg-amber-950/60 dark:text-amber-300">
                  {isAr ? 'مخصّص' : 'Custom'}
                </span>
              )}
            </div>
            <div
              dir="ltr"
              className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold"
            >
              <span className="rounded bg-sky-100 px-2 py-0.5 text-[#0c5ba0] dark:bg-sky-950/70 dark:text-sky-300">
                β = {beta.toFixed(1)}
              </span>
              <span className="rounded bg-rose-100 px-2 py-0.5 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                η = {eta.toLocaleString()}h
              </span>
            </div>
          </div>

          <div className="grid gap-4 p-3.5 md:grid-cols-[290px_1fr] md:items-center">
            <div className="flex items-center justify-center rounded-md border border-[#2a3342] bg-[#0c1118] px-2 py-1.5 shadow-inner">
              {displayedAsset === 'brake' && (
                <BrakeDisc3DSvg
                  uid={uid}
                  isAr={isAr}
                  beta={beta}
                  eta={eta}
                  b10Hours={b10Hours}
                />
              )}
              {displayedAsset === 'bearing' && (
                <BallBearing3DSvg
                  uid={uid}
                  isAr={isAr}
                  beta={beta}
                  eta={eta}
                  b10Hours={b10Hours}
                />
              )}
              {displayedAsset === 'valve' && (
                <ControlValve3DSvg
                  uid={uid}
                  isAr={isAr}
                  beta={beta}
                  eta={eta}
                  b10Hours={b10Hours}
                />
              )}
            </div>

            <div className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="font-bold text-slate-900 dark:text-slate-100">
                {isAr
                  ? displayedAssetObj.partSpecAr
                  : displayedAssetObj.partSpecEn}
              </div>
              <p>
                {isCustom
                  ? beta < 1
                    ? isAr
                      ? `β = ${beta.toFixed(1)}، η = ${eta.toLocaleString()} ساعة — وفيات رضع مبكرة؛ راجع التركيب والتدشين قبل أي عمرة، لأن الاستبدال الدوري يرفع احتمال العطل.`
                      : `β = ${beta.toFixed(1)}, η = ${eta.toLocaleString()}h — infant mortality region; audit installation and commissioning before any overhaul, as scheduled replacement raises failure risk.`
                    : beta <= 2
                      ? isAr
                        ? `β = ${beta.toFixed(1)}، η = ${eta.toLocaleString()} ساعة — فشل عشوائي مستقل عن العمر؛ المراقبة بالحالة (CBM) أوضح قرار، وعمر B10 = ${Math.round(b10Hours).toLocaleString()} ساعة.`
                        : `β = ${beta.toFixed(1)}, η = ${eta.toLocaleString()}h — random age-independent failure; condition-based monitoring (CBM) is the soundest strategy, with B10 = ${Math.round(b10Hours).toLocaleString()}h.`
                      : isAr
                        ? `β = ${beta.toFixed(1)}، η = ${eta.toLocaleString()} ساعة — منطقة تآكل متسارع؛ يُفضّل الاستبدال الوقائي قبل عمر B10 = ${Math.round(b10Hours).toLocaleString()} ساعة.`
                        : `β = ${beta.toFixed(1)}, η = ${eta.toLocaleString()}h — wear-out region; schedule preventive replacement before B10 = ${Math.round(b10Hours).toLocaleString()}h.`
                  : isAr
                    ? displayedAssetObj.noteAr
                    : displayedAssetObj.noteEn}
              </p>
            </div>
          </div>

          {/* 1-Line Live Physical Status Caption */}
          <div
            className={`border-t px-4 py-2 text-xs font-bold sm:text-[12.5px] ${
              beta < 1
                ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-200'
                : beta <= 2
                  ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200'
                  : 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-800/70 dark:bg-teal-950/50 dark:text-teal-200'
            }`}
          >
            {beta < 1
              ? isAr
                ? `الآن عند β = ${beta.toFixed(1)}: عيب تركيب مبكر — اهتزاز وسخونة تظهر في البداية، الصيانة بالزمن ضارة!`
                : `Now at β = ${beta.toFixed(1)}: Early mounting fault — wobble & heat strike right away; time-based PM hurts!`
              : beta <= 2
                ? isAr
                  ? `الآن عند β = ${beta.toFixed(1)}: فشل عشوائي/متشتت — العمر لا يمنع التعطل المفاجئ، راقب الحالة (CBM).`
                  : `Now at β = ${beta.toFixed(1)}: Random / scattered failure — age won't predict breakdown; use CBM monitoring.`
                : isAr
                  ? `الآن عند β = ${beta.toFixed(1)}: تآكل منتظم — غيّرها عند B10 = ${Math.round(b10Hours).toLocaleString()} ساعة قبل الانهيار!`
                  : `Now at β = ${beta.toFixed(1)}: Regular wear-out — replace at B10 = ${Math.round(b10Hours).toLocaleString()}h before failure!`}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
          {/* Matte Dark SCADA Plot Viewport */}
          <div className="relative overflow-hidden rounded-lg border border-[#2a3342] bg-[#0c1118] p-3.5 shadow-inner">
            <svg
              viewBox="0 0 580 260"
              className="w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'منحنى البقاء لويبول ونقطة إيتا 63.2%'
                  : 'Weibull survival curve and 63.2% characteristic life point'
              }
            >
              <defs>
                <linearGradient
                  id={areaGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
                  <stop offset="65%" stopColor="#0284c7" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id={curveGradId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
                <linearGradient
                  id={bezelGradId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#090d14" />
                </linearGradient>
              </defs>

              <rect
                x={plotLeft}
                y={plotTop}
                width={plotW}
                height={plotH}
                fill={`url(#${bezelGradId})`}
                stroke="#1e293b"
                strokeWidth="1"
              />

              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((v) => (
                <g key={v}>
                  <line
                    x1={plotLeft}
                    y1={toY(v)}
                    x2={plotRight}
                    y2={toY(v)}
                    stroke="#475569"
                    strokeOpacity="0.38"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={plotLeft - 8}
                    y={toY(v) + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#94a3b8"
                    fontFamily="monospace"
                  >
                    {Math.round(v * 100)}%
                  </text>
                </g>
              ))}

              {/* X-axis ticks */}
              {[0, 2000, 4000, 6000, 8000, 10000].map((t) => (
                <g key={t}>
                  <line
                    x1={toX(t)}
                    y1={plotBottom}
                    x2={toX(t)}
                    y2={plotBottom + 5}
                    stroke="#64748b"
                    strokeWidth="1.2"
                  />
                  <text
                    x={toX(t)}
                    y={plotBottom + 18}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#94a3b8"
                    fontFamily="monospace"
                  >
                    {t === 0 ? '0' : `${t / 1000}k h`}
                  </text>
                </g>
              ))}

              {/* Axes */}
              <line
                x1={plotLeft}
                y1={plotBottom}
                x2={plotRight}
                y2={plotBottom}
                stroke="#64748b"
                strokeWidth="1.8"
              />
              <line
                x1={plotLeft}
                y1={plotTop}
                x2={plotLeft}
                y2={plotBottom}
                stroke="#64748b"
                strokeWidth="1.8"
              />

              {/* Axis Titles */}
              <text
                x={plotLeft + 4}
                y={16}
                fontSize="10.5"
                fontWeight="bold"
                fill="#38bdf8"
                fontFamily="monospace"
              >
                R(t) SURVIVAL %
              </text>
              <text
                x={plotRight}
                y={252}
                textAnchor="end"
                fontSize="10.5"
                fontWeight="bold"
                fill="#94a3b8"
                fontFamily="monospace"
              >
                OPERATING TIME (t) →
              </text>

              {/* Smooth gradient area under R(t) */}
              <path d={areaPath} fill={`url(#${areaGradId})`} />

              {/* Fixed 36.8% survival (63.2% failed) guide line */}
              <line
                x1={plotLeft}
                y1={etaY}
                x2={etaX}
                y2={etaY}
                stroke="#fb7185"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <line
                x1={etaX}
                y1={etaY}
                x2={etaX}
                y2={plotBottom}
                stroke="#fb7185"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />

              {/* B10 Life guide line (90% survival / 10% failed) */}
              {b10Hours <= maxT && (
                <>
                  <line
                    x1={plotLeft}
                    y1={b10Y}
                    x2={b10X}
                    y2={b10Y}
                    stroke="#2dd4bf"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={b10X}
                    y1={b10Y}
                    x2={b10X}
                    y2={plotBottom}
                    stroke="#2dd4bf"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />
                </>
              )}

              {/* Subtle glow backing + Main Weibull Survival Curve */}
              <path
                d={rPath}
                fill="none"
                stroke="#0ea5e9"
                strokeOpacity="0.28"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d={rPath}
                fill="none"
                stroke={`url(#${curveGradId})`}
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* B10 Live Marker */}
              {b10Hours <= maxT && (
                <g
                  className="motion-reduce:transition-none"
                  style={{ transition: 'transform 260ms ease-out' }}
                >
                  <circle
                    cx={b10X}
                    cy={b10Y}
                    r="8"
                    fill="#2dd4bf"
                    opacity="0.35"
                    className="gf-beacon-ping"
                  />
                  <circle
                    cx={b10X}
                    cy={b10Y}
                    r="5.5"
                    fill="#14b8a6"
                    stroke="#f0fdfa"
                    strokeWidth="2"
                  />
                  <rect
                    x={b10BadgeX}
                    y={b10Y - 12}
                    width="104"
                    height="20"
                    rx="4"
                    fill="#0f766e"
                    stroke="#5eead4"
                    strokeWidth="0.8"
                  />
                  <text
                    x={b10BadgeX + 52}
                    y={b10Y + 1.5}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="bold"
                    fill="#f0fdfa"
                    fontFamily="monospace"
                  >
                    B10 = {Math.round(b10Hours).toLocaleString()}h
                  </text>
                </g>
              )}

              {/* Fixed Eta Pivot Point with pulsing halo */}
              <g>
                <circle
                  cx={etaX}
                  cy={etaY}
                  r="11"
                  fill="#f43f5e"
                  opacity="0.4"
                  className="gf-beacon-ping-alert"
                />
                <circle
                  cx={etaX}
                  cy={etaY}
                  r="7"
                  fill="#e11d48"
                  stroke="#fff1f2"
                  strokeWidth="2.4"
                />
                <rect
                  x={etaBadgeX}
                  y={etaY - 26}
                  width="136"
                  height="36"
                  rx="5"
                  fill="#881337"
                  stroke="#fb7185"
                  strokeWidth="1"
                />
                <text
                  x={etaBadgeX + 68}
                  y={etaY - 12}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="bold"
                  fill="#ffffff"
                  fontFamily="monospace"
                >
                  t = η ({eta.toLocaleString()}h)
                </text>
                <text
                  x={etaBadgeX + 68}
                  y={etaY + 2}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#fecdd3"
                  fontFamily="monospace"
                >
                  R=36.8% | F=63.2%
                </text>
              </g>
            </svg>
          </div>

          {/* Fixed Dual SCADA Readout Panel (Never switches artwork) */}
          <div className="flex flex-col justify-between gap-2.5 rounded-lg border border-[#2a3342] bg-[#131922] p-3 text-slate-100 shadow-inner">
            {/* Fixed Reading 1: B10 Safe Life */}
            <div className="rounded-md border border-teal-500/35 bg-[#0c1118] p-2.5">
              <div className="flex items-center justify-between gap-1 font-mono text-[9.5px] font-bold tracking-wider text-teal-300">
                <span>B10 // 90% ALIVE</span>
                <span className="text-rose-300">10% FAIL</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-1">
                <span
                  dir="ltr"
                  className="font-mono text-base font-black text-white tabular-nums"
                >
                  {Math.round(b10Hours).toLocaleString()}h
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-[9.5px] font-semibold text-teal-300 tabular-nums"
                >
                  {Math.round((b10Hours / eta) * 100)}% of η
                </span>
              </div>
              {/* Fixed 0 -> eta sliding bar */}
              <div
                dir="ltr"
                className="relative mt-2 h-3 w-full overflow-hidden rounded-full border border-slate-700 bg-slate-900"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-700 via-teal-500 to-teal-300 motion-reduce:transition-none"
                  style={{
                    width: `${Math.min(100, Math.max(4, (b10Hours / eta) * 100))}%`,
                    transition: 'width 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </div>
              <div className="mt-1 flex justify-between font-mono text-[8.5px] text-slate-400">
                <span>0h</span>
                <span>η ({eta.toLocaleString()}h)</span>
              </div>
              <p className="mt-1.5 text-[10px] leading-snug text-teal-200/90">
                {isAr
                  ? 'هنا نستبدل قطعة التآكل قبل الانهيار.'
                  : 'Replace wear-out parts here before failure.'}
              </p>
            </div>

            {/* Fixed Reading 2: Locked Eta Ratio */}
            <div className="flex flex-col items-center rounded-md border border-rose-500/40 bg-[#0c1118] p-2.5">
              <div className="mb-1.5 flex w-full items-center justify-between gap-1 font-mono text-[9.5px] font-bold tracking-wider text-rose-300">
                <span>η // {eta.toLocaleString()}h</span>
                <span className="inline-flex items-center gap-1 rounded bg-rose-950/90 px-1.5 py-0.5 text-[8.5px] text-rose-200 ring-1 ring-rose-500/40">
                  <PadlockIcon />
                  {isAr ? 'مقفول' : 'LOCKED'}
                </span>
              </div>
              <FixedEtaColumnsSvg uid={uid} />
              <p className="mt-1.5 text-center text-[10px] leading-snug text-slate-300">
                {isAr
                  ? 'نسبة ثابتة لا تتغيّر أبداً مهما حرّكت β'
                  : 'Fixed ratio — never changes as β moves'}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="rounded-md border border-slate-300 bg-gradient-to-b from-white to-[#f6f4ef] p-3 shadow-xs dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/70">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
              <span>
                {isAr ? 'معامل الشكل بيتا (β):' : 'Shape Parameter (β):'}
              </span>
              <span
                dir="ltr"
                className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[#0c5ba0] dark:bg-sky-950/60 dark:text-sky-400"
              >
                β = {beta.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.5}
              step={0.1}
              value={beta}
              onChange={(e) => {
                setActivePreset('custom');
                setBeta(Number(e.target.value));
              }}
              className="w-full cursor-pointer accent-[#1482DB]"
            />
          </label>

          <label className="rounded-md border border-slate-300 bg-gradient-to-b from-white to-[#f6f4ef] p-3 shadow-xs dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/70">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
              <span>
                {isAr ? 'العمر المميز إيتا (η):' : 'Characteristic Life (η):'}
              </span>
              <span
                dir="ltr"
                className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-rose-700 dark:bg-rose-950/60 dark:text-rose-400"
              >
                η = {eta.toLocaleString()} h
              </span>
            </div>
            <input
              type="range"
              min={2000}
              max={9000}
              step={500}
              value={eta}
              onChange={(e) => {
                setActivePreset('custom');
                setEta(Number(e.target.value));
              }}
              className="w-full cursor-pointer accent-rose-600"
            />
          </label>
        </div>

        {/* Key Metric Cards */}
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-rose-300 bg-gradient-to-b from-rose-50 to-rose-100/70 p-3 shadow-xs dark:border-rose-800 dark:from-rose-950/40 dark:to-rose-950/20">
            <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
              {isAr
                ? 'نقطة الارتكاز الثابتة عند t = η'
                : 'Fixed Pivot at t = η'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-black text-rose-700 dark:text-rose-300"
            >
              63.2% Failed
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              {isAr
                ? '1 - 1/e = 0.6321 دائماً بغض النظر عن β'
                : '1 - 1/e = 0.6321 always, regardless of β'}
            </div>
          </div>

          <div className="rounded-md border border-teal-300 bg-gradient-to-b from-teal-50 to-teal-100/70 p-3 shadow-xs dark:border-teal-800 dark:from-teal-950/40 dark:to-teal-950/20">
            <div className="text-[11px] font-bold text-teal-700 dark:text-teal-300">
              {isAr ? 'عمر B10 (فشل 10% فقط)' : 'B10 Life (10% Failed)'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-black text-teal-700 dark:text-teal-300"
            >
              {Math.round(b10Hours).toLocaleString()} hrs
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              {isAr
                ? 'موعد الاستبدال الوقائي الذكي عند β > 2'
                : 'Smart PM replacement target when β > 2'}
            </div>
          </div>

          <div className="rounded-md border border-slate-300 bg-gradient-to-b from-white to-[#f6f4ef] p-3 shadow-xs dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/70">
            <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {isAr
                ? 'نسبة النجاة عند نصف إيتا (0.5η)'
                : 'Survival at Half Eta (0.5η)'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-black text-[#0c5ba0] dark:text-sky-400"
            >
              {(reliabilityAt(eta * 0.5) * 100).toFixed(1)}%
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              {isAr
                ? 'كلما كبرت β زادت نجاة البداية بشكل مذهل'
                : 'Higher β means dramatically higher early survival'}
            </div>
          </div>
        </div>

        {/* Dynamic Insight */}
        <div className="mt-3 rounded border-s-4 border-[#1482DB] bg-white p-3.5 text-xs leading-relaxed text-slate-800 shadow-xs dark:bg-slate-800/80 dark:text-slate-200">
          {selectedPresetObj
            ? isAr
              ? selectedPresetObj.noteAr
              : selectedPresetObj.noteEn
            : isAr
              ? `عند β = ${beta.toFixed(1)} و η = ${eta.toLocaleString()} ساعة: النقطة الحمراء (63.2% فشل) لا تتحرك رأسياً أبداً مهما غيّرت بيتا، لكن عمر B10 يتحرك إلى ${Math.round(b10Hours).toLocaleString()} ساعة.`
              : `At β = ${beta.toFixed(1)} and η = ${eta.toLocaleString()}h: the red pivot (63.2% failed) never shifts vertically, while B10 life shifts to ${Math.round(b10Hours).toLocaleString()}h.`}
        </div>
      </div>
    </figure>
  );
}
