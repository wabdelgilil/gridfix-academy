import { useId, useState } from 'react';

interface RcaTriggerThresholdVisualProps {
  lang?: 'ar' | 'en';
}

type Tier = 'green' | 'amber' | 'red';

const TIER_COLORS: Record<Tier, string> = {
  green: '#10b981',
  amber: '#f59e0b',
  red: '#dc2626',
};

const TIER_GLOW_FILL: Record<Tier, string> = {
  green: '#34d399',
  amber: '#fbbf24',
  red: '#f87171',
};

const PADDLE_ANGLES: Record<Tier, number> = {
  green: -31.3,
  amber: 0,
  red: 31.3,
};

export default function RcaTriggerThresholdVisual({
  lang = 'ar',
}: RcaTriggerThresholdVisualProps) {
  const [safetyIncident, setSafetyIncident] = useState(false);
  const [costUsd, setCostUsd] = useState(6500);
  const [downtimeHrs, setDowntimeHrs] = useState(6);
  const [repeatsPerYr, setRepeatsPerYr] = useState(2);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const gridId = `${uid}-grid`;
  const steelGradId = `${uid}-steel`;
  const steelBevelId = `${uid}-steel-bevel`;
  const housingGradId = `${uid}-housing`;
  const bezelGradId = `${uid}-bezel`;
  const laneBgActiveId = `${uid}-lane-active`;
  const laneBgIdleId = `${uid}-lane-idle`;
  const paddleGradId = `${uid}-paddle`;
  const shadowId = `${uid}-shadow`;
  const dashAnimName = `${uid}-dash-flow`;

  // Individual sensor channel severity states
  const hseStatus: Tier = safetyIncident ? 'red' : 'green';
  const costStatus: Tier =
    costUsd >= 10000 ? 'red' : costUsd >= 2500 ? 'amber' : 'green';
  const stopStatus: Tier =
    downtimeHrs >= 12 ? 'red' : downtimeHrs >= 4 ? 'amber' : 'green';
  const rptStatus: Tier =
    repeatsPerYr >= 3 ? 'red' : repeatsPerYr >= 2 ? 'amber' : 'green';

  // Decision gate logic aligned with typical SMRP/Okes RCA trigger criteria
  let tier: Tier = 'green';
  let triggerReason = '';

  if (safetyIncident) {
    tier = 'red';
    triggerReason = isAr
      ? 'تفعيل فوري: أي حادث سلامة أو بيئة يطلق تحقيقاً رسمياً كاملاً مهما كانت التكلفة.'
      : 'Immediate override: any safety or environmental event mandates a full formal RCA.';
  } else if (costUsd >= 10000 || downtimeHrs >= 12 || repeatsPerYr >= 3) {
    tier = 'red';
    const reasons: string[] = [];
    if (costUsd >= 10000)
      reasons.push(isAr ? 'التكلفة ≥ $10,000' : 'Cost ≥ $10,000');
    if (downtimeHrs >= 12)
      reasons.push(isAr ? 'التوقف ≥ 12 ساعة' : 'Downtime ≥ 12 h');
    if (repeatsPerYr >= 3)
      reasons.push(isAr ? 'التكرار ≥ 3 مرات/سنة' : 'Repeats ≥ 3/yr');
    triggerReason = isAr
      ? `تجاوز عتبة التحقيق الرسمي (${reasons.join(' + ')}).`
      : `Crossed formal RCA threshold (${reasons.join(' + ')}).`;
  } else if (costUsd >= 2500 || downtimeHrs >= 4 || repeatsPerYr >= 2) {
    tier = 'amber';
    triggerReason = isAr
      ? 'خسارة متوسطة أو تكرار ناشئ: يكفي تحليل سريع (5-Whys) يقوده المشرف والفني دون لجنة كاملة.'
      : 'Moderate loss or emerging repeat: run a quick focused 5-Whys led by the supervisor.';
  } else {
    tier = 'green';
    triggerReason = isAr
      ? 'عطل بسيط ومنخفض الأثر: سجّله في CMMS وأصلحه مباشرة لتفادي الشلل التحليلي (Analysis Paralysis).'
      : 'Minor low-impact event: log and fix in CMMS to avoid analysis paralysis.';
  }

  const tierMeta: Record<
    Tier,
    {
      label: string;
      team: string;
      deliverable: string;
      sla: string;
      slaIsLtr: boolean;
      beamColor: string;
      badgeClass: string;
      beaconY: number;
    }
  > = {
    green: {
      label: isAr ? 'المسار الأخضر: تسجيل وإصلاح فقط' : 'GREEN: Log & Fix Only',
      team: isAr ? 'فني الصيانة + المشغّل' : 'Technician + Operator',
      deliverable: isAr
        ? 'كود عطل دقيق داخل أمر الشغل (CMMS)'
        : 'Accurate failure code in CMMS work order',
      sla: isAr ? 'إغلاق فوري' : 'Same shift',
      slaIsLtr: false,
      beamColor: '#10b981',
      badgeClass:
        'border-emerald-500/80 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/35 dark:text-emerald-100',
      beaconY: 26,
    },
    amber: {
      label: isAr
        ? 'المسار الكهرماني: 5-Whys سريع'
        : 'AMBER: Quick 5-Whys Analysis',
      team: isAr ? 'مشرف الصيانة + فني + مشغّل' : 'Supervisor + Tech + Operator',
      deliverable: isAr
        ? 'ورقة 5-Whys من صفحة واحدة + تحديث بطاقة PM'
        : '1-page 5-Whys sheet + PM checklist tweak',
      sla: isAr ? 'خلال 72 ساعة' : 'Within 72 h',
      slaIsLtr: !isAr,
      beamColor: '#f59e0b',
      badgeClass:
        'border-amber-500/80 bg-amber-50 text-amber-950 dark:border-amber-600 dark:bg-amber-950/35 dark:text-amber-100',
      beaconY: 41,
    },
    red: {
      label: isAr
        ? 'المسار القرمزي: تحقيق RCA رسمي كامل'
        : 'CRIMSON: Full Formal RCA Team',
      team: isAr
        ? 'فريق متعدد التخصصات (موثوقية + تشغيل + صيانة + سلامة)'
        : 'Cross-functional team (Reliability + Ops + Maint + HSE)',
      deliverable: isAr
        ? 'تقرير أدلة كامل + تحديث SOP/CMMS + عرض تنفيذي للإدارة'
        : 'Evidence-backed report + SOP/CMMS updates + exec readout',
      sla: isAr ? 'خلال 10–15 يوم عمل' : '10–15 business days',
      slaIsLtr: !isAr,
      beamColor: '#dc2626',
      badgeClass:
        'border-rose-500/80 bg-rose-50 text-rose-950 dark:border-rose-600 dark:bg-rose-950/35 dark:text-rose-100',
      beaconY: 56,
    },
  };

  const active = tierMeta[tier];

  const sensorRows: Array<{
    code: string;
    value: string;
    status: Tier;
    y: number;
  }> = [
    {
      code: 'HSE',
      value: safetyIncident ? 'ALARM' : 'SAFE',
      status: hseStatus,
      y: 74,
    },
    {
      code: 'COST',
      value: `$${costUsd.toLocaleString()}`,
      status: costStatus,
      y: 112,
    },
    {
      code: 'STOP',
      value: `${downtimeHrs} h`,
      status: stopStatus,
      y: 150,
    },
    {
      code: 'RPT',
      value: `${repeatsPerYr}×/yr`,
      status: rptStatus,
      y: 188,
    },
  ];

  const lanes: Array<{
    id: Tier;
    topY: number;
    centerY: number;
    portY: number;
    color: string;
    glow: string;
    title: string;
    sub: string;
    slaShort: string;
  }> = [
    {
      id: 'green',
      topY: 26,
      centerY: 56,
      portY: 102,
      color: '#10b981',
      glow: '#34d399',
      title: 'CMMS LOG & FIX',
      sub: 'TECH + OPERATOR',
      slaShort: 'Same shift',
    },
    {
      id: 'amber',
      topY: 105,
      centerY: 135,
      portY: 135,
      color: '#f59e0b',
      glow: '#fbbf24',
      title: 'QUICK 5-WHYS',
      sub: 'SUPERVISOR + TECH',
      slaShort: '72 h',
    },
    {
      id: 'red',
      topY: 184,
      centerY: 214,
      portY: 168,
      color: '#dc2626',
      glow: '#f87171',
      title: 'FORMAL RCA TEAM',
      sub: 'CROSS-FUNCTIONAL',
      slaShort: '10–15 d',
    },
  ];

  const hexBolt = (cx: number, cy: number, key: string) => (
    <g key={key}>
      <circle
        cx={cx}
        cy={cy}
        r="3.4"
        fill="#475569"
        stroke="#1e293b"
        strokeWidth="0.7"
      />
      <polygon
        points={`${cx - 2},${cy} ${cx - 1},${cy - 1.7} ${cx + 1},${cy - 1.7} ${cx + 2},${cy} ${cx + 1},${cy + 1.7} ${cx - 1},${cy + 1.7}`}
        fill="#cbd5e1"
        stroke="#334155"
        strokeWidth="0.5"
      />
      <circle
        cx={cx - 0.6}
        cy={cy - 0.6}
        r="0.6"
        fill="#f8fafc"
        opacity="0.8"
      />
    </g>
  );

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'بوابة قرار إطلاق التحقيق (RCA Trigger Criteria): متى نحقق بعمق ومتى نكتفي بالتسجيل؟'
          : 'RCA Trigger Decision Gate: When to Launch a Formal Team vs Log & Fix'}
      </div>

      {/* Presets Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 bg-[#ECE8DF] px-4 py-2 text-[11px] dark:border-slate-700/80 dark:bg-slate-900">
        <span className="font-semibold text-slate-700 dark:text-slate-300">
          {isAr ? 'أمثلة سريعة:' : 'Plant Presets:'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSafetyIncident(false);
              setCostUsd(450);
              setDowntimeHrs(1);
              setRepeatsPerYr(1);
            }}
            className="cursor-pointer rounded border border-emerald-400 bg-emerald-50 px-2.5 py-1 font-bold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            {isAr ? 'مروحة صغيرة ($450)' : 'Minor Fan ($450)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSafetyIncident(false);
              setCostUsd(4800);
              setDowntimeHrs(5);
              setRepeatsPerYr(2);
            }}
            className="cursor-pointer rounded border border-amber-400 bg-amber-50 px-2.5 py-1 font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
          >
            {isAr ? 'مضخة متكررة ($4,800)' : 'Repeat Pump ($4,800)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSafetyIncident(false);
              setCostUsd(18500);
              setDowntimeHrs(16);
              setRepeatsPerYr(3);
            }}
            className="cursor-pointer rounded border border-rose-400 bg-rose-50 px-2.5 py-1 font-bold text-rose-900 transition hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200"
          >
            {isAr ? 'ضاغط فئة A ($18,500)' : 'Tier A Compressor ($18,500)'}
          </button>
        </div>
      </div>

      {/* Main Drafting Stage */}
      <div className="space-y-4 bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Full-Width 3D Industrial Diverter Gate Schematic */}
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 shadow-inner dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 640 270"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط بوابة تحويل ثلاثية الأبعاد يوجه بيانات العطل إلى المسار الأخضر أو الكهرماني أو القرمزي'
                : '3D industrial diverter gate schematic routing live failure triggers into Green, Amber, or Crimson RCA chutes'
            }
          >
            <style>{`
              @keyframes ${dashAnimName} {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .${dashAnimName} {
                animation: ${dashAnimName} 0.9s linear infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .${dashAnimName} {
                  animation: none;
                }
              }
            `}</style>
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
                  stroke="#94a3b8"
                  strokeOpacity="0.22"
                  strokeWidth="0.65"
                />
              </pattern>
              <linearGradient
                id={steelGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="28%" stopColor="#cbd5e1" />
                <stop offset="72%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient
                id={steelBevelId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient
                id={housingGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="18%" stopColor="#e2e8f0" />
                <stop offset="82%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={bezelGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient
                id={laneBgActiveId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient
                id={laneBgIdleId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <linearGradient
                id={paddleGradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#334155" />
                <stop offset="45%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#f8fafc" />
              </linearGradient>
              <filter
                id={shadowId}
                x="-15%"
                y="-15%"
                width="130%"
                height="140%"
              >
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="3.5"
                  floodColor="#0f172a"
                  floodOpacity="0.22"
                />
              </filter>
            </defs>

            {/* Drafting paper grid & center datum line */}
            <rect width="640" height="270" fill={`url(#${gridId})`} />
            <line
              x1="12"
              y1="135"
              x2="628"
              y2="135"
              stroke="#64748b"
              strokeWidth="0.6"
              strokeDasharray="4 5"
              strokeOpacity="0.35"
            />

            {/* Soft grounding ellipses */}
            <ellipse
              cx="75"
              cy="238"
              rx="56"
              ry="6"
              fill="#0f172a"
              fillOpacity="0.12"
            />
            <ellipse
              cx="229"
              cy="208"
              rx="58"
              ry="7"
              fill="#0f172a"
              fillOpacity="0.14"
            />

            {/* ===== CONDUIT FAN-OUT PIPES (Diverter x=292 -> Lanes x=348) ===== */}
            {lanes.map((lane) => {
              const isActive = tier === lane.id;
              const d =
                lane.id === 'amber'
                  ? `M 294 135 L 348 135`
                  : `M 294 ${lane.portY} C 322 ${lane.portY}, 322 ${lane.centerY}, 348 ${lane.centerY}`;
              return (
                <g key={`pipe-${lane.id}`}>
                  {/* Outer armored casing */}
                  <path
                    d={d}
                    fill="none"
                    stroke={isActive ? '#0f172a' : '#64748b'}
                    strokeWidth="12"
                    strokeLinecap="round"
                    opacity={isActive ? 1 : 0.45}
                  />
                  {/* Inner metallic tube */}
                  <path
                    d={d}
                    fill="none"
                    stroke={isActive ? '#1e293b' : '#cbd5e1'}
                    strokeWidth="7.5"
                    strokeLinecap="round"
                    opacity={isActive ? 1 : 0.55}
                  />
                  {/* Active illuminated core */}
                  {isActive && (
                    <>
                      <path
                        d={d}
                        fill="none"
                        stroke={lane.color}
                        strokeWidth="4.2"
                        strokeLinecap="round"
                        opacity="0.38"
                      />
                      <path
                        d={d}
                        fill="none"
                        stroke={lane.glow}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeDasharray="6 6"
                        className={dashAnimName}
                      />
                    </>
                  )}
                </g>
              );
            })}

            {/* ===== LEFT: 4-SENSOR INPUT CONSOLE (x=14..136, y=38..232) ===== */}
            <g filter={`url(#${shadowId})`}>
              {/* Outer brushed steel cabinet */}
              <polygon
                points="20,38 130,38 136,44 136,226 130,232 20,232 14,226 14,44"
                fill={`url(#${steelGradId})`}
                stroke="#334155"
                strokeWidth="1.6"
              />
              {/* Top specular bevel */}
              <line
                x1="21"
                y1="40"
                x2="129"
                y2="40"
                stroke="#f8fafc"
                strokeWidth="1.4"
                strokeOpacity="0.85"
              />
              {/* Header nameplate */}
              <rect
                x="22"
                y="46"
                width="106"
                height="18"
                rx="3"
                fill="#1e293b"
                stroke="#475569"
                strokeWidth="1"
              />
              <text
                x="75"
                y="58"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="8.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                letterSpacing="0.8"
              >
                SENSOR INPUTS
              </text>

              {/* Recessed dark instrument bezel */}
              <rect
                x="21"
                y="68"
                width="108"
                height="156"
                rx="5"
                fill={`url(#${bezelGradId})`}
                stroke="#475569"
                strokeWidth="1.2"
              />

              {/* 4 Live LED Indicator Pills */}
              {sensorRows.map((ch) => {
                const dotColor = TIER_COLORS[ch.status];
                const dotCore = TIER_GLOW_FILL[ch.status];
                return (
                  <g key={ch.code}>
                    <rect
                      x="25"
                      y={ch.y}
                      width="100"
                      height="31"
                      rx="5"
                      fill="#1e293b"
                      stroke={dotColor}
                      strokeOpacity={ch.status === 'green' ? 0.55 : 0.9}
                      strokeWidth="1.2"
                    />
                    {/* LED glow halo */}
                    <circle
                      cx="35.5"
                      cy={ch.y + 15.5}
                      r="6.2"
                      fill={dotColor}
                      opacity="0.28"
                    />
                    {/* LED diode */}
                    <circle
                      cx="35.5"
                      cy={ch.y + 15.5}
                      r="3.8"
                      fill={dotColor}
                      stroke="#0f172a"
                      strokeWidth="0.7"
                    />
                    <circle cx="34.4" cy={ch.y + 14.3} r="1.3" fill={dotCore} />
                    {/* Channel label */}
                    <text
                      x="45"
                      y={ch.y + 18.5}
                      fill="#cbd5e1"
                      fontSize="8.6"
                      fontWeight="700"
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                    >
                      {ch.code}
                    </text>
                    {/* Live value */}
                    <text
                      x="119"
                      y={ch.y + 18.8}
                      textAnchor="end"
                      fill={ch.status === 'red' ? '#fca5a5' : '#f8fafc'}
                      fontSize="9.3"
                      fontWeight="800"
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                    >
                      {ch.value}
                    </text>
                  </g>
                );
              })}

              {/* Corner hex bolts */}
              {hexBolt(19, 43, 's-tl')}
              {hexBolt(131, 43, 's-tr')}
              {hexBolt(19, 227, 's-bl')}
              {hexBolt(131, 227, 's-br')}
            </g>

            {/* ===== ARMORED CONDUIT CABLE (x=136..166, y=135) ===== */}
            <g>
              {/* Cable core */}
              <rect
                x="138"
                y="128"
                width="26"
                height="14"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              {/* Ribbed metallic armor rings */}
              {[143, 148, 153, 158].map((rx) => (
                <line
                  key={`rib-${rx}`}
                  x1={rx}
                  y1="128.5"
                  x2={rx}
                  y2="141.5"
                  stroke="#94a3b8"
                  strokeWidth="1.2"
                />
              ))}
              {/* Active signal pulse inside conduit */}
              <line
                x1="140"
                y1="135"
                x2="162"
                y2="135"
                stroke={active.beamColor}
                strokeWidth="2.4"
                strokeDasharray="4 4"
                className={dashAnimName}
              />
              {/* Left & right mounting collars */}
              <rect
                x="134"
                y="123"
                width="7"
                height="24"
                rx="1.5"
                fill={`url(#${steelBevelId})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
              <rect
                x="161"
                y="123"
                width="7"
                height="24"
                rx="1.5"
                fill={`url(#${steelBevelId})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
            </g>

            {/* ===== CENTER: 3-LIGHT TRAFFIC BEACON STACK (x=213..245, y=16..72) ===== */}
            <g>
              {/* Stepped mounting base */}
              <rect
                x="206"
                y="65"
                width="46"
                height="8"
                rx="2"
                fill={`url(#${steelBevelId})`}
                stroke="#1e293b"
                strokeWidth="1.1"
              />
              {/* Beacon dark cylindrical housing */}
              <rect
                x="215"
                y="16"
                width="28"
                height="50"
                rx="7"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1.4"
              />
              {/* Divider rings between lamps */}
              <line
                x1="215.5"
                y1="33.5"
                x2="242.5"
                y2="33.5"
                stroke="#475569"
                strokeWidth="1"
              />
              <line
                x1="215.5"
                y1="48.5"
                x2="242.5"
                y2="48.5"
                stroke="#475569"
                strokeWidth="1"
              />
              {(
                [
                  {
                    id: 'green' as Tier,
                    cy: 25,
                    on: '#10b981',
                    hi: '#a7f3d0',
                    off: '#064e3b',
                  },
                  {
                    id: 'amber' as Tier,
                    cy: 41,
                    on: '#f59e0b',
                    hi: '#fde68a',
                    off: '#78350f',
                  },
                  {
                    id: 'red' as Tier,
                    cy: 57,
                    on: '#dc2626',
                    hi: '#fecaca',
                    off: '#7f1d1d',
                  },
                ] as const
              ).map((lamp) => {
                const isLit = tier === lamp.id;
                return (
                  <g key={`beacon-${lamp.id}`}>
                    {isLit && (
                      <>
                        <circle
                          cx="229"
                          cy={lamp.cy}
                          r="11.5"
                          fill={lamp.on}
                          opacity="0.28"
                        />
                        <circle
                          cx="229"
                          cy={lamp.cy}
                          r="7"
                          fill="none"
                          stroke={lamp.on}
                          strokeWidth="1.8"
                          style={{
                            transformBox: 'view-box',
                            transformOrigin: `229px ${lamp.cy}px`,
                          }}
                          className={
                            lamp.id === 'red'
                              ? 'gf-beacon-ping-alert motion-reduce:animate-none'
                              : 'gf-beacon-ping motion-reduce:animate-none'
                          }
                        />
                      </>
                    )}
                    <circle
                      cx="229"
                      cy={lamp.cy}
                      r="6"
                      fill={isLit ? lamp.on : lamp.off}
                      stroke="#1e293b"
                      strokeWidth="0.9"
                      opacity={isLit ? 1 : 0.45}
                    />
                    {isLit && (
                      <circle
                        cx="227"
                        cy={lamp.cy - 2}
                        r="1.9"
                        fill={lamp.hi}
                      />
                    )}
                  </g>
                );
              })}
              {/* Base mounting screws */}
              <circle cx="211" cy="69" r="1.4" fill="#334155" />
              <circle cx="247" cy="69" r="1.4" fill="#334155" />
            </g>

            {/* ===== CENTER: 3D METALLIC DIVERTER SWITCH HOUSING (x=166..292, y=72..198) ===== */}
            <g filter={`url(#${shadowId})`}>
              {/* Chamfered outer steel body */}
              <polygon
                points="174,72 284,72 292,80 292,190 284,198 174,198 166,190 166,80"
                fill={`url(#${housingGradId})`}
                stroke="#1e293b"
                strokeWidth="1.8"
              />
              {/* Top specular chamfer */}
              <line
                x1="175"
                y1="74"
                x2="283"
                y2="74"
                stroke="#f8fafc"
                strokeWidth="1.5"
                strokeOpacity="0.8"
              />
              {/* Recessed inner mechanical chamber */}
              <rect
                x="175"
                y="81"
                width="108"
                height="108"
                rx="6"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="1.4"
              />
              {/* Subtle radial scale arc inside chamber */}
              <path
                d="M 257 96 A 54 54 0 0 1 257 174"
                fill="none"
                stroke="#334155"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* 3 selector port detent ticks */}
              <circle
                cx="264"
                cy="107"
                r="4"
                fill={tier === 'green' ? '#10b981' : '#334155'}
                stroke={tier === 'green' ? '#a7f3d0' : '#475569'}
                strokeWidth="1.1"
              />
              <circle
                cx="272"
                cy="135"
                r="4"
                fill={tier === 'amber' ? '#f59e0b' : '#334155'}
                stroke={tier === 'amber' ? '#fde68a' : '#475569'}
                strokeWidth="1.1"
              />
              <circle
                cx="264"
                cy="163"
                r="4"
                fill={tier === 'red' ? '#dc2626' : '#334155'}
                stroke={tier === 'red' ? '#fecaca' : '#475569'}
                strokeWidth="1.1"
              />

              {/* Output nozzle collars on right wall */}
              {[102, 135, 168].map((py, idx) => {
                const laneId: Tier =
                  idx === 0 ? 'green' : idx === 1 ? 'amber' : 'red';
                const isLit = tier === laneId;
                return (
                  <rect
                    key={`nozzle-${py}`}
                    x="286"
                    y={py - 8}
                    width="10"
                    height="16"
                    rx="2"
                    fill={`url(#${steelBevelId})`}
                    stroke={isLit ? TIER_COLORS[laneId] : '#1e293b'}
                    strokeWidth={isLit ? '1.6' : '1'}
                  />
                );
              })}

              {/* Mechanical swinging diverter arm / paddle (pivot: 218, 135) */}
              <g
                style={{
                  transformBox: 'view-box',
                  transformOrigin: '218px 135px',
                  transform: `rotate(${PADDLE_ANGLES[tier]}deg)`,
                  transition:
                    'transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
                className="motion-reduce:transition-none"
              >
                {/* Arm shadow line */}
                <polygon
                  points="218,128 269,132 276,135 269,138 218,142"
                  fill="#020617"
                  opacity="0.4"
                  transform="translate(0,3)"
                />
                {/* Brushed steel tapered paddle blade */}
                <polygon
                  points="218,127 268,131.5 276,135 268,138.5 218,143"
                  fill={`url(#${paddleGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Active glowing tip LED bar */}
                <rect
                  x="252"
                  y="133.2"
                  width="17"
                  height="3.6"
                  rx="1.8"
                  fill={active.beamColor}
                />
                {/* Recessed channel */}
                <line
                  x1="228"
                  y1="135"
                  x2="248"
                  y2="135"
                  stroke="#334155"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>

              {/* Fixed machined pivot bearing hub */}
              <circle
                cx="218"
                cy="135"
                r="14"
                fill={`url(#${steelBevelId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <circle
                cx="218"
                cy="135"
                r="9.2"
                fill="#1e293b"
                stroke="#475569"
                strokeWidth="1"
              />
              <circle
                cx="218"
                cy="135"
                r="4.2"
                fill={active.beamColor}
                stroke="#f8fafc"
                strokeWidth="0.9"
              />

              {/* Riveted nameplate at bottom of cabinet */}
              <rect
                x="189"
                y="168"
                width="80"
                height="16"
                rx="2.5"
                fill="#E6E2D8"
                stroke="#475569"
                strokeWidth="1"
              />
              <circle cx="193" cy="176" r="1.2" fill="#475569" />
              <circle cx="265" cy="176" r="1.2" fill="#475569" />
              <text
                x="229"
                y="179"
                textAnchor="middle"
                fill="#0f172a"
                fontSize="8.2"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                letterSpacing="0.5"
              >
                TRIAGE GATE
              </text>

              {/* 4 Corner hex bolts */}
              {hexBolt(174, 80, 'g-tl')}
              {hexBolt(284, 80, 'g-tr')}
              {hexBolt(174, 190, 'g-bl')}
              {hexBolt(284, 190, 'g-br')}
            </g>

            {/* ===== RIGHT: 3 SCULPTED METALLIC OUTPUT CHUTES (x=348..624) ===== */}
            {lanes.map((lane) => {
              const isActive = tier === lane.id;
              return (
                <g
                  key={`lane-${lane.id}`}
                  style={{
                    opacity: isActive ? 1 : 0.45,
                    transition: 'opacity 240ms ease',
                  }}
                  filter={isActive ? `url(#${shadowId})` : undefined}
                >
                  {/* Intake flange collar */}
                  <rect
                    x="343"
                    y={lane.centerY - 10}
                    width="9"
                    height="20"
                    rx="2"
                    fill={`url(#${steelBevelId})`}
                    stroke={isActive ? '#0f172a' : '#64748b'}
                    strokeWidth="1.2"
                  />

                  {/* Main chute metallic body */}
                  <rect
                    x="348"
                    y={lane.topY}
                    width="276"
                    height="60"
                    rx="8"
                    fill={
                      isActive
                        ? `url(#${laneBgActiveId})`
                        : `url(#${laneBgIdleId})`
                    }
                    stroke={isActive ? lane.color : '#64748b'}
                    strokeWidth={isActive ? '2.2' : '1.2'}
                  />

                  {/* Metallic guide rail tracks along top & bottom */}
                  <line
                    x1="364"
                    y1={lane.topY + 4.5}
                    x2="614"
                    y2={lane.topY + 4.5}
                    stroke={isActive ? '#475569' : '#94a3b8'}
                    strokeWidth="1.6"
                  />
                  <line
                    x1="364"
                    y1={lane.topY + 55.5}
                    x2="614"
                    y2={lane.topY + 55.5}
                    stroke={isActive ? '#334155' : '#94a3b8'}
                    strokeWidth="1.6"
                  />

                  {/* Glowing left vertical status bar */}
                  <rect
                    x="353"
                    y={lane.topY + 6}
                    width="7"
                    height="48"
                    rx="3.5"
                    fill={isActive ? lane.color : '#94a3b8'}
                  />
                  {isActive && (
                    <rect
                      x="355"
                      y={lane.topY + 10}
                      width="2.5"
                      height="40"
                      rx="1.2"
                      fill={lane.glow}
                      opacity="0.85"
                    />
                  )}

                  {/* Crisp Mini Vector Icon Badge */}
                  <rect
                    x="368"
                    y={lane.centerY - 17}
                    width="34"
                    height="34"
                    rx="6"
                    fill={isActive ? '#1e293b' : '#e2e8f0'}
                    stroke={isActive ? lane.color : '#94a3b8'}
                    strokeWidth="1.2"
                  />

                  {/* Lane-specific vector icon */}
                  {lane.id === 'green' && (
                    <g
                      stroke={isActive ? '#34d399' : '#334155'}
                      strokeWidth="1.6"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {/* Clipboard + lines */}
                      <rect x="376" y="45" width="14" height="19" rx="2" />
                      <rect
                        x="380"
                        y="43"
                        width="6"
                        height="3.5"
                        rx="1"
                        fill={isActive ? '#1e293b' : '#e2e8f0'}
                      />
                      <line x1="379.5" y1="51" x2="386.5" y2="51" />
                      <line x1="379.5" y1="55.5" x2="385" y2="55.5" />
                      {/* Wrench accent */}
                      <path
                        d="M 389 58 L 395 64"
                        stroke={isActive ? '#f8fafc' : '#475569'}
                        strokeWidth="2.1"
                      />
                      <circle
                        cx="395.5"
                        cy="64.5"
                        r="2.2"
                        fill="none"
                        stroke={isActive ? '#f8fafc' : '#475569'}
                        strokeWidth="1.4"
                      />
                    </g>
                  )}

                  {lane.id === 'amber' && (
                    <g
                      stroke={isActive ? '#fbbf24' : '#334155'}
                      strokeWidth="1.6"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {/* 1-page ladder sheet */}
                      <rect x="375" y="123" width="15" height="20" rx="2" />
                      <line x1="378.5" y1="128" x2="386.5" y2="128" />
                      <line x1="378.5" y1="132" x2="386.5" y2="132" />
                      <line x1="378.5" y1="136" x2="384" y2="136" />
                      {/* Magnifying glass */}
                      <circle
                        cx="390"
                        cy="141"
                        r="4.2"
                        fill={isActive ? '#0f172a' : '#e2e8f0'}
                        stroke={isActive ? '#f8fafc' : '#475569'}
                        strokeWidth="1.6"
                      />
                      <line
                        x1="393"
                        y1="144"
                        x2="396.5"
                        y2="147.5"
                        stroke={isActive ? '#f8fafc' : '#475569'}
                        strokeWidth="2"
                      />
                    </g>
                  )}

                  {lane.id === 'red' && (
                    <g
                      stroke={isActive ? '#f87171' : '#334155'}
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {/* Shield */}
                      <path
                        d="M 385 202 L 395 206 L 395 214 C 395 220 390.5 224 385 226 C 379.5 224 375 220 375 214 L 375 206 Z"
                        fill={isActive ? '#7f1d1d' : '#cbd5e1'}
                        fillOpacity="0.45"
                      />
                      {/* Team heads & shoulders inside shield */}
                      <circle
                        cx="385"
                        cy="211.5"
                        r="2.4"
                        fill={isActive ? '#f8fafc' : '#334155'}
                        stroke="none"
                      />
                      <path
                        d="M 380.8 218.5 C 380.8 215.8 389.2 215.8 389.2 218.5"
                        stroke={isActive ? '#f8fafc' : '#334155'}
                        strokeWidth="1.7"
                      />
                      <circle
                        cx="379.8"
                        cy="213"
                        r="1.7"
                        fill={isActive ? '#fca5a5' : '#475569'}
                        stroke="none"
                      />
                      <circle
                        cx="390.2"
                        cy="213"
                        r="1.7"
                        fill={isActive ? '#fca5a5' : '#475569'}
                        stroke="none"
                      />
                    </g>
                  )}

                  {/* Lane title & subtitle */}
                  <text
                    x="412"
                    y={lane.centerY - 3}
                    fill={isActive ? '#f8fafc' : '#1e293b'}
                    fontSize="12"
                    fontWeight="800"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                    letterSpacing="0.3"
                  >
                    {lane.title}
                  </text>
                  <text
                    x="412"
                    y={lane.centerY + 12}
                    fill={isActive ? '#cbd5e1' : '#475569'}
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                    letterSpacing="0.4"
                  >
                    {lane.sub}
                  </text>

                  {/* Right recessed SLA readout badge */}
                  <rect
                    x="546"
                    y={lane.centerY - 15}
                    width="68"
                    height="30"
                    rx="5"
                    fill={isActive ? '#0f172a' : '#f1f5f9'}
                    stroke={isActive ? lane.color : '#94a3b8'}
                    strokeWidth="1.2"
                  />
                  <text
                    x="580"
                    y={lane.centerY - 3.5}
                    textAnchor="middle"
                    fill={isActive ? '#cbd5e1' : '#64748b'}
                    fontSize="7.4"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                    letterSpacing="0.6"
                  >
                    SLA
                  </text>
                  <text
                    x="580"
                    y={lane.centerY + 9}
                    textAnchor="middle"
                    fill={isActive ? lane.glow : '#1e293b'}
                    fontSize="9.4"
                    fontWeight="800"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {lane.slaShort}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Interactive Controls + High-Contrast Readout Cards */}
        <div className="grid gap-4 sm:grid-cols-12">
          {/* Controls Panel */}
          <div className="space-y-3 rounded-lg border border-slate-300 bg-[#FBF9F4] p-4 sm:col-span-5 dark:border-slate-700 dark:bg-slate-900/90">
            <div className="flex items-center justify-between gap-2 rounded-md border border-slate-300 bg-[#EFECE4] px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {isAr ? 'أثر سلامة أو بيئة (HSE)؟' : 'Safety / Env Incident?'}
              </span>
              <button
                type="button"
                onClick={() => setSafetyIncident((v) => !v)}
                className={`cursor-pointer rounded px-3 py-1 text-xs font-extrabold transition ${
                  safetyIncident
                    ? 'bg-rose-700 text-white'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {safetyIncident
                  ? isAr
                    ? 'نعم (أولوية قصوى)'
                    : 'YES (Override)'
                  : isAr
                    ? 'لا'
                    : 'NO'}
              </button>
            </div>

            <label className="block text-xs">
              <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                <span>{isAr ? 'تكلفة العطل التقديرية' : 'Failure Cost'}</span>
                <span
                  dir="ltr"
                  className="rounded border border-slate-600 bg-[#0f172a] px-2 py-0.5 font-mono text-[11px] text-slate-100"
                >
                  ${costUsd.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={200}
                max={25000}
                step={200}
                value={costUsd}
                onChange={(e) => setCostUsd(Number(e.target.value))}
                className="mt-1.5 w-full accent-slate-800 dark:accent-sky-400"
              />
              <div className="mt-0.5 flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-400">
                <span dir="ltr">$200</span>
                <span dir="ltr">$2.5k</span>
                <span dir="ltr">$10k</span>
                <span dir="ltr">$25k</span>
              </div>
            </label>

            <label className="block text-xs">
              <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                <span>
                  {isAr ? 'زمن التوقف الإنتاجي' : 'Downtime Duration'}
                </span>
                <span
                  dir="ltr"
                  className="rounded border border-slate-600 bg-[#0f172a] px-2 py-0.5 font-mono text-[11px] text-slate-100"
                >
                  {downtimeHrs} hrs
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                step={1}
                value={downtimeHrs}
                onChange={(e) => setDowntimeHrs(Number(e.target.value))}
                className="mt-1.5 w-full accent-slate-800 dark:accent-sky-400"
              />
              <div className="mt-0.5 flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-400">
                <span dir="ltr">0 h</span>
                <span dir="ltr">4 h</span>
                <span dir="ltr">12 h</span>
                <span dir="ltr">24 h</span>
              </div>
            </label>

            <label className="block text-xs">
              <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                <span>
                  {isAr ? 'مرات التكرار خلال سنة' : 'Repeat Frequency'}
                </span>
                <span
                  dir="ltr"
                  className="rounded border border-slate-600 bg-[#0f172a] px-2 py-0.5 font-mono text-[11px] text-slate-100"
                >
                  {repeatsPerYr} / yr
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={repeatsPerYr}
                onChange={(e) => setRepeatsPerYr(Number(e.target.value))}
                className="mt-1.5 w-full accent-slate-800 dark:accent-sky-400"
              />
              <div className="mt-0.5 flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-400">
                <span dir="ltr">1/yr</span>
                <span dir="ltr">2/yr</span>
                <span dir="ltr">3/yr</span>
                <span dir="ltr">6/yr</span>
              </div>
            </label>
          </div>

          {/* Decision Banner + High-Contrast #0f172a KPI Cards */}
          <div className="flex flex-col justify-between gap-3 sm:col-span-7">
            <div
              className={`rounded-lg border p-3.5 text-xs ${active.badgeClass}`}
            >
              <div className="text-sm font-extrabold">{active.label}</div>
              <p className="mt-1.5 font-medium leading-relaxed">
                {triggerReason}
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-slate-100 shadow-sm">
                <div className="text-[10px] font-bold tracking-wide text-slate-300">
                  {isAr ? 'الفريق المطلوب' : 'Team'}
                </div>
                <div className="mt-1 text-xs font-bold leading-snug text-slate-100">
                  {active.team}
                </div>
              </div>

              <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-slate-100 shadow-sm">
                <div className="text-[10px] font-bold tracking-wide text-slate-300">
                  {isAr ? 'المخرج' : 'Deliverable'}
                </div>
                <div className="mt-1 text-xs font-bold leading-snug text-slate-100">
                  {active.deliverable}
                </div>
              </div>

              <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-slate-100 shadow-sm">
                <div className="text-[10px] font-bold tracking-wide text-slate-300">
                  {isAr ? 'المهلة' : 'Target SLA'}
                </div>
                <div
                  dir={active.slaIsLtr ? 'ltr' : undefined}
                  className="mt-1 text-xs font-extrabold leading-snug text-slate-100"
                  style={{ color: TIER_GLOW_FILL[tier] }}
                >
                  {active.sla}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'العتبات المالية والزمنية تُضبط حسب حجم كل مصنع — الهدف حماية وقت فريق الموثوقية مع عدم تفويت الحوادث الحرجة.'
          : 'Financial and downtime thresholds scale per plant — the goal is protecting reliability bandwidth while never missing critical risks.'}
      </figcaption>
    </figure>
  );
}
