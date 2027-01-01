import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_MONO, SCADA } from '../../design/tokens';
import { SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import { ScadaFrameV3 } from '../../v3/ScadaFrameV3';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

const BASKETS = [
  {
    code: 'BASKET 01',
    weeks: '4 WKS',
    ar: 'بانتظار التخطيط (Awaiting Planning)',
    en: 'Awaiting Planning (Planner Load)',
    noteAr: 'تقيس عبء المخطط لا عبء الفنيين — خارج معادلة الأسابيع',
    noteEn: 'Measures planner workload, not technician hours',
    color: '#94A3B8',
    included: false,
  },
  {
    code: 'BASKET 02',
    weeks: '6 WKS',
    ar: 'بانتظار قطع غيار أو نافذة توقف',
    en: 'Awaiting Parts / Outage Window',
    noteAr: 'وضعها في الجدول يرسل الفنيين بأيدٍ فارغة!',
    noteEn: 'Scheduling these sends technicians empty-handed!',
    color: '#F59E0B',
    included: false,
  },
  {
    code: 'BASKET 03',
    weeks: '4 WKS',
    ar: 'التراكم الجاهز للجدولة (Ready Backlog)',
    en: 'Ready-to-Schedule Backlog (Kitted)',
    noteAr: 'مكتمل التخطيط والقطع والتصاريح — هذا وحده يدخل البسط!',
    noteEn: 'Fully planned, kitted, permitted — ONLY this enters the numerator!',
    color: '#10B981',
    included: true,
  },
];

export const Ch05BacklogScadaLab: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const basketsBeat = resolveBeat(subBeats, 'threeBaskets', durationInFrames, 0.10);
  const scrubBeat = resolveBeat(subBeats, 'scrubbing', durationInFrames, 0.27);
  const formulaBeat = resolveBeat(subBeats, 'formulaNetHrs', durationInFrames, 0.37);
  const dairyBeat = resolveBeat(subBeats, 'dairyCalc', durationInFrames, 0.53);
  const shelfBeat = resolveBeat(subBeats, 'shelfZones', durationInFrames, 0.69);
  const proactiveBeat = resolveBeat(subBeats, 'proactiveGoal', durationInFrames, 0.88);

  const isLabAct = frame >= formulaBeat;

  // Animated dairy plant calculation readout (0 -> 3.50 wks)
  const dairyRoll = beatProgress(frame, dairyBeat + 30, 50);
  const dairyWeeks = (dairyRoll * 3.5).toFixed(1);

  // Shelf pointer sweeps across SMRP zones during shelfZones, then locks at 3.5 wks
  let displayWeeks = 3.5;
  if (frame >= shelfBeat && frame < proactiveBeat) {
    const span = Math.max(1, proactiveBeat - shelfBeat);
    const localP = (frame - shelfBeat) / span;
    if (localP < 0.28) {
      displayWeeks = interpolate(localP, [0, 0.28], [3.5, 1.2], { easing: Easing.inOut(Easing.cubic) });
    } else if (localP < 0.58) {
      displayWeeks = interpolate(localP, [0.28, 0.58], [1.2, 3.5], { easing: Easing.inOut(Easing.cubic) });
    } else if (localP < 0.82) {
      displayWeeks = interpolate(localP, [0.58, 0.82], [3.5, 7.2], { easing: Easing.inOut(Easing.cubic) });
    } else {
      displayWeeks = interpolate(localP, [0.82, 1], [7.2, 3.5], { easing: Easing.inOut(Easing.cubic) });
    }
  } else if (frame < dairyBeat + 30) {
    displayWeeks = 0;
  }

  const zoneInfo =
    displayWeeks < 2
      ? { labelAr: 'أقل من أسبوعين: إنذار فائض عمالة أو عمل خارج CMMS!', labelEn: 'Under 2 wks: Overstaffed or Unlogged Work!', color: '#F59E0B' }
      : displayWeeks <= 4
        ? { labelAr: '2 – 4 أسابيع: النطاق العالمي المثالي (SMRP World-Class)', labelEn: '2–4 wks: SMRP World-Class Optimal Target', color: '#10B981' }
        : displayWeeks <= 6
          ? { labelAr: '4 – 6 أسابيع: هامش مقبول مع مراقبة اتجاه المنحنى', labelEn: '4–6 wks: Acceptable Margin — Watch Trend', color: '#38BDF8' }
          : { labelAr: 'فوق 6 أسابيع: تراكم مختنق يولّد أعطالاً طارئة!', labelEn: 'Above 6 wks: Overloaded — Fuels Emergencies!', color: '#EF4444' };

  // Proactive Donut Animation (85% target)
  const proactivePct = Math.round(beatProgress(frame, proactiveBeat, 42) * 85);
  const donutR = 76;
  const donutCirc = 2 * Math.PI * donutR;

  return (
    <ScadaFrameV3
      lang={lang}
      title={LESSON_COPY.ch05Title}
      unitCode="SMRP // BACKLOG LAB"
      statusLabel={isLabAct ? 'CREW-WEEKS: 3.5 WKS OPTIMAL' : 'TOTAL vs READY AUDIT'}
      statusColor={isLabAct ? SCADA.emerald : SCADA.amber}
      sheetLabel="SHEET 05 / 07"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: scrubBeat + 30, scale: 1.025, x: 0, y: -12 },
          { frame: formulaBeat - 12, scale: 1.0, x: 0, y: 0 },
          { frame: dairyBeat + 40, scale: 1.03, x: 18, y: 12 },
          { frame: shelfBeat + 45, scale: 1.03, x: 0, y: -18 },
          { frame: proactiveBeat + 30, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 22px 18px' }}>
          {!isLabAct ? (
            /* ================= ACT A: TOTAL BACKLOG (14 WKS) SPLIT INTO 3 OPERATIONAL BASKETS ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              {/* Top Warning: Why "340 Open WOs" is misleading */}
              <rect x={34} y={24} width={1732} height={142} rx={14} fill="#171A21" stroke="#EF4444" strokeWidth={2.5} />
              <g transform="translate(82, 54)">
                <rect x={0} y={0} width={336} height={84} rx={10} fill="#0C0E12" stroke="#EF4444" strokeWidth={2} />
                <text x={168} y={54} textAnchor="middle" fill="#EF4444" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                  340 OPEN WOs
                </text>
                <line x1={20} y1={72} x2={316} y2={12} stroke="#EF4444" strokeWidth={5} />
              </g>
              <SvgBiText lang={lang} x={1730} y={82} textAnchor="end" fill="#F8FAFC" fontSize={30} fontWeight={800}>
                {lang === 'ar'
                  ? '«لدينا 340 أمر شغل مفتوحاً» — إجابة مضلّلة هندسياً!'
                  : '"We have 340 open work orders" — Technically Misleading!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1730} y={128} textAnchor="end" fill="#94A3B8" fontSize={22} fontWeight={600}>
                {lang === 'ar'
                  ? 'قد تكون 300 تذكرة منها مهمة ساعة واحدة، بينما 10 تذاكر عمرات تستهلك شهوراً! فكّك التراكم الكلي (14 أسبوعاً) أولاً:'
                  : '300 tickets may take 1 hour each while 10 overhauls take months — split Total Backlog (14 wks) into 3 baskets:'}
              </SvgBiText>

              {/* Stacked Total Bar Visual (14 wks -> 4 + 6 + 4) */}
              <g transform="translate(34, 198)">
                <text x={0} y={24} fill="#94A3B8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  TOTAL OPEN BACKLOG BREAKDOWN (14 CREW-WEEKS)
                </text>
                <rect x={0} y={40} width={495} height={54} rx={8} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
                <text x={247} y={74} textAnchor="middle" fill="#F1F5F9" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                  AWAITING PLANNING: 4 WKS
                </text>

                <rect x={508} y={40} width={730} height={54} rx={8} fill="#451A03" stroke="#F59E0B" strokeWidth={2} />
                <text x={873} y={74} textAnchor="middle" fill="#FBBF24" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                  AWAITING PARTS / OUTAGE WINDOW: 6 WKS
                </text>

                <rect x={1252} y={40} width={480} height={54} rx={8} fill="#064E3B" stroke="#10B981" strokeWidth={3} />
                <text x={1492} y={74} textAnchor="middle" fill="#34D399" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                  READY BACKLOG: 4 WKS ✓
                </text>
              </g>

              {/* 3 Detailed Operational Baskets */}
              {BASKETS.map((b, idx) => {
                const p = beatSpring(frame, basketsBeat + idx * 45, fps);
                const bx = 34 + idx * 586;
                return (
                  <g
                    key={b.code}
                    opacity={p}
                    transform={`translate(${bx}, ${324 + interpolate(p, [0, 1], [24, 0])})`}
                  >
                    <rect
                      x={0}
                      y={0}
                      width={560}
                      height={366}
                      rx={16}
                      fill={b.included ? '#0A2520' : '#171A21'}
                      stroke={b.color}
                      strokeWidth={b.included ? 3.5 : 2}
                    />
                    <rect x={0} y={0} width={560} height={64} rx={14} fill={b.included ? '#065F46' : '#1E293B'} />
                    <text x={24} y={40} fill={b.color} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                      {b.code}
                    </text>
                    <text x={536} y={40} textAnchor="end" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                      {b.weeks}
                    </text>

                    {/* Status Badge */}
                    <rect
                      x={32}
                      y={92}
                      width={496}
                      height={46}
                      rx={8}
                      fill={b.included ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.16)'}
                      stroke={b.included ? '#10B981' : '#EF4444'}
                      strokeWidth={1.5}
                    />
                    <SvgBiText
                      lang={lang}
                      x={280}
                      y={122}
                      textAnchor="middle"
                      fill={b.included ? '#34D399' : '#FCA5A5'}
                      fontSize={19}
                      fontWeight={800}
                    >
                      {b.included
                        ? lang === 'ar' ? 'يدخل بسط معادلة Crew-Weeks ✓' : 'ENTERS CREW-WEEKS NUMERATOR ✓'
                        : lang === 'ar' ? 'خارج معادلة التراكم الجاهز' : 'EXCLUDED FROM READY BACKLOG'}
                    </SvgBiText>

                    <SvgBiText lang={lang} x={280} y={196} textAnchor="middle" fill="#F8FAFC" fontSize={24} fontWeight={800}>
                      {lang === 'ar' ? b.ar : b.en}
                    </SvgBiText>

                    <rect x={28} y={232} width={504} height={104} rx={10} fill="#0C0E12" stroke="#2A303C" />
                    <SvgBiText lang={lang} x={280} y={292} textAnchor="middle" fill="#CBD5E1" fontSize={20} fontWeight={600}>
                      {lang === 'ar' ? b.noteAr : b.noteEn}
                    </SvgBiText>
                  </g>
                );
              })}

              {/* Bottom 6-Month Backlog Scrubbing Protocol */}
              <g opacity={beatSpring(frame, scrubBeat, fps)} transform="translate(34, 728)">
                <rect x={0} y={0} width={1732} height={122} rx={14} fill="#171A21" stroke="#38BDF8" strokeWidth={2.5} />
                <rect x={1440} y={32} width={260} height={56} rx={10} fill="#0284C7" />
                <SvgBiText lang={lang} x={1570} y={68} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                  {lang === 'ar' ? 'تطهير التراكم الشهري' : 'BACKLOG SCRUBBING'}
                </SvgBiText>
                <SvgBiText lang={lang} x={1408} y={56} textAnchor="end" fill="#F8FAFC" fontSize={25} fontWeight={800}>
                  {lang === 'ar'
                    ? 'قاعدة الـ 6 أشهر (Backlog Scrubbing): كل أمر شغل تجاوز عمره 6 أشهر بلا تنفيذ يُراجع مع الإنتاج والصيانة'
                    : '6-Month Scrubbing Rule: Audit every ticket older than 6 months jointly with Ops & Maintenance'}
                </SvgBiText>
                <SvgBiText lang={lang} x={1408} y={96} textAnchor="end" fill="#94A3B8" fontSize={20} fontWeight={600}>
                  {lang === 'ar'
                    ? 'هل لا يزال العطل قائماً؟ هل تغيّر RIME؟ أم يُدمج في العمرة السنوية أو يُغلق رسمياً لتنظيف السجل؟'
                    : 'Still valid? Re-score RIME, fold into annual turnaround, or formally close dead tickets.'}
                </SvgBiText>
              </g>
            </svg>
          ) : (
            /* ================= ACT B: FORMULA + DAIRY PLANT WORKED CASE + 8-WEEK SHELF GAUGE + PROACTIVE DONUT ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              {/* Top Formula Strip with Net Hours Highlight */}
              <rect x={28} y={18} width={1744} height={116} rx={14} fill="#171A21" stroke="#38BDF8" strokeWidth={2} />
              <text x={52} y={70} fill="#38BDF8" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                Backlog (Crew-Weeks) = Ready Backlog Hours ÷ (Crew Size × Net Hours/Tech/Week)
              </text>
              <g transform="translate(52, 86)">
                <text x={0} y={24} fill="#EF4444" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                  NOT 40 HRS RAW!
                </text>
                <line x1={0} y1={17} x2={176} y2={17} stroke="#EF4444" strokeWidth={3} />
                <text x={208} y={24} fill="#34D399" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                  USE NET AVAILABLE: 30–34 HRS/WK (AVG 32 HRS)
                </text>
              </g>

              {/* MIDDLE LEFT: DAIRY PLANT WORKED EXAMPLE STEP-BY-STEP */}
              <g opacity={beatSpring(frame, dairyBeat, fps)} transform="translate(28, 156)">
                <rect x={0} y={0} width={1142} height={310} rx={16} fill="#171A21" stroke="#10B981" strokeWidth={2.2} />
                <rect x={0} y={0} width={1142} height={54} rx={14} fill="#064E3B" />
                <text x={24} y={35} fill="#34D399" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  WORKED CASE // DAIRY PLANT MECHANICAL CREW
                </text>
                <SvgBiText lang={lang} x={1116} y={36} textAnchor="end" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'مثال مصنع الألبان المحلول خطوة بخطوة' : 'Worked Dairy Plant Calculation Step-by-Step'}
                </SvgBiText>

                {/* Step 1: Weekly Net Capacity */}
                <g transform="translate(26, 78)">
                  <rect x={0} y={0} width={520} height={100} rx={12} fill="#0C0E12" stroke="#38BDF8" strokeWidth={1.8} />
                  <SvgBiText lang={lang} x={500} y={34} textAnchor="end" fill="#94A3B8" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? '1. الطاقة الأسبوعية الصافية للفريق' : '1. Weekly Net Crew Capacity'}
                  </SvgBiText>
                  <text x={260} y={76} textAnchor="middle" fill="#38BDF8" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                    10 Techs × 32 hrs = 320 hrs/wk
                  </text>
                </g>

                {/* Step 2: Ready Hours Division */}
                <g transform="translate(26, 194)">
                  <rect x={0} y={0} width={520} height={96} rx={12} fill="#0C0E12" stroke="#F59E0B" strokeWidth={1.8} />
                  <SvgBiText lang={lang} x={500} y={34} textAnchor="end" fill="#94A3B8" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? '2. قسمة الساعات الجاهزة (Ready Backlog)' : '2. Divide Ready Backlog Hours'}
                  </SvgBiText>
                  <text x={260} y={76} textAnchor="middle" fill="#FBBF24" fontSize={30} fontWeight={800} fontFamily={IBM_MONO}>
                    1,120 hrs ÷ 320 hrs/wk
                  </text>
                </g>

                {/* Giant Digital Readout Box */}
                <g transform="translate(576, 78)">
                  <rect x={0} y={0} width={540} height={212} rx={14} fill="#0C0E12" stroke="#10B981" strokeWidth={3} />
                  <text x={270} y={42} textAnchor="middle" fill="#34D399" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    READY BACKLOG RESULT
                  </text>
                  <text x={270} y={132} textAnchor="middle" fill="#FFFFFF" fontSize={78} fontWeight={800} fontFamily={IBM_MONO}>
                    {dairyWeeks}
                    <tspan fontSize={34} fill="#34D399"> WKS</tspan>
                  </text>
                  <SvgBiText lang={lang} x={270} y={184} textAnchor="middle" fill="#34D399" fontSize={23} fontWeight={800}>
                    {lang === 'ar' ? 'في قلب النطاق العالمي المثالي (2–4 أسابيع)!' : 'Right inside the 2–4 Week World-Class Zone!'}
                  </SvgBiText>
                </g>
              </g>

              {/* MIDDLE RIGHT: PROACTIVE WORK 80-85% DONUT GAUGE */}
              <g opacity={beatSpring(frame, proactiveBeat, fps)} transform="translate(1196, 156)">
                <rect x={0} y={0} width={576} height={310} rx={16} fill="#171A21" stroke="#10B981" strokeWidth={2.2} />
                <SvgBiText lang={lang} x={552} y={40} textAnchor="end" fill="#F8FAFC" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'معيار مصانع النخبة (SMRP)' : 'SMRP World-Class Mix'}
                </SvgBiText>

                {/* SVG Donut */}
                <g transform="translate(140, 174)">
                  <circle cx={0} cy={0} r={donutR} fill="none" stroke="#EF4444" strokeWidth={22} opacity={0.35} />
                  <circle
                    cx={0}
                    cy={0}
                    r={donutR}
                    fill="none"
                    stroke="#10B981"
                    strokeWidth={22}
                    strokeLinecap="round"
                    strokeDasharray={donutCirc}
                    strokeDashoffset={donutCirc * (1 - proactivePct / 100)}
                    transform="rotate(-90)"
                  />
                  <text x={0} y={12} textAnchor="middle" fill="#FFFFFF" fontSize={40} fontWeight={800} fontFamily={IBM_MONO}>
                    {`${proactivePct}%`}
                  </text>
                </g>

                <g transform="translate(264, 92)">
                  <rect x={0} y={0} width={286} height={82} rx={10} fill="#064E3B" stroke="#10B981" strokeWidth={1.5} />
                  <SvgBiText lang={lang} x={268} y={34} textAnchor="end" fill="#34D399" fontSize={21} fontWeight={800}>
                    {lang === 'ar' ? '80 – 85% استباقي ومخطط' : '80–85% Proactive Work'}
                  </SvgBiText>
                  <text x={143} y={64} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                    PM / PdM / PLANNED
                  </text>

                  <rect x={0} y={100} width={286} height={82} rx={10} fill="#450A0A" stroke="#EF4444" strokeWidth={1.5} />
                  <SvgBiText lang={lang} x={268} y={134} textAnchor="end" fill="#FCA5A5" fontSize={21} fontWeight={800}>
                    {lang === 'ar' ? 'أقل من 15 – 20% طوارئ' : 'Below 15–20% Reactive'}
                  </SvgBiText>
                  <text x={143} y={164} textAnchor="middle" fill="#FECACA" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                    EMERGENCY / BREAK-IN
                  </text>
                </g>
              </g>

              {/* BOTTOM FULL-WIDTH: 8-WEEK PLANNING SHELF GAUGE (SMRP 4 ZONES) */}
              <g transform="translate(28, 492)">
                <rect x={0} y={0} width={1744} height={366} rx={16} fill="#171A21" stroke="#2A303C" strokeWidth={2.5} />

                {/* Dynamic Status Header Bar */}
                <rect x={24} y={20} width={1696} height={58} rx={10} fill="#0C0E12" stroke={zoneInfo.color} strokeWidth={2} />
                <text x={52} y={58} fill={zoneInfo.color} fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                  {`LIVE METER: ${displayWeeks.toFixed(1)} CREW-WEEKS`}
                </text>
                <SvgBiText lang={lang} x={1694} y={58} textAnchor="end" fill={zoneInfo.color} fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? zoneInfo.labelAr : zoneInfo.labelEn}
                </SvgBiText>

                {/* 4 Color Zone Bands behind the 8 Week Slots */}
                {[
                  { x: 52, w: 404, labelAr: 'أقل من أسبوعين — فائض عمالة', labelEn: 'STARVED (UNDER 2 WKS)', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
                  { x: 464, w: 404, labelAr: 'مثالي عالمياً (2–4 أسابيع)', labelEn: 'WORLD-CLASS (2–4 WKS)', color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
                  { x: 876, w: 404, labelAr: 'مقبول مع مراقبة (4–6 أسابيع)', labelEn: 'WATCH MARGIN (4–6 WKS)', color: '#38BDF8', bg: 'rgba(56,189,248,0.12)' },
                  { x: 1288, w: 404, labelAr: 'أكثر من 6 أسابيع — تراكم مختنق', labelEn: 'OVERLOADED (ABOVE 6 WKS)', color: '#EF4444', bg: 'rgba(239,68,68,0.14)' },
                ].map((z) => (
                  <g key={z.labelEn}>
                    <rect x={z.x} y={98} width={z.w} height={240} rx={12} fill={z.bg} stroke={z.color} strokeWidth={1.8} />
                    <SvgBiText lang={lang} x={z.x + z.w / 2} y={318} textAnchor="middle" fill={z.color} fontSize={19} fontWeight={800}>
                      {lang === 'ar' ? z.labelAr : z.labelEn}
                    </SvgBiText>
                  </g>
                ))}

                {/* 8 Individual Weekly Job-Board Slots (W1..W8) */}
                {Array.from({ length: 8 }, (_, idx) => {
                  const wk = idx + 1;
                  const sx = 66 + idx * 206;
                  const fillFrac = Math.max(0, Math.min(1, displayWeeks - idx));
                  const slotColor = wk <= 2 ? '#F59E0B' : wk <= 4 ? '#10B981' : wk <= 6 ? '#38BDF8' : '#EF4444';
                  return (
                    <g key={wk} transform={`translate(${sx}, 122)`}>
                      <rect x={0} y={0} width={174} height={156} rx={10} fill="#0C0E12" stroke="#2A303C" strokeWidth={2} />
                      {/* Filled height proportional to week occupancy */}
                      {fillFrac > 0.01 && (
                        <rect
                          x={6}
                          y={150 - fillFrac * 144}
                          width={162}
                          height={fillFrac * 144}
                          rx={7}
                          fill={slotColor}
                          opacity={0.85}
                        />
                      )}
                      <text x={87} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                        {`W${wk}`}
                      </text>
                    </g>
                  );
                })}

                {/* Animated Needle Marker on Top Edge */}
                {displayWeeks > 0 && (
                  <g transform={`translate(${52 + Math.min(8, displayWeeks) * 205}, 96)`}>
                    <polygon points="-14,-14 14,-14 0,8" fill="#FFFFFF" />
                  </g>
                )}
              </g>
            </svg>
          )}
        </div>
      </CameraRig>
    </ScadaFrameV3>
  );
};
