import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import { ScadaFrameV3 } from '../../v3/ScadaFrameV3';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, MAINTENANCE_MIX_SLICES } from './copy';

export const Ch05MaintenanceMixScada: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const reactiveBeat = resolveBeat(subBeats, 'reactive', durationInFrames, 0.14);
  const morphBeat = resolveBeat(subBeats, 'morphMix', durationInFrames, 0.36);
  const cbmPmBeat = resolveBeat(subBeats, 'cbmPm', durationInFrames, 0.56);
  const proactiveBeat = resolveBeat(subBeats, 'proactiveRtf', durationInFrames, 0.76);
  const stampBeat = resolveBeat(subBeats, 'kpiStamp', durationInFrames, 0.90);

  const morphP = beatProgress(frame, morphBeat, 48);
  const stampP = beatSpring(frame, stampBeat, fps, { damping: 14, stiffness: 180, mass: 0.8 });
  const isWorldClass = morphP >= 0.5;

  const slices = MAINTENANCE_MIX_SLICES.map((s) => {
    const pct = interpolate(morphP, [0, 1], [s.reactivePct, s.worldClassPct]);
    return { ...s, pct };
  });

  const plannedTotal = Math.round(interpolate(morphP, [0, 1], [45, 90]));

  // Donut Ring Geometry
  const radius = 140;
  const circ = 2 * Math.PI * radius;
  let ringOffset = 0;
  const ringSegments = slices.map((s) => {
    const len = (s.pct / 100) * circ;
    const seg = { ...s, len, offset: ringOffset };
    ringOffset += len;
    return seg;
  });

  // Stacked Horizontal Bar Geometry
  let barCursor = 0;
  const totalBarW = 1040;
  const barSegments = slices.map((s) => {
    const w = (s.pct / 100) * totalBarW;
    const seg = { ...s, x: barCursor, w };
    barCursor += w;
    return seg;
  });

  return (
    <ScadaFrameV3
      lang={lang}
      title={LESSON_COPY.ch05Title}
      unitCode="CMRP-2.4 // SMRP MIX"
      statusLabel={isWorldClass ? 'WORLD-CLASS MIX • 90% PROACTIVE' : 'REACTIVE • 55% UNPLANNED'}
      statusColor={isWorldClass ? SCADA.emerald : '#F43F5E'}
      sheetLabel="SHEET 05 / 07"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: reactiveBeat, scale: 1.02, x: 0, y: 0 },
          { frame: morphBeat, scale: 1.0, x: 0, y: 0 },
          { frame: cbmPmBeat, scale: 1.02, x: 0, y: 12 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 20px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Mode Banner */}
            <g transform="translate(36, 16)">
              <rect
                x={0}
                y={0}
                width={1728}
                height={76}
                rx={14}
                fill="#171A21"
                stroke={isWorldClass ? '#10B981' : '#F43F5E'}
                strokeWidth={2.5}
              />
              <text
                x={32}
                y={47}
                fill={isWorldClass ? '#34D399' : '#FB7185'}
                fontSize={22}
                fontWeight={800}
                fontFamily={IBM_MONO}
              >
                {isWorldClass
                  ? 'WORLD-CLASS SMRP TARGET: ~50% CBM • 25% PM • 15% PRO • ≤10% RTF'
                  : 'REACTIVE PLANT: 55% FIREFIGHTING • 30% BLIND PM • 10% CBM • 5% PRO'}
              </text>
              <SvgBiText lang={lang} x={1696} y={48} textAnchor="end" fill="#FFFFFF" fontSize={24} fontWeight={800}>
                {isWorldClass
                  ? lang === 'ar' ? 'المزيج المثالي: 90% عمل مخطط واستباقي' : 'Optimal Mix: 90% Planned & Proactive'
                  : lang === 'ar' ? 'المزيج المقلوب: تكلفة أعلى بـ 3–4 أضعاف!' : 'Inverted Mix: 3–4x Higher Cost!'}
              </SvgBiText>
            </g>

            {/* Left Stage: Segmented Donut Gauge */}
            <g transform="translate(290, 344)">
              <circle cx={0} cy={0} r={192} fill="#171A21" stroke="#334155" strokeWidth={4} />
              <g transform="rotate(-90)">
                {ringSegments.map((seg) => (
                  <circle
                    key={seg.key}
                    cx={0}
                    cy={0}
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={46}
                    strokeDasharray={`${Math.max(0, seg.len - 4)} ${circ}`}
                    strokeDashoffset={-seg.offset}
                  />
                ))}
              </g>
              <circle cx={0} cy={0} r={96} fill="#0F172A" stroke="#334155" strokeWidth={2} />
              <text
                x={0}
                y={-2}
                textAnchor="middle"
                fill={isWorldClass ? '#38BDF8' : '#FB7185'}
                fontSize={58}
                fontWeight={800}
                fontFamily={IBM_MONO}
              >
                {`${plannedTotal}%`}
              </text>
              <text x={0} y={34} textAnchor="middle" fill="#94A3B8" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                {isWorldClass ? 'PROACTIVE' : 'PLANNED'}
              </text>
            </g>

            {/* Right Stage: Stacked Bar + 4 Beta-Rule Cards */}
            <g transform="translate(560, 126)">
              {/* Horizontal Stacked Bar */}
              <text x={0} y={24} fill="#94A3B8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                LIVE TACTIC ALLOCATION (% OF MAINTENANCE LABOR HOURS)
              </text>
              <rect x={0} y={40} width={totalBarW} height={116} rx={14} fill="#0F172A" stroke="#334155" strokeWidth={2} />
              {barSegments.map((seg) => (
                <g key={seg.key}>
                  <rect
                    x={seg.x + 3}
                    y={46}
                    width={Math.max(0, seg.w - 6)}
                    height={104}
                    rx={10}
                    fill={seg.color}
                  />
                  {seg.w >= 95 && (
                    <>
                      <text
                        x={seg.x + seg.w / 2}
                        y={96}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize={30}
                        fontWeight={800}
                        fontFamily={IBM_MONO}
                      >
                        {`${Math.round(seg.pct)}%`}
                      </text>
                      <text
                        x={seg.x + seg.w / 2}
                        y={128}
                        textAnchor="middle"
                        fill="rgba(255,255,255,0.88)"
                        fontSize={14}
                        fontWeight={800}
                        fontFamily={IBM_MONO}
                      >
                        {seg.shortTag}
                      </text>
                    </>
                  )}
                </g>
              ))}

              {/* 4 Beta-Rule Detail Cards */}
              {slices.map((s, idx) => {
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const cardX = col * 532;
                const cardY = 186 + row * 196;
                const emphasized =
                  (idx <= 1 && frame >= cbmPmBeat && frame < proactiveBeat) ||
                  (idx >= 2 && frame >= proactiveBeat);

                return (
                  <g key={s.key} transform={`translate(${cardX}, ${cardY})`}>
                    <rect
                      x={0}
                      y={0}
                      width={508}
                      height={176}
                      rx={14}
                      fill="#171A21"
                      stroke={s.color}
                      strokeWidth={emphasized ? 4 : 2}
                    />
                    <rect x={0} y={0} width={14} height={176} rx={4} fill={s.color} />
                    <text x={32} y={44} fill={s.color} fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                      {`${Math.round(s.pct)}%`}
                    </text>
                    <text x={126} y={40} fill="#94A3B8" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                      {`SMRP: ${s.rangeLabel}`}
                    </text>
                    <SvgBiText lang={lang} x={486} y={44} textAnchor="end" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                      {t(lang, s.title)}
                    </SvgBiText>
                    <line x1={30} y1={64} x2={486} y2={64} stroke="#334155" strokeWidth={1.5} />
                    <SvgBiText lang={lang} x={486} y={102} textAnchor="end" fill="#E2E8F0" fontSize={18} fontWeight={700}>
                      {t(lang, s.betaRule)}
                    </SvgBiText>
                    <SvgBiText lang={lang} x={486} y={142} textAnchor="end" fill="#94A3B8" fontSize={17} fontWeight={600}>
                      {t(lang, s.assets)}
                    </SvgBiText>
                  </g>
                );
              })}
            </g>

            {/* Bottom Summary Strip + Stamp */}
            <g transform="translate(36, 738)">
              <rect x={0} y={0} width={1728} height={106} rx={16} fill="#171A21" stroke="#38BDF8" strokeWidth={2} />
              <SvgBiText lang={lang} x={1696} y={46} textAnchor="end" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                {lang === 'ar'
                  ? 'هل الهدف خفض التشغيل حتى العطل (RTF) إلى 0%؟ لا! النسبة الذكية 10% فأقل للأصول غير الحرجة فقط!'
                  : 'Is the goal 0% Run-to-Failure? NO! ≤10% deliberate RTF for Class C is smart economics!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1696} y={84} textAnchor="end" fill="#94A3B8" fontSize={20} fontWeight={700}>
                {lang === 'ar'
                  ? 'حساس اهتزاز غالٍ على مروحة تهوية رخيصة = هدر ميزانية. وجّه ساعات الفنيين للأصول الحرجة A و B.'
                  : 'Expensive vibration sensors on a cheap exhaust fan waste budget — focus crew hours on Class A & B.'}
              </SvgBiText>

              <StampSlam
                x={224}
                y={53}
                width={340}
                rotate={-4}
                text={lang === 'ar' ? '90% استباقي • RTF 10% فأقل' : '90% PROACTIVE • ≤10% RTF'}
                color="#10B981"
                bg="rgba(15,23,42,0.96)"
                fontSize={21}
                fontFamily={IBM_ARABIC}
                progress={stampP}
                rtl={lang === 'ar'}
              />
            </g>
          </svg>
        </div>
      </CameraRig>
    </ScadaFrameV3>
  );
};
